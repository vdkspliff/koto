# Folio — Local-First Encrypted Notion Clone (Full Source)

## Quick Summary

**Folio** (`folio.`) is a zero-dependency, local-first, AES-256-encrypted Notion-style workspace.
- **Folder:** `C:\Users\12\Desktop\folio`
- **Default local port:** `8085` (`npm start` or `node server.js 8085`)
- **Tests:** `npm test` (`node --test test/*.test.js` — 4/4 passing)
- **Design:** Warm alabaster (`#F7F6F2`) / obsidian (`#111214`), minimalist white page mark on obsidian squircle, iPhone 15 (`393×852`) optimized with slide-out drawer, `16px` inputs, and print/PDF stylesheet.
- **Security:** Web Crypto **AES-256-GCM + PBKDF2-SHA256 (310,000 iterations)** Vault Lock (zero plaintext persisted while locked), XSS-escaped Markdown renderer with strict CSP, **zero-knowledge GitHub Sync** (private repo or secret Gist; PAT kept in `sessionStorage`), encrypted `.folio.enc` export/import, IndexedDB primary storage with 10 rolling snapshots & soft-delete Trash.
- **Core features:** 12-block editor (`p`, `h1–h3`, `todo`, `bullet`, `number`, `toggle`, `callout`, `quote`, `code`, `divider`), Live Preview with clickable `[[Wiki Backlinks]]`, `/` slash menu, Markdown shortcuts, Undo/Redo, drag-and-drop reorder, nested page tree & Favorites, **Tasks Database** (Table & Kanban Board views), `Ctrl/Cmd+K` command palette, Focus mode, Font/Width toggles, and live **Word Counter & Writing Stats** modal with editable daily word goal.

## Included Files (17)

- `favicon.svg`
- `index.html`
- `js/app.js`
- `js/crypto.js`
- `js/database.js`
- `js/editor.js`
- `js/markdown.js`
- `js/modals.js`
- `js/seed.js`
- `js/sidebar.js`
- `js/storage.js`
- `js/sync.js`
- `manifest.json`
- `package.json`
- `server.js`
- `style.css`
- `test/folio.test.js`

---

## Raw Source Code

### `favicon.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#141518"/>
  <rect x="20" y="16" width="24" height="32" rx="4" fill="none" stroke="#FFFFFF" stroke-width="3.2"/>
  <line x1="26" y1="26" x2="38" y2="26" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
  <line x1="26" y1="33" x2="38" y2="33" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
  <line x1="26" y1="40" x2="33" y2="40" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
</svg>
```

### `index.html`

```html
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.github.com; object-src 'none'; base-uri 'none'; frame-src 'none'">
  <title>Folio — Local Encrypted Workspace</title>
  <meta name="theme-color" content="#F7F6F2">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="Folio">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">
  <meta name="format-detection" content="telephone=no">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="apple-touch-icon" sizes="180x180" href="icons/apple-touch-icon.png">
  <link rel="manifest" href="manifest.json">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Encrypted Vault Lock Screen -->
  <div class="lock-screen hidden" id="vault-lock-screen" role="dialog" aria-modal="true" aria-labelledby="lock-title">
    <div class="lock-card">
      <div class="brand-mark is-lg" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <rect x="6" y="4" width="12" height="16" rx="2.4" stroke="#FFFFFF" stroke-width="2"/>
          <line x1="9.2" y1="9" x2="14.8" y2="9" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="9.2" y1="12.5" x2="14.8" y2="12.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
          <line x1="9.2" y1="16" x2="12.5" y2="16" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </div>
      <h1 id="lock-title">folio<span class="brand-dot">.</span></h1>
      <p>Your workspace is encrypted with AES-256-GCM. Enter your passphrase to unlock.</p>
      <form id="unlock-form">
        <input type="password" id="inp-unlock-pass" placeholder="Vault passphrase" autocomplete="current-password" required>
        <div class="unlock-error" id="unlock-error" role="alert"></div>
        <button type="submit" class="btn btn-primary btn-cta-full">Unlock vault</button>
      </form>
    </div>
  </div>

  <!-- Main Workspace Shell -->
  <div class="app-shell" id="app-shell">
    <div class="drawer-backdrop" id="drawer-backdrop"></div>
    <aside class="sidebar" id="sidebar-root" aria-label="Workspace navigation"></aside>

    <main class="workspace-main">
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="icon-btn only-mobile" id="btn-mobile-menu" aria-label="Open pages menu">☰</button>
          <span class="save-status" id="save-status">Saved locally</span>
        </div>
        <div class="topbar-right">
          <button type="button" class="tb-btn only-desktop" id="btn-top-font" title="Cycle font style">Sans</button>
          <button type="button" class="tb-btn only-desktop" id="btn-top-width" title="Toggle page width">Normal</button>
          <button type="button" class="tb-btn only-desktop" id="btn-top-focus" title="Focus mode">Focus</button>
          <button type="button" class="icon-btn" id="btn-top-search" title="Search (⌘K)" aria-label="Search">⌕</button>
          <button type="button" class="icon-btn only-desktop" id="btn-top-dup" title="Duplicate page" aria-label="Duplicate page">⧉</button>
          <button type="button" class="icon-btn" id="btn-top-export" title="Export Markdown" aria-label="Export Markdown">↓</button>
          <button type="button" class="icon-btn only-desktop" id="btn-top-trash" title="Move to trash" aria-label="Move to trash">×</button>
          <button type="button" class="icon-btn hidden" id="btn-top-lock" title="Lock vault" aria-label="Lock vault">🔒</button>
        </div>
      </header>

      <div class="editor-scroll">
        <section id="editor-root"></section>
        <section id="database-root" class="hidden"></section>
      </div>

      <footer class="word-counter-bar" id="word-counter-bar" aria-live="polite"></footer>
    </main>
  </div>

  <!-- Shared Modal Host -->
  <div class="modal-overlay hidden" id="modal-host" role="dialog" aria-modal="true"></div>
  <div class="toast-container" id="toast-container" role="status" aria-live="polite"></div>

  <script type="module" src="js/app.js"></script>
</body>
</html>
```

### `js/app.js`

```javascript
/**
 * Folio — Main Application Orchestrator
 */

import { initStorage, getState, scheduleSave, unlockVault, lockVault, isVaultEnabled, showToast } from './storage.js';
import { renderSidebar, createPage, duplicatePage, softDeletePage } from './sidebar.js';
import { renderEditor, setEditorCallbacks, updateWordBar, performUndo, performRedo } from './editor.js';
import { renderDatabase } from './database.js';
import { openCommandPalette, openSecurityModal, openHistoryModal, openStatsModal, closeAllModals } from './modals.js';
import { exportPageMarkdown } from './sync.js';

let focusMode = false;

function applyTheme(theme) {
  const resolved = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', resolved);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', resolved === 'dark' ? '#111214' : '#F7F6F2');
}

function toggleTheme() {
  const st = getState();
  if (!st) return;
  st.theme = st.theme === 'dark' ? 'light' : 'dark';
  applyTheme(st.theme);
  scheduleSave();
  refreshAll();
}

function toggleFocus() {
  focusMode = !focusMode;
  document.body.classList.toggle('is-focus', focusMode);
  const btn = document.getElementById('btn-top-focus');
  if (btn) btn.classList.toggle('is-active', focusMode);
}

function closeMobileDrawer() {
  document.body.classList.remove('drawer-open');
}

function openPage(pageId) {
  const st = getState();
  if (!st) return;
  if (pageId === 'refresh') {
    renderSidebar(getCallbacks());
    return;
  }
  const found = st.pages.find(p => p.id === pageId && !p.trashedAt);
  if (!found) return;
  st.activeView = 'page';
  st.activePageId = found.id;
  scheduleSave();
  closeMobileDrawer();
  refreshAll();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function openDatabase() {
  const st = getState();
  if (!st) return;
  st.activeView = 'database';
  scheduleSave();
  closeMobileDrawer();
  refreshAll();
}

function handleCreatePage(parentId = null) {
  createPage({ parentId });
  closeMobileDrawer();
  refreshAll();
  setTimeout(() => document.getElementById('page-title-input')?.focus(), 40);
}

function showLockScreen() {
  document.getElementById('app-shell')?.classList.add('hidden');
  const lock = document.getElementById('vault-lock-screen');
  lock?.classList.remove('hidden');
  lock?.querySelector('#inp-unlock-pass')?.focus();
}

function hideLockScreen() {
  document.getElementById('vault-lock-screen')?.classList.add('hidden');
  document.getElementById('app-shell')?.classList.remove('hidden');
}

function getCallbacks() {
  return {
    onOpenPage: openPage,
    onOpenFirst: () => {
      const first = getState()?.pages.find(p => !p.trashedAt);
      if (first) openPage(first.id);
    },
    onOpenDatabase: openDatabase,
    onCreatePage: handleCreatePage,
    onOpenSearch: () => openCommandPalette(getCallbacks()),
    onOpenSecurity: () => openSecurityModal(getCallbacks()),
    onOpenHistory: () => openHistoryModal(getCallbacks()),
    onOpenStats: () => openStatsModal(getCallbacks()),
    onToggleTheme: toggleTheme,
    onToggleFocus: toggleFocus,
    onCloseMobile: closeMobileDrawer,
    onRefreshWordBar: updateWordBar,
    onLockScreen: showLockScreen,
    onRefreshAll: refreshAll
  };
}

function refreshAll() {
  const st = getState();
  if (!st) return;
  applyTheme(st.theme);
  const isDb = st.activeView === 'database';
  document.getElementById('editor-root')?.classList.toggle('hidden', isDb);
  document.getElementById('database-root')?.classList.toggle('hidden', !isDb);
  document.getElementById('word-counter-bar')?.classList.toggle('hidden', isDb);

  const fontBtn = document.getElementById('btn-top-font');
  if (fontBtn) fontBtn.textContent = (st.font || 'sans')[0].toUpperCase() + (st.font || 'sans').slice(1);
  const widthBtn = document.getElementById('btn-top-width');
  if (widthBtn) widthBtn.textContent = st.width === 'wide' ? 'Wide' : 'Normal';
  const lockBtn = document.getElementById('btn-top-lock');
  if (lockBtn) lockBtn.classList.toggle('hidden', !isVaultEnabled());

  renderSidebar(getCallbacks());
  if (isDb) renderDatabase();
  else renderEditor();
}

function bindChrome() {
  const cb = getCallbacks();
  setEditorCallbacks({
    onNavigate: openPage,
    onOpenStats: cb.onOpenStats,
    onCreateSubpage: handleCreatePage
  });

  document.getElementById('btn-mobile-menu')?.addEventListener('click', () => document.body.classList.toggle('drawer-open'));
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeMobileDrawer);
  document.getElementById('btn-top-search')?.addEventListener('click', cb.onOpenSearch);
  document.getElementById('btn-top-focus')?.addEventListener('click', toggleFocus);
  document.getElementById('btn-top-export')?.addEventListener('click', () => {
    const pg = getState()?.pages.find(p => p.id === getState()?.activePageId);
    if (pg) { exportPageMarkdown(pg); showToast('Exported Markdown', 'success'); }
  });
  document.getElementById('btn-top-dup')?.addEventListener('click', () => {
    const id = getState()?.activePageId;
    if (id && getState()?.activeView === 'page') { duplicatePage(id); refreshAll(); }
  });
  document.getElementById('btn-top-trash')?.addEventListener('click', () => {
    const id = getState()?.activePageId;
    if (id && getState()?.activeView === 'page') { softDeletePage(id); refreshAll(); }
  });
  document.getElementById('btn-top-font')?.addEventListener('click', () => {
    const st = getState();
    const order = ['sans', 'serif', 'mono'];
    st.font = order[(order.indexOf(st.font || 'sans') + 1) % order.length];
    scheduleSave();
    refreshAll();
  });
  document.getElementById('btn-top-width')?.addEventListener('click', () => {
    const st = getState();
    st.width = st.width === 'wide' ? 'normal' : 'wide';
    scheduleSave();
    refreshAll();
  });
  document.getElementById('btn-top-lock')?.addEventListener('click', async () => {
    if (await lockVault()) showLockScreen();
  });

  // Modal backdrop click
  document.getElementById('modal-host')?.addEventListener('click', e => {
    if (e.target.id === 'modal-host') closeAllModals();
  });

  // Vault unlock form
  document.getElementById('unlock-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const inp = document.getElementById('inp-unlock-pass');
    const errEl = document.getElementById('unlock-error');
    try {
      await unlockVault(inp.value);
      inp.value = '';
      if (errEl) errEl.textContent = '';
      hideLockScreen();
      refreshAll();
      showToast('Vault unlocked', 'success');
    } catch (err) {
      if (errEl) errEl.textContent = err.message;
    }
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (getState()) openCommandPalette(cb);
    } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'z') {
      if (document.activeElement?.tagName !== 'TEXTAREA' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        performRedo();
      }
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
      if (document.activeElement?.tagName !== 'TEXTAREA' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        performUndo();
      }
    } else if (e.key === 'Escape') {
      closeAllModals();
      closeMobileDrawer();
    }
  });
}

