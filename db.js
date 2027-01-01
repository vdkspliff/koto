/**
 * Promise-based IndexedDB repositories (v4 schema)
 *
 * Stores:
 * - cards: Flashcards with FSRS-5 stats and secondary indexes
 * - review_logs: Historical review event log
 * - backups: Rolling snapshots (capped to protect mobile WebKit quota)
 * - metadata: Schema migration markers & history baselines
 * - kanji_progress: Unified Kanji Lab SRS progress (v4)
 * - grammar_progress: Unified JLPT Grammar Roadmap progress (v4)
 */

import { validateCards, canonicalJSON } from './js/domain/data.js';
import { migrateLegacyCard } from './js/domain/migrations.js';

const DB_NAME = 'FlashcardAppDB';
const DB_VERSION = 4;

const STORE_CARDS = 'cards';
const STORE_REVIEW_LOGS = 'review_logs';
const STORE_BACKUPS = 'backups';
const STORE_METADATA = 'metadata';
const STORE_KANJI_PROGRESS = 'kanji_progress';
const STORE_GRAMMAR_PROGRESS = 'grammar_progress';

const DEFAULT_BACKUP_LIMIT = 5;
const HISTORY_BASELINE_KEY = 'review-history-baseline-v1';

let dbInstance = null;
let openingDB = null;

const changesChannel =
  typeof window !== 'undefined' && typeof window.BroadcastChannel === 'function'
    ? new window.BroadcastChannel('koto-database-changes')
    : null;

export function onDatabaseChanged(callback) {
  if (!changesChannel) return () => {};
  changesChannel.addEventListener('message', callback);
  return () => changesChannel.removeEventListener('message', callback);
}

function broadcastChange(stores) {
  if (!changesChannel) return;
  const payload = {
    type: 'database-changed',
    stores: [...stores],
    cardsChanged: stores.includes(STORE_CARDS)
  };
  changesChannel.postMessage(payload);
}

/**
 * Open/Initialize the IndexedDB database (Singleton connection with v4 schema).
 */
export function openDB() {
  if (dbInstance) return Promise.resolve(dbInstance);
  if (openingDB) return openingDB;

  openingDB = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    let blocked = false;

    request.onerror = () => {
      console.error('IndexedDB open error:', request.error);
      openingDB = null;
      reject(request.error);
    };

    request.onblocked = () => {
      blocked = true;
      openingDB = null;
      reject(new Error('Database upgrade blocked. Close other tabs and retry.'));
    };

    request.onsuccess = () => {
      if (blocked) {
        request.result.close();
        return;
      }
      openingDB = null;
      dbInstance = request.result;
      dbInstance.onversionchange = () => {
        dbInstance.close();
        dbInstance = null;
      };
      dbInstance.onclose = () => {
        dbInstance = null;
      };
      resolve(dbInstance);
    };

    request.onupgradeneeded = () => {
      const db = request.result;
      const tx = request.transaction;

      if (!db.objectStoreNames.contains(STORE_METADATA)) {
        db.createObjectStore(STORE_METADATA, { keyPath: 'id' });
      }

      const cardStore = db.objectStoreNames.contains(STORE_CARDS)
        ? tx.objectStore(STORE_CARDS)
        : db.createObjectStore(STORE_CARDS, { keyPath: 'id' });

      if (!cardStore.indexNames.contains('folder')) cardStore.createIndex('folder', 'folder', { unique: false });
      if (!cardStore.indexNames.contains('deck')) cardStore.createIndex('deck', 'deck', { unique: false });
      if (!cardStore.indexNames.contains('deleted')) cardStore.createIndex('deleted', 'deleted', { unique: false });
      if (!cardStore.indexNames.contains('next_review')) {
        cardStore.createIndex('next_review', 'fsrs_stats.next_review', { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_REVIEW_LOGS)) {
        const logStore = db.createObjectStore(STORE_REVIEW_LOGS, { keyPath: 'id' });
        logStore.createIndex('card_id', 'card_id', { unique: false });
        logStore.createIndex('timestamp', 'timestamp', { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_BACKUPS)) {
        const backupStore = db.createObjectStore(STORE_BACKUPS, { keyPath: 'id' });
        backupStore.createIndex('created_at', 'created_at', { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_KANJI_PROGRESS)) {
        const kanjiStore = db.createObjectStore(STORE_KANJI_PROGRESS, { keyPath: 'id' });
        kanjiStore.createIndex('type', 'type', { unique: false });
        kanjiStore.createIndex('level', 'level', { unique: false });
        kanjiStore.createIndex('next_review', 'fsrs_stats.next_review', { unique: false });
      }

      if (!db.objectStoreNames.contains(STORE_GRAMMAR_PROGRESS)) {
        const grammarStore = db.createObjectStore(STORE_GRAMMAR_PROGRESS, { keyPath: 'id' });
        grammarStore.createIndex('level', 'level', { unique: false });
        grammarStore.createIndex('status', 'status', { unique: false });
      }
    };
  });

  return openingDB;
}

/**
 * Unified readonly transaction helper.
 */
async function readTransaction(stores, run) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(stores, 'readonly');
    let result;
    let failure;
    tx.oncomplete = () => resolve(result);
    tx.onabort = () => reject(failure || tx.error || new Error('Read transaction aborted.'));
    tx.onerror = () => {
      failure ||= tx.error;
    };
    try {
      run(tx, value => { result = value; }, error => { failure = error; tx.abort(); });
    } catch (error) {
      failure = error;
      tx.abort();
    }
  });
}

