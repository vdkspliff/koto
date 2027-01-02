import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';
import 'fake-indexeddb/auto';
const window = new Window({ url: 'http://localhost:8081', settings: { disableJavaScriptEvaluation: true, disableJavaScriptFileLoading: true, disableCSSFileLoading: true } });
for (const key of ['window','document','navigator','localStorage','MutationObserver','getComputedStyle','HTMLElement','CustomEvent']) {
  Object.defineProperty(globalThis, key, { configurable: true, value: typeof window[key] === 'function' && key === 'getComputedStyle' ? window[key].bind(window) : key === 'window' ? window : window[key] });
}
globalThis.requestAnimationFrame = callback => setTimeout(callback, 0);
localStorage.setItem('anamnesis_intro_seen', 'true');
document.write(readFileSync(new URL('../index.html', import.meta.url), 'utf8'));
const db = await import('../db.js');
const { state } = await import('../js/state.js');
const cards = await import('../js/cards.js');
const study = await import('../js/study.js');
const ui = await import('../js/ui.js');
const { initAccessibility } = await import('../js/accessibility.js');
const minimal = await import("../js/minimal-ui.js");
const { initCardBrowser } = await import("../js/browser.js");
const dashboard = await import('../js/dashboard.js');
const { initExplorer } = await import('../js/explorer.js');
ui.initModalListeners(); initAccessibility(); minimal.initMinimalUI(); initCardBrowser(); study.initStudyEventListeners(); study.initKeyboardShortcuts(); initExplorer();
cards.onCardsRefreshed(dashboard.refreshDashboard);
cards.onCardsRefreshed(minimal.renderSimpleDecks);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const original = id => ({ id, front: 'Question ' + id, back: 'Answer', deck: 'Tests', last_modified: 100 });
async function seed(count = 2) {
  study.exitStudySession();
  document.querySelectorAll('.modal-overlay').forEach(el => el.classList.add('hidden'));
  await db.clearDatabase();
  await db.saveCards(Array.from({ length: count }, (_, index) => original(String(index))));
  await cards.loadCardsFromDB();
}

await test('actual grading and undo handlers keep session, schedule and history consistent', async () => {
  await seed();
  study.startStudySession(false, state.allCards);
  const id = state.studySessionCards[0].id;
  await study.submitCardGrade(3); await sleep(220);
  assert.equal(state.currentCardIndex, 1);
  assert.equal((await db.getAllReviewLogs()).length, 1);
  await study.undoLastStudyCard();
  assert.equal(state.currentCardIndex, 0);
  assert.equal(state.studySessionCards[0].id, id);
  assert.deepEqual(await db.getAllReviewLogs(), []);
  assert.equal((await db.getCards()).find(card => card.id === id).fsrs_stats, undefined);
});

await test('Again repeats the updated schedule and supports consecutive undo', async () => {
  await seed(1);
  study.startStudySession(false, state.allCards);
  await study.submitCardGrade(1); await sleep(220);
  // Failing a brand-new card moves it to Learning (state 1) without counting as a lapse
  assert.equal(state.studySessionCards[1].fsrs_stats.state, 1);
  assert.equal(state.studySessionCards[1].fsrs_stats.lapses, 0);
  const firstReview = state.studySessionCards[1].fsrs_stats.last_review;
  await study.submitCardGrade(1); await sleep(220);
  const secondStats = (await db.getCards())[0].fsrs_stats;
  assert.equal(secondStats.state, 1);
  assert.equal(secondStats.lapses, 0);
  assert.ok(secondStats.last_review >= firstReview);
  await study.undoLastStudyCard();
  await study.undoLastStudyCard();
  assert.equal(state.currentCardIndex, 0);
  assert.equal((await db.getCards())[0].fsrs_stats, undefined);
  assert.deepEqual(await db.getAllReviewLogs(), []);
});

await test('failed save does not advance the session or push a false undo action', async () => {
  await seed();
  study.startStudySession(false, state.allCards);
  const current = state.studySessionCards[0];
  await db.saveCard({ ...current, front: 'Concurrent edit' });
  await study.submitCardGrade(3);
  assert.equal(state.currentCardIndex, 0);
  assert.equal(study.isStudyBusy(), false);
  assert.deepEqual(await db.getAllReviewLogs(), []);
  assert.equal(document.getElementById('btn-undo-study').disabled, true);
  assert.ok(document.getElementById('toast-container').textContent.includes('changed in another'));
});