async function boot() {
  bindChrome();
  const res = await initStorage();
  if (res.locked) {
    showLockScreen();
  } else {
    hideLockScreen();
    refreshAll();
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
```

### `js/crypto.js`

```javascript
/**
 * Folio — Zero-Dependency Web Crypto Engine
 * AES-256-GCM authenticated encryption + PBKDF2-SHA256 (310,000 iterations)
 * Works identically in browsers and Node.js 20+ (globalThis.crypto.subtle).
 */

const ITERATIONS = 310000;
const ENVELOPE_FORMAT = 'folio-enc-v1';

function getSubtle() {
  const c = globalThis.crypto;
  if (!c?.subtle) throw new Error('Web Crypto API is unavailable in this environment.');
  return c;
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

async function deriveKey(passphrase, saltBytes, iterations = ITERATIONS) {
  const { subtle } = getSubtle();
  const enc = new TextEncoder();
  const baseKey = await subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey(
    { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts any JSON-serializable value into a portable authenticated envelope.
 */
export async function encryptPayload(data, passphrase, { iterations = ITERATIONS } = {}) {
  if (!passphrase || typeof passphrase !== 'string' || passphrase.length < 4) {
    throw new Error('Passphrase must be at least 4 characters.');
  }
  const c = getSubtle();
  const salt = c.getRandomValues(new Uint8Array(16));
  const iv = c.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt, iterations);
  const plaintext = new TextEncoder().encode(JSON.stringify(data));
  const cipherBuf = await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);
  return {
    format: ENVELOPE_FORMAT,
    kdf: 'PBKDF2-SHA256',
    iterations,
    cipher: 'AES-256-GCM',
    salt: bytesToBase64(salt),
    iv: bytesToBase64(iv),
    ciphertext: bytesToBase64(new Uint8Array(cipherBuf))
  };
}

/**
 * Decrypts a folio-enc-v1 envelope back into its original JS value.
 * Throws if the passphrase is wrong or the ciphertext was tampered with.
 */
export async function decryptPayload(envelope, passphrase) {
  if (!isEncryptedEnvelope(envelope)) {
    throw new Error('Invalid encrypted backup format.');
  }
  if (!passphrase) throw new Error('Passphrase is required.');
  const { subtle } = getSubtle();
  const salt = base64ToBytes(envelope.salt);
  const iv = base64ToBytes(envelope.iv);
  const ciphertext = base64ToBytes(envelope.ciphertext);
  const key = await deriveKey(passphrase, salt, envelope.iterations || ITERATIONS);
  try {
    const plainBuf = await subtle.decrypt({ name: 'AES-GCM', iv }, key, ciphertext);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  } catch {
    throw new Error('Wrong passphrase or corrupted encrypted data.');
  }
}

export function isEncryptedEnvelope(obj) {
  return Boolean(
    obj &&
    typeof obj === 'object' &&
    obj.format === ENVELOPE_FORMAT &&
    typeof obj.salt === 'string' &&
    typeof obj.iv === 'string' &&
    typeof obj.ciphertext === 'string'
  );
}

/**
 * Returns a simple strength readout for vault passphrase guidance.
 */
export function assessPassphrase(pw = '') {
  if (!pw) return { score: 0, label: 'Empty' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score, label: 'Weak' };
  if (score <= 3) return { score, label: 'Good' };
  return { score, label: 'Strong' };
}
```

### `js/database.js`

```javascript
/**
 * Folio — Built-In Notion-Style Database (Table & Kanban Board views)
 */

import { getState, scheduleSave, showToast } from './storage.js';
import { esc, genId } from './markdown.js';

let viewMode = 'table'; // 'table' | 'board'
let filterStatus = 'All';
let searchQ = '';

const STATUSES = ['To Do', 'In Progress', 'Done'];
const PRIORITIES = ['High', 'Medium', 'Low'];

export function renderDatabase() {
  const root = document.getElementById('database-root');
  if (!root) return;
  const st = getState();
  const db = st?.database;
  if (!db) return;

  const focusSearch = document.activeElement?.id === 'db-search';
  const selPos = focusSearch ? document.activeElement.selectionStart : null;
  const q = searchQ.trim().toLowerCase();

  const items = (db.items || []).filter(item => {
    if (filterStatus !== 'All' && item.status !== filterStatus) return false;
    if (!q) return true;
    return `${item.title} ${item.tag} ${item.priority} ${item.status}`.toLowerCase().includes(q);
  });

  root.innerHTML = `
    <div class="db-canvas">
      <div class="db-head">
        <div>
          <h2>${esc(db.title || 'Tasks & Projects')}</h2>
          <p>${db.items.length} total items · ${db.items.filter(i => i.status === 'Done').length} done</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-db-add">+ New item</button>
      </div>

      <div class="db-toolbar">
        <div class="segmented-bar">
          <button type="button" class="seg-btn ${viewMode === 'table' ? 'active' : ''}" data-db-mode="table">Table</button>
          <button type="button" class="seg-btn ${viewMode === 'board' ? 'active' : ''}" data-db-mode="board">Board</button>
        </div>
        <input type="search" id="db-search" value="${esc(searchQ)}" placeholder="Filter items…" aria-label="Filter database">
        <select id="db-status-filter" aria-label="Filter by status">
          ${['All', ...STATUSES].map(s => `<option value="${s}" ${s === filterStatus ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
      </div>

      ${viewMode === 'table' ? `
        <div class="db-table-wrap">
          <table class="db-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Tag</th>
                <th>Due</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${items.length ? items.map(item => `
                <tr>
                  <td><input type="text" class="db-cell-input" data-db-edit="${item.id}" data-field="title" value="${esc(item.title)}" aria-label="Title"></td>
                  <td>
                    <select class="db-select is-status-${item.status.toLowerCase().replace(/\s+/g, '-')}" data-db-edit="${item.id}" data-field="status">
                      ${STATUSES.map(s => `<option value="${s}" ${s === item.status ? 'selected' : ''}>${s}</option>`).join('')}
                    </select>
                  </td>
                  <td>
                    <select class="db-select is-prio-${item.priority.toLowerCase()}" data-db-edit="${item.id}" data-field="priority">
                      ${PRIORITIES.map(p => `<option value="${p}" ${p === item.priority ? 'selected' : ''}>${p}</option>`).join('')}
                    </select>
                  </td>
                  <td><input type="text" class="db-cell-input is-tag" data-db-edit="${item.id}" data-field="tag" value="${esc(item.tag || '')}" placeholder="Tag"></td>
                  <td><input type="date" class="db-cell-input is-date" data-db-edit="${item.id}" data-field="due" value="${esc(item.due || '')}"></td>
                  <td><button type="button" class="blk-btn" data-db-del="${item.id}" aria-label="Delete item">×</button></td>
                </tr>
              `).join('') : `<tr><td colspan="6" class="db-empty">No matching items.</td></tr>`}
            </tbody>
          </table>
        </div>
      ` : `
        <div class="kanban-grid">
          ${STATUSES.map(status => {
            const colItems = items.filter(i => i.status === status);
            return `
              <div class="kanban-col">
                <div class="kanban-col-head">
                  <span class="status-dot is-status-${status.toLowerCase().replace(/\s+/g, '-')}"></span>
                  <strong>${status}</strong>
                  <span class="kanban-count">${colItems.length}</span>
                </div>
                <div class="kanban-cards">
                  ${colItems.map(item => `
                    <article class="kanban-card">
                      <input type="text" class="db-cell-input is-bold" data-db-edit="${item.id}" data-field="title" value="${esc(item.title)}">
                      <div class="kanban-meta">
                        ${item.tag ? `<span class="pill-tag">${esc(item.tag)}</span>` : ''}
                        <span class="pill-tag is-prio-${item.priority.toLowerCase()}">${esc(item.priority)}</span>
                        ${item.due ? `<span class="kanban-due">${esc(item.due)}</span>` : ''}
                      </div>
                      <div class="kanban-actions">
                        <select class="db-select is-mini" data-db-edit="${item.id}" data-field="status">
                          ${STATUSES.map(s => `<option value="${s}" ${s === item.status ? 'selected' : ''}>${s}</option>`).join('')}
                        </select>
                        <button type="button" class="blk-btn" data-db-del="${item.id}" aria-label="Delete">×</button>
                      </div>
                    </article>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;

  root.querySelectorAll('[data-db-mode]').forEach(btn => btn.addEventListener('click', () => {
    viewMode = btn.getAttribute('data-db-mode');
    renderDatabase();
  }));
  root.querySelector('#db-search')?.addEventListener('input', e => { searchQ = e.target.value; renderDatabase(); });
  root.querySelector('#db-status-filter')?.addEventListener('change', e => { filterStatus = e.target.value; renderDatabase(); });
  root.querySelector('#btn-db-add')?.addEventListener('click', () => {
    db.items.unshift({
      id: genId('db'),
      title: 'New task',
      status: filterStatus === 'All' ? 'To Do' : filterStatus,
      priority: 'Medium',
      due: '',
      tag: 'General'
    });
    scheduleSave();
    showToast('Added item', 'success');
    renderDatabase();
  });

  root.querySelectorAll('[data-db-edit]').forEach(el => {
    const id = el.getAttribute('data-db-edit');
    const field = el.getAttribute('data-field');
    const evt = el.tagName === 'SELECT' || el.type === 'date' ? 'change' : 'input';
    el.addEventListener(evt, () => {
      const item = db.items.find(i => i.id === id);
      if (!item) return;
      item[field] = el.value;
      scheduleSave();
      if (field === 'status' || field === 'priority') renderDatabase();
    });
  });

  root.querySelectorAll('[data-db-del]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-db-del');
    db.items = db.items.filter(i => i.id !== id);
    scheduleSave();
    renderDatabase();
  }));

  if (focusSearch) {
    const inp = root.querySelector('#db-search');
    if (inp) { inp.focus(); if (selPos !== null) inp.setSelectionRange(selPos, selPos); }
  }
}
```

### `js/editor.js`

````javascript
/**
 * Folio — Notion-Style Block Editor
 * Supports 12 block types, / slash menu, Markdown shortcuts, Undo/Redo,
 * inline formatting preview, [[wiki backlinks]], drag reorder & live word counter.
 */

import { getState, scheduleSave, showToast } from './storage.js';
import { esc, genId, renderInlineMarkdown, getPageStats } from './markdown.js';

export const BLOCK_TYPES = [
  { type: 'p', icon: '¶', label: 'Text', desc: 'Plain paragraph' },
  { type: 'h1', icon: 'H1', label: 'Heading 1', desc: 'Large section title' },
  { type: 'h2', icon: 'H2', label: 'Heading 2', desc: 'Medium heading' },
  { type: 'h3', icon: 'H3', label: 'Heading 3', desc: 'Small heading' },
  { type: 'todo', icon: '☑', label: 'To-do list', desc: 'Track tasks with checkboxes' },
  { type: 'bullet', icon: '•', label: 'Bulleted list', desc: 'Simple unordered list' },
  { type: 'number', icon: '1.', label: 'Numbered list', desc: 'Auto-numbered sequence' },
  { type: 'toggle', icon: '▸', label: 'Toggle list', desc: 'Collapsible detail block' },
  { type: 'callout', icon: '💡', label: 'Callout', desc: 'Highlight important context' },
  { type: 'quote', icon: '“', label: 'Quote', desc: 'Capture a quote or idea' },
  { type: 'code', icon: '</>', label: 'Code', desc: 'Monospace code with Copy' },
  { type: 'divider', icon: '—', label: 'Divider', desc: 'Clean horizontal line' }
];

const PAGE_ICONS = ['📄', '✦', '◎', '▤', '⌘', '📌', '💡', '🎯', '📝', '📚', '🔐', '⚡', '🌿', '🎧', '🗂', '✨'];

let undoStack = [];
let redoStack = [];
let slashState = null; // { blockId, filter, activeIdx }
let dragBlockId = null;
let onNavigateCallback = null;
let onOpenStatsCallback = null;
let onCreateSubpageCallback = null;

export function setEditorCallbacks({ onNavigate, onOpenStats, onCreateSubpage }) {
  onNavigateCallback = onNavigate;
  onOpenStatsCallback = onOpenStats;
  onCreateSubpageCallback = onCreateSubpage;
}

function getActivePage() {
  const st = getState();
  if (!st) return null;
  return st.pages.find(p => p.id === st.activePageId && !p.trashedAt) || null;
}

function pushUndo(page) {
  undoStack.push({ pageId: page.id, title: page.title, blocks: JSON.parse(JSON.stringify(page.blocks)) });
  if (undoStack.length > 40) undoStack.shift();
  redoStack = [];
}

export function performUndo() {
  const page = getActivePage();
  if (!page || !undoStack.length) return false;
  const last = undoStack.pop();
  if (last.pageId !== page.id) return false;
  redoStack.push({ pageId: page.id, title: page.title, blocks: JSON.parse(JSON.stringify(page.blocks)) });
  page.title = last.title;
  page.blocks = last.blocks;
  page.updatedAt = Date.now();
  scheduleSave();
  renderEditor();
  showToast('Undid change', 'info');
  return true;
}

export function performRedo() {
  const page = getActivePage();
  if (!page || !redoStack.length) return false;
  const next = redoStack.pop();
  if (next.pageId !== page.id) return false;
  undoStack.push({ pageId: page.id, title: page.title, blocks: JSON.parse(JSON.stringify(page.blocks)) });
  page.title = next.title;
  page.blocks = next.blocks;
  page.updatedAt = Date.now();
  scheduleSave();
  renderEditor();
  showToast('Redid change', 'info');
  return true;
}

function autoResize(el) {
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = `${el.scrollHeight}px`;
}

export function updateWordBar() {
  const page = getActivePage();
  const bar = document.getElementById('word-counter-bar');
  if (!bar || !page) return;
  const s = getPageStats(page);
  const goal = getState().dailyGoal || 500;
  const pct = Math.min(100, Math.round((s.words / Math.max(1, goal)) * 100));
  bar.innerHTML = `
    <button type="button" class="wc-trigger" id="btn-wc-stats" aria-label="Open writing statistics">
      <span><strong>${s.words.toLocaleString()}</strong> words</span>
      <span class="wc-sep">·</span>
      <span class="wc-hide-sm">${s.chars.toLocaleString()} chars</span>
      <span class="wc-sep wc-hide-sm">·</span>
      <span>~${s.readingMin} min read</span>
      ${s.todoTotal ? `<span class="wc-sep">·</span><span class="wc-todo">${s.todoDone}/${s.todoTotal} tasks</span>` : ''}
      <span class="wc-goal-pill" title="Daily page goal">${pct}% goal</span>
    </button>
  `;
  bar.querySelector('#btn-wc-stats')?.addEventListener('click', () => onOpenStatsCallback?.());
}

function findBacklinks(page) {
  const st = getState();
  if (!st || !page?.title) return [];
  const target = `[[${page.title.toLowerCase()}]]`;
  return st.pages.filter(p => !p.trashedAt && p.id !== page.id && (p.blocks || []).some(b =>
    `${b.text || ''} ${b.detail || ''}`.toLowerCase().includes(target)
  ));
}

function closeSlashMenu() {
  slashState = null;
  document.getElementById('slash-menu')?.remove();
}

function renderSlashMenu(anchorEl, blockId, filter = '') {
  closeSlashMenu();
  const q = filter.trim().toLowerCase();
  const items = BLOCK_TYPES.filter(t =>
    !q || t.label.toLowerCase().includes(q) || t.type.includes(q) || t.desc.toLowerCase().includes(q)
  );
  if (!items.length) return;
  slashState = { blockId, filter, activeIdx: 0, items };

  const menu = document.createElement('div');
  menu.id = 'slash-menu';
  menu.className = 'slash-menu';
  menu.setAttribute('role', 'listbox');
  menu.innerHTML = `
    <div class="slash-menu-head">Turn into block</div>
    ${items.map((t, i) => `
      <button type="button" class="slash-item ${i === 0 ? 'active' : ''}" data-slash-type="${t.type}" role="option">
        <span class="slash-icon">${esc(t.icon)}</span>
        <span class="slash-copy"><strong>${esc(t.label)}</strong><small>${esc(t.desc)}</small></span>
      </button>
    `).join('')}
  `;
  document.body.appendChild(menu);

  const r = anchorEl.getBoundingClientRect();
  const top = Math.min(window.innerHeight - 310, r.bottom + 6);
  const left = Math.max(12, Math.min(window.innerWidth - 252, r.left));
  menu.style.top = `${Math.max(12, top)}px`;
  menu.style.left = `${left}px`;

  menu.querySelectorAll('[data-slash-type]').forEach(btn => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      convertBlock(blockId, btn.getAttribute('data-slash-type'), { clearText: true });
      closeSlashMenu();
    });
  });
}

function convertBlock(blockId, nextType, { clearText = false } = {}) {
  const page = getActivePage();
  if (!page) return;
  const b = page.blocks.find(x => x.id === blockId);
  if (!b) return;
  pushUndo(page);
  b.type = nextType;
  if (clearText) b.text = '';
  if (nextType === 'todo' && typeof b.checked !== 'boolean') b.checked = false;
  if (nextType === 'callout' && !b.icon) b.icon = '💡';
  if (nextType === 'toggle' && typeof b.open !== 'boolean') b.open = true;
  if (nextType === 'toggle' && !b.detail) b.detail = '';
  page.updatedAt = Date.now();
  scheduleSave();
  renderEditor(nextType === 'divider' ? null : blockId);
}

function insertBlockAfter(blockId, type = 'p', text = '') {
  const page = getActivePage();
  if (!page) return null;
  const idx = page.blocks.findIndex(x => x.id === blockId);
  const newBlock = {
    id: genId('b'),
    type,
    text,
    ...(type === 'todo' ? { checked: false } : {}),
    ...(type === 'callout' ? { icon: '💡' } : {}),
    ...(type === 'toggle' ? { open: true, detail: '' } : {})
  };
  pushUndo(page);
  if (idx === -1) page.blocks.push(newBlock);
  else page.blocks.splice(idx + 1, 0, newBlock);
  page.updatedAt = Date.now();
  scheduleSave();
  renderEditor(newBlock.id);
  return newBlock;
}

function moveBlock(blockId, delta) {
  const page = getActivePage();
  if (!page) return;
  const idx = page.blocks.findIndex(x => x.id === blockId);
  const target = idx + delta;
  if (idx < 0 || target < 0 || target >= page.blocks.length) return;
  pushUndo(page);
  const [item] = page.blocks.splice(idx, 1);
  page.blocks.splice(target, 0, item);
  page.updatedAt = Date.now();
  scheduleSave();
  renderEditor(blockId);
}

function deleteBlock(blockId) {
  const page = getActivePage();
  if (!page) return;
  const idx = page.blocks.findIndex(x => x.id === blockId);
  if (idx < 0) return;
  pushUndo(page);
  if (page.blocks.length === 1) {
    page.blocks[0] = { id: genId('b'), type: 'p', text: '' };
    page.updatedAt = Date.now();
    scheduleSave();
    renderEditor(page.blocks[0].id);
    return;
  }
  const prevId = page.blocks[Math.max(0, idx - 1)]?.id || null;
  page.blocks.splice(idx, 1);
  page.updatedAt = Date.now();
  scheduleSave();
  renderEditor(prevId);
}

function tryMarkdownShortcut(el, block) {
  const val = el.value;
  const rules = [
    ['### ', 'h3'],
    ['## ', 'h2'],
    ['# ', 'h1'],
    ['[] ', 'todo'],
    ['[ ] ', 'todo'],
    ['- ', 'bullet'],
    ['* ', 'bullet'],
    ['1. ', 'number'],
    ['> ', 'quote']
  ];
  for (const [prefix, type] of rules) {
    if (val === prefix) {
      convertBlock(block.id, type, { clearText: true });
      return true;
    }
  }
  if (val === '---') {
    convertBlock(block.id, 'divider', { clearText: true });
    const page = getActivePage();
    const divIdx = page?.blocks.findIndex(b => b.id === block.id) ?? -1;
    if (page && divIdx === page.blocks.length - 1) insertBlockAfter(block.id, 'p', '');
    return true;
  }
  if (val === '```') {
    convertBlock(block.id, 'code', { clearText: true });
    return true;
  }
  return false;
}

export function renderEditor(focusBlockId = null) {
  const root = document.getElementById('editor-root');
  if (!root) return;
  const st = getState();
  const page = getActivePage();
  closeSlashMenu();

  if (!page) {
    root.innerHTML = `<div class="empty-workspace"><h2>No page selected</h2><p>Create a new page from the sidebar to start writing.</p></div>`;
    return;
  }

  const fontClass = `font-${st.font || 'sans'}`;
  const widthClass = st.width === 'wide' ? 'is-wide' : '';
  const backlinks = findBacklinks(page);
  const children = st.pages.filter(p => !p.trashedAt && p.parentId === page.id);

  let numCounter = 0;
  const blocksHtml = page.blocks.map(b => {
    if (b.type === 'number') numCounter++; else numCounter = 0;
    const controls = `
      <div class="block-actions" aria-label="Block controls">
        <button type="button" class="blk-btn" data-blk-add="${b.id}" title="Insert block below">+</button>
        <button type="button" class="blk-btn drag-handle" draggable="true" data-blk-drag="${b.id}" title="Drag to reorder">⋮⋮</button>
        <button type="button" class="blk-btn" data-blk-del="${b.id}" title="Delete block">×</button>
      </div>
    `;

    if (b.type === 'divider') {
      return `<div class="blk-row is-divider" data-blk-id="${b.id}">${controls}<hr class="blk-divider"></div>`;
    }

    if (b.type === 'code') {
      return `
        <div class="blk-row is-code" data-blk-id="${b.id}">
          ${controls}
          <div class="blk-code-wrap">
            <div class="blk-code-head">
              <span class="blk-code-lang">${esc(b.lang || 'code')}</span>
              <button type="button" class="blk-copy-btn" data-blk-copy="${b.id}">Copy</button>
            </div>
            <textarea class="blk-input is-code" data-blk-input="${b.id}" rows="2" placeholder="Paste or write code…" spellcheck="false">${esc(b.text || '')}</textarea>
          </div>
        </div>
      `;
    }

    if (b.type === 'toggle') {
      return `
        <div class="blk-row is-toggle ${b.open ? 'is-open' : ''}" data-blk-id="${b.id}">
          ${controls}
          <div class="blk-toggle-shell">
            <div class="blk-toggle-head">
              <button type="button" class="blk-toggle-btn" data-blk-toggle="${b.id}" aria-expanded="${Boolean(b.open)}">${b.open ? '▾' : '▸'}</button>
              <textarea class="blk-input is-toggle-title" data-blk-input="${b.id}" rows="1" placeholder="Toggle heading…">${esc(b.text || '')}</textarea>
            </div>
            ${b.open ? `<textarea class="blk-input is-toggle-detail" data-blk-detail="${b.id}" rows="1" placeholder="Write hidden content…">${esc(b.detail || '')}</textarea>` : ''}
          </div>
        </div>
      `;
    }

    const prefix = b.type === 'todo'
      ? `<button type="button" class="blk-check ${b.checked ? 'checked' : ''}" data-blk-check="${b.id}" aria-label="Toggle task" aria-pressed="${Boolean(b.checked)}">${b.checked ? '✓' : ''}</button>`
      : (b.type === 'bullet' ? `<span class="blk-bullet" aria-hidden="true">•</span>`
        : (b.type === 'number' ? `<span class="blk-num" aria-hidden="true">${numCounter}.</span>`
          : (b.type === 'callout' ? `<span class="blk-callout-icon" aria-hidden="true">${esc(b.icon || '💡')}</span>` : '')));

    const placeholder = b.type === 'h1' ? 'Heading 1'
      : (b.type === 'h2' ? 'Heading 2'
        : (b.type === 'h3' ? 'Heading 3'
          : (b.type === 'todo' ? 'To-do item…'
            : (b.type === 'quote' ? 'Quote…'
              : (b.type === 'callout' ? 'Callout text…' : "Type '/' for blocks…")))));

    const richHtml = b.text ? renderInlineMarkdown(b.text) : '';
    const hasInlineFmt = richHtml && (richHtml.includes('<strong') || richHtml.includes('<em') || richHtml.includes('<code') || richHtml.includes('<del') || richHtml.includes('<a ') || richHtml.includes('md-wikilink'));

    return `
      <div class="blk-row type-${b.type} ${b.checked ? 'is-checked' : ''} ${hasInlineFmt ? 'has-preview' : ''}" data-blk-id="${b.id}">
        ${controls}
        <div class="blk-inner">
          ${prefix}
          <div class="blk-text-col">
            <textarea class="blk-input type-${b.type}" data-blk-input="${b.id}" rows="1" placeholder="${placeholder}">${esc(b.text || '')}</textarea>
            ${hasInlineFmt ? `<div class="blk-preview type-${b.type}" data-blk-preview="${b.id}">${richHtml}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');

  root.innerHTML = `
    <div class="page-canvas ${fontClass} ${widthClass}">
      <div class="page-header-row">
        <div class="page-icon-wrap">
          <button type="button" class="page-icon-btn" id="btn-page-icon" title="Change icon">${esc(page.icon || '📄')}</button>
          <div class="icon-picker hidden" id="icon-picker">
            ${PAGE_ICONS.map(ic => `<button type="button" data-pick-icon="${ic}">${ic}</button>`).join('')}
          </div>
        </div>
        <div class="page-header-actions">
          <button type="button" class="chip-btn ${page.favorite ? 'is-active' : ''}" id="btn-fav-page" title="Favorite">${page.favorite ? '★ Favorite' : '☆ Favorite'}</button>
          <button type="button" class="chip-btn" id="btn-add-subpage" title="Add nested sub-page">+ Sub-page</button>
        </div>
      </div>

      <input type="text" class="page-title-input" id="page-title-input" value="${esc(page.title)}" placeholder="Untitled" aria-label="Page title">

      <div class="blocks-container" id="blocks-container">
        ${blocksHtml}
      </div>

      <button type="button" class="add-block-tail" id="btn-add-block-tail">+ Add block</button>

      ${children.length ? `
        <section class="subpages-strip">
          <div class="strip-label">Sub-pages</div>
          <div class="subpages-grid">
            ${children.map(c => `<button type="button" class="subpage-pill" data-open-page="${c.id}"><span>${esc(c.icon || '📄')}</span><span>${esc(c.title || 'Untitled')}</span></button>`).join('')}
          </div>
        </section>
      ` : ''}

      ${backlinks.length ? `
        <section class="backlinks-strip">
          <div class="strip-label">Linked from</div>
          <div class="subpages-grid">
            ${backlinks.map(p => `<button type="button" class="subpage-pill is-backlink" data-open-page="${p.id}"><span>↩</span><span>${esc(p.title || 'Untitled')}</span></button>`).join('')}
          </div>
        </section>
      ` : ''}
    </div>
  `;

  // Auto-size all textareas
  root.querySelectorAll('textarea').forEach(autoResize);

  // Icon picker
  const picker = root.querySelector('#icon-picker');
  root.querySelector('#btn-page-icon')?.addEventListener('click', e => {
    e.stopPropagation();
    picker?.classList.toggle('hidden');
  });
  picker?.querySelectorAll('[data-pick-icon]').forEach(btn => {
    btn.addEventListener('click', () => {
      page.icon = btn.getAttribute('data-pick-icon');
      page.updatedAt = Date.now();
      scheduleSave();
      picker.classList.add('hidden');
      renderEditor();
      onNavigateCallback?.('refresh');
    });
  });

  // Favorite & sub-page
  root.querySelector('#btn-fav-page')?.addEventListener('click', () => {
    page.favorite = !page.favorite;
    page.updatedAt = Date.now();
    scheduleSave();
    renderEditor();
    onNavigateCallback?.('refresh');
  });
  root.querySelector('#btn-add-subpage')?.addEventListener('click', () => onCreateSubpageCallback?.(page.id));

  // Page title
  const titleInp = root.querySelector('#page-title-input');
  titleInp?.addEventListener('input', e => {
    page.title = e.target.value;
    page.updatedAt = Date.now();
    scheduleSave();
    updateWordBar();
    onNavigateCallback?.('refresh');
  });
  titleInp?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const firstId = page.blocks[0]?.id;
      if (firstId) root.querySelector(`[data-blk-input="${firstId}"]`)?.focus();
    }
  });

  // Block inputs
  root.querySelectorAll('[data-blk-input]').forEach(el => {
    const id = el.getAttribute('data-blk-input');
    const block = page.blocks.find(x => x.id === id);
    if (!block) return;

    el.addEventListener('input', () => {
      autoResize(el);
      block.text = el.value;
      page.updatedAt = Date.now();
      scheduleSave();
      updateWordBar();

      if (block.type !== 'code') {
        if (tryMarkdownShortcut(el, block)) return;
        if (el.value.startsWith('/')) {
          renderSlashMenu(el, block.id, el.value.slice(1));
        } else if (slashState) {
          closeSlashMenu();
        }
      }
    });

    el.addEventListener('keydown', e => {
      // Slash menu keyboard navigation
      if (slashState && slashState.blockId === block.id) {
        if (e.key === 'Escape') { e.preventDefault(); closeSlashMenu(); return; }
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          slashState.activeIdx = (slashState.activeIdx + 1) % slashState.items.length;
          document.querySelectorAll('#slash-menu .slash-item').forEach((n, i) => n.classList.toggle('active', i === slashState.activeIdx));
          return;
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          slashState.activeIdx = (slashState.activeIdx - 1 + slashState.items.length) % slashState.items.length;
          document.querySelectorAll('#slash-menu .slash-item').forEach((n, i) => n.classList.toggle('active', i === slashState.activeIdx));
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          const chosen = slashState.items[slashState.activeIdx];
          if (chosen) convertBlock(block.id, chosen.type, { clearText: true });
          closeSlashMenu();
          return;
        }
      }

      if (e.altKey && e.key === 'ArrowUp') { e.preventDefault(); moveBlock(block.id, -1); return; }
      if (e.altKey && e.key === 'ArrowDown') { e.preventDefault(); moveBlock(block.id, 1); return; }

      if ((e.metaKey || e.ctrlKey) && (e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'i')) {
        e.preventDefault();
        const wrap = e.key.toLowerCase() === 'b' ? '**' : '*';
        const s = el.selectionStart;
        const end = el.selectionEnd;
        const sel = el.value.slice(s, end) || 'text';
        el.value = el.value.slice(0, s) + wrap + sel + wrap + el.value.slice(end);
        block.text = el.value;
        el.setSelectionRange(s + wrap.length, s + wrap.length + sel.length);
        scheduleSave();
        updateWordBar();
        return;
      }

      if (e.key === 'Enter' && !e.shiftKey && block.type !== 'code') {
        e.preventDefault();
        const pos = el.selectionStart;
        const after = el.value.slice(pos);
        block.text = el.value.slice(0, pos);
        const contType = ['todo', 'bullet', 'number'].includes(block.type) && block.text ? block.type : 'p';
        insertBlockAfter(block.id, contType, after);
        return;
      }

      if (e.key === 'Backspace' && el.value === '') {
        e.preventDefault();
        if (block.type !== 'p') {
          convertBlock(block.id, 'p');
        } else {
          deleteBlock(block.id);
        }
      }
    });

    el.addEventListener('blur', () => {
      setTimeout(() => {
        if (slashState && slashState.blockId === block.id) closeSlashMenu();
        // Refresh formatted preview cleanly when leaving a block
        const row = root.querySelector(`[data-blk-id="${block.id}"]`);
        if (row && document.activeElement !== el && !row.contains(document.activeElement)) {
          row.classList.remove('is-editing');
          const richHtml = block.text ? renderInlineMarkdown(block.text) : '';
          const hasFmt = richHtml && (richHtml.includes('<strong') || richHtml.includes('<em') || richHtml.includes('<code') || richHtml.includes('<del') || richHtml.includes('<a ') || richHtml.includes('md-wikilink'));
          row.classList.toggle('has-preview', Boolean(hasFmt));
          let prev = row.querySelector(`[data-blk-preview="${block.id}"]`);
          if (hasFmt) {
            if (!prev) {
              prev = document.createElement('div');
              prev.className = `blk-preview type-${block.type}`;
              prev.setAttribute('data-blk-preview', block.id);
              el.parentElement.appendChild(prev);
            }
            prev.innerHTML = richHtml;
          } else if (prev) {
            prev.remove();
          }
        }
      }, 150);
    });
  });

  // Toggle detail textarea
  root.querySelectorAll('[data-blk-detail]').forEach(el => {
    const b = page.blocks.find(x => x.id === el.getAttribute('data-blk-detail'));
    if (!b) return;
    el.addEventListener('input', () => {
      autoResize(el);
      b.detail = el.value;
      page.updatedAt = Date.now();
      scheduleSave();
      updateWordBar();
    });
  });

  // Checkboxes, toggles, copy code, add/delete blocks
  root.querySelectorAll('[data-blk-check]').forEach(btn => btn.addEventListener('click', () => {
    const b = page.blocks.find(x => x.id === btn.getAttribute('data-blk-check'));
    if (!b) return;
    b.checked = !b.checked;
    page.updatedAt = Date.now();
    scheduleSave();
    renderEditor();
  }));
  root.querySelectorAll('[data-blk-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const b = page.blocks.find(x => x.id === btn.getAttribute('data-blk-toggle'));
    if (!b) return;
    b.open = !b.open;
    scheduleSave();
    renderEditor();
  }));
  root.querySelectorAll('[data-blk-copy]').forEach(btn => btn.addEventListener('click', async () => {
    const b = page.blocks.find(x => x.id === btn.getAttribute('data-blk-copy'));
    if (!b) return;
    try { await navigator.clipboard.writeText(b.text || ''); showToast('Code copied', 'success'); }
    catch { showToast('Copy unavailable', 'info'); }
  }));
  root.querySelectorAll('[data-blk-add]').forEach(btn => btn.addEventListener('click', () => {
    const nb = insertBlockAfter(btn.getAttribute('data-blk-add'), 'p', '');
    if (nb) {
      const target = root.querySelector(`[data-blk-input="${nb.id}"]`);
      if (target) renderSlashMenu(target, nb.id, '');
    }
  }));
  root.querySelectorAll('[data-blk-del]').forEach(btn => btn.addEventListener('click', () => deleteBlock(btn.getAttribute('data-blk-del'))));
  root.querySelector('#btn-add-block-tail')?.addEventListener('click', () => {
    const lastId = page.blocks[page.blocks.length - 1]?.id;
    insertBlockAfter(lastId, 'p', '');
  });

  // Clicking preview switches seamlessly to editing; clicking wikilink jumps to page
  root.querySelectorAll('.blk-text-col').forEach(col => {
    col.addEventListener('click', e => {
      const prev = e.target.closest('[data-blk-preview]');
      if (!prev) return;
      const wl = e.target.closest('[data-wikilink]');
      if (wl) {
        const title = wl.getAttribute('data-wikilink').toLowerCase();
        const found = st.pages.find(p => !p.trashedAt && p.title.toLowerCase() === title);
        if (found) onNavigateCallback?.(found.id);
        else showToast(`Page "${wl.getAttribute('data-wikilink')}" not found`, 'info');
        return;
      }
      if (e.target.closest('a')) return;
      const id = prev.getAttribute('data-blk-preview');
      const row = col.closest('.blk-row');
      row?.classList.add('is-editing');
      const inp = col.querySelector(`[data-blk-input="${id}"]`);
      if (inp) {
        autoResize(inp);
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });
  });

  root.querySelectorAll('[data-open-page]').forEach(btn => btn.addEventListener('click', () => onNavigateCallback?.(btn.getAttribute('data-open-page'))));

  // Desktop drag-and-drop block reordering
  root.querySelectorAll('[data-blk-drag]').forEach(handle => {
    handle.addEventListener('dragstart', e => {
      dragBlockId = handle.getAttribute('data-blk-drag');
      e.dataTransfer.effectAllowed = 'move';
    });
  });
  root.querySelectorAll('.blk-row').forEach(row => {
    row.addEventListener('dragover', e => {
      if (!dragBlockId) return;
      e.preventDefault();
      row.classList.add('is-drop-target');
    });
    row.addEventListener('dragleave', () => row.classList.remove('is-drop-target'));
    row.addEventListener('drop', e => {
      e.preventDefault();
      row.classList.remove('is-drop-target');
      const toId = row.getAttribute('data-blk-id');
      if (!dragBlockId || !toId || dragBlockId === toId) { dragBlockId = null; return; }
      const fromIdx = page.blocks.findIndex(x => x.id === dragBlockId);
      const toIdx = page.blocks.findIndex(x => x.id === toId);
      if (fromIdx >= 0 && toIdx >= 0) {
        pushUndo(page);
        const [moved] = page.blocks.splice(fromIdx, 1);
        page.blocks.splice(toIdx, 0, moved);
        page.updatedAt = Date.now();
        scheduleSave();
        renderEditor(moved.id);
      }
      dragBlockId = null;
    });
  });

  updateWordBar();

  if (focusBlockId) {
    const inp = root.querySelector(`[data-blk-input="${focusBlockId}"]`);
    if (inp) {
      inp.focus();
      const len = inp.value.length;
      inp.setSelectionRange(len, len);
    }
  }
}
````

### `js/markdown.js`

````javascript
/**
 * Folio — XSS-Safe Inline Formatter, Markdown Export/Import & Word Counter
 */

export function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

export function isSafeUrl(url) {
  const trimmed = String(url || '').trim();
  return /^(https?:\/\/|mailto:)/i.test(trimmed);
}

/**
 * Safely renders inline markdown subset (bold, italic, code, strike, safe links, [[wiki links]]).
 * Escapes HTML FIRST so user text can never inject scripts or unsafe tags.
 */
export function renderInlineMarkdown(text = '') {
  let s = esc(text);
  // Inline code first (placeholder protection)
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codes.push(`<code class="md-code">${code}</code>`) - 1;
    return `\u0000CODE${idx}\u0000`;
  });
  // Safe links [label](url)
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, rawUrl) => {
    const url = rawUrl.replace(/&amp;/g, '&');
    if (!isSafeUrl(url)) return match;
    return `<a href="${esc(url)}" class="md-link" target="_blank" rel="noopener noreferrer">${label}</a>`;
  });
  // Wiki backlinks [[Page Title]]
  s = s.replace(/\[\[([^\]]+)\]\]/g, (_, title) => {
    return `<button type="button" class="md-wikilink" data-wikilink="${title}">${title}</button>`;
  });
  // Bold, italic, strikethrough
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  s = s.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  // Restore code spans
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return s;
}