/**
 * Unified readwrite transaction helper.
 * Always resolves only on commit, always handles abort/error, and broadcasts changes.
 */
async function writeTransaction(stores, enqueue, { silent = false } = {}) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(stores, 'readwrite');
    let result;
    let failure;
    const fail = error => {
      failure = error;
      try { tx.abort(); } catch { /* already aborting */ }
    };

    tx.oncomplete = () => {
      if (!silent) broadcastChange(stores);
      resolve(result);
    };
    tx.onabort = () => reject(failure || tx.error || new Error('Database transaction aborted.'));
    tx.onerror = () => {
      failure ||= tx.error;
    };

    try {
      enqueue(tx, value => { result = value; }, fail);
    } catch (error) {
      fail(error);
    }
  });
}

// ==========================================================================
// Cards API
// ==========================================================================

export async function getCards() {
  return readTransaction([STORE_CARDS], (tx, done) => {
    const req = tx.objectStore(STORE_CARDS).getAll();
    req.onsuccess = () => done(req.result || []);
  });
}

export async function saveCards(cards) {
  validateCards(cards);
  if (!cards.length) return [];

  return writeTransaction([STORE_CARDS], (tx, done) => {
    const store = tx.objectStore(STORE_CARDS);
    const saved = [];
    let remaining = cards.length;

    for (const card of cards) {
      const req = store.get(card.id);
      req.onsuccess = () => {
        const next = structuredClone(card);
        if (req.result && canonicalJSON(req.result) !== canonicalJSON(next)) {
          next.last_modified = Math.max(
            Date.now(),
            Number(req.result.last_modified || 0) + 1,
            Number(next.last_modified || 0)
          );
          next.updated_at = next.last_modified;
        }
        store.put(next);
        saved.push(next);
        remaining -= 1;
        if (remaining === 0) done(saved);
      };
    }
  });
}

export async function saveCard(card) {
  return saveCards([card]);
}

export async function replaceCards(cards) {
  validateCards(cards);
  return writeTransaction([STORE_CARDS], tx => {
    const store = tx.objectStore(STORE_CARDS);
    store.clear();
    for (const card of cards) {
      store.put(structuredClone(card));
    }
  });
}

export async function deleteCard(cardId) {
  if (!cardId) return;
  return writeTransaction([STORE_CARDS], tx => {
    tx.objectStore(STORE_CARDS).delete(cardId);
  });
}

export async function clearDatabase() {
  return writeTransaction(
    [STORE_CARDS, STORE_REVIEW_LOGS, STORE_BACKUPS, STORE_METADATA, STORE_KANJI_PROGRESS, STORE_GRAMMAR_PROGRESS],
    tx => {
      tx.objectStore(STORE_CARDS).clear();
      tx.objectStore(STORE_REVIEW_LOGS).clear();
      tx.objectStore(STORE_BACKUPS).clear();
      tx.objectStore(STORE_KANJI_PROGRESS).clear();
      tx.objectStore(STORE_GRAMMAR_PROGRESS).clear();
      tx.objectStore(STORE_METADATA).delete(HISTORY_BASELINE_KEY);
    }
  );
}

// ==========================================================================
// Kanji & Grammar Progress API (v4)
// ==========================================================================