await test('practice-only completion can exit without leaving the grading lock stuck', async () => {
  await seed(1);
  study.startStudySession(true, state.allCards, 'Practice', false);
  await study.submitCardGrade(4); await sleep(220);
  assert.equal(study.isStudyBusy(), false);
  assert.equal(study.exitStudySession(), true);
  assert.equal((await db.getCards())[0].fsrs_stats, undefined);
  assert.equal((await db.getAllReviewLogs()).length, 1);
});

await test('modal traps keyboard focus, restores it and blocks grading shortcuts', async () => {
  await seed(); study.startStudySession(false, state.allCards);
  const trigger = document.getElementById('btn-cancel-study'); trigger.focus();
  ui.showModal('Confirm action', 'Body', () => {});
  await sleep(10);
  const dialog = document.querySelector('#modal-container .modal-content');
  assert.equal(dialog.getAttribute('role'), 'dialog');
  assert.equal(dialog.getAttribute('aria-modal'), 'true');
  const last = document.getElementById('modal-btn-confirm'); last.focus();
  last.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }));
  assert.ok(dialog.contains(document.activeElement));
  window.dispatchEvent(new window.KeyboardEvent('keydown', { key: '3', bubbles: true }));
  assert.equal(state.currentCardIndex, 0);
  document.getElementById('modal-btn-cancel').click(); await sleep(10);
  assert.equal(document.activeElement, trigger);
});

await test('real segmented tab listener changes visibility and accessible selection', async () => {
  const tab = document.querySelector('[data-deck-tab="tab-browser"]'); tab.click();
  assert.ok(tab.classList.contains('active'));
  assert.ok(!document.getElementById('tab-browser').classList.contains('hidden'));
  assert.ok(document.getElementById('tab-collections').classList.contains('hidden'));
});

await test('minimal navigation has core pillars and Today has no administration controls', async () => {
  await seed();
  assert.deepEqual([...document.querySelectorAll('.app-nav .nav-label')].map(el => el.textContent), ['Today', 'Library', 'Insights']);
  assert.ok(document.querySelector('.app-nav [data-view="view-settings"]'));
  assert.ok(!document.querySelector('#subview-dashboard .stats-grid'));
  assert.ok(!document.querySelector('#subview-dashboard [id*="export"]'));
  assert.ok(!document.querySelector('#subview-dashboard [id*="fsrs"]'));
  assert.equal(document.querySelector('#tab-collections #win-explorer'), null);
  assert.ok(document.querySelector('#tab-organize #win-explorer'));
  assert.equal(document.querySelector('.card-extra-fields').open, false);
  assert.equal(document.querySelectorAll('.simple-add-fields textarea').length, 2);
  const ids = [...document.querySelectorAll('[id]')].map(node => node.id);
  assert.equal(new Set(ids).size, ids.length, 'Every control has a unique ID');
});

await test('native deck selection updates the daily session without opening a modal', async () => {
  await seed();
  await db.saveCard({ ...original('other'), deck: 'Other deck', fsrs_stats: { state: 2, repetitions: 1, stability: 1, next_review: Date.now() - 1000 } });
  await cards.loadCardsFromDB();
  const select = document.getElementById('today-deck-select');
  select.value = 'deck:Other deck';
  select.dispatchEvent(new window.Event('change', { bubbles: true }));
  await sleep(30);
  assert.equal(state.selectedDeck, 'deck:Other deck');
  assert.equal(state.dueCards.length, 1);
  assert.ok(document.getElementById('collection-picker-modal').classList.contains('hidden'));
  dashboard.setActiveDeckSelection('all');
});