/**
 * Strips markdown syntax for clean word/character counting.
 */
export function plainTextFromBlocks(blocks = []) {
  return blocks
    .map(b => {
      if (b.type === 'divider') return '';
      const extra = b.type === 'toggle' ? ` ${b.detail || ''}` : '';
      return `${b.text || ''}${extra}`;
    })
    .filter(Boolean)
    .join('\n');
}

export function countTextStats(text = '') {
  const clean = String(text || '').trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean).length : 0;
  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;
  const sentences = clean ? clean.split(/[.!?]+/).filter(s => s.trim().length > 0).length : 0;
  const readingMin = words === 0 ? 0 : Math.max(1, Math.ceil(words / 225));
  return { words, chars, charsNoSpaces, sentences, readingMin };
}

export function getPageStats(page) {
  if (!page) return { words: 0, chars: 0, charsNoSpaces: 0, sentences: 0, readingMin: 0, blocks: 0, todoTotal: 0, todoDone: 0 };
  const blocks = page.blocks || [];
  const text = `${page.title || ''}\n${plainTextFromBlocks(blocks)}`;
  const base = countTextStats(text);
  const todos = blocks.filter(b => b.type === 'todo');
  return {
    ...base,
    blocks: blocks.length,
    todoTotal: todos.length,
    todoDone: todos.filter(b => b.checked).length
  };
}

export function getWorkspaceStats(pages = []) {
  const active = pages.filter(p => !p.trashedAt);
  let words = 0;
  let chars = 0;
  let blocks = 0;
  for (const p of active) {
    const s = getPageStats(p);
    words += s.words;
    chars += s.chars;
    blocks += s.blocks;
  }
  return {
    pages: active.length,
    words,
    chars,
    blocks,
    readingMin: words === 0 ? 0 : Math.max(1, Math.ceil(words / 225))
  };
}