export async function getKanjiProgress() {
  return readTransaction([STORE_KANJI_PROGRESS], (tx, done) => {
    const req = tx.objectStore(STORE_KANJI_PROGRESS).getAll();
    req.onsuccess = () => done(req.result || []);
  });
}

export async function saveKanjiProgress(items) {
  const list = Array.isArray(items) ? items : [items];
  if (!list.length) return;
  return writeTransaction([STORE_KANJI_PROGRESS], tx => {
    const store = tx.objectStore(STORE_KANJI_PROGRESS);
    const now = Date.now();
    for (const item of list) {
      if (!item?.id) throw new Error('Invalid kanji progress item.');
      store.put({ ...structuredClone(item), updated_at: item.updated_at || now });
    }
  });
}

export async function getGrammarProgress() {
  return readTransaction([STORE_GRAMMAR_PROGRESS], (tx, done) => {
    const req = tx.objectStore(STORE_GRAMMAR_PROGRESS).getAll();
    req.onsuccess = () => done(req.result || []);
  });
}

export async function saveGrammarProgress(items) {
  const list = Array.isArray(items) ? items : [items];
  if (!list.length) return;
  return writeTransaction([STORE_GRAMMAR_PROGRESS], tx => {
    const store = tx.objectStore(STORE_GRAMMAR_PROGRESS);
    const now = Date.now();
    for (const item of list) {
      if (!item?.id) throw new Error('Invalid grammar progress item.');
      store.put({ ...structuredClone(item), updated_at: item.updated_at || now });
    }
  });
}

// ==========================================================================
// Historical Review Logs API
// ==========================================================================

export async function saveReviewLog(logEntry) {
  if (!logEntry?.id) return;
  return writeTransaction([STORE_REVIEW_LOGS], tx => {
    tx.objectStore(STORE_REVIEW_LOGS).put(structuredClone(logEntry));
  }, { silent: true });
}

export async function getReviewLogs(cardId = null, limit = 200) {
  return readTransaction([STORE_REVIEW_LOGS], (tx, done) => {
    const store = tx.objectStore(STORE_REVIEW_LOGS);
    const req = cardId ? store.index('card_id').getAll(cardId) : store.getAll();
    req.onsuccess = () => {
      const results = (req.result || []).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      done(limit !== null && limit !== undefined && limit > 0 ? results.slice(0, limit) : results);
    };
  });
}

export async function getAllReviewLogs() {
  return getReviewLogs(null, null);
}

export async function deleteReviewLog(logId) {
  if (!logId) return;
  return writeTransaction([STORE_REVIEW_LOGS], tx => {
    tx.objectStore(STORE_REVIEW_LOGS).delete(logId);
  }, { silent: true });
}

export async function deleteReviewLogsForCards(cardIds) {
  if (!cardIds?.length) return;
  const idSet = new Set(cardIds);
  return writeTransaction([STORE_REVIEW_LOGS], tx => {
    const req = tx.objectStore(STORE_REVIEW_LOGS).openCursor();
    req.onsuccess = () => {
      const cursor = req.result;
      if (!cursor) return;
      if (idSet.has(cursor.value.card_id)) cursor.delete();
      cursor.continue();
    };
  }, { silent: true });
}

// ==========================================================================
// Local Automated Backups API
// ==========================================================================

export async function createLocalBackup(label = 'Manual Snapshot') {
  const backup = { id: crypto.randomUUID(), label, created_at: Date.now(), schemaVersion: 2 };
  const saved = await writeTransaction(
    [STORE_BACKUPS, STORE_CARDS, STORE_REVIEW_LOGS, STORE_METADATA, STORE_KANJI_PROGRESS, STORE_GRAMMAR_PROGRESS],
    (tx, done) => {
      const previous = tx.objectStore(STORE_BACKUPS).getAll();
      const cards = tx.objectStore(STORE_CARDS).getAll();
      const logs = tx.objectStore(STORE_REVIEW_LOGS).getAll();
      const kanji = tx.objectStore(STORE_KANJI_PROGRESS).getAll();
      const grammar = tx.objectStore(STORE_GRAMMAR_PROGRESS).getAll();
      const history = tx.objectStore(STORE_METADATA).get(HISTORY_BASELINE_KEY);

      history.onsuccess = () => {
        backup.created_at = Math.max(Date.now(), ...previous.result.map(item => item.created_at + 1));
        backup.cards = cards.result;
        backup.review_logs = logs.result;
        backup.kanji_progress = kanji.result;
        backup.grammar_progress = grammar.result;
        backup.history_baseline = history.result?.counts || {};
        backup.card_count = cards.result.length;
        tx.objectStore(STORE_BACKUPS).put(backup);
        done(backup);
      };
    },
    { silent: true }
  );

  await pruneOldBackups(DEFAULT_BACKUP_LIMIT);
  return saved;
}