await test('core loop defaults to ten cards, reveals with one button and completes without a stuck lock', async () => {
  await seed(12);
  const dueStats = { state: 2, repetitions: 1, stability: 1, next_review: Date.now() - 1000 };
  await db.saveCards((await db.getCards()).map(card => ({ ...card, fsrs_stats: dueStats })));
  await cards.loadCardsFromDB();
  localStorage.removeItem('app-review-cap');
  document.getElementById('btn-start-review').click();
  assert.equal(state.studySessionCards.length, 10);
  document.getElementById('btn-reveal-answer').click();
  await sleep(15);
  assert.equal(state.isFlipped, true);
  assert.equal(document.querySelector('.card-back').getAttribute('aria-hidden'), 'false');
  assert.equal(document.querySelector('.simple-grade-actions').querySelectorAll('button').length, 4);
  assert.equal(document.querySelector('.simple-grade-actions [data-grade="1"] .grade-label').textContent, 'Again');
  assert.equal(document.querySelector('.simple-grade-actions [data-grade="2"] .grade-label').textContent, 'Hard');
  assert.equal(document.querySelector('.simple-grade-actions [data-grade="3"] .grade-label').textContent, 'Got it');
  assert.equal(document.querySelector('.simple-grade-actions [data-grade="4"] .grade-label').textContent, 'Easy');
  assert.equal(document.querySelector('.extra-ratings'), null);
  for (let i = 0; i < 10; i++) { await study.submitCardGrade(3); await sleep(200); }
  assert.equal(study.isStudyBusy(), false);
  assert.equal(document.getElementById('modal-title').textContent, 'Nicely done.');
  document.getElementById('modal-btn-confirm').click();
  await sleep(20);
  assert.ok(document.getElementById('subview-dashboard').classList.contains('active'));
});

await test('deck rows open mode chooser, and practice is one click after catching up', async () => {
  await seed();
  document.querySelector('.simple-deck-row').click();
  await sleep(20);
  assert.ok(document.getElementById('koto-deck-mode-modal'), 'Expected Practice vs Review mode chooser');
  document.getElementById('btn-dmm-practice').click();
  await sleep(20);
  assert.ok(document.getElementById('subview-study').classList.contains('active'));
  study.exitStudySession();
  await db.saveCards((await db.getCards()).map(card => ({ ...card, fsrs_stats: { state: 2, repetitions: 2, stability: 2, next_review: Date.now() + 86400000 } })));
  await cards.loadCardsFromDB();
  assert.equal(document.getElementById('btn-force-review').parentElement.id, 'today-primary-actions');
  document.getElementById('btn-force-review').click();
  assert.ok(document.getElementById('practice-modal-container').classList.contains('hidden'));
  assert.equal(state.studySessionInfo.recordFSRS, false);
});


await test('Settings tabs hide deeper options and support arrow-key navigation with one tab stop', async () => {
  ui.switchView('view-settings');
  const tabs = [...document.querySelectorAll('#settings-tabs [role="tab"]')];
  assert.deepEqual(tabs.map(tab => tab.textContent), ['Preferences', 'Data', 'Sync']);
  tabs[0].focus();
  tabs[0].dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  assert.equal(document.activeElement, tabs[1]);
  assert.equal(tabs[0].getAttribute('aria-selected'), 'true');
  tabs[1].click();
  assert.equal(document.getElementById('settings-general').hidden, true);
  assert.equal(document.getElementById('settings-data').hidden, false);
  assert.equal(tabs.filter(tab => tab.tabIndex === 0).length, 1);
  assert.equal(document.querySelector('.app-nav [data-view="view-settings"]').getAttribute('aria-current'), 'page');
  assert.equal(document.getElementById('view-review').inert, true);
});

await test('deck search and pagination bound DOM size for a large collection', async () => {
  study.exitStudySession();
  ui.switchView('view-decks');
  await sleep(30);
  await db.clearDatabase();
  await db.saveCards(Array.from({ length: 2000 }, (_, index) => ({ ...original(`large-${index}`), deck: `Deck ${String(index).padStart(4, '0')}`, folder: 'Languages' })));
  await cards.loadCardsFromDB();
  minimal.renderSimpleDecks();
  assert.equal(document.querySelectorAll('.simple-deck-row').length, 40);
  document.getElementById('simple-deck-more').click();
  assert.equal(document.querySelectorAll('.simple-deck-row').length, 80);
  const search = document.getElementById('simple-deck-search'); search.value = 'Deck 1999';
  search.dispatchEvent(new window.Event('input')); await sleep(160);
  assert.equal(document.querySelectorAll('.simple-deck-row').length, 1);
  assert.ok(document.getElementById('simple-deck-list').textContent.includes('Deck 1999'));
  search.value = '<img src=x onerror=alert(1)>';
  search.dispatchEvent(new window.Event('input')); await sleep(160);
  assert.equal(document.querySelectorAll('#simple-deck-list img').length, 0);
  assert.ok(document.getElementById('simple-deck-list').textContent.includes('No matching decks'));
});