export function pageToMarkdown(page) {
  if (!page) return '';
  const lines = [`# ${page.title || 'Untitled'}`, ''];
  let numIdx = 0;
  for (const b of page.blocks || []) {
    if (b.type === 'number') numIdx++; else numIdx = 0;
    if (b.type === 'h1') lines.push(`# ${b.text || ''}`);
    else if (b.type === 'h2') lines.push(`## ${b.text || ''}`);
    else if (b.type === 'h3') lines.push(`### ${b.text || ''}`);
    else if (b.type === 'todo') lines.push(`- [${b.checked ? 'x' : ' '}] ${b.text || ''}`);
    else if (b.type === 'bullet') lines.push(`- ${b.text || ''}`);
    else if (b.type === 'number') lines.push(`${numIdx}. ${b.text || ''}`);
    else if (b.type === 'quote') lines.push(`> ${b.text || ''}`);
    else if (b.type === 'callout') lines.push(`> ${b.icon || '💡'} ${b.text || ''}`);
    else if (b.type === 'toggle') {
      lines.push(`<details><summary>${b.text || ''}</summary>\n\n${b.detail || ''}\n</details>`);
    } else if (b.type === 'code') {
      lines.push('```' + (b.lang || '') + '\n' + (b.text || '') + '\n```');
    } else if (b.type === 'divider') lines.push('---');
    else lines.push(b.text || '');
    lines.push('');
  }
  return lines.join('\n').trim() + '\n';
}

let uidCounter = 0;
export function genId(prefix = 'id') {
  uidCounter++;
  if (globalThis.crypto?.randomUUID) return `${prefix}-${globalThis.crypto.randomUUID().slice(0, 8)}`;
  return `${prefix}-${Date.now().toString(36)}-${uidCounter}`;
}

export function markdownToPage(md = '', fallbackTitle = 'Imported Page') {
  const lines = String(md || '').replace(/\r\n/g, '\n').split('\n');
  let title = fallbackTitle;
  const blocks = [];
  let inCode = false;
  let codeLang = '';
  let codeBuf = [];

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    if (raw.trim().startsWith('```')) {
      if (!inCode) {
        inCode = true;
        codeLang = raw.trim().slice(3).trim();
        codeBuf = [];
      } else {
        blocks.push({ id: genId('b'), type: 'code', text: codeBuf.join('\n'), lang: codeLang });
        inCode = false;
      }
      continue;
    }
    if (inCode) { codeBuf.push(raw); continue; }
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (i === 0 && trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim() || fallbackTitle;
      continue;
    }
    if (trimmed === '---' || trimmed === '***') blocks.push({ id: genId('b'), type: 'divider', text: '' });
    else if (trimmed.startsWith('### ')) blocks.push({ id: genId('b'), type: 'h3', text: trimmed.slice(4) });
    else if (trimmed.startsWith('## ')) blocks.push({ id: genId('b'), type: 'h2', text: trimmed.slice(3) });
    else if (trimmed.startsWith('# ')) blocks.push({ id: genId('b'), type: 'h1', text: trimmed.slice(2) });
    else if (/^-\s*\[[xX ]\]\s+/.test(trimmed)) {
      const checked = /^-\s*\[[xX]\]/.test(trimmed);
      blocks.push({ id: genId('b'), type: 'todo', checked, text: trimmed.replace(/^-\s*\[[xX ]\]\s+/, '') });
    } else if (/^[-*]\s+/.test(trimmed)) blocks.push({ id: genId('b'), type: 'bullet', text: trimmed.replace(/^[-*]\s+/, '') });
    else if (/^\d+\.\s+/.test(trimmed)) blocks.push({ id: genId('b'), type: 'number', text: trimmed.replace(/^\d+\.\s+/, '') });
    else if (trimmed.startsWith('> ')) blocks.push({ id: genId('b'), type: 'quote', text: trimmed.slice(2) });
    else blocks.push({ id: genId('b'), type: 'p', text: trimmed });
  }
  if (!blocks.length) blocks.push({ id: genId('b'), type: 'p', text: '' });
  const now = Date.now();
  return { id: genId('pg'), title, icon: '📄', parentId: null, favorite: false, blocks, createdAt: now, updatedAt: now, trashedAt: null };
}
````

### `js/modals.js`

```javascript
/**
 * Folio — Command Palette (Cmd+K), Security/Sync Modal, History & Writing Stats
 */

import {
  getState, scheduleSave, showToast, createSnapshot, restoreSnapshot,
  enableVault, disableVault, lockVault, isVaultEnabled, getVaultPassphrase, setStateData
} from './storage.js';
import { assessPassphrase } from './crypto.js';
import { esc, getPageStats, getWorkspaceStats, markdownToPage } from './markdown.js';
import {
  getGitHubToken, setGitHubToken, exportPageMarkdown, exportWorkspacePlainJSON,
  exportWorkspaceEncrypted, parseImportedBackup, pushToGitHub, pullFromGitHub
} from './sync.js';

export function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(el => el.classList.add('hidden'));
}

export function openCommandPalette(callbacks = {}) {
  const modal = document.getElementById('modal-host');
  if (!modal) return;
  const st = getState();
  const activePages = st.pages.filter(p => !p.trashedAt);

  function renderResults(q = '') {
    const needle = q.trim().toLowerCase();
    const matchedPages = activePages.filter(p => {
      if (!needle) return true;
      const body = (p.blocks || []).map(b => `${b.text || ''} ${b.detail || ''}`).join(' ');
      return `${p.title} ${body}`.toLowerCase().includes(needle);
    }).slice(0, 8);

    const actions = [
      { id: 'new', icon: '+', label: 'New page' },
      { id: 'db', icon: '⊞', label: 'Open Tasks Database' },
      { id: 'security', icon: '🔒', label: 'Security, Vault & GitHub Sync' },
      { id: 'stats', icon: '¶', label: 'Writing stats & word counter' },
      { id: 'focus', icon: '◎', label: 'Toggle Focus / Zen mode' },
      { id: 'theme', icon: '☾', label: 'Toggle Dark / Light mode' },
      { id: 'print', icon: '⎙', label: 'Print / Save page as PDF' }
    ].filter(a => !needle || a.label.toLowerCase().includes(needle));

    modal.querySelector('#cmd-results').innerHTML = `
      ${matchedPages.length ? `<div class="cmd-group-label">Pages</div>` + matchedPages.map(p => `
        <button type="button" class="cmd-item" data-cmd-page="${p.id}"><span>${esc(p.icon || '📄')}</span><strong>${esc(p.title || 'Untitled')}</strong></button>
      `).join('') : ''}
      ${actions.length ? `<div class="cmd-group-label">Commands</div>` + actions.map(a => `
        <button type="button" class="cmd-item" data-cmd-act="${a.id}"><span>${a.icon}</span><strong>${a.label}</strong></button>
      `).join('') : ''}
      ${!matchedPages.length && !actions.length ? '<div class="empty-msg">No matches.</div>' : ''}
    `;

    modal.querySelectorAll('[data-cmd-page]').forEach(btn => btn.addEventListener('click', () => {
      closeAllModals();
      callbacks.onOpenPage?.(btn.getAttribute('data-cmd-page'));
    }));
    modal.querySelectorAll('[data-cmd-act]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.getAttribute('data-cmd-act');
      closeAllModals();
      if (act === 'new') callbacks.onCreatePage?.(null);
      else if (act === 'db') callbacks.onOpenDatabase?.();
      else if (act === 'security') openSecurityModal(callbacks);
      else if (act === 'stats') openStatsModal(callbacks);
      else if (act === 'focus') callbacks.onToggleFocus?.();
      else if (act === 'theme') callbacks.onToggleTheme?.();
      else if (act === 'print') window.print();
    }));
  }

  modal.innerHTML = `
    <div class="modal-card is-palette">
      <div class="cmd-search-wrap">
        <span>⌕</span>
        <input type="search" id="cmd-input" placeholder="Search pages or run a command…" aria-label="Search commands">
        <button type="button" class="icon-btn" id="btn-modal-close" aria-label="Close">×</button>
      </div>
      <div class="cmd-results" id="cmd-results"></div>
    </div>
  `;
  modal.classList.remove('hidden');
  const inp = modal.querySelector('#cmd-input');
  inp?.addEventListener('input', e => renderResults(e.target.value));
  modal.querySelector('#btn-modal-close')?.addEventListener('click', closeAllModals);
  renderResults('');
  inp?.focus();
}

export function openStatsModal(callbacks = {}) {
  const modal = document.getElementById('modal-host');
  if (!modal) return;
  const st = getState();
  const page = st.pages.find(p => p.id === st.activePageId && !p.trashedAt);
  const ps = getPageStats(page);
  const ws = getWorkspaceStats(st.pages);
  const goal = st.dailyGoal || 500;
  const pct = Math.min(100, Math.round((ps.words / Math.max(1, goal)) * 100));

  modal.innerHTML = `
    <div class="modal-card">
      <div class="modal-head">
        <h3>Writing stats</h3>
        <button type="button" class="icon-btn" id="btn-modal-close" aria-label="Close">×</button>
      </div>

      <div class="stats-grid">
        <div class="stat-box"><strong>${ps.words.toLocaleString()}</strong><span>Page words</span></div>
        <div class="stat-box"><strong>${ps.chars.toLocaleString()}</strong><span>Characters</span></div>
        <div class="stat-box"><strong>${ps.charsNoSpaces.toLocaleString()}</strong><span>No spaces</span></div>
        <div class="stat-box"><strong>${ps.sentences.toLocaleString()}</strong><span>Sentences</span></div>
        <div class="stat-box"><strong>${ps.blocks}</strong><span>Blocks</span></div>
        <div class="stat-box"><strong>~${ps.readingMin}m</strong><span>Read time</span></div>
      </div>

      <div class="goal-wrap">
        <div class="goal-meta">
          <span>Page word goal</span>
          <strong>${ps.words} / ${goal} (${pct}%)</strong>
        </div>
        <div class="goal-bar"><div style="width:${pct}%"></div></div>
        <label class="field is-inline">
          <span>Goal target</span>
          <input type="number" id="inp-word-goal" min="50" max="50000" step="50" value="${goal}">
        </label>
      </div>

      <div class="ws-stats-foot">
        Workspace total: <strong>${ws.words.toLocaleString()} words</strong> across <strong>${ws.pages} pages</strong> (~${ws.readingMin} min read).
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.querySelector('#btn-modal-close')?.addEventListener('click', closeAllModals);
  modal.querySelector('#inp-word-goal')?.addEventListener('change', e => {
    st.dailyGoal = Math.max(50, Math.min(50000, Number(e.target.value) || 500));
    scheduleSave();
    callbacks.onRefreshWordBar?.();
    openStatsModal(callbacks);
  });
}

