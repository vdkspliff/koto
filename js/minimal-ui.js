import { cardState, selectionState } from './state.js';
import { getCardDeck, getCardFolder, escapeHTML, matchesDeckSelection, formatDeckSelectionLabel, generateUUID } from './utils.js';
import { isCardDue, isCardNew, createDefaultFSRSStats } from '../fsrs.js';
import { switchView, showToast } from './ui.js';
import { initSettingsTabs, initSectionTabs } from './tabs.js';
import { calculateStreak } from './dashboard.js';
import { getKanjiLabCounts } from './kanji-lab.js';
import * as db from '../db.js';

const DECK_PAGE_SIZE = 40;
const PRACTICE_PROGRESS_KEY = 'koto-practice-progress-v1';
const LAST_STUDIED_DECK_KEY = 'koto-last-studied-deck-v1';
let deckLimit = DECK_PAGE_SIZE;
let essentialsExpanded = false;
let shohoExpanded = false;

export function getLastStudiedDeck() {
  try {
    const raw = JSON.parse(localStorage.getItem(LAST_STUDIED_DECK_KEY) || 'null');
    if (raw && typeof raw === 'object' && typeof raw.deck === 'string' && raw.deck.trim()) {
      return {
        folder: typeof raw.folder === 'string' ? raw.folder : '',
        deck: raw.deck,
        timestamp: Number(raw.timestamp) || 0
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function recordLastStudiedDeck(folder = '', deck = '') {
  if (!deck) return;
  try {
    localStorage.setItem(LAST_STUDIED_DECK_KEY, JSON.stringify({
      folder: folder || '',
      deck,
      timestamp: Date.now()
    }));
  } catch {}
}

export function getPracticeProgressMap() {
  try {
    const raw = JSON.parse(localStorage.getItem(PRACTICE_PROGRESS_KEY) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

export function setCardPracticeStreak(cardId, streak) {
  if (!cardId) return;
  const map = getPracticeProgressMap();
  const clamped = Math.max(0, Math.min(3, Math.round(Number(streak) || 0)));
  if (clamped === 0) delete map[cardId];
  else map[cardId] = clamped;
  try { localStorage.setItem(PRACTICE_PROGRESS_KEY, JSON.stringify(map)); } catch {}
  if (typeof document !== 'undefined') {
    document.dispatchEvent(new CustomEvent('app:xp-changed', { detail: { delta: 0, label: 'practice' } }));
  }
}

function computeDeckCardStats(cards, progressMap) {
  const total = cards.length;
  const safeTotal = total || 1;
  let dueCount = 0;
  let masteredCount = 0;
  let srsLearningCount = 0;
  let practicingCount = 0;
  let unseenCount = 0;
  let lastReviewTs = 0;

  for (const c of cards) {
    const reviewTs = Number(c.fsrs_stats?.last_review) || 0;
    if (reviewTs > lastReviewTs) lastReviewTs = reviewTs;

    if (!isCardNew(c)) {
      if (isCardDue(c)) dueCount++;
      const bucket = classifyCardMastery(c);
      if (bucket === 'mastered') masteredCount++;
      else srsLearningCount++;
      continue;
    }

    const streak = Math.max(0, Math.min(3, Number(progressMap[c.id]) || 0));
    if (streak > 0) {
      practicingCount++;
    } else {
      unseenCount++;
    }
  }

  const learningCount = practicingCount + srsLearningCount;
  const startedCount = masteredCount + learningCount;
  const pctMastered = total ? Math.round((masteredCount / safeTotal) * 100) : 0;
  const pctLearning = total ? Math.round((learningCount / safeTotal) * 100) : 0;
  // Ensure visual segments never overflow 100% due to rounding
  const cappedPctLearning = Math.min(pctLearning, Math.max(0, 100 - pctMastered));
  const pctNew = Math.max(0, 100 - pctMastered - cappedPctLearning);

  return {
    total,
    dueCount,
    masteredCount,
    srsLearningCount,
    practicingCount,
    learningCount,
    newCount: unseenCount,
    startedCount,
    lastReviewTs,
    pctMastered,
    pctLearning: cappedPctLearning,
    pctNew
  };
}

function parseShohoLessonTitle(deckName) {
  const match = /^Lesson\s+(\d+)\s*[·:—–-]\s*(.+)$/i.exec(deckName || '');
  if (match) {
    return { num: match[1].padStart(2, '0'), title: match[2].trim() };
  }
  const numOnly = /^Lesson\s+(\d+)\b\s*(.*)$/i.exec(deckName || '');
  if (numOnly) {
    return { num: numOnly[1].padStart(2, '0'), title: numOnly[2].trim() || deckName };
  }
  return { num: '', title: deckName || '' };
}

function resolveActiveShohoLesson(shohoDecks, statsByKey) {
  if (!shohoDecks.length) return null;
  const last = getLastStudiedDeck();
  if (last && last.folder === 'Nihongo Shoho') {
    const matched = shohoDecks.find(g => g.deck === last.deck);
    if (matched) return matched;
  }

  // Fallback 1: lesson with most recent FSRS review timestamp
  let newest = null;
  let newestTs = 0;
  for (const g of shohoDecks) {
    const st = statsByKey.get(`${g.folder}\0${g.deck}`);
    if (st && st.lastReviewTs > newestTs) {
      newestTs = st.lastReviewTs;
      newest = g;
    }
  }
  if (newest) return newest;

  // Fallback 2: lesson with any started/practiced progress (prefer most progress, then latest chapter)
  let bestProgress = null;
  let bestCount = 0;
  for (const g of shohoDecks) {
    const st = statsByKey.get(`${g.folder}\0${g.deck}`);
    if (st && st.startedCount > 0 && st.startedCount >= bestCount) {
      bestCount = st.startedCount;
      bestProgress = g;
    }
  }
  if (bestProgress) return bestProgress;

  // Fallback 3: first lesson with due cards
  const withDue = shohoDecks.find(g => (statsByKey.get(`${g.folder}\0${g.deck}`)?.dueCount || 0) > 0);
  if (withDue) return withDue;

  return shohoDecks[0];
}

function renderProgressBarHTML(stats, { collapseWhenEmpty = false } = {}) {
  const isEmpty = stats.startedCount === 0;
  if (collapseWhenEmpty && isEmpty) {
    return '';
  }
  const title = `${stats.masteredCount} mastered · ${stats.learningCount} learning · ${stats.newCount} new`;
  return `
    <div class="practice-bar-container deck-single-bar ${isEmpty ? 'is-empty' : ''}" role="img" aria-label="${escapeHTML(title)}" title="${escapeHTML(title)}">
      ${stats.pctMastered > 0 ? `<div class="mastery-segment mastered" style="width:${stats.pctMastered}%;"></div>` : ''}
      ${stats.pctLearning > 0 ? `<div class="practice-segment" style="width:${stats.pctLearning}%;"></div>` : ''}
    </div>
  `;
}

function renderAnkiCountersHTML(stats, { compact = false } = {}) {
  const parts = [];
  if (stats.dueCount > 0) {
    parts.push(`<span class="deck-due deck-stat-pill is-due" title="${stats.dueCount} SRS ${stats.dueCount === 1 ? 'review' : 'reviews'} due today">${stats.dueCount} due</span>`);
  }
  if (stats.learningCount > 0) {
    parts.push(`<span class="deck-stat-pill is-learning" title="${stats.learningCount} ${stats.learningCount === 1 ? 'card' : 'cards'} in practice or SRS learning">${stats.learningCount} learning</span>`);
  }
  if (stats.newCount > 0) {
    parts.push(`<span class="deck-stat-pill is-new" title="${stats.newCount} untouched new ${stats.newCount === 1 ? 'card' : 'cards'}">${stats.newCount} new</span>`);
  }
  if (!compact && stats.masteredCount > 0) {
    parts.push(`<span class="deck-stat-pill is-mastered" title="${stats.masteredCount} mastered (SRS ≥ 21d)">${stats.masteredCount} mastered</span>`);
  }
  if (parts.length === 0) {
    parts.push(`<span class="deck-due deck-stat-pill is-mastered">Up to date</span>`);
  }
  return parts.join('');
}

export function getDailyNewCap() {
  const raw = parseInt(localStorage.getItem('app-new-cap') ?? '15', 10);
  return Number.isFinite(raw) && raw >= 0 ? raw : 15;
}

export function getIntroducedNewTodayCount() {
  const key = `app-new-introduced-${new Date().toISOString().slice(0, 10)}`;
  const raw = parseInt(localStorage.getItem(key) || '0', 10);
  return Number.isFinite(raw) && raw > 0 ? raw : 0;
}

export function recordNewCardIntroducedToday() {
  const key = `app-new-introduced-${new Date().toISOString().slice(0, 10)}`;
  const next = getIntroducedNewTodayCount() + 1;
  try { localStorage.setItem(key, String(next)); } catch {}
}

/**
 * Converts a selection key ("all", "folder:X", "deck:F / D", "deck:D")
 * into { folder, deck } args matching openExportModal(folder, deck).
 */
function parseSelectionToFolderDeck(selection = 'all') {
  if (!selection || selection === 'all') return { folder: undefined, deck: undefined };
  if (selection.startsWith('folder:')) return { folder: selection.slice(7), deck: 'all' };
  const raw = selection.startsWith('deck:') ? selection.slice(5) : selection;
  const parts = raw.split(' / ');
  if (parts.length > 1) return { folder: parts[0], deck: parts.slice(1).join(' / ') };
  return { folder: '', deck: raw };
}

/**
 * Classifies a card's mastery state accurately for deck progress bars.
 */
function classifyCardMastery(card) {
  if (isCardNew(card)) return 'new';
  const stats = card.fsrs_stats;
  if (stats && stats.state >= 2 && Number(stats.stability || 0) >= 21) return 'mastered';
  return 'learning';
}

/**
 * Collects unique deck display labels from active cards.
 */
function collectDeckLabels() {
  const decks = new Map();
  for (const card of cardState.allCards) {
    if (card.deleted) continue;
    const folder = getCardFolder(card);
    const deck = getCardDeck(card);
    const label = folder ? `${folder} / ${deck}` : deck;
    decks.set(`deck:${label}`, { label, folder, deck });
  }
  return [...decks.entries()].sort((a, b) => a[1].label.localeCompare(b[1].label));
}

function closeAllDropdowns() {
  document.querySelectorAll('.deck-overflow-menu, .hero-deck-dropdown').forEach(m => m.classList.add('hidden'));
  document.getElementById('btn-hero-deck-pill')?.setAttribute('aria-expanded', 'false');
}

/**
 * Updates the Center Stage Hero Card Stack on the Today view.
 */
export function updateMinimalHome() {
  const root = document.getElementById('subview-dashboard');
  if (!root) return;

  const currentSelection = selectionState.selectedDeck || 'all';
  const scopedCards = cardState.allCards.filter(card => !card.deleted && matchesDeckSelection(card, currentSelection));
  root.classList.toggle('has-no-cards', scopedCards.length === 0);

  const dueCards = scopedCards.filter(card => isCardDue(card) && !isCardNew(card));
  const newCards = scopedCards.filter(card => isCardNew(card));
  const reviewCount = dueCards.length;
  const newTotal = newCards.length;
  const dailyNewCap = getDailyNewCap();
  const remainingNewCap = dailyNewCap === 0 ? newTotal : Math.max(0, dailyNewCap - getIntroducedNewTodayCount());
  const newToday = Math.min(newTotal, remainingNewCap);
  const readyToday = reviewCount;

  // 1. Focal Metric (Due reviews vs. calm daily new-card cue)
  const numEl = document.getElementById('hero-due-large-num');
  if (numEl) {
    numEl.textContent = String(readyToday);
    numEl.classList.toggle('is-complete', readyToday === 0);
  }

  const labelEl = document.getElementById('hero-due-status-title');
  if (labelEl) {
    labelEl.textContent = readyToday === 0
      ? (newToday > 0 ? 'reviews done' : "You're all caught up")
      : (readyToday === 1 ? 'review due' : 'reviews due');
  }

  // 2. Breakdown Line — split Due Reviews vs. Capped Daily New
  const estMinutes = Math.max(1, Math.round((readyToday + newToday) * 0.15));
  const breakdownEl = document.getElementById('today-breakdown-line');
  if (breakdownEl) {
    if (readyToday === 0 && newToday === 0) {
      breakdownEl.textContent = newTotal > 0
        ? `Daily new limit reached (${newTotal} queued in Library)`
        : 'All scheduled reviews completed for today';
    } else {
      const capNote = dailyNewCap > 0 && newTotal > newToday ? ` (of ${newTotal})` : '';
      breakdownEl.textContent = `${reviewCount} due review · ${newToday} new today${capNote} · ~${estMinutes} min`;
    }
  }

  // Update Kanji Lab compact daily summary row on Today
  const kanjiCountsEl = document.getElementById('today-kanji-counts');
  if (kanjiCountsEl) {
    try {
      const kc = getKanjiLabCounts();
      kanjiCountsEl.textContent = `${kc.lessons} ${kc.lessons === 1 ? 'lesson' : 'lessons'} · ${kc.reviews} ${kc.reviews === 1 ? 'review' : 'reviews'}`;
    } catch {
      kanjiCountsEl.textContent = 'Radical-gated kanji track';
    }
  }

  // 3. Primary Start Button
  const startBtn = document.getElementById('btn-start-review');
  if (startBtn) {
    startBtn.classList.toggle('hidden', readyToday === 0);
  }

  // 4. Secondary Action (Practice)
  const practiceBtn = document.getElementById('btn-force-review');
  if (practiceBtn) {
    const slot = document.getElementById(readyToday ? 'practice-secondary-slot' : 'today-primary-actions');
    if (slot && practiceBtn.parentElement !== slot) slot.append(practiceBtn);
    practiceBtn.classList.toggle('btn-primary', readyToday === 0);
    practiceBtn.classList.toggle('btn-text-quiet', readyToday > 0);
    practiceBtn.textContent = readyToday === 0
      ? (newToday > 0 ? `Learn ${newToday} new cards` : 'Practice a little now')
      : 'Practice without affecting schedule';
  }

  // 5. Deck Switcher Pill Label
  const pillLabel = document.getElementById('hero-deck-pill-label');
  if (pillLabel) {
    pillLabel.textContent = formatDeckSelectionLabel(currentSelection, 24);
  }

  // 6. Calm Footer Strip (Reviewed Today · Daily Streak · Total Library)
  const todayReviewedEl = document.getElementById('today-reviewed-count');
  const streakEl = document.getElementById('today-streak-count');
  const totalLibraryEl = document.getElementById('today-total-library');

  if (typeof db.getReviewHistory === 'function') {
    db.getReviewHistory().then(history => {
      const todayKey = new Date().toISOString().slice(0, 10);
      const reviewedToday = (history && history[todayKey]) || 0;
      const streakDays = calculateStreak(history || {});
      if (todayReviewedEl) todayReviewedEl.textContent = String(reviewedToday);
      if (streakEl) streakEl.textContent = `${streakDays} ${streakDays === 1 ? 'day' : 'days'}`;
    }).catch(() => { });
  }

  const totalCards = cardState.allCards.filter(c => !c.deleted).length;
  if (totalLibraryEl) totalLibraryEl.textContent = String(totalCards);

  // 7. Sync Native Select & Custom Dropdown Menu
  const select = document.getElementById('today-deck-select');
  if (select) {
    const deckEntries = collectDeckLabels();
    const choices = [['all', 'All Decks'], ...deckEntries.map(([key, info]) => [key, info.label])];
    if (!choices.some(([value]) => value === currentSelection)) {
      choices.push([currentSelection, currentSelection.replace(/^(deck|folder):/, '')]);
    }
    select.replaceChildren();
    for (const [value, name] of choices) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = name;
      select.append(option);
    }
    select.value = currentSelection;
    renderHeroDeckDropdown(choices, currentSelection);
  }
}

/**
 * Renders custom dropdown items for the Today deck switcher.
 */
function renderHeroDeckDropdown(choices, currentSelection) {
  const dropdown = document.getElementById('hero-deck-dropdown-menu');
  if (!dropdown) return;

  dropdown.replaceChildren();

  const dueCounts = new Map();
  let totalDue = 0;
  for (const c of cardState.allCards) {
    if (c.deleted || !isCardDue(c) || isCardNew(c)) continue;
    totalDue++;
    const folder = getCardFolder(c);
    const deck = getCardDeck(c);
    const key = `deck:${folder ? `${folder} / ${deck}` : deck}`;
    dueCounts.set(key, (dueCounts.get(key) || 0) + 1);
  }

  for (const [value, name] of choices) {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'dropdown-deck-item';
    if (value === currentSelection) item.classList.add('active');

    const count = value === 'all' ? totalDue : (dueCounts.get(value) || 0);
    item.innerHTML = `<span>${escapeHTML(name)}</span><span class="count-tag">${count} due</span>`;
    item.addEventListener('click', async () => {
      const { setActiveDeckSelection } = await import('./dashboard.js');
      setActiveDeckSelection(value);
      closeAllDropdowns();
    });
    dropdown.appendChild(item);
  }
}

/**
 * Opens a clean Practice vs Review chooser before starting a deck session.
 */
function openDeckModeModal(group, stats) {
  document.getElementById('koto-deck-mode-modal')?.remove();
  const due = group.cards.filter(c => isCardDue(c) && !isCardNew(c));
  const practicePool = group.cards.filter(c => isCardNew(c));
  const effectivePracticePool = practicePool.length ? practicePool : group.cards;
  const practiceCount = stats ? (stats.newCount + stats.practicingCount) : practicePool.length;
  const dueCount = stats ? stats.dueCount : due.length;

  const overlay = document.createElement('div');
  overlay.id = 'koto-deck-mode-modal';
  overlay.className = 'modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.innerHTML = `
    <div class="modal-content" style="max-width:420px;">
      <div class="modal-head" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;font-size:18px;">${escapeHTML(group.deck)}</h3>
        <button type="button" class="btn-icon-overflow" id="btn-dmm-close" aria-label="Close">×</button>
      </div>
      <p style="margin:0 0 14px;font-size:13.5px;color:var(--text-secondary);">Choose how you want to study this deck:</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button type="button" class="btn btn-primary" id="btn-dmm-practice" style="justify-content:space-between;width:100%;padding:12px 14px;display:flex;align-items:center;text-align:left;">
          <span><strong>Practice</strong><br><small style="opacity:0.85;font-weight:400;">Drill new cards · 3 in a row graduates to SRS</small></span>
          <span>${practiceCount || group.cards.length}</span>
        </button>
        <button type="button" class="btn btn-secondary" id="btn-dmm-review" ${dueCount === 0 ? 'disabled' : ''} style="justify-content:space-between;width:100%;padding:12px 14px;display:flex;align-items:center;text-align:left;">
          <span><strong>Review</strong><br><small style="opacity:0.75;font-weight:400;">Scheduled SRS reviews due today</small></span>
          <span>${dueCount} due</span>
        </button>
      </div>
    </div>
  `;

  const close = () => overlay.remove();
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.querySelector('#btn-dmm-close')?.addEventListener('click', close);
  overlay.querySelector('#btn-dmm-practice')?.addEventListener('click', async () => {
    close();
    recordLastStudiedDeck(group.folder, group.deck);
    const { startStudySession } = await import('./study.js');
    switchView('view-review');
    // Practice mode: force=true (3 in a row), recordFSRS=false until card hits 3/3 graduation
    startStudySession(true, effectivePracticePool, group.deck, false);
  });
  overlay.querySelector('#btn-dmm-review')?.addEventListener('click', async () => {
    if (!due.length) return;
    close();
    recordLastStudiedDeck(group.folder, group.deck);
    const { startStudySession } = await import('./study.js');
    switchView('view-review');
    startStudySession(false, due, group.deck, true);
  });

  document.body.appendChild(overlay);
}

/**
 * Renders clean Deck Cards in the Library view.
 */
export function renderSimpleDecks() {
  const list = document.getElementById('simple-deck-list');
  if (!list) return;

  const grouped = new Map();
  for (const card of cardState.allCards) {
    if (card.deleted) continue;
    const folder = getCardFolder(card);
    const deck = getCardDeck(card);
    const key = `${folder}\0${deck}`;
    if (!grouped.has(key)) grouped.set(key, { folder, deck, cards: [] });
    grouped.get(key).cards.push(card);
  }

  list.replaceChildren();
  const query = document.getElementById('simple-deck-search')?.value.trim().toLocaleLowerCase() || '';
  const decks = [...grouped.values()]
    .filter(group => `${group.folder} ${group.deck}`.toLocaleLowerCase().includes(query))
    .sort((a, b) => a.deck.localeCompare(b.deck) || a.folder.localeCompare(b.folder));

  const count = document.getElementById('simple-deck-count');
  if (count) count.textContent = `${decks.length} ${decks.length === 1 ? 'deck' : 'decks'}${query ? ' found' : ''}`;

  const more = document.getElementById('simple-deck-more');
  more?.classList.toggle('hidden', decks.length <= deckLimit);

  const status = document.getElementById('simple-deck-page-status');
  if (status) status.textContent = decks.length > DECK_PAGE_SIZE ? `Showing ${Math.min(deckLimit, decks.length)} of ${decks.length} decks` : '';

  let totalDueInLibrary = 0;
  const practiceProgressMap = getPracticeProgressMap();
  const statsByKey = new Map();
  for (const group of decks) {
    const stats = computeDeckCardStats(group.cards, practiceProgressMap);
    statsByKey.set(`${group.folder}\0${group.deck}`, stats);
    totalDueInLibrary += stats.dueCount;
  }

  const attachDeckActions = (el, group, selectionKey, stats) => {
    const openStudy = () => openDeckModeModal(group, stats);

    el.addEventListener('click', e => {
      if (e.target.closest('.deck-menu-anchor, .deck-overflow-menu, .continue-study-btn')) return;
      openStudy();
    });
    el.addEventListener('keydown', e => {
      if (e.target !== el) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openStudy();
      }
    });

    const menuBtn = el.querySelector('.deck-row-menu-btn');
    const menuDropdown = el.querySelector('.deck-overflow-menu');
    menuBtn?.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = menuDropdown?.classList.contains('hidden');
      closeAllDropdowns();
      if (willOpen) menuDropdown?.classList.remove('hidden');
    });

    el.querySelector('.deck-action-browse')?.addEventListener('click', async e => {
      e.stopPropagation();
      closeAllDropdowns();
      const { setBrowserDeckSelection } = await import('./browser.js');
      const { switchDecksTab } = await import('./explorer.js');
      setBrowserDeckSelection(selectionKey);
      switchDecksTab('tab-browser');
    });

    el.querySelector('.deck-action-add')?.addEventListener('click', e => {
      e.stopPropagation();
      closeAllDropdowns();
      openAddCardModal(selectionKey);
    });

    el.querySelector('.deck-action-export')?.addEventListener('click', async e => {
      e.stopPropagation();
      closeAllDropdowns();
      const { openExportModal } = await import('./explorer-actions.js');
      openExportModal(group.folder, group.deck);
    });

    el.querySelector('.deck-action-rename')?.addEventListener('click', async e => {
      e.stopPropagation();
      closeAllDropdowns();
      const { promptRenameDeck } = await import('./explorer-actions.js');
      promptRenameDeck(group.folder, group.deck);
    });

    el.querySelector('.deck-action-delete')?.addEventListener('click', async e => {
      e.stopPropagation();
      closeAllDropdowns();
      const { promptDeleteDeck } = await import('./explorer-actions.js');
      promptDeleteDeck(group.folder, group.deck, group.cards.length);
    });
  };

  const renderOverflowMenuHTML = () => `
    <div class="deck-menu-anchor">
      <button type="button" class="btn-icon-overflow deck-row-menu-btn" title="Deck options" aria-label="Deck options">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
          <circle cx="5" cy="12" r="2"></circle>
          <circle cx="12" cy="12" r="2"></circle>
          <circle cx="19" cy="12" r="2"></circle>
        </svg>
      </button>
      <div class="deck-overflow-menu hidden" role="menu">
        <button type="button" class="menu-action-item deck-action-browse" role="menuitem">Browse cards</button>
        <button type="button" class="menu-action-item deck-action-add" role="menuitem">Add Cards</button>
        <button type="button" class="menu-action-item deck-action-export" role="menuitem">Export Deck</button>
        <button type="button" class="menu-action-item deck-action-rename" role="menuitem">Rename</button>
        <button type="button" class="menu-action-item danger deck-action-delete" role="menuitem">Delete</button>
      </div>
    </div>
  `;

  const createDeckCardEl = (group) => {
    const stats = statsByKey.get(`${group.folder}\0${group.deck}`);
    const selectionKey = `deck:${group.folder ? `${group.folder} / ` : ''}${group.deck}`;
    const isStandaloneKanji = /JLPT N5 Kanji/i.test(group.deck);
    const isStarted = stats.startedCount > 0;
    const isMasteredAll = stats.total > 0 && stats.masteredCount === stats.total;
    const stateClass = stats.dueCount > 0
      ? 'is-due'
      : (isMasteredAll ? 'is-complete' : (isStarted ? 'is-in-progress' : 'is-untouched'));

    const cardEl = document.createElement('article');
    cardEl.className = `simple-deck-row ${stateClass}`;
    cardEl.setAttribute('role', 'button');
    cardEl.setAttribute('tabindex', '0');
    cardEl.setAttribute('aria-label', `Study ${group.deck}`);
    cardEl.innerHTML = `
      <div class="deck-card-top">
        <div class="deck-card-info">
          <strong class="deck-card-title">${escapeHTML(group.deck)}${isStandaloneKanji ? ' <span class="deck-origin-pill" title="Standalone card deck — separate from the radical-gated Kanji Lab track">Standalone</span>' : ''}</strong>
          <span class="deck-card-meta">${group.folder ? escapeHTML(group.folder) + ' · ' : ''}${stats.total} ${stats.total === 1 ? 'card' : 'cards'}${isStarted ? ` · ${stats.startedCount}/${stats.total} started` : ''}</span>
        </div>
        ${renderOverflowMenuHTML()}
      </div>
      ${isStarted ? `<div class="deck-progress-stack">${renderProgressBarHTML(stats)}</div>` : ''}
      <div class="deck-card-bottom">
        <div class="deck-counters-row">${renderAnkiCountersHTML(stats)}</div>
      </div>
    `;

    attachDeckActions(cardEl, group, selectionKey, stats);
    return cardEl;
  };

  const createShohoLessonRowEl = (group, isActive) => {
    const stats = statsByKey.get(`${group.folder}\0${group.deck}`);
    const selectionKey = `deck:${group.folder} / ${group.deck}`;
    const parsed = parseShohoLessonTitle(group.deck);
    const isStarted = stats.startedCount > 0;
    const isMasteredAll = stats.total > 0 && stats.masteredCount === stats.total;
    const stateClass = isActive
      ? 'is-active-lesson'
      : (stats.dueCount > 0 ? 'is-due' : (isMasteredAll ? 'is-complete' : (isStarted ? 'is-in-progress' : 'is-untouched')));

    const rowEl = document.createElement('article');
    rowEl.className = `simple-deck-row shoho-lesson-row ${stateClass}`;
    rowEl.setAttribute('role', 'button');
    rowEl.setAttribute('tabindex', '0');
    rowEl.setAttribute('aria-label', `Study ${group.deck}`);
    rowEl.innerHTML = `
      <div class="lesson-row-title-col">
        ${parsed.num ? `<span class="lesson-row-num">${escapeHTML(parsed.num)}</span>` : ''}
        <span class="lesson-row-name">${escapeHTML(parsed.title)}</span>
        ${isActive ? `<span class="lesson-active-badge">Active</span>` : ''}
      </div>
      <div class="lesson-row-bar-col">
        ${renderProgressBarHTML(stats, { collapseWhenEmpty: true })}
      </div>
      <div class="lesson-row-count-col">${isStarted ? `${stats.startedCount}/${stats.total}` : `${stats.total} cards`}</div>
      <div class="lesson-row-counters-col">${renderAnkiCountersHTML(stats, { compact: true })}</div>
      <div class="lesson-row-menu-col">${renderOverflowMenuHTML()}</div>
    `;

    attachDeckActions(rowEl, group, selectionKey, stats);
    return rowEl;
  };

  // Group Essentials and Nihongo Shoho into collapsible folders (Essentials above Nihongo Shoho)
  const essentialsDecks = [];
  const shohoDecks = [];
  const otherDecks = [];
  for (const group of decks) {
    if (group.folder === 'Essentials') essentialsDecks.push(group);
    else if (group.folder === 'Nihongo Shoho') shohoDecks.push(group);
    else otherDecks.push(group);
  }
  const essentialsOrder = ['Ko-So-A-Do', 'Days of the Week', 'Casual & Polite Greetings', 'Essential Counters'];
  essentialsDecks.sort((a, b) => {
    const ia = essentialsOrder.findIndex(k => a.deck.startsWith(k));
    const ib = essentialsOrder.findIndex(k => b.deck.startsWith(k));
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.deck.localeCompare(b.deck);
  });
  shohoDecks.sort((a, b) => a.deck.localeCompare(b.deck, undefined, { numeric: true }));

  const activeShohoLesson = shohoDecks.length > 0 ? resolveActiveShohoLesson(shohoDecks, statsByKey) : null;

  // Pin "Continue Studying" highlight banner at the top when browsing (not searching)
  if (!query && activeShohoLesson) {
    const activeStats = statsByKey.get(`${activeShohoLesson.folder}\0${activeShohoLesson.deck}`);
    const hasProgress = activeStats.startedCount > 0 || activeStats.dueCount > 0;
    const parsed = parseShohoLessonTitle(activeShohoLesson.deck);
    const eyebrow = hasProgress ? 'Continue studying' : 'Start here';

    const banner = document.createElement('section');
    banner.className = 'continue-studying-card';
    banner.innerHTML = `
      <div class="continue-studying-main">
        <div class="continue-studying-eyebrow">
          <span>${eyebrow}</span>
          <span class="continue-studying-dot">·</span>
          <span>Nihongo Shoho</span>
        </div>
        <h3 class="continue-studying-title">${parsed.num ? `<span class="lesson-row-num is-banner">${escapeHTML(parsed.num)}</span>` : ''}${escapeHTML(parsed.title)}</h3>
        <div class="continue-studying-progress">
          ${renderProgressBarHTML(activeStats)}
          <span class="continue-studying-ratio">${activeStats.startedCount}/${activeStats.total} started</span>
        </div>
        <div class="deck-counters-row">${renderAnkiCountersHTML(activeStats)}</div>
      </div>
      <div class="continue-studying-action">
        <button type="button" class="btn btn-primary continue-study-btn">Study</button>
      </div>
    `;

    banner.querySelector('.continue-study-btn')?.addEventListener('click', () => {
      openDeckModeModal(activeShohoLesson, activeStats);
    });
    banner.addEventListener('click', e => {
      if (e.target.closest('.continue-study-btn')) return;
      openDeckModeModal(activeShohoLesson, activeStats);
    });
    list.append(banner);
  }

  for (const group of otherDecks.slice(0, deckLimit)) {
    list.append(createDeckCardEl(group));
  }

  if (essentialsDecks.length > 0) {
    const essCards = essentialsDecks.flatMap(g => g.cards);
    const essStats = computeDeckCardStats(essCards, practiceProgressMap);
    const isOpen = essentialsExpanded || Boolean(query);

    const essWrap = document.createElement('section');
    essWrap.className = `library-folder-group is-essentials ${isOpen ? 'is-open' : ''}`;
    essWrap.innerHTML = `
      <button type="button" class="library-folder-toggle" aria-expanded="${isOpen}">
        <span class="library-folder-left">
          <span class="library-folder-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
          <span>
            <strong>Essentials</strong>
            <small>${essentialsDecks.length} ${essentialsDecks.length === 1 ? 'deck' : 'decks'} · ${essStats.total} cards · Quick closed-set &amp; contrast drills</small>
          </span>
        </span>
        <span class="library-folder-right">
          <span class="deck-counters-row">${renderAnkiCountersHTML(essStats, { compact: true })}</span>
          <span class="library-folder-chevron" aria-hidden="true">${isOpen ? '▾' : '▸'}</span>
        </span>
      </button>
      <div class="library-folder-list ${isOpen ? '' : 'hidden'}"></div>
    `;
    const essList = essWrap.querySelector('.library-folder-list');
    for (const g of essentialsDecks) {
      const stats = statsByKey.get(`${g.folder}\0${g.deck}`);
      const selectionKey = `deck:${g.folder} / ${g.deck}`;
      const isStarted = stats.startedCount > 0;
      const isMasteredAll = stats.total > 0 && stats.masteredCount === stats.total;
      const stateClass = stats.dueCount > 0
        ? 'is-due'
        : (isMasteredAll ? 'is-complete' : (isStarted ? 'is-in-progress' : 'is-untouched'));

      const rowEl = document.createElement('article');
      rowEl.className = `simple-deck-row shoho-lesson-row essentials-deck-row ${stateClass}`;
      rowEl.setAttribute('role', 'button');
      rowEl.setAttribute('tabindex', '0');
      rowEl.setAttribute('aria-label', `Study ${g.deck}`);
      rowEl.innerHTML = `
        <div class="lesson-row-title-col">
          <span class="lesson-row-name">${escapeHTML(g.deck)}</span>
        </div>
        <div class="lesson-row-bar-col">
          ${renderProgressBarHTML(stats, { collapseWhenEmpty: true })}
        </div>
        <div class="lesson-row-count-col">${isStarted ? `${stats.startedCount}/${stats.total}` : `${stats.total} cards`}</div>
        <div class="lesson-row-counters-col">${renderAnkiCountersHTML(stats, { compact: true })}</div>
        <div class="lesson-row-menu-col">${renderOverflowMenuHTML()}</div>
      `;
      attachDeckActions(rowEl, g, selectionKey, stats);
      essList.append(rowEl);
    }
    essWrap.querySelector('.library-folder-toggle')?.addEventListener('click', () => {
      essentialsExpanded = !essentialsExpanded;
      renderSimpleDecks();
    });
    list.append(essWrap);
  }

  if (shohoDecks.length > 0) {
    const shohoCards = shohoDecks.flatMap(g => g.cards);
    const shohoStats = computeDeckCardStats(shohoCards, practiceProgressMap);
    const isOpen = shohoExpanded || Boolean(query);
    const activeLessonLabel = activeShohoLesson
      ? (parseShohoLessonTitle(activeShohoLesson.deck).num
          ? `Lesson ${parseShohoLessonTitle(activeShohoLesson.deck).num}`
          : activeShohoLesson.deck)
      : '';

    const folderWrap = document.createElement('section');
    folderWrap.className = `library-folder-group ${isOpen ? 'is-open' : ''}`;
    folderWrap.innerHTML = `
      <button type="button" class="library-folder-toggle" aria-expanded="${isOpen}">
        <span class="library-folder-left">
          <span class="library-folder-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg></span>
          <span>
            <strong>Nihongo Shoho</strong>
            <small>${shohoDecks.length} ${shohoDecks.length === 1 ? 'lesson' : 'lessons'} · ${shohoStats.total} cards${activeLessonLabel ? ` · Active: ${escapeHTML(activeLessonLabel)}` : ''}</small>
          </span>
        </span>
        <span class="library-folder-right">
          <span class="deck-counters-row">${renderAnkiCountersHTML(shohoStats, { compact: true })}</span>
          <span class="library-folder-chevron" aria-hidden="true">${isOpen ? '▾' : '▸'}</span>
        </span>
      </button>
      <div class="library-folder-bar">
        ${renderProgressBarHTML(shohoStats)}
        <div class="srs-legend" aria-label="Card status legend">
          <span><i class="legend-dot is-new"></i>New (untouched)</span>
          <span><i class="legend-dot is-learning"></i>Learning (practice / young SRS)</span>
          <span><i class="legend-dot is-mastered"></i>Mastered (≥21d)</span>
          <span><i class="legend-dot is-due"></i>Due today</span>
        </div>
      </div>
      <div class="library-folder-list ${isOpen ? '' : 'hidden'}"></div>
    `;
    const listWrap = folderWrap.querySelector('.library-folder-list');
    for (const g of shohoDecks) {
      const isActive = activeShohoLesson && g.deck === activeShohoLesson.deck;
      listWrap.append(createShohoLessonRowEl(g, isActive));
    }
    folderWrap.querySelector('.library-folder-toggle')?.addEventListener('click', () => {
      shohoExpanded = !shohoExpanded;
      renderSimpleDecks();
    });
    list.append(folderWrap);
  }

  const totalDueEl = document.getElementById('library-total-due-count');
  if (totalDueEl) totalDueEl.textContent = String(totalDueInLibrary);

  const studyAllBtn = document.getElementById('btn-library-study-all');
  if (studyAllBtn) {
    const hasDue = totalDueInLibrary > 0;
    studyAllBtn.disabled = !hasDue;
    studyAllBtn.classList.toggle('btn-primary', hasDue);
    studyAllBtn.classList.toggle('btn-secondary', !hasDue);
    studyAllBtn.title = hasDue
      ? `Study ${totalDueInLibrary} due SRS ${totalDueInLibrary === 1 ? 'review' : 'reviews'}`
      : 'No SRS reviews due right now — select a deck below to practice new cards';
  }

  if (!decks.length) {
    list.innerHTML = query
      ? '<div class="simple-list-empty"><h3>No matching decks.</h3><p>Try another deck or folder name.</p></div>'
      : '<div class="simple-list-empty"><h3>A home for your knowledge</h3><p>Add your first card to create a deck.</p><button type="button" class="btn btn-primary" data-open-add>Add a card</button></div>';
  }
}

/**
 * Populates the destination selector inside the Add Cards modal.
 */
function populateModalImportDestinations() {
  const select = document.getElementById('modal-import-dest-select');
  if (!select) return;
  const entries = collectDeckLabels();
  select.replaceChildren();
  const def = document.createElement('option');
  def.value = 'Default';
  def.textContent = 'Default Deck';
  select.append(def);
  for (const [, info] of entries) {
    if (info.label === 'Default') continue;
    const opt = document.createElement('option');
    opt.value = info.label;
    opt.textContent = info.label;
    select.append(opt);
  }
}

/**
 * Opens the Unified Add & Import modal.
 */
export function openAddCardModal(defaultDeck = 'Default') {
  const modal = document.getElementById('add-cards-modal');
  if (!modal) return;

  populateModalImportDestinations();

  const deckInput = document.getElementById('modal-quick-deck');
  if (deckInput) deckInput.value = defaultDeck.replace(/^deck:/, '');

  modal.classList.remove('hidden');
  document.getElementById('modal-quick-front')?.focus();
}

function closeAddCardModal() {
  document.getElementById('add-cards-modal')?.classList.add('hidden');
}

/**
 * Initializes segmented controls in Preferences with the real HTML data attributes
 * and syncs their initial active state from localStorage.
 */
function initPreferencesSegmentedControls() {
  const capSelect = document.getElementById('settings-review-cap');
  const capButtons = [...document.querySelectorAll('#segmented-review-cap .segmented-btn')];
  const savedCap = localStorage.getItem('app-review-cap') ?? '10';

  const syncCapButtons = value => {
    const matched = capButtons.some(btn => btn.getAttribute('data-cap') === value);
    capButtons.forEach(btn => {
      const cap = btn.getAttribute('data-cap');
      btn.classList.toggle('active', matched ? cap === value : cap === 'custom');
    });
  };
  syncCapButtons(savedCap);

  capButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-cap');
      if (!val || val === 'custom') {
        capSelect?.classList.remove('sr-only');
        capSelect?.focus();
        syncCapButtons('custom');
        return;
      }
      capSelect?.classList.add('sr-only');
      syncCapButtons(val);
      if (capSelect) {
        capSelect.value = val;
        capSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
  });

  capSelect?.addEventListener('change', () => syncCapButtons(capSelect.value));

  // Daily New Card Cap segmented buttons
  const newCapSelect = document.getElementById('settings-new-cap');
  const newCapButtons = [...document.querySelectorAll('#segmented-new-cap .segmented-btn')];
  const savedNewCap = localStorage.getItem('app-new-cap') ?? '15';
  if (newCapSelect) newCapSelect.value = savedNewCap;

  const retentionSlider = document.getElementById('settings-target-retention');
  const workloadPreview = document.getElementById('retention-workload-preview');
  const updateWorkloadPreview = () => {
    if (!workloadPreview) return;
    const rawCap = parseInt(localStorage.getItem('app-new-cap') ?? '15', 10);
    const dailyNew = Number.isFinite(rawCap) && rawCap >= 0 ? rawCap : 15;
    const retentionPct = retentionSlider ? parseInt(retentionSlider.value, 10) : 90;
    const r = Math.min(0.97, Math.max(0.7, (Number.isFinite(retentionPct) ? retentionPct : 90) / 100));

    if (dailyNew === 0) {
      const unseenCount = cardState.allCards.filter(c => !c.deleted && isCardNew(c)).length;
      workloadPreview.textContent = unseenCount > 0 ? `Uncapped (${unseenCount} new queued)` : 'Uncapped';
      return;
    }

    // Relative steady-state workload scales with ln(0.9)/ln(r) (~1.0x at 90%, ~2.05x at 95%)
    const retentionMult = Math.min(4, Math.max(0.35, Math.log(0.9) / Math.log(r)));
    const steadyDailyCards = dailyNew + dailyNew * 6 * retentionMult;
    const minEst = Math.max(2, Math.round(steadyDailyCards * 0.1));
    workloadPreview.textContent = `~${minEst} min/day at steady state`;
  };

  const syncNewCapButtons = value => {
    newCapButtons.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-new-cap') === value));
  };
  syncNewCapButtons(savedNewCap);

  newCapButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-new-cap');
      if (val === null) return;
      localStorage.setItem('app-new-cap', val);
      if (newCapSelect) newCapSelect.value = val;
      syncNewCapButtons(val);
      updateMinimalHome();
      updateWorkloadPreview();
      if (document.getElementById('view-analytics')?.classList.contains('active')) {
        import('./analytics-ui.js').then(m => m.renderStudyForecast(cardState.allCards)).catch(() => {});
      }
      showToast(val === '0' ? 'Daily new cards: Unlimited' : `Daily new cards: ${val}/day`, 'info');
    });
  });

  // Compact Kanji Lab summary row on Today
  document.getElementById('btn-today-kanji-summary')?.addEventListener('click', () => {
    switchView('view-kanji');
  });

  const sizeButtons = [...document.querySelectorAll('#segmented-font-size .segmented-btn')];
  const savedSize = localStorage.getItem('app-card-size') || 'comfortable';
  document.documentElement.setAttribute('data-card-size', savedSize);

  const syncSizeButtons = size => {
    sizeButtons.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-size') === size));
  };
  syncSizeButtons(savedSize);

  sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const size = btn.getAttribute('data-size');
      if (!size) return;
      document.documentElement.setAttribute('data-card-size', size);
      localStorage.setItem('app-card-size', size);
      syncSizeButtons(size);
    });
  });

  if (retentionSlider && workloadPreview) {
    retentionSlider.addEventListener('input', updateWorkloadPreview);
    document.addEventListener('app:view-changed', event => {
      if (event.detail?.viewId === 'view-settings') updateWorkloadPreview();
    });
    updateWorkloadPreview();
  }
}

/**
 * Initializes the Modern Editorial UI listeners and controls.
 */
export function initMinimalUI() {
  initSettingsTabs();
  initSectionTabs();
  initPreferencesSegmentedControls();

  // Close dropdowns on outside click
  document.addEventListener('click', e => {
    if (!e.target.closest('.deck-pill-wrapper') && !e.target.closest('.deck-menu-anchor') && !e.target.closest('.library-btn-dropdown-wrap')) {
      closeAllDropdowns();
    }
  });

  // Hero Deck Switcher Pill Toggle
  const deckPillBtn = document.getElementById('btn-hero-deck-pill');
  const deckDropdown = document.getElementById('hero-deck-dropdown-menu');
  deckPillBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const isExpanded = !deckDropdown?.classList.contains('hidden');
    deckDropdown?.classList.toggle('hidden');
    deckPillBtn.setAttribute('aria-expanded', String(!isExpanded));
    document.getElementById('hero-deck-overflow-dropdown')?.classList.add('hidden');
  });

  // Hero Deck Overflow Button Toggle
  const deckOverflowBtn = document.getElementById('btn-hero-deck-overflow');
  const deckOverflowDropdown = document.getElementById('hero-deck-overflow-dropdown');
  deckOverflowBtn?.addEventListener('click', e => {
    e.stopPropagation();
    deckOverflowDropdown?.classList.toggle('hidden');
    deckDropdown?.classList.add('hidden');
  });

  // Hero Overflow: Export Deck
  document.getElementById('menu-action-download-deck')?.addEventListener('click', async () => {
    closeAllDropdowns();
    const { openExportModal } = await import('./explorer-actions.js');
    const { folder, deck } = parseSelectionToFolderDeck(selectionState.selectedDeck || 'all');
    openExportModal(folder, deck);
  });

  // Hero Overflow: Reset Progress
  document.getElementById('menu-action-reset-deck')?.addEventListener('click', async () => {
    closeAllDropdowns();
    const { promptResetCurrentSelectionFSRS } = await import('./dashboard.js');
    promptResetCurrentSelectionFSRS();
  });

  // Keyboard shortcuts: Space starts review on Today, Cmd/Ctrl+K or / focuses deck search, Esc closes add modal
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const modeModal = document.getElementById('koto-deck-mode-modal');
      if (modeModal) {
        modeModal.remove();
        return;
      }
      const addModal = document.getElementById('add-cards-modal');
      if (addModal && !addModal.classList.contains('hidden')) {
        closeAddCardModal();
        return;
      }
      closeAllDropdowns();
    }
    if (e.code === 'Space' && !e.target.matches('input, textarea, select, button, [contenteditable="true"]')) {
      const todayView = document.getElementById('view-review');
      const studyView = document.getElementById('subview-study');
      const anyModalOpen = Boolean(document.querySelector('.modal-overlay:not(.hidden)'));
      if (!anyModalOpen && todayView?.classList.contains('active') && !studyView?.classList.contains('active')) {
        e.preventDefault();
        document.getElementById('btn-start-review')?.click();
      }
    }
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !e.target.matches('input, textarea, select, [contenteditable="true"]'))) {
      const search = document.getElementById('simple-deck-search');
      if (search) {
        e.preventDefault();
        switchView('view-decks');
        search.focus();
      }
    }
  });

  // Search input debouncer
  let searchTimer;
  document.getElementById('simple-deck-search')?.addEventListener('input', () => {
    clearTimeout(searchTimer);
    deckLimit = DECK_PAGE_SIZE;
    searchTimer = setTimeout(renderSimpleDecks, 120);
  });

  document.getElementById('simple-deck-more')?.addEventListener('click', () => {
    deckLimit += DECK_PAGE_SIZE;
    renderSimpleDecks();
  });

  // Native select change handler
  document.getElementById('today-deck-select')?.addEventListener('change', async event => {
    const value = event.target.value;
    const { setActiveDeckSelection } = await import('./dashboard.js');
    setActiveDeckSelection(value);
  });

  // Library: Study Due Button (strictly due SRS reviews — disabled when 0 due)
  document.getElementById('btn-library-study-all')?.addEventListener('click', async () => {
    const allActive = cardState.allCards.filter(c => !c.deleted);
    const dueCards = allActive.filter(c => isCardDue(c) && !isCardNew(c));
    if (!dueCards.length) {
      showToast('No SRS reviews due right now. Pick a lesson to practice new cards.', 'info');
      return;
    }
    const { startStudySession } = await import('./study.js');
    switchView('view-review');
    startStudySession(false, dueCards, 'Due Reviews', true);
  });

  // Library: + New dropdown toggle
  const newBtn = document.getElementById('btn-library-new-btn');
  const newDropdown = document.getElementById('library-new-dropdown');
  newBtn?.addEventListener('click', e => {
    e.stopPropagation();
    const willOpen = newDropdown?.classList.contains('hidden');
    closeAllDropdowns();
    if (willOpen) newDropdown?.classList.remove('hidden');
  });

  document.getElementById('btn-action-new-deck')?.addEventListener('click', async () => {
    closeAllDropdowns();
    const { promptCreateDeck } = await import('./explorer-actions.js');
    promptCreateDeck();
  });

  document.getElementById('btn-action-new-folder')?.addEventListener('click', async () => {
    closeAllDropdowns();
    const { promptCreateFolder } = await import('./explorer-actions.js');
    promptCreateFolder();
  });

  // Return to decks from add tab
  document.querySelector('[data-return-decks]')?.addEventListener('click', async () => {
    const { switchDecksTab } = await import('./explorer.js');
    switchDecksTab('tab-collections');
    document.getElementById('deck-tab-collections')?.focus();
  });

  // Global [data-open-add] listener (single source of truth)
  document.addEventListener('click', async event => {
    const add = event.target.closest('[data-open-add]');
    if (!add) return;
    const { isStudyBusy, exitStudySession } = await import('./study.js');
    if (isStudyBusy()) return;
    if (exitStudySession() === false) return;
    if (add.id === 'btn-sidebar-add-cards' || add.id === 'btn-mobile-add-cards') {
      openAddCardModal();
      return;
    }
    const { switchDecksTab } = await import('./explorer.js');
    switchView('view-decks');
    switchDecksTab('tab-add');
    document.getElementById('quick-front')?.focus();
  });

  // Close Add Cards Modal via button or backdrop click
  document.getElementById('btn-close-add-modal')?.addEventListener('click', closeAddCardModal);
  document.getElementById('add-cards-modal')?.addEventListener('click', e => {
    if (e.target.id === 'add-cards-modal') closeAddCardModal();
  });

  // Add Cards Modal Tab Switcher: Quick Add | Import File
  const modalTabQuick = document.getElementById('modal-tab-quick-add');
  const modalTabImport = document.getElementById('modal-tab-import-file');
  const modalQuickPanel = document.getElementById('modal-quick-add-panel');
  const modalImportPanel = document.getElementById('modal-import-panel');

  const selectModalTab = mode => {
    const isQuick = mode === 'quick';
    modalTabQuick?.classList.toggle('active', isQuick);
    modalTabQuick?.setAttribute('aria-selected', String(isQuick));
    modalTabImport?.classList.toggle('active', !isQuick);
    modalTabImport?.setAttribute('aria-selected', String(!isQuick));
    modalQuickPanel?.classList.toggle('hidden', !isQuick);
    modalImportPanel?.classList.toggle('hidden', isQuick);
  };

  modalTabQuick?.addEventListener('click', () => selectModalTab('quick'));
  modalTabImport?.addEventListener('click', () => selectModalTab('import'));

  // Dropzone click & drag/drop
  const dropzone = document.getElementById('modal-dropzone');
  const fileInput = document.getElementById('modal-file-input');

  dropzone?.addEventListener('click', e => {
    if (!e.target.closest('#modal-import-dest-select')) fileInput?.click();
  });

  dropzone?.addEventListener('dragover', e => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone?.addEventListener('dragleave', () => {
    dropzone.classList.remove('dragover');
  });

  dropzone?.addEventListener('drop', e => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files?.length) handleModalImportFile(e.dataTransfer.files[0]);
  });

  fileInput?.addEventListener('change', () => {
    if (fileInput.files?.length) {
      handleModalImportFile(fileInput.files[0]);
      fileInput.value = '';
    }
  });

  // Curated Starter Deck inside Modal
  document.getElementById('btn-modal-load-n5-kanji')?.addEventListener('click', async () => {
    const { loadN5KanjiDeck } = await import('./presets.js');
    await loadN5KanjiDeck({ notify: true });
    closeAddCardModal();
  });

  document.getElementById('btn-modal-load-shoho-core')?.addEventListener('click', async () => {
    const { loadAllNihongoShohoLessons } = await import('./presets.js');
    await loadAllNihongoShohoLessons({ priority: 'core', notify: true });
    closeAddCardModal();
  });

  document.getElementById('btn-modal-load-shoho-all')?.addEventListener('click', async () => {
    const { loadAllNihongoShohoLessons } = await import('./presets.js');
    await loadAllNihongoShohoLessons({ priority: 'all', notify: true });
    closeAddCardModal();
  });

  // Quick Add inside Modal
  document.getElementById('btn-modal-save-card')?.addEventListener('click', async () => {
    const front = document.getElementById('modal-quick-front')?.value.trim();
    const back = document.getElementById('modal-quick-back')?.value.trim();
    const rawDeck = document.getElementById('modal-quick-deck')?.value.trim() || 'Default';
    const sub = document.getElementById('modal-quick-sub')?.value.trim() || '';
    const desc = document.getElementById('modal-quick-description')?.value.trim() || '';

    if (!front || !back) {
      showToast('Please provide both question and answer', 'error');
      return;
    }

    const { folder, deck } = parseSelectionToFolderDeck(rawDeck);
    const { loadCardsFromDB } = await import('./cards.js');
    await db.saveCard({
      id: generateUUID(),
      front,
      back,
      folder: folder || '',
      deck: deck || 'Default',
      sub,
      description: desc,
      fsrs_stats: createDefaultFSRSStats(),
      last_modified: Date.now()
    });

    await loadCardsFromDB();
    const frontEl = document.getElementById('modal-quick-front');
    const backEl = document.getElementById('modal-quick-back');
    const subEl = document.getElementById('modal-quick-sub');
    const descEl = document.getElementById('modal-quick-description');
    if (frontEl) frontEl.value = '';
    if (backEl) backEl.value = '';
    if (subEl) subEl.value = '';
    if (descEl) descEl.value = '';
    closeAddCardModal();
    showToast(`Card added to ${deck || 'Default'}`, 'success');
  });
}

/**
 * Handles file drop or selection inside the Add Cards Modal.
 */
async function handleModalImportFile(file) {
  if (!file) return;
  const destSelect = document.getElementById('modal-import-dest-select');
  const rawDest = destSelect?.value === '__new__' ? 'Default' : (destSelect?.value || 'Default');
  const { folder, deck } = parseSelectionToFolderDeck(rawDest);

  closeAddCardModal();
  const { setImportDestination, processImportFile } = await import('./import.js');
  setImportDestination(folder || '', deck || 'Default');
  await processImportFile(file);
}
