import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import 'fake-indexeddb/auto';
import { Window } from 'happy-dom';

const win = new Window();
globalThis.window = win;
globalThis.document = win.document;
globalThis.localStorage = win.localStorage;
globalThis.CustomEvent = win.CustomEvent;

import * as db from '../db.js';
import { isCardDue } from '../fsrs.js';
import { gradeReview, undoReview } from '../js/services/reviews.js';
import { validateCards } from '../js/domain/data.js';
import {
  NIHONGO_SHOHO_FOLDER,
  NIHONGO_SHOHO_LESSONS,
  NIHONGO_SHOHO_AUDIT_STATS,
  loadNihongoShohoLesson,
  loadAllNihongoShohoLessons,
  ESSENTIALS_FOLDER,
  ESSENTIALS_DECKS,
  loadEssentialsDecks
} from '../js/presets.js';

beforeEach(async () => {
  await db.clearDatabase();
});

await test('Nihongo Shoho dataset contains all 34 unique, audited lessons', () => {
  assert.equal(NIHONGO_SHOHO_LESSONS.length, 34);
  assert.deepEqual(
    NIHONGO_SHOHO_LESSONS.map(l => l.lesson),
    Array.from({ length: 34 }, (_, i) => i + 1)
  );

  const seenFronts = new Set();
  let totalWords = 0;
  let coreWords = 0;
  for (const lesson of NIHONGO_SHOHO_LESSONS) {
    assert.ok(lesson.words.length > 0, `Lesson ${lesson.lesson} must not be empty`);
    for (const word of lesson.words) {
      assert.ok(word.front && word.reading && word.meaning && word.pos && word.jlpt);
      assert.ok(['core', 'useful'].includes(word.priority));
      assert.ok(!seenFronts.has(word.front), `Duplicate word across lessons: ${word.front}`);
      seenFronts.add(word.front);
      totalWords += 1;
      if (word.priority === 'core') coreWords += 1;
    }
  }

  assert.equal(totalWords, NIHONGO_SHOHO_AUDIT_STATS.totalKept);
  assert.equal(coreWords, NIHONGO_SHOHO_AUDIT_STATS.totalCore);
});

await test('loadNihongoShohoLesson loads only the requested lesson and is idempotent', async () => {
  const first = await loadNihongoShohoLesson(1, { notify: false });
  assert.equal(first, NIHONGO_SHOHO_LESSONS[0].words.length);

  const cards = await db.getCards();
  validateCards(cards);
  assert.equal(cards.length, first);
  assert.ok(cards.every(c => c.folder === NIHONGO_SHOHO_FOLDER));
  assert.ok(cards.every(c => c.deck === NIHONGO_SHOHO_LESSONS[0].deckName));
  assert.ok(cards.every(c => c.sub === undefined));

  const second = await loadNihongoShohoLesson(1, { notify: false });
  assert.equal(second, 0);
  assert.equal((await db.getCards()).length, first);
});

await test('loadAllNihongoShohoLessons supports core-only filtering and upgrades cleanly to all', async () => {
  const coreLoaded = await loadAllNihongoShohoLessons({ priority: 'core', notify: false });
  assert.equal(coreLoaded, NIHONGO_SHOHO_AUDIT_STATS.totalCore);

  const addedUseful = await loadAllNihongoShohoLessons({ priority: 'all', notify: false });
  assert.equal(addedUseful, NIHONGO_SHOHO_AUDIT_STATS.totalUseful);

  const cards = await db.getCards();
  validateCards(cards);
  assert.equal(cards.length, NIHONGO_SHOHO_AUDIT_STATS.totalKept);
  assert.ok(cards.every(c => c.suspended === true && !isCardDue(c)), 'New Shoho cards must start in Practice Mode (not dumped into due queue)');
});

await test('grading a Practice-first Shoho card with FSRS unlocks it for scheduled review and undo re-suspends it', async () => {
  await loadNihongoShohoLesson(1, { notify: false });
  const card = (await db.getCards())[0];
  assert.equal(card.suspended, true);
  assert.equal(isCardDue(card), false);

  const receipt = await gradeReview(card, 3, { now: 1000, logId: 'shoho-grad-1' });
  const savedAfter = (await db.getCards()).find(c => c.id === card.id);
  assert.equal(savedAfter.suspended, undefined);
  assert.equal(savedAfter.fsrs_stats.repetitions, 1);

  await undoReview(receipt, 1100);
  const savedUndo = (await db.getCards()).find(c => c.id === card.id);
  assert.equal(savedUndo.suspended, true);
  assert.equal(isCardDue(savedUndo), false);
});

await test('important Nihongo Shoho words include concise context examples on the back only', async () => {
  await loadAllNihongoShohoLessons({ priority: 'all', notify: false });
  const cards = await db.getCards();
  const withExamples = cards.filter(c => String(c.description || '').includes('<strong>Example:</strong>'));
  assert.ok(withExamples.length >= 150, `Expected at least 150 context examples, got ${withExamples.length}`);
  assert.ok(withExamples.every(c => c.sub === undefined));
  const meet = cards.find(c => c.front === '会う');
  assert.ok(meet && meet.description.includes('友だちに会います'));

  // Restraint check: no useless filler notes
  const america = cards.find(c => c.front === 'アメリカ');
  assert.equal(america.description, '');
  assert.ok(cards.every(c => !/Common country name|Everyday loanword|\bLoanword\b|Basic geography|In book:/i.test(c.description || '')));
});

await test('Essentials closed-set decks load idempotently with usage notes and Ko-So-A-Do blanks', async () => {
  const totalExpected = ESSENTIALS_DECKS.reduce((sum, d) => sum + d.cards.length, 0);
  const first = await loadEssentialsDecks({ notify: false });
  assert.equal(first, totalExpected);

  const cards = await db.getCards();
  validateCards(cards);
  assert.ok(cards.every(c => c.folder === ESSENTIALS_FOLDER));
  assert.ok(cards.every(c => c.suspended === true && !isCardDue(c)), 'Essentials cards must start Practice-first');
  assert.ok(cards.every(c => String(c.description || '').trim().length > 0), 'Every Essentials card must include a usage rule note');

  const kosoado = cards.filter(c => c.deck.startsWith('Ko-So-A-Do'));
  assert.ok(kosoado.length >= 16);
  assert.ok(kosoado.every(c => c.front.includes('___') && Boolean(c.sub)), 'Ko-So-A-Do cards must be fill-in-the-blank with English cue in sub');

  const second = await loadEssentialsDecks({ notify: false });
  assert.equal(second, 0);
  assert.equal((await db.getCards()).length, totalExpected);
});