export function openHistoryModal(callbacks = {}) {
  const modal = document.getElementById('modal-host');
  if (!modal) return;
  const st = getState();
  const snaps = st.snapshots || [];

  modal.innerHTML = `
    <div class="modal-card">
      <div class="modal-head">
        <h3>Version history</h3>
        <button type="button" class="icon-btn" id="btn-modal-close" aria-label="Close">×</button>
      </div>
      <p class="modal-sub">Folio keeps your last 10 automatic &amp; manual snapshots locally so edits are always recoverable.</p>
      <button type="button" class="btn btn-primary btn-sm" id="btn-snap-now">+ Save snapshot now</button>
      <div class="snap-list">
        ${snaps.length ? snaps.map(s => `
          <div class="snap-row">
            <div>
              <strong>${esc(s.label)}</strong>
              <small>${new Date(s.at).toLocaleString()} · ${s.pages?.filter(p => !p.trashedAt).length || 0} pages</small>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-snap-restore="${s.id}">Restore</button>
          </div>
        `).join('') : '<div class="empty-msg">No snapshots saved yet.</div>'}
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.querySelector('#btn-modal-close')?.addEventListener('click', closeAllModals);
  modal.querySelector('#btn-snap-now')?.addEventListener('click', () => {
    createSnapshot('Manual snapshot');
    scheduleSave({ immediate: true });
    showToast('Snapshot saved', 'success');
    openHistoryModal(callbacks);
  });
  modal.querySelectorAll('[data-snap-restore]').forEach(btn => btn.addEventListener('click', () => {
    if (restoreSnapshot(btn.getAttribute('data-snap-restore'))) {
      showToast('Snapshot restored', 'success');
      closeAllModals();
      callbacks.onRefreshAll?.();
    }
  }));
}

export function openSecurityModal(callbacks = {}) {
  const modal = document.getElementById('modal-host');
  if (!modal) return;
  const st = getState();
  const cfg = st.syncConfig || {};
  const vaultOn = isVaultEnabled();
  const currentPass = getVaultPassphrase() || '';
  const ghToken = getGitHubToken();

  modal.innerHTML = `
    <div class="modal-card is-wide-modal">
      <div class="modal-head">
        <h3>Security, Backup &amp; Sync</h3>
        <button type="button" class="icon-btn" id="btn-modal-close" aria-label="Close">×</button>
      </div>

      <section class="sec-section">
        <h4>🔒 AES-256 Vault Lock</h4>
        <p class="modal-sub">Encrypts your local workspace with <strong>AES-256-GCM</strong> + <strong>PBKDF2-SHA256 (310,000 iterations)</strong>. When locked, zero plaintext remains in storage.</p>
        ${vaultOn ? `
          <div class="sec-status is-on">Vault protection is <strong>active</strong>.</div>
          <div class="sec-btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="btn-vault-lock">Lock vault now</button>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-vault-disable">Disable encryption</button>
          </div>
        ` : `
          <label class="field">
            <span>Passphrase (min 4 chars)</span>
            <input type="password" id="inp-vault-pass" placeholder="Create a strong passphrase" autocomplete="new-password">
          </label>
          <div class="pw-strength" id="pw-strength">Strength: —</div>
          <button type="button" class="btn btn-primary btn-sm" id="btn-vault-enable">Enable AES-256 Vault</button>
        `}
      </section>

      <section class="sec-section">
        <h4>☁ Zero-Knowledge GitHub Sync</h4>
        <p class="modal-sub">Sync encrypted backups directly to a <strong>private GitHub repo</strong> or <strong>secret Gist</strong>. Your token stays in session storage (cleared when this tab closes).</p>
        <div class="sec-grid-2">
          <label class="field">
            <span>Mode</span>
            <select id="sync-mode">
              <option value="repo" ${cfg.mode !== 'gist' ? 'selected' : ''}>Private Repo</option>
              <option value="gist" ${cfg.mode === 'gist' ? 'selected' : ''}>Secret Gist</option>
            </select>
          </label>
          <label class="field">
            <span>File path</span>
            <input type="text" id="sync-path" value="${esc(cfg.path || 'folio-backup.enc.json')}">
          </label>
        </div>
        <div id="sync-repo-fields" class="${cfg.mode === 'gist' ? 'hidden' : ''}">
          <div class="sec-grid-2">
            <label class="field"><span>Repo (owner/repo)</span><input type="text" id="sync-repo" value="${esc(cfg.repo || '')}" placeholder="you/folio-vault"></label>
            <label class="field"><span>Branch</span><input type="text" id="sync-branch" value="${esc(cfg.branch || 'main')}"></label>
          </div>
        </div>
        <div id="sync-gist-fields" class="${cfg.mode !== 'gist' ? 'hidden' : ''}">
          <label class="field"><span>Gist ID (leave empty to create new)</span><input type="text" id="sync-gist-id" value="${esc(cfg.gistId || '')}" placeholder="Auto-filled on first push"></label>
        </div>
        <label class="field">
          <span>GitHub Personal Access Token (PAT)</span>
          <input type="password" id="sync-token" value="${esc(ghToken)}" placeholder="ghp_… (scope: repo or gist)" autocomplete="off">
        </label>
        <label class="field">
          <span>Encryption passphrase for sync</span>
          <input type="password" id="sync-pass" value="${esc(currentPass)}" placeholder="Required when encrypting before upload" autocomplete="off">
        </label>
        <label class="check-row">
          <input type="checkbox" id="sync-encrypt" ${cfg.encryptBeforeSync !== false ? 'checked' : ''}>
          <span>Encrypt client-side with AES-256 before uploading (recommended)</span>
        </label>
        <div class="sec-btn-row">
          <button type="button" class="btn btn-primary btn-sm" id="btn-sync-push">↑ Push to GitHub</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-sync-pull">↓ Pull from GitHub</button>
        </div>
        ${cfg.lastSyncAt ? `<div class="modal-note">Last synced: ${new Date(cfg.lastSyncAt).toLocaleString()}</div>` : ''}
        <div class="modal-note"><strong>Google Drive / Auth note:</strong> Real Google OAuth requires registering a Google Cloud OAuth Client ID. For instant Drive/iCloud sync with zero setup, drop your encrypted <code>.folio.enc</code> file into Drive or iCloud.</div>
      </section>

      <section class="sec-section">
        <h4>↓ Export &amp; ↑ Import</h4>
        <div class="sec-btn-row is-wrap">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-exp-enc">Export .folio.enc</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-exp-md">Export Page (.md)</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-exp-json">Export JSON</button>
          <label class="btn btn-secondary btn-sm file-btn">Import file<input type="file" id="inp-import-file" accept=".enc,.json,.md,.txt" hidden></label>
        </div>
      </section>
    </div>
  `;
  modal.classList.remove('hidden');
  modal.querySelector('#btn-modal-close')?.addEventListener('click', closeAllModals);

  const pwInp = modal.querySelector('#inp-vault-pass');
  pwInp?.addEventListener('input', e => {
    const res = assessPassphrase(e.target.value);
    const lbl = modal.querySelector('#pw-strength');
    if (lbl) lbl.textContent = `Strength: ${res.label}`;
  });

  modal.querySelector('#btn-vault-enable')?.addEventListener('click', async () => {
    try {
      const pw = pwInp?.value || '';
      await enableVault(pw);
      showToast('AES-256 Vault enabled!', 'success');
      openSecurityModal(callbacks);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
  modal.querySelector('#btn-vault-lock')?.addEventListener('click', async () => {
    await lockVault();
    closeAllModals();
    callbacks.onLockScreen?.();
  });
  modal.querySelector('#btn-vault-disable')?.addEventListener('click', async () => {
    await disableVault();
    showToast('Vault encryption turned off', 'info');
    openSecurityModal(callbacks);
  });

  const modeSel = modal.querySelector('#sync-mode');
  modeSel?.addEventListener('change', () => {
    const isGist = modeSel.value === 'gist';
    modal.querySelector('#sync-repo-fields')?.classList.toggle('hidden', isGist);
    modal.querySelector('#sync-gist-fields')?.classList.toggle('hidden', !isGist);
  });

  const readSyncParams = () => {
    const token = modal.querySelector('#sync-token').value.trim();
    setGitHubToken(token);
    return {
      mode: modeSel.value,
      repo: modal.querySelector('#sync-repo').value.trim(),
      branch: modal.querySelector('#sync-branch').value.trim() || 'main',
      path: modal.querySelector('#sync-path').value.trim() || 'folio-backup.enc.json',
      gistId: modal.querySelector('#sync-gist-id').value.trim(),
      token,
      passphrase: modal.querySelector('#sync-pass').value,
      encryptBeforeSync: modal.querySelector('#sync-encrypt').checked
    };
  };

  modal.querySelector('#btn-sync-push')?.addEventListener('click', async () => {
    try {
      const p = readSyncParams();
      if (p.encryptBeforeSync && p.passphrase.length < 4) throw new Error('Enter a sync passphrase (min 4 chars) to encrypt before upload.');
      const res = await pushToGitHub(p);
      showToast(res.gistId ? `Synced to Gist ${res.gistId.slice(0, 8)}…` : 'Synced to GitHub!', 'success');
      openSecurityModal(callbacks);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
  modal.querySelector('#btn-sync-pull')?.addEventListener('click', async () => {
    try {
      const p = readSyncParams();
      await pullFromGitHub(p);
      showToast('Pulled workspace from GitHub!', 'success');
      closeAllModals();
      callbacks.onRefreshAll?.();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  modal.querySelector('#btn-exp-enc')?.addEventListener('click', async () => {
    const pw = modal.querySelector('#sync-pass')?.value || getVaultPassphrase() || prompt('Set passphrase for this encrypted backup (min 4 chars):');
    if (!pw) return;
    try {
      await exportWorkspaceEncrypted(pw);
      showToast('Encrypted backup downloaded', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
  modal.querySelector('#btn-exp-md')?.addEventListener('click', () => {
    const page = st.pages.find(p => p.id === st.activePageId);
    if (page) { exportPageMarkdown(page); showToast('Exported Markdown', 'success'); }
  });
  modal.querySelector('#btn-exp-json')?.addEventListener('click', () => {
    exportWorkspacePlainJSON();
    showToast('Exported JSON backup', 'success');
  });

  modal.querySelector('#inp-import-file')?.addEventListener('change', async e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    try {
      if (file.name.endsWith('.md') || file.name.endsWith('.txt')) {
        const pg = markdownToPage(text, file.name.replace(/\.(md|txt)$/i, ''));
        st.pages.unshift(pg);
        st.activePageId = pg.id;
        st.activeView = 'page';
        scheduleSave();
        showToast('Imported Markdown page', 'success');
      } else {
        let parsed = await parseImportedBackup(text);
        if (parsed.needsPassphrase) {
          const pw = prompt('This backup is encrypted. Enter passphrase to decrypt:');
          if (!pw) return;
          parsed = await parseImportedBackup(text, pw);
        }
        setStateData(parsed.data);
        showToast('Workspace backup restored!', 'success');
      }
      closeAllModals();
      callbacks.onRefreshAll?.();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}
```

### `js/seed.js`

````javascript
/**
 * Folio — Calm Starter Workspace (feels alive immediately on first launch)
 */

export function createSeedState() {
  const now = Date.now();
  return {
    version: 1,
    activeView: 'page', // 'page' | 'database'
    activePageId: 'pg-welcome',
    theme: 'light',
    font: 'sans', // 'sans' | 'serif' | 'mono'
    width: 'normal', // 'normal' | 'wide'
    dailyGoal: 500,
    syncConfig: {
      mode: 'repo', // 'repo' | 'gist'
      repo: '', // owner/repo
      branch: 'main',
      path: 'folio-backup.enc.json',
      gistId: '',
      encryptBeforeSync: true,
      lastSyncAt: null
    },
    pages: [
      {
        id: 'pg-welcome',
        title: 'Welcome to Folio',
        icon: '✦',
        parentId: null,
        favorite: true,
        createdAt: now - 3600000 * 5,
        updatedAt: now - 3600000,
        trashedAt: null,
        blocks: [
          {
            id: 'b-w1',
            type: 'callout',
            icon: '🔐',
            text: 'Your notes live locally in your browser (IndexedDB). Enable the **AES-256 Vault Lock** or **Encrypted GitHub Sync** inside **Security & Sync** anytime.'
          },
          { id: 'b-w2', type: 'h2', text: 'Quick shortcuts' },
          { id: 'b-w3', type: 'bullet', text: 'Type `/` on an empty line to open the **Block Menu** (headings, to-dos, toggles, callouts, code).' },
          { id: 'b-w4', type: 'bullet', text: 'Markdown triggers: `# `, `## `, `- `, `1. `, `[] `, `> `, `---`, or ``` ' },
          { id: 'b-w5', type: 'bullet', text: 'Press **Ctrl/Cmd + K** for instant search & commands, or **[[Page Name]]** to link between pages.' },
          { id: 'b-w6', type: 'divider', text: '' },
          { id: 'b-w7', type: 'h2', text: 'Try checking these off' },
          { id: 'b-w8', type: 'todo', checked: true, text: 'Explore the block editor and live word counter below' },
          { id: 'b-w9', type: 'todo', checked: false, text: 'Open the **Tasks Database** in the sidebar to try Table & Kanban views' },
          { id: 'b-w10', type: 'todo', checked: false, text: 'Set a vault passphrase or export your first encrypted `.folio.enc` backup' },
          {
            id: 'b-w11',
            type: 'toggle',
            open: false,
            text: 'How does Folio keep my data private?',
            detail: 'Zero analytics, zero third-party trackers, strict CSP headers, and optional PBKDF2-SHA256 (310,000 iterations) + AES-256-GCM encryption before backups or GitHub uploads leave your device.'
          },
          { id: 'b-w12', type: 'p', text: 'Jump straight into your [[Weekly Focus]] or [[Reading Notes]] to see nested pages in action.' }
        ]
      },
      {
        id: 'pg-weekly',
        title: 'Weekly Focus',
        icon: '◎',
        parentId: null,
        favorite: true,
        createdAt: now - 3600000 * 4,
        updatedAt: now - 1800000,
        trashedAt: null,
        blocks: [
          { id: 'b-wk1', type: 'quote', text: 'Clarity comes from choosing the three things that matter most this week.' },
          { id: 'b-wk2', type: 'h2', text: 'Top priorities' },
          { id: 'b-wk3', type: 'todo', checked: false, text: 'Finish deep-work draft before Wednesday' },
          { id: 'b-wk4', type: 'todo', checked: false, text: 'Review notes and trim clutter' },
          { id: 'b-wk5', type: 'todo', checked: false, text: 'Backup encrypted workspace snapshot' },
          { id: 'b-wk6', type: 'h2', text: 'Reflections' },
          { id: 'b-wk7', type: 'p', text: 'Keep meetings light and write freely here — watch the live word counter & reading-time estimate update in the footer.' }
        ]
      },
      {
        id: 'pg-reading',
        title: 'Reading Notes',
        icon: '▤',
        parentId: null,
        favorite: false,
        createdAt: now - 3600000 * 3,
        updatedAt: now - 1200000,
        trashedAt: null,
        blocks: [
          { id: 'b-rd1', type: 'p', text: 'A quiet shelf for book highlights, essays, and ideas worth revisiting.' },
          { id: 'b-rd2', type: 'h3', text: 'Currently reading' },
          { id: 'b-rd3', type: 'bullet', text: '*The Elements of Typographic Style* — Robert Bringhurst' },
          { id: 'b-rd4', type: 'bullet', text: '*Make It Stick* — Peter C. Brown' }
        ]
      },
      {
        id: 'pg-spec',
        title: 'Architecture Notes',
        icon: '⌘',
        parentId: 'pg-reading',
        favorite: false,
        createdAt: now - 3600000 * 2,
        updatedAt: now - 600000,
        trashedAt: null,
        blocks: [
          { id: 'b-sp1', type: 'p', text: 'This is a **nested sub-page** inside [[Reading Notes]]. Expand or collapse any parent in the sidebar.' },
          { id: 'b-sp2', type: 'code', lang: 'js', text: 'const envelope = await encryptPayload(workspace, passphrase);\n// AES-256-GCM + PBKDF2-SHA256 (310,000 iterations)' },
          { id: 'b-sp3', type: 'number', text: 'Zero runtime dependencies' },
          { id: 'b-sp4', type: 'number', text: 'XSS-escaped rendering with strict CSP' },
          { id: 'b-sp5', type: 'number', text: 'Rolling local version snapshots' }
        ]
      }
    ],
    database: {
      title: 'Tasks & Projects',
      items: [
        { id: 'db-1', title: 'Draft launch outline', status: 'In Progress', priority: 'High', due: '2026-12-29', tag: 'Writing' },
        { id: 'db-2', title: 'Set up encrypted GitHub repo', status: 'To Do', priority: 'High', due: '2026-12-30', tag: 'Security' },
        { id: 'db-3', title: 'Archive old meeting notes', status: 'To Do', priority: 'Low', due: '', tag: 'Admin' },
        { id: 'db-4', title: 'Customize daily word goal', status: 'Done', priority: 'Medium', due: '2026-12-27', tag: 'Setup' }
      ]
    },
    snapshots: []
  };
}
````

### `js/sidebar.js`

```javascript
/**
 * Folio — Nested Sidebar Page Tree, Favorites, Trash & Workspace Controls
 */

import { getState, scheduleSave, showToast, isVaultEnabled } from './storage.js';
import { esc, genId, getWorkspaceStats } from './markdown.js';

const collapsed = new Set();
let showTrash = false;

export function createPage({ parentId = null, title = 'Untitled', icon = '📄' } = {}) {
  const st = getState();
  const now = Date.now();
  const page = {
    id: genId('pg'),
    title,
    icon,
    parentId,
    favorite: false,
    blocks: [{ id: genId('b'), type: 'p', text: '' }],
    createdAt: now,
    updatedAt: now,
    trashedAt: null
  };
  st.pages.unshift(page);
  st.activePageId = page.id;
  st.activeView = 'page';
  if (parentId) collapsed.delete(parentId);
  scheduleSave();
  return page;
}

export function softDeletePage(pageId) {
  const st = getState();
  const now = Date.now();
  const toTrash = new Set([pageId]);
  // Cascade soft-delete to child pages
  let changed = true;
  while (changed) {
    changed = false;
    for (const p of st.pages) {
      if (p.parentId && toTrash.has(p.parentId) && !toTrash.has(p.id)) {
        toTrash.add(p.id);
        changed = true;
      }
    }
  }
  for (const p of st.pages) {
    if (toTrash.has(p.id)) p.trashedAt = now;
  }
  if (toTrash.has(st.activePageId)) {
    st.activePageId = st.pages.find(p => !p.trashedAt)?.id || null;
  }
  scheduleSave();
  showToast('Moved to Trash', 'info');
}

export function duplicatePage(pageId) {
  const st = getState();
  const src = st.pages.find(p => p.id === pageId);
  if (!src) return null;
  const now = Date.now();
  const copy = {
    ...JSON.parse(JSON.stringify(src)),
    id: genId('pg'),
    title: `${src.title || 'Untitled'} (Copy)`,
    createdAt: now,
    updatedAt: now,
    trashedAt: null,
    blocks: (src.blocks || []).map(b => ({ ...JSON.parse(JSON.stringify(b)), id: genId('b') }))
  };
  st.pages.unshift(copy);
  st.activePageId = copy.id;
  st.activeView = 'page';
  scheduleSave();
  showToast('Page duplicated', 'success');
  return copy;
}

export function renderSidebar(callbacks = {}) {
  const root = document.getElementById('sidebar-root');
  if (!root) return;
  const st = getState();
  if (!st) return;

  const activePages = st.pages.filter(p => !p.trashedAt);
  const trashedPages = st.pages.filter(p => p.trashedAt);
  const favorites = activePages.filter(p => p.favorite);
  const ws = getWorkspaceStats(st.pages);
  const vaultOn = isVaultEnabled();

  function renderTree(parentId = null, depth = 0) {
    const kids = activePages.filter(p => (p.parentId || null) === parentId);
    if (!kids.length) return '';
    return kids.map(p => {
      const subKids = activePages.filter(x => x.parentId === p.id);
      const isCol = collapsed.has(p.id);
      const isActive = st.activeView === 'page' && st.activePageId === p.id;
      return `
        <div class="tree-node">
          <div class="tree-row ${isActive ? 'active' : ''}" style="padding-left:${10 + depth * 14}px">
            <button type="button" class="tree-chev ${subKids.length ? '' : 'is-empty'}" data-tree-chev="${p.id}" aria-label="Toggle sub-pages">${isCol ? '▸' : '▾'}</button>
            <button type="button" class="tree-link" data-tree-open="${p.id}">
              <span class="tree-icon">${esc(p.icon || '📄')}</span>
              <span class="tree-title">${esc(p.title || 'Untitled')}</span>
            </button>
            <div class="tree-row-actions">
              <button type="button" data-tree-sub="${p.id}" title="Add sub-page" aria-label="Add sub-page">+</button>
              <button type="button" data-tree-del="${p.id}" title="Move to trash" aria-label="Move to trash">×</button>
            </div>
          </div>
          ${!isCol && subKids.length ? `<div class="tree-children">${renderTree(p.id, depth + 1)}</div>` : ''}
        </div>
      `;
    }).join('');
  }

  root.innerHTML = `
    <div class="sb-top">
      <button type="button" class="brand" id="btn-sb-home" aria-label="Folio home">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="6" y="4" width="12" height="16" rx="2.4" stroke="#FFFFFF" stroke-width="2"/>
            <line x1="9.2" y1="9" x2="14.8" y2="9" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="9.2" y1="12.5" x2="14.8" y2="12.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="9.2" y1="16" x2="12.5" y2="16" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </span>
        <span>folio<span class="brand-dot">.</span></span>
      </button>
      <button type="button" class="icon-btn sb-close-mobile" id="btn-sb-close" aria-label="Close menu">×</button>
    </div>

    <div class="sb-quick">
      <button type="button" class="sb-cmd-btn" id="btn-sb-search">
        <span>⌕ Search &amp; commands…</span>
        <kbd>⌘K</kbd>
      </button>
      <button type="button" class="sb-new-btn" id="btn-sb-new">+ New page</button>
    </div>

    <div class="sb-scroll">
      <div class="sb-section">
        <button type="button" class="sb-nav-item ${st.activeView === 'database' ? 'active' : ''}" id="btn-sb-database">
          <span>⊞</span><span>Tasks Database</span>
        </button>
      </div>

      ${favorites.length ? `
        <div class="sb-section">
          <div class="sb-label">Favorites</div>
          ${favorites.map(p => `
            <button type="button" class="sb-nav-item ${st.activeView === 'page' && st.activePageId === p.id ? 'active' : ''}" data-tree-open="${p.id}">
              <span>${esc(p.icon || '📄')}</span>
              <span class="tree-title">${esc(p.title || 'Untitled')}</span>
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div class="sb-section">
        <div class="sb-label">Pages</div>
        ${renderTree(null, 0) || '<div class="sb-empty">No pages yet.</div>'}
      </div>

      <div class="sb-section">
        <button type="button" class="sb-nav-item is-muted" id="btn-sb-trash">
          <span>🗑</span><span>Trash</span>${trashedPages.length ? `<span class="sb-badge">${trashedPages.length}</span>` : ''}
        </button>
        ${showTrash ? `
          <div class="trash-drawer">
            ${trashedPages.length ? trashedPages.map(p => `
              <div class="trash-row">
                <span class="tree-title">${esc(p.title || 'Untitled')}</span>
                <div>
                  <button type="button" data-trash-restore="${p.id}" title="Restore">↺</button>
                  <button type="button" data-trash-purge="${p.id}" title="Delete forever">×</button>
                </div>
              </div>
            `).join('') : '<div class="sb-empty">Trash is empty.</div>'}
          </div>
        ` : ''}
      </div>
    </div>

    <div class="sb-footer">
      <button type="button" class="sb-foot-btn ${vaultOn ? 'is-encrypted' : ''}" id="btn-sb-security">
        <span>${vaultOn ? '🔒 Vault & Sync' : '🛡 Security & Sync'}</span>
      </button>
      <div class="sb-foot-row">
        <button type="button" class="sb-mini-btn" id="btn-sb-history" title="Version history">History</button>
        <button type="button" class="sb-mini-btn" id="btn-sb-theme">${st.theme === 'dark' ? 'Light' : 'Dark'}</button>
        <button type="button" class="sb-mini-btn" id="btn-sb-stats" title="Workspace stats">${ws.words.toLocaleString()}w</button>
      </div>
    </div>
  `;

  root.querySelector('#btn-sb-close')?.addEventListener('click', () => callbacks.onCloseMobile?.());
  root.querySelector('#btn-sb-home')?.addEventListener('click', () => callbacks.onOpenFirst?.());
  root.querySelector('#btn-sb-search')?.addEventListener('click', () => callbacks.onOpenSearch?.());
  root.querySelector('#btn-sb-new')?.addEventListener('click', () => callbacks.onCreatePage?.(null));
  root.querySelector('#btn-sb-database')?.addEventListener('click', () => callbacks.onOpenDatabase?.());
  root.querySelector('#btn-sb-security')?.addEventListener('click', () => callbacks.onOpenSecurity?.());
  root.querySelector('#btn-sb-history')?.addEventListener('click', () => callbacks.onOpenHistory?.());
  root.querySelector('#btn-sb-theme')?.addEventListener('click', () => callbacks.onToggleTheme?.());
  root.querySelector('#btn-sb-stats')?.addEventListener('click', () => callbacks.onOpenStats?.());
  root.querySelector('#btn-sb-trash')?.addEventListener('click', () => { showTrash = !showTrash; renderSidebar(callbacks); });

  root.querySelectorAll('[data-tree-chev]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    const id = btn.getAttribute('data-tree-chev');
    if (collapsed.has(id)) collapsed.delete(id); else collapsed.add(id);
    renderSidebar(callbacks);
  }));
  root.querySelectorAll('[data-tree-open]').forEach(btn => btn.addEventListener('click', () => callbacks.onOpenPage?.(btn.getAttribute('data-tree-open'))));
  root.querySelectorAll('[data-tree-sub]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    callbacks.onCreatePage?.(btn.getAttribute('data-tree-sub'));
  }));
  root.querySelectorAll('[data-tree-del]').forEach(btn => btn.addEventListener('click', e => {
    e.stopPropagation();
    softDeletePage(btn.getAttribute('data-tree-del'));
    callbacks.onRefreshAll?.();
  }));
  root.querySelectorAll('[data-trash-restore]').forEach(btn => btn.addEventListener('click', () => {
    const p = st.pages.find(x => x.id === btn.getAttribute('data-trash-restore'));
    if (p) {
      p.trashedAt = null;
      p.parentId = null;
      st.activePageId = p.id;
      st.activeView = 'page';
      scheduleSave();
      showToast('Page restored', 'success');
      callbacks.onRefreshAll?.();
    }
  }));
  root.querySelectorAll('[data-trash-purge]').forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-trash-purge');
    st.pages = st.pages.filter(x => x.id !== id);
    scheduleSave();
    showToast('Deleted permanently', 'info');
    callbacks.onRefreshAll?.();
  }));
}
```

### `js/storage.js`

```javascript
/**
 * Folio — Local-First Storage Engine (IndexedDB primary + localStorage fallback)
 * Supports:
 * - Atomic debounced persistence
 * - Rolling automatic version snapshots (last 10)
 * - AES-256-GCM Vault Lock (stores only ciphertext when locked!)
 */

import { createSeedState } from './seed.js';
import { encryptPayload, decryptPayload, isEncryptedEnvelope } from './crypto.js';

const DB_NAME = 'folio_db_v1';
const STORE_NAME = 'workspace';
const KEY_MAIN = 'state';
const KEY_FALLBACK = 'folio_state_v1';
const KEY_VAULT = 'folio_vault_enc_v1';
const MAX_SNAPSHOTS = 10;

let state = null;
let vaultLocked = false;
let vaultPassphrase = null; // held ONLY in memory while unlocked
let saveTimer = null;
let lastSavedAt = Date.now();
let lastSnapshotAt = 0;
const listeners = new Set();

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(key) {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbSet(key, value) {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const req = tx.objectStore(STORE_NAME).put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    return true;
  } catch {
    return false;
  }
}

async function idbDel(key) {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const req = tx.objectStore(STORE_NAME).delete(key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // ignore
  }
}

export async function initStorage() {
  // 1. Check if an encrypted vault envelope exists at rest
  let enc = await idbGet(KEY_VAULT);
  if (!enc) {
    try {
      const raw = localStorage.getItem(KEY_VAULT);
      if (raw) enc = JSON.parse(raw);
    } catch {
      enc = null;
    }
  }
  if (isEncryptedEnvelope(enc)) {
    vaultLocked = true;
    state = null;
    return { locked: true };
  }

  // 2. Otherwise load plaintext workspace from IndexedDB or localStorage fallback
  let loaded = await idbGet(KEY_MAIN);
  if (!loaded) {
    try {
      const raw = localStorage.getItem(KEY_FALLBACK);
      if (raw) loaded = JSON.parse(raw);
    } catch {
      loaded = null;
    }
  }

  state = loaded && Array.isArray(loaded.pages) ? { ...createSeedState(), ...loaded } : createSeedState();
  if (!state.activePageId && state.pages.length) state.activePageId = state.pages.find(p => !p.trashedAt)?.id || state.pages[0].id;
  vaultLocked = false;
  await persistNow();
  return { locked: false };
}

export function getState() {
  return state;
}

export function setStateData(next) {
  state = { ...createSeedState(), ...next };
  scheduleSave();
  notify();
}

export function isVaultLocked() {
  return vaultLocked;
}

export function isVaultEnabled() {
  if (vaultPassphrase) return true;
  if (vaultLocked) return true;
  try {
    return Boolean(localStorage.getItem(KEY_VAULT));
  } catch {
    return false;
  }
}

export function getVaultPassphrase() {
  return vaultPassphrase;
}

export function getLastSavedAt() {
  return lastSavedAt;
}

export function subscribe(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function notify() {
  for (const cb of listeners) cb(state);
}

async function persistNow() {
  if (!state) return;
  if (vaultPassphrase) {
    // Vault active: persist ONLY AES-256-GCM ciphertext, wipe plaintext copies
    const env = await encryptPayload(state, vaultPassphrase);
    await idbSet(KEY_VAULT, env);
    await idbDel(KEY_MAIN);
    try {
      localStorage.setItem(KEY_VAULT, JSON.stringify(env));
      localStorage.removeItem(KEY_FALLBACK);
    } catch {
      // IndexedDB still has encrypted copy
    }
  } else {
    await idbSet(KEY_MAIN, state);
    try {
      localStorage.setItem(KEY_FALLBACK, JSON.stringify(state));
    } catch {
      // Ignore quota exceeded if workspace outgrows localStorage (IndexedDB holds it safely)
    }
  }
  lastSavedAt = Date.now();
  const el = document.getElementById('save-status');
  if (el) {
    el.textContent = vaultPassphrase ? 'Encrypted locally' : 'Saved locally';
    el.classList.toggle('is-encrypted', Boolean(vaultPassphrase));
  }
}

export function scheduleSave({ immediate = false } = {}) {
  if (!state) return;
  // Auto-snapshot at most every 5 minutes on edits
  const now = Date.now();
  if (now - lastSnapshotAt > 5 * 60 * 1000 && state.pages?.length) {
    createSnapshot('Auto-save');
    lastSnapshotAt = now;
  }
  if (saveTimer) clearTimeout(saveTimer);
  if (immediate) {
    persistNow();
    return;
  }
  const el = document.getElementById('save-status');
  if (el) el.textContent = 'Saving…';
  saveTimer = setTimeout(() => {
    saveTimer = null;
    persistNow();
  }, 320);
}

export function createSnapshot(label = 'Manual snapshot') {
  if (!state) return null;
  const snap = {
    id: `snap-${Date.now().toString(36)}`,
    label,
    at: Date.now(),
    pages: JSON.parse(JSON.stringify(state.pages)),
    database: JSON.parse(JSON.stringify(state.database))
  };
  state.snapshots = [snap, ...(state.snapshots || [])].slice(0, MAX_SNAPSHOTS);
  lastSnapshotAt = snap.at;
  return snap;
}

export function restoreSnapshot(snapId) {
  if (!state) return false;
  const snap = (state.snapshots || []).find(s => s.id === snapId);
  if (!snap) return false;
  createSnapshot('Before restore');
  state.pages = JSON.parse(JSON.stringify(snap.pages));
  state.database = JSON.parse(JSON.stringify(snap.database));
  if (!state.pages.some(p => p.id === state.activePageId && !p.trashedAt)) {
    state.activePageId = state.pages.find(p => !p.trashedAt)?.id || null;
  }
  scheduleSave({ immediate: true });
  notify();
  return true;
}

export async function enableVault(passphrase) {
  if (!state) throw new Error('Workspace not loaded.');
  vaultPassphrase = passphrase;
  vaultLocked = false;
  await persistNow();
  notify();
}

export async function disableVault() {
  if (!state) throw new Error('Unlock your vault first.');
  vaultPassphrase = null;
  vaultLocked = false;
  await idbDel(KEY_VAULT);
  try { localStorage.removeItem(KEY_VAULT); } catch { /* ignore */ }
  await persistNow();
  notify();
}

export async function lockVault() {
  if (!vaultPassphrase) return false;
  await persistNow();
  vaultPassphrase = null;
  state = null;
  vaultLocked = true;
  return true;
}

export async function unlockVault(passphrase) {
  let enc = await idbGet(KEY_VAULT);
  if (!enc) {
    try {
      const raw = localStorage.getItem(KEY_VAULT);
      if (raw) enc = JSON.parse(raw);
    } catch {
      enc = null;
    }
  }
  if (!isEncryptedEnvelope(enc)) throw new Error('No encrypted vault found.');
  const decrypted = await decryptPayload(enc, passphrase);
  state = { ...createSeedState(), ...decrypted };
  vaultPassphrase = passphrase;
  vaultLocked = false;
  lastSavedAt = Date.now();
  notify();
  return state;
}

export function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 220);
  }, 2400);
}
```

### `js/sync.js`

```javascript
/**
 * Folio — Zero-Knowledge GitHub Sync (Private Repo or Gist) & Encrypted Backups
 * PAT is stored in sessionStorage by default (cleared when tab closes).
 */

import { encryptPayload, decryptPayload, isEncryptedEnvelope } from './crypto.js';
import { getState, setStateData, scheduleSave } from './storage.js';
import { pageToMarkdown } from './markdown.js';

const TOKEN_SESSION_KEY = 'folio_gh_token_session';

export function getGitHubToken() {
  try {
    return sessionStorage.getItem(TOKEN_SESSION_KEY) || '';
  } catch {
    return '';
  }
}

export function setGitHubToken(token) {
  try {
    if (token) sessionStorage.setItem(TOKEN_SESSION_KEY, token.trim());
    else sessionStorage.removeItem(TOKEN_SESSION_KEY);
  } catch {
    // ignore
  }
}

function downloadBlob(content, filename, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function dateSlug() {
  return new Date().toISOString().slice(0, 10);
}

export function exportPageMarkdown(page) {
  const slug = (page.title || 'untitled').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page';
  downloadBlob(pageToMarkdown(page), `${slug}.md`, 'text/markdown;charset=utf-8');
}

export function exportWorkspacePlainJSON() {
  const payload = { ...getState(), exportedAt: new Date().toISOString(), format: 'folio-json-v1' };
  downloadBlob(JSON.stringify(payload, null, 2), `folio-backup-${dateSlug()}.json`, 'application/json');
}

export async function exportWorkspaceEncrypted(passphrase) {
  const env = await encryptPayload(getState(), passphrase);
  downloadBlob(JSON.stringify(env, null, 2), `folio-encrypted-${dateSlug()}.folio.enc`, 'application/json');
}

export async function parseImportedBackup(text, passphrase = '') {
  const parsed = JSON.parse(text);
  if (isEncryptedEnvelope(parsed)) {
    if (!passphrase) return { needsPassphrase: true, envelope: parsed };
    const data = await decryptPayload(parsed, passphrase);
    return { needsPassphrase: false, data };
  }
  if (parsed && Array.isArray(parsed.pages)) {
    return { needsPassphrase: false, data: parsed };
  }
  throw new Error('Unrecognized backup file format.');
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToUtf8(b64) {
  const binary = atob(b64.replace(/\s+/g, ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/**
 * Push workspace to GitHub (private Repo file or secret Gist).
 * Encrypts client-side with AES-256-GCM when encryptBeforeSync is enabled.
 */
export async function pushToGitHub({ mode, repo, branch = 'main', path = 'folio-backup.enc.json', gistId = '', token, passphrase = '', encryptBeforeSync = true }) {
  if (!token) throw new Error('GitHub Personal Access Token is required.');
  const state = getState();
  const payloadObj = encryptBeforeSync
    ? await encryptPayload(state, passphrase)
    : { ...state, syncedAt: new Date().toISOString() };
  const bodyString = JSON.stringify(payloadObj, null, 2);

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json'
  };

  if (mode === 'gist') {
    const method = gistId ? 'PATCH' : 'POST';
    const url = gistId ? `https://api.github.com/gists/${encodeURIComponent(gistId)}` : 'https://api.github.com/gists';
    const res = await fetch(url, {
      method,
      headers,
      body: JSON.stringify({
        description: 'Folio Encrypted Workspace Backup',
        public: false,
        files: { [path || 'folio-backup.enc.json']: { content: bodyString } }
      })
    });
    if (!res.ok) throw new Error(`GitHub Gist push failed (${res.status}). Check token scope ("gist").`);
    const out = await res.json();
    state.syncConfig = { ...state.syncConfig, mode, gistId: out.id, path, encryptBeforeSync, lastSyncAt: Date.now() };
    scheduleSave({ immediate: true });
    return { gistId: out.id, encrypted: encryptBeforeSync };
  }

  if (!repo || !repo.includes('/')) throw new Error('Enter repo as owner/repository.');
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${path.replace(/^\/+/, '')}`;
  let existingSha = null;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
  if (getRes.ok) {
    const existing = await getRes.json();
    existingSha = existing.sha || null;
  }
  const putRes = await fetch(apiUrl, {
    method: 'PUT',
    headers,
    body: JSON.stringify({
      message: `Folio sync ${new Date().toISOString()}`,
      content: utf8ToBase64(bodyString),
      branch,
      ...(existingSha ? { sha: existingSha } : {})
    })
  });
  if (!putRes.ok) throw new Error(`GitHub Repo push failed (${putRes.status}). Check token scope ("repo") & branch.`);
  state.syncConfig = { ...state.syncConfig, mode, repo, branch, path, encryptBeforeSync, lastSyncAt: Date.now() };
  scheduleSave({ immediate: true });
  return { repo, path, encrypted: encryptBeforeSync };
}

/**
 * Pull workspace from GitHub (private Repo file or secret Gist) and decrypt if encrypted.
 */
export async function pullFromGitHub({ mode, repo, branch = 'main', path = 'folio-backup.enc.json', gistId = '', token, passphrase = '' }) {
  if (!token) throw new Error('GitHub Personal Access Token is required.');
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json'
  };
  let contentStr = '';
  if (mode === 'gist') {
    if (!gistId) throw new Error('Gist ID is required to pull.');
    const res = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, { headers });
    if (!res.ok) throw new Error(`GitHub Gist pull failed (${res.status}).`);
    const gist = await res.json();
    const fileObj = gist.files?.[path] || Object.values(gist.files || {})[0];
    if (!fileObj?.content) throw new Error('No backup file found in that Gist.');
    contentStr = fileObj.content;
  } else {
    if (!repo || !repo.includes('/')) throw new Error('Enter repo as owner/repository.');
    const apiUrl = `https://api.github.com/repos/${repo}/contents/${path.replace(/^\/+/, '')}?ref=${encodeURIComponent(branch)}`;
    const res = await fetch(apiUrl, { headers });
    if (!res.ok) throw new Error(`GitHub Repo pull failed (${res.status}).`);
    const file = await res.json();
    if (!file?.content) throw new Error('Backup file is empty.');
    contentStr = base64ToUtf8(file.content);
  }

  const parsed = await parseImportedBackup(contentStr, passphrase);
  if (parsed.needsPassphrase) throw new Error('This remote backup is encrypted — enter its passphrase to pull.');
  setStateData(parsed.data);
  const st = getState();
  st.syncConfig = { ...st.syncConfig, mode, repo, branch, path, gistId, lastSyncAt: Date.now() };
  scheduleSave({ immediate: true });
  return parsed.data;
}
```

### `manifest.json`

```json
{
  "name": "Folio — Local Encrypted Workspace",
  "short_name": "Folio",
  "description": "Calm, local-first Notion-style notes & databases with AES-256 encryption, word counter, and zero-knowledge GitHub sync.",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#F7F6F2",
  "theme_color": "#F7F6F2",
  "orientation": "portrait-primary",
  "categories": ["productivity", "utilities"],
  "icons": [
    {
      "src": "icons/icon-192.png",
      "type": "image/png",
      "sizes": "192x192",
      "purpose": "any maskable"
    },
    {
      "src": "icons/icon-512.png",
      "type": "image/png",
      "sizes": "512x512",
      "purpose": "any maskable"
    },
    {
      "src": "favicon.svg",
      "type": "image/svg+xml",
      "sizes": "any"
    }
  ]
}
```

### `package.json`

```json
{
  "name": "folio",
  "version": "1.0.0",
  "description": "Local-first, encrypted Notion-style workspace with block editor, databases, word counter, and zero-knowledge GitHub sync.",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "test": "node --test test/*.test.js",
    "check": "node --test test/*.test.js"
  },
  "engines": {
    "node": ">=20.0.0"
  }
}
```

### `server.js`

```javascript
import http from 'node:http';
import { stat, realpath } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};
const ROOT_FILES = new Set(['index.html', 'style.css', 'favicon.svg', 'manifest.json']);
const PUBLIC_DIRS = new Set(['js', 'icons']);