await test('organization has its own tab and leaves the default deck screen focused', async () => {
  ui.switchView('view-decks');
  document.querySelector('[data-deck-tab="tab-organize"]').click();
  assert.ok(document.getElementById('tab-organize').classList.contains('active'));
  assert.ok(document.getElementById('tab-collections').classList.contains('hidden'));
  assert.equal(document.querySelector('#tab-collections #win-explorer'), null);
  document.querySelector('[data-deck-tab="tab-collections"]').click();
});

await test('Add card opens a focused form with a clear way back to decks', async () => {
  ui.switchView('view-decks');
  // Consolidated sidebar + Add Cards opens the quick-add modal
  document.querySelector('#btn-sidebar-add-cards').click();
  await sleep(30);
  const addModal = document.getElementById('add-cards-modal');
  assert.ok(!addModal.classList.contains('hidden'));
  assert.ok(addModal.contains(document.activeElement), 'Focus must move inside Add Cards modal');
  assert.ok(document.getElementById('modal-quick-front'), 'Modal quick-front input must exist');
  document.getElementById('btn-close-add-modal').click();
  assert.ok(addModal.classList.contains('hidden'));

  // Inline empty-state [data-open-add] opens focused #tab-add with a clear way back
  document.querySelector('#dashboard-empty-state [data-open-add], [data-view="view-decks"][data-open-add]').click();
  await sleep(30);
  assert.ok(document.getElementById('tab-add').classList.contains('active'));
  assert.equal(document.activeElement.id, 'quick-front');
  assert.equal(document.getElementById('quick-front').tagName, 'TEXTAREA');
  document.querySelector('[data-return-decks]').click(); await sleep(30);
  assert.ok(document.getElementById('tab-collections').classList.contains('active'));
  assert.equal(document.activeElement.id, 'deck-tab-collections');
});

await test('Progress defaults to an overview and builds specialist charts only when requested', async () => {
  const analytics = await import('../js/analytics-ui.js');
  analytics.initAnalyticsUI();
  state.allCards = [original('overview')];
  ui.switchView('view-analytics');
  await analytics.renderAnalyticsView();
  assert.equal(document.getElementById('progress-overview').hidden, false);
  assert.equal(document.getElementById('progress-model').hidden, true);
  assert.equal(document.getElementById('analytics-calibration-chart-wrap').children.length, 0);
  document.querySelector('#progress-tabs [aria-controls="progress-model"]').click();
  assert.equal(document.getElementById('progress-overview').hidden, true);
  assert.equal(document.getElementById('progress-model').hidden, false);
  assert.ok(document.getElementById('analytics-calibration-chart-wrap').children.length > 0);
  assert.equal(document.querySelector('.app-nav .active').getAttribute('data-view'), 'view-analytics');
});

await test('Import exposes one method at a time and paste has an explicit preview action', async () => {
  const importer = await import('../js/import.js'); importer.initImportEventListeners();
  ui.switchView('view-import');
  assert.equal(document.getElementById('import-file-panel').hidden, false);
  assert.equal(document.getElementById('import-text-panel').hidden, true);
  document.querySelector('#import-tabs [aria-controls="import-text-panel"]').click();
  document.getElementById('import-text').value = 'Front,Back\nHello,Hola\nGoodbye,Adiós';
  document.getElementById('btn-parse-csv').click();
  assert.equal(String(document.getElementById('preview-count').textContent), '2');
  assert.equal(document.getElementById('import-preview-section').classList.contains('hidden'), false);
  document.querySelector('#import-tabs [aria-controls="import-starter-panel"]').click();
  assert.equal(document.querySelector('#view-import .import-container').hidden, true);
  assert.equal(document.getElementById('import-starter-panel').hidden, false);
  assert.ok(document.getElementById('import-preview-section').closest('.import-container'));
  assert.equal(document.querySelector('.app-nav .active').getAttribute('data-view'), 'view-decks');
});