export async function getLocalBackups() {
  return readTransaction([STORE_BACKUPS], (tx, done) => {
    const req = tx.objectStore(STORE_BACKUPS).getAll();
    req.onsuccess = () => {
      const list = (req.result || []).sort((a, b) => b.created_at - a.created_at);
      done(list);
    };
  });
}

export async function restoreLocalBackup(backupId) {
  const backup = await readTransaction([STORE_BACKUPS], (tx, done) => {
    const req = tx.objectStore(STORE_BACKUPS).get(backupId);
    req.onsuccess = () => done(req.result);
  });

  if (!backup?.cards) throw new Error('Backup not found or corrupted.');
  return restoreBackupData(backup);
}

export async function deleteLocalBackup(backupId) {
  if (!backupId) return;
  return writeTransaction([STORE_BACKUPS], tx => {
    tx.objectStore(STORE_BACKUPS).delete(backupId);
  }, { silent: true });
}

async function pruneOldBackups(keepLimit = DEFAULT_BACKUP_LIMIT) {
  const all = await getLocalBackups();
  if (all.length <= keepLimit) return;
  return writeTransaction([STORE_BACKUPS], tx => {
    const store = tx.objectStore(STORE_BACKUPS);
    for (const backup of all.slice(keepLimit)) store.delete(backup.id);
  }, { silent: true });
}

export async function purgeOldDeletedCards(maxAgeDays = 30) {
  const cutoff = Date.now() - maxAgeDays * 86_400_000;
  return writeTransaction([STORE_CARDS], (tx, done) => {
    const store = tx.objectStore(STORE_CARDS);
    const req = store.getAll();
    req.onsuccess = () => {
      let purgedCount = 0;
      for (const card of req.result || []) {
        if (card.deleted && (card.last_modified || 0) < cutoff) {
          store.delete(card.id);
          purgedCount += 1;
        }
      }
      done(purgedCount);
    };
  });
}

// ==========================================================================
// Atomic Review, Sync, Migration & Restore Operations
// ==========================================================================

export async function commitReview(before, updated, log) {
  validateCards([before]);
  if (updated) validateCards([updated]);
  if (!log?.id || log.card_id !== before.id) throw new Error('Invalid review log.');

  return writeTransaction([STORE_CARDS, STORE_REVIEW_LOGS], (tx, done, fail) => {
    const cards = tx.objectStore(STORE_CARDS);
    const req = cards.get(before.id);
    req.onsuccess = () => {
      if (!req.result || canonicalJSON(req.result) !== canonicalJSON(before)) {
        fail(new Error('This card changed in another tab or during sync. Reload the session and retry.'));
        return;
      }
      if (updated) cards.put(structuredClone(updated));
      tx.objectStore(STORE_REVIEW_LOGS).add(structuredClone(log));
      done(updated || before);
    };
  });
}

export async function revertReview(expected, restored, logId) {
  if (restored) validateCards([restored]);
  return writeTransaction([STORE_CARDS, STORE_REVIEW_LOGS], (tx, done, fail) => {
    const cards = tx.objectStore(STORE_CARDS);
    const req = cards.get(expected.id);
    req.onsuccess = () => {
      if (restored && canonicalJSON(req.result) !== canonicalJSON(expected)) {
        fail(new Error('This card changed after the review. Undo would overwrite newer changes.'));
        return;
      }
      if (restored) cards.put(structuredClone(restored));
      tx.objectStore(STORE_REVIEW_LOGS).delete(logId);
      done(restored);
    };
  });
}

export async function applySyncCards(snapshot, merged, { canApply = () => true } = {}) {
  validateCards(merged);
  const baseline = new Map(snapshot.map(card => [card.id, canonicalJSON(card)]));

  return writeTransaction([STORE_CARDS], (tx, done, fail) => {
    const store = tx.objectStore(STORE_CARDS);
    const req = store.getAll();
    req.onsuccess = () => {
      if (!canApply()) {
        fail(new Error('Sync settings changed. Please sync again.'));
        return;
      }
      const current = new Map(req.result.map(card => [card.id, card]));
      for (const card of merged) {
        const local = current.get(card.id);
        if (local && canonicalJSON(local) !== baseline.get(card.id)) continue;
        if (!local && baseline.has(card.id)) continue;
        store.put(structuredClone(card));
        current.set(card.id, card);
      }
      done([...current.values()]);
    };
  });
}