const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.github.com; object-src 'none'; base-uri 'none'; frame-src 'none'"
  );
  const reply = (status, text) => {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(text);
  };
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    reply(405, 'Method not allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    reply(400, 'Invalid URL');
    return;
  }
  if (pathname.includes('\0') || pathname.includes('\\')) {
    reply(400, 'Invalid path');
    return;
  }
  const rel = pathname === '/' ? 'index.html' : pathname.slice(1);
  const parts = rel.split('/');
  if (parts.some(p => p.startsWith('.')) || (!ROOT_FILES.has(rel) && !PUBLIC_DIRS.has(parts[0]))) {
    reply(404, 'Not found');
    return;
  }
  const ext = path.extname(rel).toLowerCase();
  if (!MIME[ext]) {
    reply(404, 'Not found');
    return;
  }
  try {
    const actual = await realpath(path.resolve(rootDir, rel));
    if (!actual.startsWith(rootDir + path.sep)) {
      reply(403, 'Forbidden');
      return;
    }
    const info = await stat(actual);
    if (!info.isFile()) {
      reply(404, 'Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext],
      'Content-Length': info.size,
      'Cache-Control': 'no-cache'
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    createReadStream(actual).pipe(res);
  } catch {
    reply(404, 'Not found');
  }
});

const port = Number(process.argv.slice(2).find(v => /^\d+$/.test(v)) || 8085);
server.listen(port, '127.0.0.1', () => {
  console.log(`Folio at http://127.0.0.1:${port}`);
});
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
```

### `style.css`

```css
/* ==========================================================================
   Folio — Minimalistic Editorial Local-First Notion Workspace
   Warm alabaster stationery, deep obsidian dark mode, iPhone 15 & print ready.
   ========================================================================== */