await test('Library fixes: disabled Study due (0), dynamic Active lesson, practice/new reconciliation, compact list', async () => {
  study.exitStudySession();
  ui.switchView('view-decks');
  await db.clearDatabase();
  const deckSearch = document.getElementById('simple-deck-search');
  if (deckSearch) deckSearch.value = '';
  localStorage.removeItem('koto-practice-progress-v1');
  localStorage.removeItem('koto-last-studied-deck-v1');

  const shohoCards = [
    ...Array.from({ length: 3 }, (_, i) => ({ ...original(`l1-${i}`), folder: 'Nihongo Shoho', deck: 'Lesson 01 · Introductions & Basics', suspended: true })),
    ...Array.from({ length: 5 }, (_, i) => ({ ...original(`l3-${i}`), folder: 'Nihongo Shoho', deck: 'Lesson 03 · Locations, Rooms & Existence', suspended: true }))
  ];
  await db.saveCards(shohoCards);
  // Simulate 2 cards started in Practice mode inside Lesson 03
  minimal.setCardPracticeStreak('l3-0', 2);
  minimal.setCardPracticeStreak('l3-1', 3);
  await cards.loadCardsFromDB();
  minimal.renderSimpleDecks();

  const studyAllBtn = document.getElementById('btn-library-study-all');
  assert.equal(studyAllBtn.textContent, 'Study due (0)', 'Study button must have no extra spaces around 0');
  assert.equal(studyAllBtn.disabled, true, 'Study due button must be disabled when 0 reviews are due');
  assert.ok(studyAllBtn.classList.contains('btn-secondary'), 'Study due button must be muted when 0 due');

  const banner = document.querySelector('.continue-studying-card');
  assert.ok(banner, 'Continue studying banner must render for active lesson');
  assert.ok(banner.textContent.includes('Locations, Rooms & Existence'), 'Banner must show Lesson 03 (in progress), not Lesson 01');
  assert.ok(banner.textContent.includes('2/5 started'), 'Banner must show started progress ratio');
  assert.ok(banner.textContent.includes('2 learning') && banner.textContent.includes('3 new'), 'Practiced cards must decrement new count');

  const folderToggle = document.querySelector('.library-folder-toggle');
  assert.ok(folderToggle.textContent.includes('Active: Lesson 03'), 'Folder header must reflect dynamic Active lesson');

  // Expand compact lesson list and verify clutter removal
  folderToggle.click();
  const rows = [...document.querySelectorAll('.shoho-lesson-row')];
  assert.equal(rows.length, 2);
  assert.ok(rows.every(r => !r.textContent.includes('Nihongo Shoho')), 'Lesson rows must not repeat Nihongo Shoho');
  assert.ok(rows.every(r => !r.querySelector('.deck-study')), 'Open buttons must be removed in favor of clickable rows');
  assert.equal(rows[0].querySelector('.practice-bar-container'), null, 'Untouched lesson row must collapse empty progress bar');
  assert.ok(rows[1].querySelector('.practice-bar-container'), 'In-progress lesson row must show single segmented progress bar');
  assert.ok(rows[1].classList.contains('is-active-lesson'), 'Active lesson row must be highlighted');
  assert.ok(rows[1].textContent.includes('2 learning') && rows[1].textContent.includes('3 new'), 'Lesson 03 must show 2 learning and 3 new');

  // Clicking the row itself opens mode chooser
  rows[1].click();
  await sleep(20);
  assert.ok(document.getElementById('koto-deck-mode-modal'));
  document.getElementById('btn-dmm-close').click();
  localStorage.removeItem('koto-practice-progress-v1');
  localStorage.removeItem('koto-last-studied-deck-v1');
});