export async function runMigrations() {
  return writeTransaction([STORE_CARDS, STORE_METADATA], tx => {
    const metadata = tx.objectStore(STORE_METADATA);
    const marker = metadata.get('legacy-card-normalization-v1');
    marker.onsuccess = () => {
      if (marker.result) return;
      const store = tx.objectStore(STORE_CARDS);
      const req = store.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) {
          metadata.put({ id: 'legacy-card-normalization-v1', completed_at: Date.now() });
          return;
        }
        const migrated = migrateLegacyCard(cursor.value);
        if (canonicalJSON(migrated) !== canonicalJSON(cursor.value)) {
          migrated.last_modified = Math.max(Date.now(), Number(cursor.value.last_modified || 0) + 1);
          migrated.updated_at = migrated.last_modified;
          cursor.update(migrated);
        }
        cursor.continue();
      };
    };
  }, { silent: true });
}

function toLocalDayKey(timestamp) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

/**
 * Fast readonly hot-path; only writes once if migrating legacy history baseline.
 */
export async function getReviewHistory(legacyHistory = {}) {
  const { marker, logs } = await readTransaction([STORE_REVIEW_LOGS, STORE_METADATA], (tx, done) => {
    const markerReq = tx.objectStore(STORE_METADATA).get(HISTORY_BASELINE_KEY);
    const logsReq = tx.objectStore(STORE_REVIEW_LOGS).getAll();
    logsReq.onsuccess = () => done({ marker: markerReq.result, logs: logsReq.result || [] });
  });

  const counts = {};
  for (const log of logs) {
    if (log.mode === 'practice_buffer') continue;
    const day = toLocalDayKey(log.timestamp);
    counts[day] = (counts[day] || 0) + 1;
  }

  let baseline = marker?.counts;
  if (!baseline) {
    baseline = {};
    for (const [day, count] of Object.entries(legacyHistory || {})) {
      if (/^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(count)) {
        baseline[day] = Math.max(0, count - (counts[day] || 0));
      }
    }
    await writeTransaction([STORE_METADATA], tx => {
      tx.objectStore(STORE_METADATA).put({ id: HISTORY_BASELINE_KEY, counts: baseline });
    }, { silent: true });
  }

  const history = { ...baseline };
  for (const [day, count] of Object.entries(counts)) {
    history[day] = (history[day] || 0) + count;
  }
  return history;
}

export async function resetCardProgress(updatedCards) {
  validateCards(updatedCards);
  const ids = new Set(updatedCards.map(card => card.id));

  return writeTransaction([STORE_CARDS, STORE_REVIEW_LOGS], tx => {
    const store = tx.objectStore(STORE_CARDS);
    for (const card of updatedCards) {
      const req = store.get(card.id);
      req.onsuccess = () => {
        if (!req.result || req.result.deleted) return;
        const next = {
          ...req.result,
          fsrs_stats: card.fsrs_stats,
          last_modified: Math.max(Date.now(), Number(req.result.last_modified || 0) + 1)
        };
        next.updated_at = next.last_modified;
        delete next.sm2_stats;
        store.put(next);
      };
    }

    const cursorReq = tx.objectStore(STORE_REVIEW_LOGS).openCursor();
    cursorReq.onsuccess = () => {
      const cursor = cursorReq.result;
      if (!cursor) return;
      if (ids.has(cursor.value.card_id)) cursor.delete();
      cursor.continue();
    };
  });
}