:root,
html[data-theme="light"] {
  --bg: #F7F6F2;
  --nav-bg: #F1EFEA;
  --surface: #FFFFFF;
  --surface-2: #F1EFEA;
  --surface-3: #E6E3DB;

  --text: #191918;
  --text-2: #656560;
  --text-3: #93928C;

  --border: rgba(25, 25, 24, 0.08);
  --border-strong: rgba(25, 25, 24, 0.16);

  --accent: #2F54EB;
  --accent-hover: #2443C9;
  --accent-soft: rgba(47, 84, 235, 0.09);
  --accent-text: #FFFFFF;

  --sage: #2B8A3E;
  --sage-soft: rgba(43, 138, 62, 0.10);
  --warm: #C94A1E;
  --warm-soft: rgba(201, 74, 30, 0.10);

  --shadow: 0 1px 2px rgba(25, 25, 24, 0.04), 0 4px 16px rgba(25, 25, 24, 0.03);
  --shadow-lg: 0 12px 34px rgba(25, 25, 24, 0.12), 0 2px 8px rgba(25, 25, 24, 0.05);
}

html[data-theme="dark"] {
  --bg: #111214;
  --nav-bg: #16171A;
  --surface: #1A1B1F;
  --surface-2: #22242A;
  --surface-3: #2C2F37;

  --text: #ECECE9;
  --text-2: #9A9CA3;
  --text-3: #6C7078;

  --border: rgba(255, 255, 255, 0.08);
  --border-strong: rgba(255, 255, 255, 0.16);

  --accent: #6C8CFF;
  --accent-hover: #85A0FF;
  --accent-soft: rgba(108, 140, 255, 0.14);
  --accent-text: #111214;

  --sage: #51CF66;
  --sage-soft: rgba(81, 207, 102, 0.14);
  --warm: #FF922B;
  --warm-soft: rgba(255, 146, 43, 0.14);

  --shadow: 0 2px 12px rgba(0, 0, 0, 0.30);
  --shadow-lg: 0 14px 36px rgba(0, 0, 0, 0.55);
}

*, *::before, *::after { box-sizing: border-box; }

html, body {
  margin: 0;
  padding: 0;
  background: var(--bg);
  color: var(--text);
  font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  letter-spacing: -0.01em;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  overflow-x: hidden;
}

button, a, input, select, textarea { font-family: inherit; touch-action: manipulation; }

.hidden { display: none !important; }
.only-mobile { display: none; }

/* Buttons & Inputs */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 36px;
  padding: 7px 14px;
  border-radius: 9px;
  border: 1px solid transparent;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.btn-sm { min-height: 32px; padding: 5px 12px; font-size: 12.5px; border-radius: 8px; }
.btn-primary { background: var(--accent); color: var(--accent-text); }
.btn-primary:hover { background: var(--accent-hover); }
.btn-secondary { background: var(--surface); color: var(--text); border-color: var(--border); }
.btn-secondary:hover { background: var(--surface-2); border-color: var(--border-strong); }
.btn-cta-full { width: 100%; min-height: 44px; border-radius: 999px; font-size: 14px; }
.file-btn { cursor: pointer; }

.icon-btn, .tb-btn {
  min-width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-2);
  font-size: 14px;
  font-weight: 550;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 7px;
}
.icon-btn:hover, .tb-btn:hover { background: var(--surface-2); color: var(--text); border-color: var(--border); }
.tb-btn.is-active { background: var(--accent-soft); color: var(--accent); }

input[type="text"], input[type="search"], input[type="password"], input[type="number"], input[type="date"], select, textarea {
  font-family: inherit;
  color: var(--text);
}

.field { display: block; margin-bottom: 10px; }
.field > span { display: block; font-size: 11.5px; font-weight: 600; color: var(--text-2); margin-bottom: 4px; }
.field input, .field select {
  width: 100%;
  min-height: 36px;
  padding: 7px 11px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 13.5px;
}
.field input:focus, .field select:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
.field.is-inline { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 12px; }
.field.is-inline input { width: 110px; }

/* Brand Mark */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: none;
  border: none;
  color: var(--text);
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.035em;
  cursor: pointer;
  padding: 2px;
}
.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: #141518;
  border: 1px solid rgba(255, 255, 255, 0.12);
  flex-shrink: 0;
}
html[data-theme="dark"] .brand-mark { background: #23252C; }
.brand-mark svg { width: 17px; height: 17px; }
.brand-mark.is-lg { width: 48px; height: 48px; border-radius: 14px; margin: 0 auto 14px; }
.brand-mark.is-lg svg { width: 30px; height: 30px; }
.brand-dot { color: var(--accent); }

/* Shell Layout */
.app-shell { display: flex; min-height: 100dvh; }
.drawer-backdrop { display: none; }

.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 256px;
  background: var(--nav-bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  z-index: 100;
  transition: transform 0.2s ease;
}
body.is-focus .sidebar { transform: translateX(-100%); }
body.is-focus .workspace-main { margin-left: 0; }

.sb-top { display: flex; align-items: center; justify-content: space-between; padding: 16px 14px 10px; }
.sb-close-mobile { display: none; }

.sb-quick { padding: 0 12px 10px; display: flex; flex-direction: column; gap: 6px; }
.sb-cmd-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 34px;
  padding: 0 10px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-2);
  font-size: 12.5px;
  cursor: pointer;
}
.sb-cmd-btn:hover { border-color: var(--border-strong); color: var(--text); }
.sb-cmd-btn kbd { font-family: inherit; font-size: 10.5px; padding: 1px 5px; border-radius: 5px; background: var(--surface-2); color: var(--text-3); }
.sb-new-btn {
  width: 100%;
  min-height: 34px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: var(--accent);
  color: var(--accent-text);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.sb-new-btn:hover { background: var(--accent-hover); }

.sb-scroll { flex: 1; overflow-y: auto; padding: 4px 8px 14px; }
.sb-section { margin-bottom: 14px; }
.sb-label { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-3); padding: 4px 10px; }
.sb-empty { font-size: 12px; color: var(--text-3); padding: 6px 12px; }

.sb-nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 32px;
  padding: 5px 10px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--text-2);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
}
.sb-nav-item:hover { background: rgba(25, 25, 24, 0.04); color: var(--text); }
html[data-theme="dark"] .sb-nav-item:hover { background: rgba(255, 255, 255, 0.05); }
.sb-nav-item.active { background: var(--surface); border-color: var(--border); color: var(--text); font-weight: 600; box-shadow: var(--shadow); }
.sb-nav-item.is-muted { color: var(--text-3); }
.sb-badge { margin-left: auto; font-size: 10.5px; font-weight: 700; padding: 0 6px; border-radius: 999px; background: var(--warm-soft); color: var(--warm); }

.tree-row {
  display: flex;
  align-items: center;
  gap: 2px;
  min-height: 31px;
  padding-right: 6px;
  border-radius: 8px;
  color: var(--text-2);
}
.tree-row:hover { background: rgba(25, 25, 24, 0.04); color: var(--text); }
html[data-theme="dark"] .tree-row:hover { background: rgba(255, 255, 255, 0.05); }
.tree-row.active { background: var(--surface); color: var(--text); font-weight: 600; box-shadow: var(--shadow); }
.tree-chev { width: 18px; height: 22px; border: none; background: none; color: var(--text-3); cursor: pointer; padding: 0; font-size: 10px; }
.tree-chev.is-empty { visibility: hidden; }
.tree-link { flex: 1; display: flex; align-items: center; gap: 6px; min-width: 0; border: none; background: none; color: inherit; font-size: 13px; text-align: left; padding: 4px 2px; cursor: pointer; }
.tree-icon { font-size: 13px; flex-shrink: 0; }
.tree-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tree-row-actions { display: flex; gap: 2px; opacity: 0; transition: opacity 0.12s ease; }
.tree-row:hover .tree-row-actions { opacity: 1; }
.tree-row-actions button { width: 22px; height: 22px; border: none; background: none; color: var(--text-3); border-radius: 5px; cursor: pointer; font-size: 14px; padding: 0; }
.tree-row-actions button:hover { background: var(--surface-3); color: var(--text); }

.trash-drawer { padding: 4px 8px; }
.trash-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 4px 6px; font-size: 12px; color: var(--text-2); }
.trash-row button { border: none; background: none; color: var(--text-3); cursor: pointer; padding: 2px 5px; border-radius: 4px; }
.trash-row button:hover { background: var(--surface-3); color: var(--text); }

.sb-footer { padding: 10px 12px 14px; border-top: 1px solid var(--border); display: flex; flex-direction: column; gap: 6px; }
.sb-foot-btn {
  width: 100%;
  min-height: 34px;
  border-radius: 9px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
}
.sb-foot-btn.is-encrypted { color: var(--sage); border-color: rgba(43, 138, 62, 0.25); background: var(--sage-soft); }
.sb-foot-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; }
.sb-mini-btn { min-height: 28px; border-radius: 7px; border: 1px solid var(--border); background: var(--surface); color: var(--text-2); font-size: 11.5px; font-weight: 550; cursor: pointer; font-variant-numeric: tabular-nums; }
.sb-mini-btn:hover { color: var(--text); border-color: var(--border-strong); }

/* Main Area */
.workspace-main { flex: 1; margin-left: 256px; display: flex; flex-direction: column; min-height: 100dvh; transition: margin-left 0.2s ease; }

.topbar {
  position: sticky;
  top: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 48px;
  padding: 6px 18px;
  background: rgba(247, 246, 242, 0.85);
  backdrop-filter: blur(18px) saturate(180%);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  border-bottom: 1px solid var(--border);
}
html[data-theme="dark"] .topbar { background: rgba(17, 18, 20, 0.85); }
.topbar-left, .topbar-right { display: flex; align-items: center; gap: 4px; }
.save-status { font-size: 12px; color: var(--text-3); font-weight: 550; }
.save-status.is-encrypted { color: var(--sage); }

.editor-scroll { flex: 1; padding: 34px 28px 96px; }

/* Page Canvas & Fonts */
.page-canvas { max-width: 720px; margin: 0 auto; }
.page-canvas.is-wide { max-width: 1040px; }
.page-canvas.font-serif { font-family: Georgia, "Times New Roman", serif; }
.page-canvas.font-mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }

.page-header-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.page-icon-wrap { position: relative; }
.page-icon-btn { width: 52px; height: 52px; border-radius: 14px; border: 1px solid transparent; background: transparent; font-size: 36px; line-height: 1; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
.page-icon-btn:hover { background: var(--surface-2); border-color: var(--border); }
.icon-picker { position: absolute; top: 58px; left: 0; z-index: 90; width: 236px; padding: 8px; border-radius: 12px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-lg); display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
.icon-picker button { height: 42px; font-size: 20px; border: none; background: transparent; border-radius: 8px; cursor: pointer; }
.icon-picker button:hover { background: var(--surface-2); }

.page-header-actions { display: flex; gap: 6px; }
.chip-btn { min-height: 30px; padding: 4px 10px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--text-2); font-size: 12px; font-weight: 550; cursor: pointer; }
.chip-btn:hover { color: var(--text); border-color: var(--border-strong); }
.chip-btn.is-active { color: #D97706; background: rgba(217, 119, 6, 0.10); border-color: rgba(217, 119, 6, 0.25); }

.page-title-input {
  width: 100%;
  border: none;
  background: transparent;
  font-size: clamp(28px, 4.5vw, 38px);
  font-weight: 750;
  letter-spacing: -0.035em;
  line-height: 1.2;
  padding: 6px 0 18px;
  margin: 0;
  color: var(--text);
}
.page-title-input:focus { outline: none; }

/* Block Editor */
.blocks-container { display: flex; flex-direction: column; gap: 2px; }
.blk-row { position: relative; display: flex; align-items: flex-start; border-radius: 8px; padding: 3px 4px; margin-left: -58px; padding-left: 58px; }
.blk-row.is-drop-target { box-shadow: 0 -2px 0 var(--accent); }
.block-actions { position: absolute; left: 0; top: 4px; width: 54px; display: flex; align-items: center; gap: 0; opacity: 0; transition: opacity 0.12s ease; }
.blk-row:hover .block-actions, .blk-row:focus-within .block-actions { opacity: 1; }
.blk-btn { width: 18px; height: 22px; border: none; background: none; color: var(--text-3); cursor: pointer; padding: 0; font-size: 13px; border-radius: 4px; display: inline-flex; align-items: center; justify-content: center; }
.blk-btn:hover { background: var(--surface-3); color: var(--text); }
.drag-handle { cursor: grab; font-size: 11px; }

.blk-inner { display: flex; align-items: flex-start; gap: 9px; width: 100%; }
.blk-text-col { flex: 1; min-width: 0; }
.blk-input {
  width: 100%;
  border: none;
  background: transparent;
  resize: none;
  overflow: hidden;
  padding: 2px 0;
  margin: 0;
  font-size: 15px;
  line-height: 1.62;
  color: var(--text);
}
.blk-input:focus { outline: none; }
.blk-input::placeholder { color: var(--text-3); opacity: 0.7; }

.blk-input.type-h1 { font-size: 26px; font-weight: 700; letter-spacing: -0.025em; margin-top: 12px; line-height: 1.3; }
.blk-input.type-h2 { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; margin-top: 10px; line-height: 1.35; }
.blk-input.type-h3 { font-size: 16.5px; font-weight: 650; margin-top: 8px; }

.blk-row.type-quote .blk-inner { border-left: 3px solid var(--border-strong); padding: 2px 0 2px 14px; }
.blk-input.type-quote { font-style: italic; color: var(--text-2); }

.blk-row.type-callout .blk-inner { background: var(--surface-2); border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; margin: 4px 0; }
.blk-callout-icon { font-size: 17px; line-height: 1.45; }

.blk-check { width: 18px; height: 18px; margin-top: 4px; border-radius: 5px; border: 1.6px solid var(--border-strong); background: var(--surface); color: #FFF; font-size: 11px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; padding: 0; }
.blk-check.checked { background: var(--accent); border-color: var(--accent); }
.blk-row.is-checked .blk-input { text-decoration: line-through; color: var(--text-3); }

.blk-bullet { width: 16px; text-align: center; font-size: 17px; line-height: 1.5; color: var(--text-2); flex-shrink: 0; }
.blk-num { min-width: 18px; font-size: 14px; line-height: 1.72; color: var(--text-2); font-variant-numeric: tabular-nums; flex-shrink: 0; }

.blk-divider { width: 100%; border: none; border-top: 1px solid var(--border-strong); margin: 14px 0; }

.blk-code-wrap { width: 100%; background: var(--surface-2); border: 1px solid var(--border); border-radius: 11px; overflow: hidden; margin: 6px 0; }
.blk-code-head { display: flex; justify-content: space-between; align-items: center; padding: 6px 12px; border-bottom: 1px solid var(--border); font-size: 11.5px; color: var(--text-3); }
.blk-copy-btn { border: 1px solid var(--border); background: var(--surface); color: var(--text-2); font-size: 11px; font-weight: 600; border-radius: 6px; padding: 2px 8px; cursor: pointer; }
.blk-input.is-code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.55; padding: 12px; }

.blk-toggle-shell { width: 100%; }
.blk-toggle-head { display: flex; align-items: flex-start; gap: 6px; }
.blk-toggle-btn { width: 22px; height: 26px; border: none; background: none; color: var(--text-2); font-size: 12px; cursor: pointer; flex-shrink: 0; }
.blk-input.is-toggle-title { font-weight: 600; }
.blk-input.is-toggle-detail { margin-left: 28px; width: calc(100% - 28px); color: var(--text-2); font-size: 14px; padding-top: 2px; }

/* Inline Formatted Preview (Notion/Obsidian Live Preview: crisp text at rest, raw editor on focus) */
.blk-preview {
  font-size: 15px;
  color: var(--text);
  padding: 2px 0;
  line-height: 1.62;
  cursor: text;
  word-wrap: break-word;
}
.blk-preview.type-quote { font-style: italic; color: var(--text-2); }
.blk-preview.type-h1 { font-size: 26px; font-weight: 700; letter-spacing: -0.025em; margin-top: 12px; line-height: 1.3; }
.blk-preview.type-h2 { font-size: 20px; font-weight: 700; letter-spacing: -0.02em; margin-top: 10px; line-height: 1.35; }
.blk-preview.type-h3 { font-size: 16.5px; font-weight: 650; margin-top: 8px; }
.blk-row.is-checked .blk-preview { text-decoration: line-through; color: var(--text-3); }
.blk-row.has-preview:not(:focus-within):not(.is-editing) .blk-input { display: none; }
.blk-row.has-preview:focus-within .blk-preview,
.blk-row.has-preview.is-editing .blk-preview { display: none; }
.md-code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.9em; padding: 1px 5px; border-radius: 5px; background: var(--surface-2); color: var(--accent); }
.md-link { color: var(--accent); text-decoration: underline; }
.md-wikilink { border: none; background: var(--accent-soft); color: var(--accent); font-size: 0.92em; font-weight: 600; padding: 0 5px; border-radius: 5px; cursor: pointer; }

