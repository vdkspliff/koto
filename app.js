/**
 * Koto — Main Application Orchestrator
 * Wires modules, routing, cross-tab sync guards, and PWA lifecycle.
 */

import { runMigrations, onDatabaseChanged } from './db.js';
import { createViewRefresh } from './js/services/view-refresh.js';
import { initMinimalUI, renderSimpleDecks } from './js/minimal-ui.js';
import { initAccessibility } from './js/accessibility.js';
import { dom, switchView, initTheme, initModalListeners, showToast, scrollToElement } from './js/ui.js';
import { loadCardsFromDB, onCardsRefreshed } from './js/cards.js';
import {
  calculateStats,
  updateUIStats,
  setActiveDeckSelection,
  handleQuickAddCard,
  initDashboardPickerButton,
  onSyncNeeded as dashOnSync,
  refreshDashboard
} from './js/dashboard.js';
import {
  isStudyBusy,
  initStudyEventListeners,
  initTouchGestures,
  initKeyboardShortcuts,
  exitStudySession,
  onSyncNeeded as studyOnSync
} from './js/study.js';
import { initImportEventListeners, onSyncNeeded as importOnSync, refreshImport } from './js/import.js';
import {
  initSettingsForm,
  initSettingsEventListeners,
  performBackgroundSync,
  requestDebouncedSync,
  invalidateSyncCache,
  onSyncNeeded as settingsOnSync
} from './js/settings.js';
import { initCardBrowser, onSyncNeeded as browserOnSync, refreshBrowser } from './js/browser.js';
import { initExplorer, onSyncNeeded as explorerOnSync, renderExplorer } from './js/explorer.js';
import { initCollectionPicker } from './js/picker.js';
import { initIntroTour } from './js/intro.js';
import { checkAndSeedStarterDecks } from './js/presets.js';
import { initAnalyticsUI, renderAnalyticsView } from './js/analytics-ui.js';
import { initKanjiLab } from './js/kanji-lab.js';
import { initRoadmap } from './js/roadmap.js';
import { emitXpChanged } from './js/xp.js';

const SYNC_DEBOUNCE_MS = 1200;
let pendingCrossTabReload = false;

const requestSync = (delayMs = SYNC_DEBOUNCE_MS) => requestDebouncedSync(delayMs);

for (const registerSync of [dashOnSync, studyOnSync, importOnSync, settingsOnSync, browserOnSync, explorerOnSync]) {
  registerSync(requestSync);
}

const isViewVisible = id => Boolean(document.getElementById(id)?.classList.contains('active'));
const isDeckTabVisible = id => isViewVisible('view-decks') && Boolean(document.getElementById(id)?.classList.contains('active'));
const isStudyActive = () => Boolean(dom.subviewStudy?.classList.contains('active'));

const viewRefreshers = [
  [() => isDeckTabVisible('tab-collections'), renderSimpleDecks],
  [() => isViewVisible('view-import'), refreshImport],
  [() => isDeckTabVisible('tab-organize'), renderExplorer],
  [() => isDeckTabVisible('tab-browser'), refreshBrowser],
  [() => isViewVisible('view-analytics'), renderAnalyticsView]
].map(([isVisible, render]) => createViewRefresh({ isVisible, render }));

onCardsRefreshed(refreshDashboard);
onCardsRefreshed(() => emitXpChanged());
for (const refresher of viewRefreshers) {
  onCardsRefreshed(refresher.invalidate);
}

function flushVisibleViews() {
  calculateStats();
  updateUIStats();
  for (const refresher of viewRefreshers) refresher.invalidate();

  if (pendingCrossTabReload && !isStudyActive() && !isStudyBusy()) {
    pendingCrossTabReload = false;
    loadCardsFromDB().catch(err => console.warn('Deferred cross-tab reload failed:', err));
  }
}

document.addEventListener('app:view-changed', flushVisibleViews);
document.addEventListener('app:deck-tab-changed', flushVisibleViews);

function navigateTo(targetView) {
  if (isStudyBusy()) {
    showToast('Finishing your review save. Please try again in a moment.', 'info');
    return false;
  }

  const leavingStudy = isStudyActive() && (targetView !== 'view-review' || !isViewVisible('view-review'));
  if (leavingStudy && exitStudySession() === false) return false;

  switchView(targetView);
  return true;
}

function initRouting() {
  document.addEventListener('click', event => {
    const navBtn = event.target.closest('.nav-item, [data-view]');
    if (!navBtn || navBtn.disabled) return;
    const targetView = navBtn.getAttribute('data-view');
    if (!targetView) return;
    event.preventDefault();
    navigateTo(targetView);
  });

  const handleLogoClick = () => {
    if (isStudyBusy()) {
      showToast('Finishing your review save. Please try again in a moment.', 'info');
      return;
    }
    if (isStudyActive() && exitStudySession() === false) return;
    switchView('view-review');
  };

  document.getElementById('header-logo-home')?.addEventListener('click', handleLogoClick);
  document.getElementById('sidebar-logo-home')?.addEventListener('click', handleLogoClick);

  dom.headerSyncStatus?.addEventListener('click', () => {
    if (!navigateTo('view-settings')) return;
    document.dispatchEvent(new CustomEvent('app:settings-tab', { detail: { id: 'settings-sync' } }));
    if (dom.manualSyncContainer) scrollToElement(dom.manualSyncContainer);
  });

  dom.deckSelect?.addEventListener('change', event => {
    setActiveDeckSelection(event.target.value);
  });

  dom.btnQuickAdd?.addEventListener('click', handleQuickAddCard);
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(new URL('./sw.js', document.baseURI))
      .then(reg => {
        const notifyUpdate = () => showToast('Update ready. Close all app tabs and reopen to install it.', 'info');
        if (reg.waiting) notifyUpdate();
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          worker?.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) notifyUpdate();
          });
        });
      })
      .catch(err => console.warn('SW registration failed:', err));
  });
}

function handleCrossTabDatabaseChange() {
  invalidateSyncCache();
  // Never clobber an active study session underneath the user
  if (isStudyActive() || isStudyBusy()) {
    pendingCrossTabReload = true;
    return;
  }
  loadCardsFromDB().catch(err => console.warn('Cross-tab refresh failed:', err));
}

async function initApp() {
  try {
    initModalListeners();
    initMinimalUI();
    initAccessibility();
    initTheme();
    initRouting();
    switchView('view-review');

    initStudyEventListeners();
    initTouchGestures();
    initKeyboardShortcuts();
    initImportEventListeners();
    initSettingsForm();
    initSettingsEventListeners();
    initCardBrowser();
    initExplorer();
    initCollectionPicker();
    initDashboardPickerButton();
    initIntroTour();
    initAnalyticsUI();
    initKanjiLab();
    initRoadmap();

    registerServiceWorker();
    onDatabaseChanged(handleCrossTabDatabaseChange);

    await runMigrations();
    await loadCardsFromDB();
    await checkAndSeedStarterDecks();

    if (navigator.onLine) performBackgroundSync();
  } catch (err) {
    console.error('initApp fatal error:', err);
    showToast('Unable to start. Your local data is preserved. Close other tabs and reload to retry.', 'error');
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    flushVisibleViews();
    if (navigator.onLine) performBackgroundSync();
  }
});

window.addEventListener('online', () => performBackgroundSync());
window.addEventListener('offline', () => {
  document.dispatchEvent(new CustomEvent('app:connectivity-changed', { detail: { online: false } }));
});