export async function restoreBackupData(backup) {
  validateCards(backup?.cards);
  if (backup.schemaVersion !== undefined && ![1, 2].includes(backup.schemaVersion)) {
    throw new Error('Unsupported backup version.');
  }
  if (
    backup.review_logs !== undefined &&
    (!Array.isArray(backup.review_logs) ||
      backup.review_logs.some(
        log => !log || typeof log.id !== 'string' || typeof log.card_id !== 'string' || !Number.isFinite(log.timestamp)
      ))
  ) {
    throw new Error('Invalid backup review history.');
  }
  if (
    backup.history_baseline !== undefined &&
    (!backup.history_baseline ||
      typeof backup.history_baseline !== 'object' ||
      Array.isArray(backup.history_baseline) ||
      Object.entries(backup.history_baseline).some(
        ([day, count]) => !/^\d{4}-\d{2}-\d{2}$/.test(day) || !Number.isFinite(count) || count < 0
      ))
  ) {
    throw new Error('Invalid backup history baseline.');
  }
  if (backup.review_logs && new Set(backup.review_logs.map(log => log.id)).size !== backup.review_logs.length) {
    throw new Error('Duplicate backup review logs.');
  }

  await createLocalBackup('Before backup restore');

  return writeTransaction(
    [STORE_CARDS, STORE_REVIEW_LOGS, STORE_METADATA, STORE_KANJI_PROGRESS, STORE_GRAMMAR_PROGRESS],
    (tx, done) => {
      const store = tx.objectStore(STORE_CARDS);
      const req = store.getAll();
      req.onsuccess = () => {
        const existing = new Map(req.result.map(card => [card.id, card]));
        const restoredIds = new Set(backup.cards.map(card => card.id));

        for (const card of backup.cards) {
          const next = {
            ...structuredClone(card),
            last_modified: Math.max(
              Date.now(),
              Number(existing.get(card.id)?.last_modified || 0) + 1,
              Number(card.last_modified || 0) + 1
            )
          };
          next.updated_at = next.last_modified;
          store.put(next);
        }

        for (const card of existing.values()) {
          if (!restoredIds.has(card.id)) {
            store.put({
              ...card,
              deleted: true,
              last_modified: Math.max(Date.now(), Number(card.last_modified || 0) + 1)
            });
          }
        }

        if (backup.review_logs) {
          const logs = tx.objectStore(STORE_REVIEW_LOGS);
          logs.clear();
          for (const log of backup.review_logs) logs.put(structuredClone(log));
          tx.objectStore(STORE_METADATA).put({
            id: HISTORY_BASELINE_KEY,
            counts: backup.history_baseline || {}
          });
        }

        if (Array.isArray(backup.kanji_progress)) {
          const kanjiStore = tx.objectStore(STORE_KANJI_PROGRESS);
          kanjiStore.clear();
          for (const item of backup.kanji_progress) {
            if (item?.id) kanjiStore.put(structuredClone(item));
          }
        }

        if (Array.isArray(backup.grammar_progress)) {
          const grammarStore = tx.objectStore(STORE_GRAMMAR_PROGRESS);
          grammarStore.clear();
          for (const item of backup.grammar_progress) {
            if (item?.id) grammarStore.put(structuredClone(item));
          }
        }

        done(backup);
      };
    }
  );
}

export async function seedStarterOnce(cards) {
  validateCards(cards);
  return writeTransaction([STORE_CARDS, STORE_METADATA], (tx, done) => {
    const metadata = tx.objectStore(STORE_METADATA);
    const marker = metadata.get('starter-seeded-v1');
    marker.onsuccess = () => {
      if (marker.result) {
        done(0);
        return;
      }
      const store = tx.objectStore(STORE_CARDS);
      const existing = store.count();
      existing.onsuccess = () => {
        if (existing.result === 0) {
          for (const card of cards) store.put(structuredClone(card));
        }
        metadata.put({ id: 'starter-seeded-v1', completed_at: Date.now() });
        done(existing.result === 0 ? cards.length : 0);
      };
    };
  });
}

/**
 * Seeds a curated collection once per database (idempotent across tabs and upgrades).
 * Existing cards with matching IDs are never overwritten.
 */
export async function seedCollectionOnce(markerId, cards) {
  if (!markerId || typeof markerId !== 'string') throw new Error('Invalid seed marker.');
  validateCards(cards);
  if (!cards.length) return 0;

  return writeTransaction([STORE_CARDS, STORE_METADATA], (tx, done) => {
    const metadata = tx.objectStore(STORE_METADATA);
    const marker = metadata.get(markerId);
    marker.onsuccess = () => {
      if (marker.result) {
        done(0);
        return;
      }
      const store = tx.objectStore(STORE_CARDS);
      const existingReq = store.getAllKeys();
      existingReq.onsuccess = () => {
        const existingIds = new Set(existingReq.result || []);
        let inserted = 0;
        for (const card of cards) {
          if (!existingIds.has(card.id)) {
            store.put(structuredClone(card));
            inserted += 1;
          }
        }
        metadata.put({ id: markerId, completed_at: Date.now() });
        done(inserted);
      };
    };
  });
}