.add-block-tail { margin-top: 14px; border: none; background: none; color: var(--text-3); font-size: 13px; cursor: pointer; padding: 6px 4px; border-radius: 7px; }
.add-block-tail:hover { color: var(--text); background: var(--surface-2); }

/* Sub-pages & Backlinks */
.subpages-strip, .backlinks-strip { margin-top: 26px; padding-top: 14px; border-top: 1px solid var(--border); }
.strip-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-3); margin-bottom: 8px; }
.subpages-grid { display: flex; flex-wrap: wrap; gap: 8px; }
.subpage-pill { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font-size: 13px; font-weight: 550; cursor: pointer; box-shadow: var(--shadow); }
.subpage-pill:hover { border-color: var(--border-strong); }

/* Slash Menu */
.slash-menu { position: fixed; z-index: 1500; width: 244px; max-height: 300px; overflow-y: auto; padding: 6px; border-radius: 13px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow-lg); }
.slash-menu-head { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-3); padding: 4px 8px; }
.slash-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 7px 9px; border: none; border-radius: 8px; background: transparent; color: var(--text); text-align: left; cursor: pointer; }
.slash-item:hover, .slash-item.active { background: var(--accent-soft); }
.slash-icon { width: 26px; height: 26px; border-radius: 6px; background: var(--surface-2); display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; flex-shrink: 0; }
.slash-copy strong { display: block; font-size: 12.5px; line-height: 1.25; }
.slash-copy small { display: block; font-size: 11px; color: var(--text-3); }

/* Live Word Counter Footer */
.word-counter-bar {
  position: fixed;
  bottom: 12px;
  right: 16px;
  z-index: 50;
}
.wc-trigger {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 32px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.90);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: var(--text-2);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  box-shadow: var(--shadow);
  cursor: pointer;
}
html[data-theme="dark"] .wc-trigger { background: rgba(26, 27, 31, 0.90); }
.wc-trigger strong { color: var(--text); font-weight: 700; }
.wc-goal-pill { padding: 1px 7px; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-weight: 700; font-size: 10.5px; }

/* Database (Table & Kanban Board) */
.db-canvas { max-width: 1040px; margin: 0 auto; }
.db-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
.db-head h2 { margin: 0 0 2px; font-size: 26px; letter-spacing: -0.03em; }
.db-head p { margin: 0; font-size: 13px; color: var(--text-2); }
.db-toolbar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 16px; }
.db-toolbar input { flex: 1; min-width: 180px; min-height: 36px; padding: 6px 12px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); }
.db-toolbar select { min-height: 36px; padding: 6px 10px; border-radius: 9px; border: 1px solid var(--border); background: var(--surface); }

.segmented-bar { display: inline-flex; gap: 2px; padding: 3px; border-radius: 10px; background: var(--surface-2); border: 1px solid var(--border); }
.seg-btn { border: none; background: transparent; color: var(--text-2); font-size: 12.5px; font-weight: 600; padding: 5px 12px; border-radius: 7px; cursor: pointer; }
.seg-btn.active { background: var(--surface); color: var(--text); box-shadow: var(--shadow); }

.db-table-wrap { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; overflow-x: auto; box-shadow: var(--shadow); }
.db-table { width: 100%; border-collapse: collapse; min-width: 620px; }
.db-table th { text-align: left; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-3); padding: 10px 12px; border-bottom: 1px solid var(--border); background: var(--surface-2); }
.db-table td { padding: 6px 10px; border-bottom: 1px solid var(--border); }
.db-table tr:last-child td { border-bottom: none; }
.db-cell-input { width: 100%; border: none; background: transparent; font-size: 13.5px; padding: 4px; color: var(--text); }
.db-cell-input.is-bold { font-weight: 650; }
.db-cell-input.is-tag { max-width: 110px; }
.db-cell-input.is-date { max-width: 135px; font-size: 12px; color: var(--text-2); }
.db-select { border: 1px solid var(--border); border-radius: 999px; padding: 3px 9px; font-size: 12px; font-weight: 600; background: var(--surface-2); color: var(--text); cursor: pointer; }
.db-select.is-status-done { background: var(--sage-soft); color: var(--sage); border-color: transparent; }
.db-select.is-status-in-progress { background: var(--accent-soft); color: var(--accent); border-color: transparent; }
.db-select.is-prio-high { background: var(--warm-soft); color: var(--warm); border-color: transparent; }
.db-empty { text-align: center; padding: 26px; color: var(--text-3); }

.kanban-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.kanban-col { background: var(--surface-2); border: 1px solid var(--border); border-radius: 14px; padding: 12px; }
.kanban-col-head { display: flex; align-items: center; gap: 7px; font-size: 13px; margin-bottom: 10px; }
.kanban-count { margin-left: auto; font-size: 11.5px; color: var(--text-3); font-variant-numeric: tabular-nums; }
.status-dot { width: 8px; height: 8px; border-radius: 3px; background: var(--text-3); }
.status-dot.is-status-in-progress { background: var(--accent); }
.status-dot.is-status-done { background: var(--sage); }
.kanban-cards { display: flex; flex-direction: column; gap: 8px; }
.kanban-card { background: var(--surface); border: 1px solid var(--border); border-radius: 11px; padding: 10px; box-shadow: var(--shadow); }
.kanban-meta { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; margin: 6px 0; }
.kanban-due { font-size: 11px; color: var(--text-3); }
.kanban-actions { display: flex; justify-content: space-between; align-items: center; margin-top: 6px; }
.pill-tag { font-size: 10.5px; font-weight: 600; padding: 2px 7px; border-radius: 999px; background: var(--surface-2); color: var(--text-2); }
.pill-tag.is-prio-high { background: var(--warm-soft); color: var(--warm); }

/* Modals, Security & Lock Screen */
.modal-overlay { position: fixed; inset: 0; background: rgba(17, 18, 20, 0.44); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); display: flex; align-items: center; justify-content: center; padding: 18px; z-index: 1000; }
.modal-card { width: 100%; max-width: 460px; max-height: calc(100dvh - 36px); overflow-y: auto; -webkit-overflow-scrolling: touch; background: var(--surface); border: 1px solid var(--border); border-radius: 18px; padding: 22px; box-shadow: var(--shadow-lg); }
.modal-card.is-wide-modal { max-width: 560px; }
.modal-card.is-palette { padding: 12px; max-width: 520px; }
.modal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
.modal-head h3 { margin: 0; font-size: 18px; }
.modal-sub { font-size: 12.5px; color: var(--text-2); margin: 0 0 12px; line-height: 1.5; }
.modal-note { font-size: 11.5px; color: var(--text-3); margin-top: 10px; line-height: 1.45; }

.cmd-search-wrap { display: flex; align-items: center; gap: 8px; padding: 4px 6px 10px; border-bottom: 1px solid var(--border); }
.cmd-search-wrap input { flex: 1; border: none; background: transparent; font-size: 15px; }
.cmd-search-wrap input:focus { outline: none; }
.cmd-results { max-height: 360px; overflow-y: auto; padding-top: 8px; }
.cmd-group-label { font-size: 10.5px; font-weight: 700; text-transform: uppercase; color: var(--text-3); padding: 6px 8px 3px; }
.cmd-item { display: flex; align-items: center; gap: 10px; width: 100%; padding: 8px 10px; border: none; border-radius: 9px; background: transparent; color: var(--text); text-align: left; cursor: pointer; font-size: 13.5px; }
.cmd-item:hover { background: var(--accent-soft); }

.stats-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
.stat-box { background: var(--surface-2); border: 1px solid var(--border); border-radius: 11px; padding: 12px; text-align: center; font-variant-numeric: tabular-nums; }
.stat-box strong { display: block; font-size: 20px; }
.stat-box span { font-size: 11px; color: var(--text-3); }
.goal-meta { display: flex; justify-content: space-between; font-size: 12.5px; margin-bottom: 6px; }
.goal-bar { height: 8px; border-radius: 999px; background: var(--surface-2); overflow: hidden; }
.goal-bar div { height: 100%; background: var(--accent); }
.ws-stats-foot { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--border); font-size: 12.5px; color: var(--text-2); }

.sec-section { padding: 14px 0; border-top: 1px solid var(--border); }
.sec-section:first-of-type { border-top: none; padding-top: 4px; }
.sec-section h4 { margin: 0 0 6px; font-size: 14px; }
.sec-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.sec-btn-row { display: flex; gap: 8px; margin-top: 10px; }
.sec-btn-row.is-wrap { flex-wrap: wrap; }
.sec-status { padding: 9px 12px; border-radius: 9px; font-size: 12.5px; background: var(--sage-soft); color: var(--sage); }
.pw-strength { font-size: 11.5px; color: var(--text-3); margin-bottom: 8px; }
.check-row { display: flex; align-items: center; gap: 8px; font-size: 12.5px; color: var(--text-2); margin: 8px 0; cursor: pointer; }

.snap-list { margin-top: 12px; display: flex; flex-direction: column; gap: 6px; }
.snap-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 10px; background: var(--surface-2); border: 1px solid var(--border); }
.snap-row strong { display: block; font-size: 13px; }
.snap-row small { color: var(--text-3); font-size: 11.5px; }

.lock-screen { position: fixed; inset: 0; background: var(--bg); display: flex; align-items: center; justify-content: center; padding: 20px; z-index: 2500; }
.lock-card { width: 100%; max-width: 380px; background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 32px 26px; text-align: center; box-shadow: var(--shadow-lg); }
.lock-card h1 { margin: 0 0 6px; font-size: 26px; letter-spacing: -0.04em; }
.lock-card p { margin: 0 0 18px; font-size: 13px; color: var(--text-2); }
.lock-card input { width: 100%; min-height: 44px; padding: 10px 14px; border-radius: 11px; border: 1px solid var(--border); background: var(--surface-2); font-size: 15px; margin-bottom: 8px; }
.unlock-error { min-height: 18px; font-size: 12px; color: var(--warm); margin-bottom: 8px; }

.toast-container { position: fixed; top: 58px; right: 18px; z-index: 2000; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
.toast { padding: 9px 14px; border-radius: 10px; background: var(--surface); border: 1px solid var(--border); font-size: 12.5px; font-weight: 600; box-shadow: var(--shadow-lg); }
.toast-success { color: var(--sage); }
.toast-error { color: var(--warm); }
.toast.fade-out { opacity: 0; transition: opacity 0.2s ease; }

.empty-msg { text-align: center; padding: 24px; color: var(--text-3); }
.empty-workspace { text-align: center; padding: 80px 20px; color: var(--text-2); }

/* Print / PDF Stylesheet */
@media print {
  .sidebar, .topbar, .word-counter-bar, .block-actions, .add-block-tail, .page-header-actions { display: none !important; }
  .workspace-main { margin-left: 0 !important; }
  .editor-scroll { padding: 0 !important; }
  body { background: #FFF !important; color: #000 !important; }
}

/* ==========================================================================
   iPhone 15 & Mobile Optimization (393x852, Dynamic Island, Home Indicator)
   ========================================================================== */
@media (max-width: 819px) {
  input[type="text"], input[type="search"], input[type="password"], input[type="number"], input[type="date"], select, textarea {
    font-size: 16px !important;
  }
  .only-mobile { display: inline-flex; }
  .only-desktop { display: none !important; }
  .sb-close-mobile { display: inline-flex; }

  .sidebar { transform: translateX(-100%); width: min(296px, 84vw); padding-top: max(8px, env(safe-area-inset-top)); padding-bottom: env(safe-area-inset-bottom); box-shadow: var(--shadow-lg); }
  body.drawer-open .sidebar { transform: translateX(0); }
  body.drawer-open .drawer-backdrop { display: block; position: fixed; inset: 0; background: rgba(17, 18, 20, 0.36); z-index: 95; backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); }

  .tree-row-actions { opacity: 1; }
  .workspace-main { margin-left: 0 !important; }

  .topbar {
    padding: max(8px, env(safe-area-inset-top)) max(12px, env(safe-area-inset-right)) 8px max(12px, env(safe-area-inset-left));
    min-height: 50px;
  }
  .editor-scroll { padding: 18px max(16px, env(safe-area-inset-right)) calc(96px + env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left)); }

  .blk-row { margin-left: 0; padding-left: 2px; }
  .block-actions { display: none; }
  .page-header-actions { gap: 4px; }
  .chip-btn { min-height: 32px; padding: 4px 9px; font-size: 11.5px; }

  .word-counter-bar { bottom: max(12px, env(safe-area-inset-bottom)); left: 12px; right: 12px; display: flex; justify-content: center; }
  .wc-trigger { min-height: 36px; padding: 6px 14px; font-size: 12px; }
  .wc-hide-sm { display: none; }

  .kanban-grid { grid-template-columns: 1fr; }
  .sec-grid-2 { grid-template-columns: 1fr; }
  .stats-grid { grid-template-columns: repeat(2, 1fr); }

  .modal-overlay { align-items: flex-start; padding: max(18px, env(safe-area-inset-top)) 12px max(18px, env(safe-area-inset-bottom)); }
  .modal-card { padding: 18px; max-height: calc(100dvh - max(36px, env(safe-area-inset-top) + env(safe-area-inset-bottom))); }
  .toast-container { top: auto; bottom: calc(60px + env(safe-area-inset-bottom)); left: 14px; right: 14px; }
}
```

### `test/folio.test.js`

```javascript
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encryptPayload, decryptPayload, isEncryptedEnvelope, assessPassphrase } from '../js/crypto.js';
import {
  esc, isSafeUrl, renderInlineMarkdown, countTextStats,
  getPageStats, getWorkspaceStats, pageToMarkdown, markdownToPage
} from '../js/markdown.js';
import { createSeedState } from '../js/seed.js';

test('AES-256-GCM encryption round-trip, wrong passphrase & tamper rejection', async () => {
  const secret = { title: 'Private Journal', blocks: [{ type: 'p', text: 'Top secret note 🔐' }] };
  const env = await encryptPayload(secret, 'CorrectHorse99!', { iterations: 10000 });
  assert.equal(isEncryptedEnvelope(env), true);
  assert.equal(env.cipher, 'AES-256-GCM');
  assert.ok(!JSON.stringify(env).includes('Top secret'));

  const dec = await decryptPayload(env, 'CorrectHorse99!');
  assert.deepEqual(dec, secret);

  await assert.rejects(() => decryptPayload(env, 'WrongPass123'), /Wrong passphrase/);

  // Tamper ciphertext
  const tampered = { ...env, ciphertext: env.ciphertext.slice(0, -4) + 'AAAA' };
  await assert.rejects(() => decryptPayload(tampered, 'CorrectHorse99!'));

  assert.equal(assessPassphrase('abc').label, 'Weak');
  assert.equal(assessPassphrase('Strong!Pass99').label, 'Strong');
});

test('XSS-safe markdown inline renderer escapes HTML and blocks unsafe URLs', () => {
  const dirty = '<script>alert(1)</script> **bold** *italic* `code` ~~gone~~ [bad](javascript:alert(1)) [ok](https://example.com) [[Weekly Focus]]';
  const html = renderInlineMarkdown(dirty);
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('<strong>bold</strong>'));
  assert.ok(html.includes('<em>italic</em>'));
  assert.ok(html.includes('<code class="md-code">code</code>'));
  assert.ok(html.includes('<del>gone</del>'));
  assert.ok(!html.includes('href="javascript:'));
  assert.ok(html.includes('href="https://example.com"'));
  assert.ok(html.includes('rel="noopener noreferrer"'));
  assert.ok(html.includes('data-wikilink="Weekly Focus"'));
  assert.equal(isSafeUrl('https://github.com'), true);
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
  assert.equal(esc('<b>"x"</b>'), '&lt;b&gt;&quot;x&quot;&lt;/b&gt;');
});

test('word counter, reading time & workspace stats', () => {
  const stats = countTextStats('Hello world. This is a test!');
  assert.equal(stats.words, 6);
  assert.equal(stats.sentences, 2);
  assert.equal(stats.readingMin, 1);

  const seed = createSeedState();
  const ps = getPageStats(seed.pages[0]);
  assert.ok(ps.words > 80);
  assert.equal(ps.todoTotal, 3);
  assert.equal(ps.todoDone, 1);

  const ws = getWorkspaceStats(seed.pages);
  assert.equal(ws.pages, 4);
  assert.ok(ws.words > ps.words);
});

test('markdown export/import round-trip preserves structure', () => {
  const page = {
    id: 'p1',
    title: 'Spec Doc',
    blocks: [
      { id: 'b1', type: 'h2', text: 'Overview' },
      { id: 'b2', type: 'todo', checked: true, text: 'Ship v1' },
      { id: 'b3', type: 'bullet', text: 'Fast & private' },
      { id: 'b4', type: 'code', lang: 'js', text: 'const x = 1;' },
      { id: 'b5', type: 'divider', text: '' }
    ]
  };
  const md = pageToMarkdown(page);
  assert.ok(md.includes('# Spec Doc'));
  assert.ok(md.includes('- [x] Ship v1'));
  const imported = markdownToPage(md);
  assert.equal(imported.title, 'Spec Doc');
  assert.equal(imported.blocks.some(b => b.type === 'h2'), true);
  assert.equal(imported.blocks.some(b => b.type === 'todo' && b.checked === true), true);
  assert.equal(imported.blocks.some(b => b.type === 'code' && b.text === 'const x = 1;'), true);
  assert.equal(imported.blocks.some(b => b.type === 'divider'), true);
});
```