await test('Insights, Kanji Lab, Roadmap, Study card, and Preferences polish checks', async () => {
  const analyticsUi = await import('../js/analytics-ui.js');
  const { initKanjiLab } = await import('../js/kanji-lab.js');
  const { initRoadmap } = await import('../js/roadmap.js');

  // 1. Insights: 935 new cards with app-new-cap=0 must NOT dump onto Today's bar; 0 tricky cards hides bottom section; zero-state velocity is "—"
  await db.clearDatabase();
  const bulkNew = Array.from({ length: 40 }, (_, i) => ({ ...original(`bulk-${i}`), folder: 'Nihongo Shoho', deck: 'Lesson 03 · Locations, Rooms & Existence', suspended: true }));
  await db.saveCards(bulkNew);
  await cards.loadCardsFromDB();
  localStorage.setItem('app-new-cap', '0');
  analyticsUi.renderStudyForecast(state.allCards);
  assert.equal(document.querySelector('#insights-forecast-bars .forecast-count')?.textContent, '0', 'Uncapped new cards must not dump onto Today bar');
  assert.ok(document.getElementById('forecast-total-7d').textContent.includes('40 unscheduled new'));

  localStorage.setItem('app-new-cap', '15');
  localStorage.removeItem(`app-new-introduced-${new Date().toISOString().slice(0, 10)}`);
  analyticsUi.renderStudyForecast(state.allCards);
  assert.equal(document.querySelector('#insights-forecast-bars .forecast-count')?.textContent, '15', 'Forecast Today bar must respect Daily New Cards cap');

  analyticsUi.renderTrickyCardsList([]);
  assert.ok(document.getElementById('insights-tricky-section').classList.contains('hidden'), 'Bottom Tricky Cards section must hide when empty');
  analyticsUi.renderTrickyCardsList([{ id: 'bulk-0', front: 'Q', deck: 'D', lapses: 3 }]);
  assert.ok(!document.getElementById('insights-tricky-section').classList.contains('hidden'), 'Bottom Tricky Cards section must show when leeches exist');

  await analyticsUi.renderAnalyticsView();
  assert.equal(document.getElementById('analytics-kpi-velocity').textContent, '—', 'Memory Strength must show clean dash before first review');
  assert.ok(!document.getElementById('analytics-kpi-velocity-sub').textContent.includes('D —'));

  // 2. Kanji Lab: default to Level 1, no floating NEW badges, explicit Start Lesson CTA
  localStorage.removeItem('anamnesis_kanji_progress_v1');
  initKanjiLab();
  assert.equal(document.querySelector('.kanji-level-tabs .secondary-tab.active')?.getAttribute('data-level'), '1', 'Kanji Lab must default to Level 1');
  assert.ok(document.getElementById('btn-kanji-start-lessons').textContent.includes('Start Lesson'), 'LESSONS card must show explicit Start Lesson CTA');
  const stageBadges = [...document.querySelectorAll('.kanji-tile-stage')].map(el => el.textContent.trim());
  assert.ok(!stageBadges.includes('New'), 'Unlearned tiles must not show floating NEW badges');

  // 3. Roadmap: stripped row badges, synced Words counter, inline + SRS button
  minimal.setCardPracticeStreak('bulk-0', 2);
  minimal.setCardPracticeStreak('bulk-1', 1);
  initRoadmap();
  const rmText = document.getElementById('view-roadmap').textContent;
  assert.ok(rmText.includes('2/40 cards'), 'Roadmap Words counter must sync practiced/total cards with Library');
  assert.equal(document.querySelectorAll('.grammar-xp-chip, .grammar-lv-chip').length, 0, 'Grammar rows must not repeat level or XP chips');
  assert.ok(document.querySelectorAll('.grammar-row-srs-btn').length > 0, 'Roadmap rows must surface + SRS button directly');

  // 4. Today (Study View): hide duplicate front deck pill while keeping element ID; Practice vs FSRS intervals
  study.startStudySession(true, [state.allCards[0]], 'Practice Test', false);
  assert.ok(document.getElementById('card-front-tag').classList.contains('hidden'), 'Duplicate front deck pill must be hidden when top bar badge is shown');
  assert.ok(document.getElementById('grade-interval-1').textContent.includes('Reset 0/3'), 'Practice mode must show streak labels');
  study.exitStudySession();

  const dueCard = { ...original('srs-due'), fsrs_stats: { state: 2, repetitions: 2, stability: 4, difficulty: 5, next_review: Date.now() - 1000, interval: 4 } };
  study.startStudySession(false, [dueCard], 'Memorize Test', true);
  assert.ok(!document.getElementById('grade-interval-3').textContent.includes('/3'), 'Memorize mode must show FSRS time intervals, not practice streak labels');
  assert.ok(/\d+[dmy]|<\s*10m/.test(document.getElementById('grade-interval-3').textContent), 'Memorize mode Good button must display a real FSRS interval');
  study.exitStudySession();

  // 5. Preferences: dynamic workload estimate updates with Daily New Cards & Retention, never stuck at ~18 min/day
  const retSlider = document.getElementById('settings-target-retention');
  retSlider.value = '90';
  localStorage.setItem('app-new-cap', '15');
  document.querySelector('#segmented-new-cap [data-new-cap="15"]').click();
  const est15 = document.getElementById('retention-workload-preview').textContent;
  document.querySelector('#segmented-new-cap [data-new-cap="30"]').click();
  const est30 = document.getElementById('retention-workload-preview').textContent;
  document.querySelector('#segmented-new-cap [data-new-cap="0"]').click();
  const estAll = document.getElementById('retention-workload-preview').textContent;
  assert.notEqual(est15, est30, 'Workload estimate must scale with Daily New Cards');
  assert.ok(estAll.includes('Uncapped'), 'Workload estimate must honestly reflect uncapped mode');

  localStorage.removeItem('app-new-cap');
  localStorage.removeItem('koto-practice-progress-v1');
});

await test('Japanese cards share .jp-term + lang=ja, strip emojis, and differentiate Easy vs Got it graduation', async () => {
  study.exitStudySession();
  await db.clearDatabase();
  const shohoCard = {
    id: 'shoho-gakusei',
    front: '学生',
    back: 'student<br><ruby>学生<rt>がくせい</rt></ruby>',
    folder: 'Nihongo Shoho',
    deck: 'Lesson 01 · Introductions & Basics',
    suspended: true,
    last_modified: 100
  };
  await db.saveCard(shohoCard);
  await cards.loadCardsFromDB();

  study.startStudySession(true, [shohoCard], shohoCard.deck, false);
  const frontEl = document.getElementById('card-front-content');
  const backPromptEl = document.getElementById('card-back-prompt');
  assert.ok(frontEl.classList.contains('jp-term'), 'Front Shoho card must use shared .jp-term class');
  assert.equal(frontEl.getAttribute('lang'), 'ja', 'Front Shoho card must set lang="ja"');
  assert.ok(backPromptEl.classList.contains('jp-term'), 'Back Shoho prompt must use shared .jp-term class');
  assert.equal(backPromptEl.getAttribute('lang'), 'ja', 'Back Shoho prompt must set lang="ja"');

  // Advance streak to 2/3 and check Got it vs Easy labels at graduation
  await study.submitCardGrade(3); await sleep(220);
  await study.submitCardGrade(3); await sleep(220);
  const goodLabel = document.getElementById('grade-interval-3').textContent.trim();
  const easyLabel = document.getElementById('grade-interval-4').textContent.trim();
  assert.ok(!goodLabel.includes('🎉') && !easyLabel.includes('🎉'), 'Practice completion labels must not contain party emoji');
  assert.ok(goodLabel.includes('Complete'), `Expected Complete label on Got it, got: ${goodLabel}`);
  assert.ok(easyLabel.includes('Complete'), `Expected Complete label on Easy, got: ${easyLabel}`);
  assert.notEqual(goodLabel, easyLabel, 'Got it and Easy graduation labels must show distinct FSRS intervals');

  // Verify Easy graduates with a strictly longer FSRS interval than Good
  await study.submitCardGrade(4); await sleep(220);
  const graduated = (await db.getCards()).find(c => c.id === 'shoho-gakusei');
  assert.ok(graduated.fsrs_stats && graduated.fsrs_stats.interval >= 4, `Easy graduation should grant longer interval, got ${graduated.fsrs_stats?.interval}d`);
  assert.ok(!graduated.suspended, 'Graduated card must be unsuspended');

  localStorage.removeItem('koto-practice-progress-v1');
  localStorage.removeItem('koto-last-studied-deck-v1');
});

await test('Essentials collapsible folder renders right above Nihongo Shoho in Library', async () => {
  study.exitStudySession();
  ui.switchView('view-decks');
  await db.clearDatabase();
  const deckSearch = document.getElementById('simple-deck-search');
  if (deckSearch) deckSearch.value = '';
  await db.saveCards([
    { ...original('ess-1'), folder: 'Essentials', deck: 'Ko-So-A-Do · Demonstratives', front: '___ ペン', sub: 'this pen', back: 'この', description: 'Must be followed by a noun.', suspended: true },
    { ...original('ns-1'), folder: 'Nihongo Shoho', deck: 'Lesson 01 · Introductions & Basics', suspended: true }
  ]);
  await cards.loadCardsFromDB();
  minimal.renderSimpleDecks();

  const folders = [...document.querySelectorAll('.library-folder-group')];
  assert.equal(folders.length, 2);
  assert.ok(folders[0].classList.contains('is-essentials'), 'Essentials folder must appear above Nihongo Shoho');
  assert.ok(folders[0].textContent.includes('Essentials'));
  assert.ok(folders[1].textContent.includes('Nihongo Shoho'));
  folders[0].querySelector('.library-folder-toggle').click();
  const essRow = document.querySelector('.essentials-deck-row');
  assert.ok(essRow && !essRow.textContent.includes('Open'), 'Essentials row must be compact and clickable without Open button');
});

await window.happyDOM.abort();
