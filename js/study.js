import { cardState, selectionState, studyState, gestureState } from "./state.js";
import { dom, showToast, showModal, showPracticeModeModal, switchView } from "./ui.js";
import { sanitizeHTML, shuffle, formatDeckSelectionLabel, limitText, getCardFolder, getCardDeck } from "./utils.js";
import { Rating, calculateProjectedIntervals, getTargetRetention } from "../fsrs.js";
import { PRACTICE_CONFIG, createPracticeSession, pickNextPracticeCard, processPracticeGrade, skipPracticeCard } from "./domain/practice.js";
export { PRACTICE_CONFIG, createPracticeSession, pickNextPracticeCard, processPracticeGrade, skipPracticeCard } from "./domain/practice.js";
import { gradeReview, undoReview } from "./services/reviews.js";
import { loadCardsFromDB } from "./cards.js";
import { recordDailyReview, filterCards, invalidateStatsCache } from "./dashboard.js";
import { getDailyNewCap, getIntroducedNewTodayCount, recordNewCardIntroducedToday, setCardPracticeStreak, recordLastStudiedDeck } from "./minimal-ui.js";

let onSyncRequest = () => {};
export function onSyncNeeded(cb) { onSyncRequest = cb; }

let currentSessionPool = [];
let currentSessionIsForce = false;
let isGradingInProgress = false;
let studyUndoStack = [];
let currentCardStartTime = 0;

let practiceSession = null;
export const isStudyBusy = () => isGradingInProgress;
export const getPracticeSession = () => practiceSession;

export function updatePracticeMasteryBadges(streak = 0, target = 3) {
  const pills = [
    document.getElementById("practice-mastery-pill-front") || dom.practiceMasteryPillFront,
    document.getElementById("practice-mastery-pill-back") || dom.practiceMasteryPillBack
  ].filter(Boolean);

  if (pills.length === 0) return;

  if (!currentSessionIsForce || !practiceSession || target <= 1) {
    pills.forEach(p => p.classList.add("hidden"));
    return;
  }

  const cappedStreak = Math.min(target, Math.max(0, streak));

  pills.forEach(p => {
    p.classList.remove("hidden");
    p.classList.remove("streak-0", "streak-1", "streak-2", "streak-3");
    p.classList.add(`streak-${cappedStreak}`);

    let dots = "";
    for (let i = 0; i < target; i++) {
      dots += (i < cappedStreak ? "● " : "○ ");
    }
    const dotsEl = p.querySelector(".mastery-dots");
    const labelEl = p.querySelector(".mastery-label");
    if (dotsEl) dotsEl.textContent = dots.trim();
    if (labelEl) {
      labelEl.textContent = cappedStreak >= target
        ? `${cappedStreak}/${target} Mastered`
        : `${cappedStreak}/${target} Streak`;
    }
  });
}

function updateUndoButtonState() {
  const undoBtn = document.getElementById("btn-undo-study") || dom.btnUndoStudy;
  if (undoBtn) {
    undoBtn.disabled = (studyUndoStack.length === 0);
  }
}

export function startStudySession(force = false, customCards = null, sessionTitle = null, recordFSRS = null) {
  if (isGradingInProgress) return;
  // If starting an unscheduled practice session and user hasn't chosen FSRS mode yet, ask them first!
  if (force && recordFSRS === null) {
    showPracticeModeModal(
      () => startStudySession(true, customCards, sessionTitle, false), // Practice Only
      () => startStudySession(true, customCards, sessionTitle, true),  // Count towards FSRS
      () => {} // Cancel
    );
    return;
  }

  let pool = [];
  currentSessionIsForce = force;
  studyUndoStack = [];
  updateUndoButtonState();

  if (customCards && Array.isArray(customCards)) {
    pool = customCards.filter(c => !c.deleted);
    currentSessionPool = [...pool];
  } else if (force) {
    pool = filterCards();
    currentSessionPool = [...pool];
  } else {
    const due = cardState.dueCards || [];
    if (due.length > 0) {
      pool = [...due];
      currentSessionPool = [...filterCards()]; // Fallback for restart
    } else {
      // If no cards are due, ask user before launching practice mode
      const allInDeck = filterCards();
      if (allInDeck.length > 0) {
        if (recordFSRS === null) {
          showPracticeModeModal(
            () => startStudySession(true, customCards, sessionTitle, false),
            () => startStudySession(true, customCards, sessionTitle, true),
            () => {}
          );
          return;
        }
        pool = [...allInDeck];
        currentSessionPool = [...pool];
        currentSessionIsForce = true;
      }
    }
  }

  if (!pool || pool.length === 0) {
    showToast("No flashcards found in this collection to study", "info");
    return;
  }

  const cap = parseInt(localStorage.getItem("app-review-cap") ?? "10", 10);
  if (cap > 0 && pool.length > cap) {
    pool = pool.slice(0, cap);
    showToast(`A ${cap}-card session. You can always do more later.`, "info");
  }
  // When starting a daily/new session with FSRS on and no due reviews, honor the daily new-card cap
  if (recordFSRS !== false && !customCards && (cardState.dueCards?.length || 0) === 0) {
    const dailyNewCap = getDailyNewCap();
    if (dailyNewCap > 0) {
      const rem = Math.max(0, dailyNewCap - getIntroducedNewTodayCount());
      const newOnly = pool.filter(c => !c.fsrs_stats || c.fsrs_stats.state === 0);
      if (newOnly.length > 0 && rem > 0) pool = newOnly.slice(0, rem);
    }
  }

  const isFSRSEnabled = (recordFSRS !== null) ? recordFSRS : true;
  const rawTitle = sessionTitle || formatDeckSelectionLabel(selectionState.selectedDeck);
  const displayTitle = limitText(rawTitle, 24);
  studyState.studySessionInfo = {
    name: displayTitle,
    fullName: rawTitle,
    isForce: currentSessionIsForce,
    recordFSRS: isFSRSEnabled,
    count: pool.length
  };

  if (dom.studyDeckBadge) {
    dom.studyDeckBadge.textContent = currentSessionIsForce ? `${displayTitle} (Practice)` : displayTitle;
    dom.studyDeckBadge.title = currentSessionIsForce
      ? (isFSRSEnabled
          ? `${rawTitle} — Practice Mode (FSRS recorded)`
          : `${rawTitle} — Practice Mode (FSRS untouched)`)
      : rawTitle;
  }

  if (pool.length > 0) {
    const firstFolder = getCardFolder(pool[0]);
    const firstDeck = getCardDeck(pool[0]);
    if (firstDeck && pool.every(c => getCardFolder(c) === firstFolder && getCardDeck(c) === firstDeck)) {
      recordLastStudiedDeck(firstFolder, firstDeck);
    }
  }

  if (currentSessionIsForce) {
    const shuffledPool = shuffle([...pool]);
    practiceSession = createPracticeSession(shuffledPool, { ...PRACTICE_CONFIG, TARGET_STREAK: 3 });
    const firstCard = pickNextPracticeCard(practiceSession);
    practiceSession.currentCard = firstCard;
    studyState.studySessionCards = firstCard ? [firstCard] : [];
    studyState.currentCardIndex = 0;
  } else {
    practiceSession = null;
    studyState.studySessionCards = shuffle([...pool]);
    studyState.currentCardIndex = 0;
  }

  studyState.isFlipped = false;
  document.querySelector('.card-front')?.setAttribute('aria-hidden', 'false');
  document.querySelector('.card-back')?.setAttribute('aria-hidden', 'true');
  dom.flashcard?.setAttribute('aria-label', 'Show answer');
  gestureState.isSwipeActive = false;
  gestureState.touchMoveX = 0;
  gestureState.touchMoveY = 0;
  isGradingInProgress = false;

  if (dom.subviewDashboard) dom.subviewDashboard.classList.remove("active");
  if (dom.subviewStudy) dom.subviewStudy.classList.add("active");
  renderCurrentStudyCard();
}

export function restartStudySession() {
  if (isGradingInProgress) return;
  let pool = (currentSessionPool.length > 0 ? currentSessionPool : filterCards())
    .map(card => cardState.allCards.find(current => current.id === card.id) || card).filter(card => !card.deleted);
  const cap = Number.parseInt(localStorage.getItem("app-review-cap") ?? "10", 10);
  if (cap > 0) pool = pool.slice(0, cap);
  if (!pool || pool.length === 0) {
    showToast("No cards available to review", "info");
    exitStudySession();
    return;
  }
  studyUndoStack = [];
  updateUndoButtonState();

  const isPracticeOnly = studyState.studySessionInfo && studyState.studySessionInfo.recordFSRS === false;

  if (pool.length > 0) {
    const firstFolder = getCardFolder(pool[0]);
    const firstDeck = getCardDeck(pool[0]);
    if (firstDeck && pool.every(c => getCardFolder(c) === firstFolder && getCardDeck(c) === firstDeck)) {
      recordLastStudiedDeck(firstFolder, firstDeck);
    }
  }

  if (currentSessionIsForce) {
    const shuffledPool = shuffle([...pool]);
    practiceSession = createPracticeSession(shuffledPool, { ...PRACTICE_CONFIG, TARGET_STREAK: 3 });
    const firstCard = pickNextPracticeCard(practiceSession);
    practiceSession.currentCard = firstCard;
    studyState.studySessionCards = firstCard ? [firstCard] : [];
    studyState.currentCardIndex = 0;
  } else {
    practiceSession = null;
    studyState.studySessionCards = shuffle([...pool]);
    studyState.currentCardIndex = 0;
  }

  studyState.isFlipped = false;
  document.querySelector('.card-front')?.setAttribute('aria-hidden', 'false');
  document.querySelector('.card-back')?.setAttribute('aria-hidden', 'true');
  dom.flashcard?.setAttribute('aria-label', 'Show answer');
  gestureState.isSwipeActive = false;
  gestureState.touchMoveX = 0;
  gestureState.touchMoveY = 0;
  isGradingInProgress = false;

  if (dom.studyDeckBadge && studyState.studySessionInfo?.name) {
    dom.studyDeckBadge.textContent = currentSessionIsForce
      ? `${studyState.studySessionInfo.name} (Practice)`
      : studyState.studySessionInfo.name;
    dom.studyDeckBadge.title = currentSessionIsForce
      ? (isPracticeOnly
          ? `${studyState.studySessionInfo.fullName || studyState.studySessionInfo.name} — Practice Mode (FSRS untouched)`
          : `${studyState.studySessionInfo.fullName || studyState.studySessionInfo.name} — Practice Mode (FSRS recorded)`)
      : (studyState.studySessionInfo.fullName || studyState.studySessionInfo.name);
  }

  renderCurrentStudyCard();
  showToast(`Restarted session (${pool.length} cards)`, "info");
}

function updateGradeButtonIntervals(card) {
  if (!card) return;
  const isPracticeOnly = studyState.studySessionInfo && studyState.studySessionInfo.recordFSRS === false;
  const int1 = document.getElementById("grade-interval-1");
  const int2 = document.getElementById("grade-interval-2");
  const int3 = document.getElementById("grade-interval-3");
  const int4 = document.getElementById("grade-interval-4");

  if (currentSessionIsForce && practiceSession) {
    const cardId = card.id || card._id;
    const st = practiceSession.cardStates.get(cardId) || { streak: 0 };
    const s = st.streak || 0;
    const target = practiceSession.targetStreak || 3;
    const gradProj = calculateProjectedIntervals({ ...card, suspended: false }, Date.now(), getTargetRetention());
    const checkSvg = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:3px;" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';

    if (int1) int1.textContent = "Reset 0/3";
    if (int2) int2.textContent = `${s}/${target} Repeat`;
    if (int3) {
      const nextS = s + 1;
      if (nextS >= target) {
        int3.innerHTML = `${checkSvg}Complete · ${gradProj.good}`;
      } else {
        int3.textContent = `+1 (${nextS}/${target})`;
      }
    }
    if (int4) {
      const nextS = s + 2;
      if (nextS >= target) {
        int4.innerHTML = `${checkSvg}Complete · ${gradProj.easy}`;
      } else {
        int4.textContent = `+2 (${Math.min(target, nextS)}/${target})`;
      }
    }
    return;
  }

  if (isPracticeOnly) {
    if (int1) int1.textContent = "< 10m";
    if (int2) int2.textContent = "Pass";
    if (int3) int3.textContent = "Pass";
    if (int4) int4.textContent = "Pass";
    return;
  }

  const proj = calculateProjectedIntervals(card, Date.now(), getTargetRetention());
  if (int1) int1.textContent = proj.again;
  if (int2) int2.textContent = proj.hard;
  if (int3) int3.textContent = proj.good;
  if (int4) int4.textContent = proj.easy;
}

export function renderCurrentStudyCard() {
  updateUndoButtonState();

  let card = null;
  if (currentSessionIsForce && practiceSession) {
    if (!practiceSession.workingSet || practiceSession.workingSet.length === 0) {
      finishStudySession();
      return;
    }
    card = practiceSession.currentCard;
    if (!card) {
      card = pickNextPracticeCard(practiceSession);
      practiceSession.currentCard = card;
    }
    if (!card) {
      finishStudySession();
      return;
    }
    studyState.studySessionCards = [card];
    studyState.currentCardIndex = 0;
  } else {
    if (studyState.currentCardIndex >= studyState.studySessionCards.length) {
      finishStudySession();
      return;
    }
    card = studyState.studySessionCards[studyState.currentCardIndex];
    if (!card) {
      finishStudySession();
      return;
    }
  }

  studyState.isFlipped = false;
  document.querySelector('.card-front')?.setAttribute('aria-hidden', 'false');
  document.querySelector('.card-back')?.setAttribute('aria-hidden', 'true');
  dom.flashcard?.setAttribute('aria-label', 'Show answer');
  gestureState.isSwipeActive = false;
  gestureState.touchMoveX = 0;
  gestureState.touchMoveY = 0;
  isGradingInProgress = false;
  currentCardStartTime = Date.now();
  const extraRatings = document.querySelector(".extra-ratings");
  if (extraRatings) extraRatings.open = false;

  if (currentSessionIsForce && practiceSession) {
    const total = practiceSession.totalCards;
    const graduated = practiceSession.graduatedCards.length;
    const active = practiceSession.workingSet.length;
    const target = practiceSession.targetStreak || 3;
    const deferredCount = practiceSession.deferredQueue ? practiceSession.deferredQueue.length : 0;

    if (dom.studyProgressText) {
      const parkedText = deferredCount > 0 ? `, ${deferredCount} parked` : "";
      dom.studyProgressText.textContent = `${graduated} of ${total} remembered`;
    }

    if (dom.studyProgressBar) {
      const totalPoints = total * target;
      let earnedPoints = graduated * target;
      for (const c of practiceSession.workingSet) {
        const cs = practiceSession.cardStates.get(c.id || c._id);
        if (cs) earnedPoints += Math.min(target, cs.streak);
      }
      const pct = Math.min(100, Math.round((earnedPoints / Math.max(1, totalPoints)) * 100));
      dom.studyProgressBar.style.width = `${pct}%`;
    }

    const st = practiceSession.cardStates.get(card.id || card._id);
    updatePracticeMasteryBadges(st ? st.streak : 0, target);
  } else {
    if (dom.studyProgressText) {
      dom.studyProgressText.textContent = `Card ${studyState.currentCardIndex + 1} of ${studyState.studySessionCards.length}`;
    }

    if (dom.studyProgressBar) {
      const pct = ((studyState.currentCardIndex) / studyState.studySessionCards.length) * 100;
      dom.studyProgressBar.style.width = `${pct}%`;
    }

    updatePracticeMasteryBadges(0);
  }

  const isEssentials = String(card.id || "").startsWith("preset-ess-") || card.folder === "Essentials";
  const isShoho = String(card.id || "").startsWith("preset-ns-") || card.folder === "Nihongo Shoho";
  const isJpDrill = isShoho || isEssentials;
  const plainFront = String(card.front || card.kanji || "").replace(/<[^>]+>/g, "").trim();
  const isSingleKanji = /^[\u4e00-\u9fff]{1,2}$/.test(plainFront) && !isJpDrill;
  const kanjiData = (!isJpDrill && isSingleKanji) ? extractKanjiCardData(card) : null;
  const isKanjiCard = Boolean(kanjiData);
  const sourceDeck = card.deck || studyState.studySessionInfo?.name || "Default";

  // Show the card's actual source deck rather than the generic "All decks" filter
  if (dom.studyDeckBadge) {
    dom.studyDeckBadge.textContent = currentSessionIsForce ? `${sourceDeck} (Practice)` : sourceDeck;
    dom.studyDeckBadge.title = card.folder ? `${card.folder} / ${sourceDeck}` : sourceDeck;
  }

  // Keep #card-front-tag synced for accessibility/data while hiding it when the top bar badge already displays the deck name
  const frontTagEl = document.getElementById("card-front-tag");
  if (frontTagEl) {
    frontTagEl.textContent = sourceDeck;
    frontTagEl.title = card.folder ? `${card.folder} / ${sourceDeck}` : sourceDeck;
    frontTagEl.classList.toggle("hidden", Boolean(dom.studyDeckBadge && dom.studyDeckBadge.textContent));
  }
  const backTagEl = document.getElementById("card-back-tag");
  if (backTagEl) {
    backTagEl.textContent = isKanjiCard ? sourceDeck : "ANSWER";
  }

  // Show fast pass/fail rule hint for N5 kanji reviews
  const gradingRuleEl = document.getElementById("kanji-grading-rule");
  if (gradingRuleEl) gradingRuleEl.classList.toggle("hidden", !isKanjiCard);

  // Update TTS tooltip for single-kanji cards so it clearly reflects anchor-word playback
  const ttsBtn = document.getElementById("btn-tts-speak") || dom.btnTtsSpeak;
  if (ttsBtn) {
    ttsBtn.title = isKanjiCard ? "Play anchor word audio (R)" : "Pronounce with Speech Audio (R)";
  }

  let displayBack = card.back || "";
  let displayDesc = card.description || "";
  let isShohoStructured = false;
  let shohoPromptHtml = null;

  if (isJpDrill) {
    // Strip legacy "Reading:" header or split "<meaning><br><jp>" so kanji appears ONCE
    // with furigana above it in the pinned prompt, and clean meaning stands below the divider.
    const isClozeFront = plainFront.includes("___");
    const readMatch = !isClozeFront ? displayBack.match(/^(.*?)<br\s*\/?>\s*(?:<strong>\s*)?Reading:\s*(?:<\/strong>\s*)?(.*)$/i) : null;
    const splitMatch = (!isClozeFront && !readMatch) ? displayBack.match(/^(.*?)<br\s*\/?>\s*([\s\S]+)$/i) : null;
    if (readMatch || splitMatch) {
      const meaning = (readMatch ? readMatch[1] : splitMatch[1]).replace(/<[^>]+>/g, "").trim();
      const rawTail = (readMatch ? readMatch[2] : splitMatch[2]).trim();
      const rtMatch = rawTail.match(/<rt[^>]*>([\s\S]*?)<\/rt>/i);
      const reading = rtMatch
        ? rtMatch[1].replace(/<[^>]+>/g, "").trim()
        : rawTail.replace(/<[^>]+>/g, "").trim();
      const hasKanji = plainFront && reading && plainFront !== reading && /[\u4e00-\u9fff]/.test(plainFront);
      shohoPromptHtml = hasKanji
        ? `<ruby class="jp-term" lang="ja">${sanitizeHTML(plainFront)}<rt>${sanitizeHTML(reading)}</rt></ruby>`
        : `<span class="jp-term" lang="ja">${sanitizeHTML(plainFront || reading)}</span>`;
      displayBack = `<div class="shoho-answer-meaning">${sanitizeHTML(meaning)}</div>`;
      isShohoStructured = true;
    } else if (isClozeFront) {
      displayBack = `<div class="jp-term essentials-cloze-answer" lang="ja">${sanitizeHTML(displayBack.replace(/<[^>]+>/g, "").trim())}</div>`;
      isShohoStructured = true;
    }
    // Strip Priority / JLPT / POS / Source boilerplate and filler notes
    const noteMatch = displayDesc.match(/(?:<strong>\s*)?Note:\s*(?:<\/strong>\s*)?([^<]+)$/i);
    if (/Priority:|Source:/i.test(displayDesc)) {
      const rawNote = noteMatch ? noteMatch[1].trim() : "";
      displayDesc = rawNote && !/^(In book:|Common country name$)/i.test(rawNote) ? rawNote : "";
    } else if (/^Common country name$/i.test(displayDesc.trim())) {
      displayDesc = "";
    }
  } else if (isKanjiCard) {
    displayBack = renderKanjiAnchorWordsHTML(kanjiData);
    displayDesc = renderKanjiMetaAndReadingsHTML(kanjiData);
  }

  if (dom.cardFrontContent) {
    if (isSingleKanji) {
      dom.cardFrontContent.innerHTML = `<span class="jp-term" lang="ja">${sanitizeHTML(plainFront)}</span>`;
      dom.cardFrontContent.setAttribute("lang", "ja");
    } else if (isJpDrill) {
      dom.cardFrontContent.innerHTML = `<span class="jp-term" lang="ja">${renderCardContent(card.front, false)}</span>`;
      dom.cardFrontContent.setAttribute("lang", "ja");
    } else {
      dom.cardFrontContent.innerHTML = renderCardContent(card.front, false);
      dom.cardFrontContent.removeAttribute("lang");
    }
    dom.cardFrontContent.classList.toggle("is-kanji-hero", isSingleKanji);
    dom.cardFrontContent.classList.toggle("jp-term", isSingleKanji || isJpDrill);
  }
  const backPromptEl = document.getElementById("card-back-prompt");
  const backPromptDivider = document.getElementById("card-back-prompt-divider");
  if (backPromptEl && backPromptDivider) {
    if (isKanjiCard) {
      backPromptEl.innerHTML = `<span class="kanji-pinned-char jp-term" lang="ja">${sanitizeHTML(kanjiData.kanji)}</span><span class="kanji-pinned-meaning">${sanitizeHTML(kanjiData.meaning)}</span>`;
      backPromptEl.classList.add("is-kanji-pinned-row");
      backPromptEl.classList.remove("is-kanji-hero", "is-shoho-prompt", "jp-term");
      backPromptEl.removeAttribute("lang");
    } else if (shohoPromptHtml) {
      backPromptEl.innerHTML = shohoPromptHtml;
      backPromptEl.setAttribute("lang", "ja");
      backPromptEl.classList.remove("is-kanji-pinned-row", "is-kanji-hero");
      backPromptEl.classList.add("is-shoho-prompt", "jp-term");
    } else if (isJpDrill) {
      backPromptEl.innerHTML = `<span class="jp-term" lang="ja">${renderCardContent(card.front, false)}</span>`;
      backPromptEl.setAttribute("lang", "ja");
      backPromptEl.classList.remove("is-kanji-pinned-row", "is-kanji-hero");
      backPromptEl.classList.add("is-shoho-prompt", "jp-term");
    } else {
      backPromptEl.innerHTML = renderCardContent(card.front, false);
      backPromptEl.removeAttribute("lang");
      backPromptEl.classList.remove("is-kanji-pinned-row", "is-shoho-prompt", "jp-term");
      backPromptEl.classList.toggle("is-kanji-hero", isSingleKanji);
    }
    backPromptEl.classList.remove("hidden");
    backPromptDivider.classList.remove("hidden");
  }
  if (dom.cardBackContent) {
    dom.cardBackContent.innerHTML = (isKanjiCard || isShohoStructured) ? displayBack : renderCardContent(displayBack, true);
    dom.cardBackContent.classList.toggle("is-kanji-back", isKanjiCard);
  }

  if (dom.cardFrontSub && dom.cardBackSub) {
    if (card.sub) {
      dom.cardFrontSub.textContent = card.sub;
      dom.cardFrontSub.classList.remove("hidden");
      dom.cardBackSub.textContent = card.sub;
      dom.cardBackSub.classList.remove("hidden");
    } else {
      dom.cardFrontSub.textContent = "";
      dom.cardFrontSub.classList.add("hidden");
      dom.cardBackSub.textContent = "";
      dom.cardBackSub.classList.add("hidden");
    }
  }

  if (dom.cardBackDescription && dom.cardBackDivider) {
    if (displayDesc) {
      dom.cardBackDescription.innerHTML = isKanjiCard ? displayDesc : sanitizeHTML(displayDesc);
      dom.cardBackDescription.classList.remove("hidden");
      dom.cardBackDivider.classList.remove("hidden");
    } else {
      dom.cardBackDescription.innerHTML = "";
      dom.cardBackDescription.classList.add("hidden");
      dom.cardBackDivider.classList.add("hidden");
    }
  }

  updateGradeButtonIntervals(card);

  if (dom.flashcard) {
    // Suppress CSS transition while resetting so the new card appears directly on the front face
    // without visibly spinning/unfolding in reverse
    dom.flashcard.style.transition = "none";
    dom.flashcard.className = "flashcard";
    dom.flashcard.style.transform = "";
    dom.flashcard.style.borderColor = "";
    void dom.flashcard.offsetHeight;
    dom.flashcard.style.transition = "";
  }
  if (dom.studyHintBar) dom.studyHintBar.classList.remove("hidden");
  if (dom.studyGradingBar) dom.studyGradingBar.classList.add("hidden");

  if (dom.cardFrontContent?.parentElement) dom.cardFrontContent.parentElement.scrollTop = 0;
  if (dom.cardBackContent?.parentElement) dom.cardBackContent.parentElement.scrollTop = 0;
}

export function flipCard() {
  if (isGradingInProgress) return;
  studyState.isFlipped = !studyState.isFlipped;
  document.querySelector('.card-front')?.setAttribute('aria-hidden', String(studyState.isFlipped));
  document.querySelector('.card-back')?.setAttribute('aria-hidden', String(!studyState.isFlipped));
  dom.flashcard?.setAttribute('aria-label', studyState.isFlipped ? 'Show question' : 'Show answer');
  if (dom.flashcard) {
    dom.flashcard.style.transform = "";
    dom.flashcard.classList.toggle("flipped", studyState.isFlipped);
  }
  if (dom.studyHintBar) dom.studyHintBar.classList.toggle("hidden", studyState.isFlipped);
  if (dom.studyGradingBar) dom.studyGradingBar.classList.toggle("hidden", !studyState.isFlipped);
  if (studyState.isFlipped && localStorage.getItem("app-autoplay-audio") === "true") {
    const card = studyState.studySessionCards[studyState.currentCardIndex];
    if (card) speakCardText(getSpeechTextForCard(card, true), card);
  }
}

export async function submitCardGrade(grade) {
  if (isGradingInProgress || (currentSessionIsForce && practiceSession?.workingSet.length === 0)) return;

  const card = (currentSessionIsForce && practiceSession)
    ? practiceSession.currentCard
    : studyState.studySessionCards[studyState.currentCardIndex];

  if (!card) return;

  isGradingInProgress = true;

  let fsrsRating = Rating.Good;
  if (grade === 1) fsrsRating = Rating.Again;
  else if (grade === 2) fsrsRating = Rating.Hard;
  else if (grade === 3) fsrsRating = Rating.Good;
  else if (grade === 4) fsrsRating = Rating.Easy;

  const now = Date.now();
  const durationMs = currentCardStartTime > 0 ? Math.max(100, Math.min(300000, now - currentCardStartTime)) : 0;
  const cardBefore = JSON.parse(JSON.stringify(card));
  const isPracticeOnly = studyState.studySessionInfo?.recordFSRS === false;
  let receipt;
  try {
    receipt = await gradeReview(card, fsrsRating, {
      now, durationMs, mode: currentSessionIsForce ? "practice" : "scheduled",
      recordFSRS: !isPracticeOnly
    });
  } catch (error) {
    isGradingInProgress = false;
    showToast(error.message || "Unable to save review. Please retry.", "error");
    return;
  }

  // Push to Undo Stack
  if (currentSessionIsForce && practiceSession) {
    const cardStatesCopy = new Map();
    for (const [k, v] of practiceSession.cardStates.entries()) {
      cardStatesCopy.set(k, { ...v, history: [...(v.history || [])] });
    }
    studyUndoStack.push({
      isPractice: true,
      cardBefore,
      practiceSnapshot: {
        currentTurn: practiceSession.currentTurn,
        lastCardId: practiceSession.lastCardId,
        currentCard: practiceSession.currentCard,
        workingSet: [...practiceSession.workingSet],
        pendingQueue: [...practiceSession.pendingQueue],
        deferredQueue: [...(practiceSession.deferredQueue || [])],
        graduatedCards: [...practiceSession.graduatedCards],
        cardStates: cardStatesCopy
      },
      receipt
    });
  } else {
    studyUndoStack.push({
      isPractice: false,
      cardBefore,
      cardIndex: studyState.currentCardIndex,
      wasPushedAgain: (fsrsRating === Rating.Again),
      receipt
    });
  }
  updateUndoButtonState();

  const updated = receipt.updated;
  const gradedDeck = getCardDeck(card);
  if (gradedDeck) recordLastStudiedDeck(getCardFolder(card), gradedDeck);
  if (!isPracticeOnly) {
    const wasNewCard = !cardBefore.fsrs_stats || cardBefore.fsrs_stats.state === 0;
    const allIdx = cardState.allCards.findIndex(c => c.id === card.id);
    if (allIdx !== -1) cardState.allCards[allIdx] = updated;
    if (wasNewCard) recordNewCardIntroducedToday();
    invalidateStatsCache();
    if (practiceSession) {
      const wsIdx = practiceSession.workingSet.findIndex(c => c.id === card.id);
      if (wsIdx !== -1) practiceSession.workingSet[wsIdx] = updated;
    }
    await recordDailyReview();
    onSyncRequest();
  }

  // Visual card exit animation
  animateCardExit(fsrsRating);

  if (currentSessionIsForce && practiceSession) {
    const prevGradCount = practiceSession.graduatedCards.length;
    const practiceResult = processPracticeGrade(practiceSession, card, fsrsRating);
    const justGraduated = practiceSession.graduatedCards.length > prevGradCount;
    setCardPracticeStreak(card.id || card._id, justGraduated ? 3 : (practiceResult?.newStreak ?? 0));

    if (justGraduated) {
      // Graduate card into the Today/Review queue — Easy grants a longer starting interval than Got it (Good)
      const gradRating = fsrsRating === Rating.Easy ? Rating.Easy : Rating.Good;
      const gradSource = cardState.allCards.find(c => c.id === card.id) || card;
      const wasNew = !gradSource.fsrs_stats || gradSource.fsrs_stats.state === 0;
      try {
        const gradReceipt = await gradeReview(
          gradSource,
          gradRating,
          { now: Date.now(), retention: getTargetRetention() }
        );
        const gIdx = cardState.allCards.findIndex(c => c.id === card.id);
        if (gIdx !== -1) cardState.allCards[gIdx] = gradReceipt.updated;
        if (wasNew) recordNewCardIntroducedToday();
        invalidateStatsCache();
        await recordDailyReview();
        onSyncRequest();
        showToast(gradRating === Rating.Easy ? '3/3 — Added to Review (Easy)' : '3/3 — Added to Review', 'success');
      } catch (err) {
        console.warn('Failed to graduate practice card:', err);
      }
    }

    if (practiceSession.workingSet.length === 0) {
      setTimeout(() => {
        isGradingInProgress = false;
        finishStudySession();
      }, 180);
      return;
    }

    const nextCard = pickNextPracticeCard(practiceSession);
    practiceSession.currentCard = nextCard;
    studyState.studySessionCards = nextCard ? [nextCard] : [];
    studyState.currentCardIndex = 0;

    setTimeout(() => {
      renderCurrentStudyCard();
    }, 180);
  } else {
    // Standard daily review
    if (fsrsRating === Rating.Again) {
      studyState.studySessionCards.push({ ...updated });
    }

    studyState.currentCardIndex++;
    setTimeout(() => {
      renderCurrentStudyCard();
    }, 180);
  }
}

function animateCardExit(rating) {
  if (!dom.flashcard) return;
  const anim = rating === Rating.Again ? "card-exit-left" : "card-exit-right";
  if (dom.flashcard) {
    dom.flashcard.style.transform = "";
    dom.flashcard.classList.add(anim);
  }
  setTimeout(() => {
    if (dom.flashcard) dom.flashcard.classList.remove(anim);
  }, 160);
}

/**
 * Reverts the immediately preceding card review in the active study session.
 * Fully restores both session index, in-memory state, and IndexedDB data.
 */
export async function undoLastStudyCard() {
  if (isGradingInProgress || studyUndoStack.length === 0) return;

  const last = studyUndoStack[studyUndoStack.length - 1];
  isGradingInProgress = true;
  let restored;
  try {
    restored = last.receipt ? await undoReview(last.receipt) : last.cardBefore;
  } catch (error) {
    isGradingInProgress = false;
    showToast(error.message || "Unable to undo. Please retry.", "error");
    return;
  }
  studyUndoStack.pop();
  const previous = studyUndoStack[studyUndoStack.length - 1];
  if (last.receipt?.recordFSRS && previous?.receipt?.updated.id === restored.id) {
    previous.receipt.updated = structuredClone(restored);
  }
  updateUndoButtonState();

  if (!last || !last.cardBefore) { isGradingInProgress = false; return; }

  if (last.isPractice && practiceSession) {
    practiceSession.currentTurn = last.practiceSnapshot.currentTurn;
    practiceSession.lastCardId = last.practiceSnapshot.lastCardId;
    practiceSession.currentCard = last.practiceSnapshot.currentCard;
    practiceSession.workingSet = [...last.practiceSnapshot.workingSet];
    practiceSession.pendingQueue = [...last.practiceSnapshot.pendingQueue];
    practiceSession.deferredQueue = [...(last.practiceSnapshot.deferredQueue || [])];
    practiceSession.graduatedCards = [...last.practiceSnapshot.graduatedCards];
    practiceSession.cardStates = last.practiceSnapshot.cardStates;
    const undoCardId = last.cardBefore.id || last.cardBefore._id;
    const restoredPracticeState = practiceSession.cardStates.get(undoCardId);
    setCardPracticeStreak(undoCardId, restoredPracticeState?.streak || 0);
    if (last.receipt?.recordFSRS) {
      practiceSession.workingSet = practiceSession.workingSet.map(c => c.id === restored.id ? restored : c);
      if (practiceSession.currentCard?.id === restored.id) practiceSession.currentCard = restored;
    }

    studyState.studySessionCards = practiceSession.currentCard ? [practiceSession.currentCard] : [];
    studyState.currentCardIndex = 0;
  } else {
    if (last.wasSkipped) {
      studyState.studySessionCards.pop();
      studyState.studySessionCards.splice(last.cardIndex, 0, last.cardBefore);
      studyState.currentCardIndex = last.cardIndex;
    } else {
      // If card was re-appended for 'Again', remove the appended instance from pool
      if (last.wasPushedAgain && studyState.studySessionCards.length > last.cardIndex + 1) {
        const lastItem = studyState.studySessionCards[studyState.studySessionCards.length - 1];
        if (lastItem && (lastItem.id || lastItem._id) === (last.cardBefore.id || last.cardBefore._id)) {
          studyState.studySessionCards.pop();
        }
      }
      studyState.studySessionCards[last.cardIndex] = restored;
      studyState.currentCardIndex = last.cardIndex;
    }
  }

  // Restore session card and in-memory allCards if FSRS was tracked
  const allIdx = cardState.allCards.findIndex(c => (c.id || c._id) === (last.cardBefore.id || last.cardBefore._id));
  if (allIdx !== -1 && last.receipt?.recordFSRS) {
    cardState.allCards[allIdx] = { ...restored };
  }
  invalidateStatsCache();

  await recordDailyReview();
  if (last.receipt?.recordFSRS) onSyncRequest();

  studyState.isFlipped = false;
  isGradingInProgress = false;
  renderCurrentStudyCard();
  showToast("Reverted last action", "info");
}

/**
 * Defers/parks the currently presented card until the end of the study/practice session.
 * Prevents leech cards from jamming the 4-card practice buffer.
 */
export function skipCurrentCard() {
  if (isGradingInProgress) return;

  const card = (currentSessionIsForce && practiceSession)
    ? practiceSession.currentCard
    : studyState.studySessionCards[studyState.currentCardIndex];

  if (!card) return;

  if (currentSessionIsForce && practiceSession) {
    const totalRemaining = practiceSession.workingSet.length + 
      (practiceSession.pendingQueue ? practiceSession.pendingQueue.length : 0) + 
      (practiceSession.deferredQueue ? practiceSession.deferredQueue.length : 0);
      
    if (totalRemaining <= 1) {
      showToast("Only 1 card left in session", "info");
      return;
    }

    // Save undo state
    const cardStatesCopy = new Map();
    for (const [k, v] of practiceSession.cardStates.entries()) {
      cardStatesCopy.set(k, { ...v, history: [...(v.history || [])] });
    }
    studyUndoStack.push({
      isPractice: true,
      wasSkipped: true,
      cardBefore: JSON.parse(JSON.stringify(card)),
      practiceSnapshot: {
        currentTurn: practiceSession.currentTurn,
        lastCardId: practiceSession.lastCardId,
        currentCard: practiceSession.currentCard,
        workingSet: [...practiceSession.workingSet],
        pendingQueue: [...(practiceSession.pendingQueue || [])],
        deferredQueue: [...(practiceSession.deferredQueue || [])],
        graduatedCards: [...practiceSession.graduatedCards],
        cardStates: cardStatesCopy
      },
      logId: null
    });
    updateUndoButtonState();

    skipPracticeCard(practiceSession, card);

    if (practiceSession.workingSet.length === 0) {
      if (practiceSession.deferredQueue && practiceSession.deferredQueue.length > 0) {
        while (practiceSession.deferredQueue.length > 0 && practiceSession.workingSet.length < practiceSession.batchSize) {
          practiceSession.workingSet.push(practiceSession.deferredQueue.shift());
        }
      } else {
        finishStudySession();
        return;
      }
    }

    const nextCard = pickNextPracticeCard(practiceSession);
    practiceSession.currentCard = nextCard;
    studyState.studySessionCards = nextCard ? [nextCard] : [];
    studyState.currentCardIndex = 0;

    animateCardExit(Rating.Easy);
    setTimeout(() => {
      renderCurrentStudyCard();
      showToast("Card parked until end of session", "info");
    }, 180);
  } else {
    // Normal review: move current card to the end of the session cards
    if (studyState.studySessionCards.length <= 1) {
      showToast("Only 1 card left in session", "info");
      return;
    }

    studyUndoStack.push({
      isPractice: false,
      wasSkipped: true,
      cardBefore: JSON.parse(JSON.stringify(card)),
      cardIndex: studyState.currentCardIndex,
      wasPushedAgain: false,
      logId: null
    });
    updateUndoButtonState();

    const removed = studyState.studySessionCards.splice(studyState.currentCardIndex, 1)[0];
    studyState.studySessionCards.push(removed);

    animateCardExit(Rating.Easy);
    setTimeout(() => {
      renderCurrentStudyCard();
      showToast("Card moved to end of session", "info");
    }, 180);
  }
}

export function exitStudySession() {
  if (isGradingInProgress) { showToast("Finishing your review save. Please try again in a moment.", "info"); return false; }
  const subStudy = document.getElementById("subview-study") || dom.subviewStudy;
  const subDash = document.getElementById("subview-dashboard") || dom.subviewDashboard;
  if (subStudy) subStudy.classList.remove("active");
  if (subDash) subDash.classList.add("active");
  isGradingInProgress = false;
  gestureState.isSwipeActive = false;
  studyState.isFlipped = false;
  gestureState.touchMoveX = 0;
  gestureState.touchMoveY = 0;
  studyUndoStack = [];
  updateUndoButtonState();
  practiceSession = null;
  updatePracticeMasteryBadges(0);

  if (dom.flashcard) {
    dom.flashcard.style.transition = "none";
    dom.flashcard.className = "flashcard";
    dom.flashcard.style.transform = "";
    dom.flashcard.style.borderColor = "";
    void dom.flashcard.offsetHeight;
    dom.flashcard.style.transition = "";
  }
  loadCardsFromDB();
  onSyncRequest(500);
  return true;
}

function finishStudySession() {
  isGradingInProgress = false;
  if (dom.studyProgressBar) dom.studyProgressBar.style.width = "100%";
  onSyncRequest();

  const deckName = studyState.studySessionInfo?.fullName || studyState.studySessionInfo?.name || "this collection";
  const count = (currentSessionIsForce && practiceSession)
    ? practiceSession.totalCards
    : (studyState.studySessionInfo?.count || studyState.studySessionCards.length);
  const isPracticeOnly = studyState.studySessionInfo && studyState.studySessionInfo.recordFSRS === false;

  let modalTitle = "Nicely done.";
  let modalMsg = `${count} ${count === 1 ? "card" : "cards"} reviewed. A little more remembered. Your progress is saved.`;

  if (currentSessionIsForce) {
    modalTitle = "Practice complete.";
    modalMsg = `${count} ${count === 1 ? "card" : "cards"} practiced. A small step worth taking.`;
  }

  showModal(
    modalTitle,
    modalMsg,
    () => {
      exitStudySession();
    },
    async () => {
      if (currentSessionIsForce) { restartStudySession(); return; }
      await loadCardsFromDB();
      if (cardState.dueCards.length) startStudySession(false);
      else startStudySession(true, null, null, false);
    },
    {
      confirmText: "Back to Today",
      confirmClass: "btn btn-primary",
      cancelText: "Do another session",
      cancelClass: "btn btn-secondary",
      onDismiss: () => {
        exitStudySession();
      }
    }
  );
}

export function renderCardContent(text, isBack = false) {
  if (!text) return "";
  let html = sanitizeHTML(text);

  // 1. Handle explicit {{c1::answer}} or {{c1::answer::hint}}
  if (/\{\{c\d+::.*?\}\}/i.test(html)) {
    if (isBack) {
      html = html.replace(/\{\{c\d+::(.*?)(?:::.*?)?\}\}/gi, '<span class="cloze-answer">$1</span>');
    } else {
      html = html.replace(/\{\{c\d+::(?:.*?)::(.*?)\}\}/gi, '<span class="cloze-blank">[ $1 ]</span>');
      html = html.replace(/\{\{c\d+::(.*?)\}\}/gi, '<span class="cloze-blank">[ ... ]</span>');
    }
  }

  // 2. Handle expanded cloze blanks on front: [ ... ] or [ … ]
  if (!isBack) {
    html = html.replace(/\[\s*(?:\.{3}|…)\s*\]/g, '<span class="cloze-blank">[ ... ]</span>');
  }

  return html;
}

export function extractKanjiCardData(card) {
  if (!card) return null;
  // 1. Native structured N5 schema
  if (Array.isArray(card.words) && card.words.length > 0) {
    return {
      kanji: String(card.kanji || card.front || "").replace(/<[^>]+>/g, "").trim(),
      meaning: String(card.meaning || card.back || "").replace(/<[^>]+>/g, "").trim(),
      words: card.words.filter(w => w && w.word).slice(0, 3),
      radical: String(card.radical || "").trim(),
      strokes: Number(card.strokes) || 0,
      mnemonic: String(card.mnemonic || "").trim(),
      allReadings: {
        on: Array.isArray(card.allReadings?.on) ? card.allReadings.on : [],
        kun: Array.isArray(card.allReadings?.kun) ? card.allReadings.kun : []
      }
    };
  }

  // 2. Fallback parser for legacy Kun:/On: kanji cards
  const rawBack = String(card.back || "");
  if (!/Kun:|On:/i.test(rawBack)) return null;
  const rawDesc = String(card.description || "");
  const parts = rawBack.split(/<br\s*\/?>/i).map(p => p.trim()).filter(Boolean);
  const meaning = (parts[0] || "").replace(/<[^>]+>/g, "").trim();
  const kunM = rawBack.match(/Kun:\s*(?:<\/strong>\s*)?(.*?)(?:<br|$)/i);
  const onM = rawBack.match(/On:\s*(?:<\/strong>\s*)?(.*?)(?:<br|$)/i);
  const cleanList = s => (s || "").replace(/<[^>]+>/g, "").split(",").map(x => x.trim().replace(/・/g, ".")).filter(x => x && !/^\(none\)$/i.test(x));
  const radM = rawDesc.match(/Radical:\s*(?:<\/strong>\s*)?([^•]+?)\s*•\s*(\d+)\s*strokes?/i);
  const mneM = rawDesc.match(/Mnemonic:\s*(?:<\/strong>\s*)?(.*?)(?:<br|$)/i);
  const exSection = rawDesc.split(/Examples:(?:<\/strong>)?/i)[1] || "";
  const words = [...exSection.matchAll(/•\s*([^\s(（]+)\s*[（(]([^）)]+)[）)]\s*[—–-]\s*([^<]+)/g)]
    .slice(0, 3)
    .map(m => ({ word: m[1].trim(), reading: m[2].trim().split("/")[0].trim(), meaning: m[3].trim() }));

  return {
    kanji: String(card.front || "").replace(/<[^>]+>/g, "").trim(),
    meaning,
    words,
    radical: radM ? radM[1].trim() : "",
    strokes: radM ? Number(radM[2]) : 0,
    mnemonic: mneM ? mneM[1].trim() : "",
    allReadings: {
      on: cleanList(onM?.[1]),
      kun: cleanList(kunM?.[1])
    }
  };
}

function renderKanjiAnchorWordsHTML(data) {
  if (!data?.words?.length) return "";
  const rows = data.words.map(w => `
    <button type="button" class="kanji-word-row" data-speak-word="${sanitizeHTML(w.word)}" title="Listen to ${sanitizeHTML(w.word)}">
      <span class="kanji-word-jp" lang="ja">${sanitizeHTML(w.word)}</span>
      <span class="kanji-word-reading" lang="ja">${sanitizeHTML(w.reading)}</span>
      <span class="kanji-word-meaning">${sanitizeHTML(w.meaning)}</span>
    </button>
  `).join("");
  return `<div class="kanji-words-grid" role="list" aria-label="N5 anchor words">${rows}</div>`;
}

function renderKanjiMetaAndReadingsHTML(data) {
  if (!data) return "";
  const metaParts = [];
  if (data.radical || data.strokes) {
    const strokeText = data.strokes ? `${data.strokes} ${data.strokes === 1 ? "stroke" : "strokes"}` : "";
    const radLine = [data.radical, strokeText].filter(Boolean).join(" • ");
    metaParts.push(`<div class="kanji-meta-line">${sanitizeHTML(radLine)}</div>`);
  }
  if (data.mnemonic) {
    metaParts.push(`<div class="kanji-meta-mnemonic">${sanitizeHTML(data.mnemonic)}</div>`);
  }
  const onList = data.allReadings?.on || [];
  const kunList = data.allReadings?.kun || [];
  if (onList.length || kunList.length) {
    const rows = [];
    if (onList.length) {
      rows.push(`<div class="kanji-dict-row"><span class="kanji-read-pill">ON</span><span class="kanji-dict-vals" lang="ja">${sanitizeHTML(onList.join(" · "))}</span></div>`);
    }
    if (kunList.length) {
      rows.push(`<div class="kanji-dict-row"><span class="kanji-read-pill">KUN</span><span class="kanji-dict-vals" lang="ja">${sanitizeHTML(kunList.join(" · "))}</span></div>`);
    }
    metaParts.push(`
      <details class="kanji-readings-details">
        <summary>Show dictionary readings</summary>
        <div class="kanji-readings-body">${rows.join("")}</div>
      </details>
    `);
  }
  return metaParts.join("");
}

export function getSpeechTextForCard(card, flipped) {
  if (!card) return "";
  const isShoho = String(card.id || "").startsWith("preset-ns-") || card.folder === "Nihongo Shoho";
  const isEssentials = String(card.id || "").startsWith("preset-ess-") || card.folder === "Essentials";
  const plainFront = String(card.front || card.kanji || "").replace(/<[^>]+>/g, "").trim();
  if (isEssentials && plainFront.includes("___")) {
    const answer = String(card.back || "").replace(/<[^>]+>/g, "").trim();
    return flipped ? plainFront.replace("___", answer) : plainFront.replace("___", " ");
  }
  if (isShoho || isEssentials) {
    const rawBack = String(card.back || "");
    const rtMatch = rawBack.match(/<rt[^>]*>([\s\S]*?)<\/rt>/i);
    if (rtMatch) {
      const reading = rtMatch[1].replace(/<[^>]+>/g, "").trim();
      if (reading) return reading;
    }
    const readMatch = rawBack.match(/(?:<strong>\s*)?Reading:\s*(?:<\/strong>\s*)?([^<\n]+)/i);
    if (readMatch) {
      const reading = readMatch[1].replace(/<[^>]+>/g, "").trim();
      if (reading) return reading;
    }
    // Always speak only the Japanese word (never the English meaning)
    return plainFront;
  }
  const isBareKanji = /^[\u4e00-\u9fff]{1,2}$/.test(plainFront);
  if (isBareKanji) {
    const data = extractKanjiCardData(card);
    if (data?.words?.length) return data.words[0].word;
    if (data?.allReadings?.kun?.length) return data.allReadings.kun[0].replace(/\./g, "");
    if (data?.allReadings?.on?.length) return data.allReadings.on[0];
  }
  return flipped ? card.back : card.front;
}

export function speakCardText(text, card = null) {
  if (!("speechSynthesis" in window)) { showToast("Speech not supported", "info"); return; }
  window.speechSynthesis.cancel();
  const clean = String(text || "")
    .replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "")
    .replace(/<rp[^>]*>[\s\S]*?<\/rp>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\[([^\]]+)\]/g, "$1")
    .replace(/\{\{c\d+::([^}]+)\}\}/g, "$1")
    .trim();
  if (!clean) return;
  const u = new SpeechSynthesisUtterance(clean);
  const explicitLang = card?.lang || localStorage.getItem("app-speech-lang") || "auto";
  if (explicitLang && explicitLang !== "auto") {
    u.lang = explicitLang;
  } else {
    if (/[áéíóúüñ¿¡]/i.test(clean)) u.lang = "es-ES";
    else if (/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(clean)) u.lang = "ja-JP";
    else if (/[а-яА-ЯёЁ]/.test(clean)) u.lang = "ru-RU";
    else if (/[äöüß]/i.test(clean)) u.lang = "de-DE";
    else if (/[éàèùâêîôûëïç]/i.test(clean)) u.lang = "fr-FR";
    else if (/[\u4e00-\u9fa5]/.test(clean)) u.lang = "zh-CN";
    else if (/[\uac00-\ud7af]/.test(clean)) u.lang = "ko-KR";
    else if (/[àèìòù]/i.test(clean)) u.lang = "it-IT";
  }
  window.speechSynthesis.speak(u);
}

export function initTouchGestures() {
  if (!dom.flashcard) return;
  dom.flashcard.addEventListener("touchstart", e => {
    if (e.touches.length !== 1 || !studyState.isFlipped || isGradingInProgress) return;
    const t = e.touches[0];
    gestureState.touchStartX = t.clientX;
    gestureState.touchStartY = t.clientY;
    gestureState.touchMoveX = 0;
    gestureState.touchMoveY = 0;
    gestureState.isSwipeActive = false;
  }, { passive: true });

  dom.flashcard.addEventListener("touchmove", e => {
    if (!studyState.isFlipped || isGradingInProgress) return;
    const t = e.touches[0];
    gestureState.touchMoveX = t.clientX - gestureState.touchStartX;
    gestureState.touchMoveY = t.clientY - gestureState.touchStartY;

    if (!gestureState.isSwipeActive) {
      if (Math.abs(gestureState.touchMoveX) > 10 && Math.abs(gestureState.touchMoveX) > Math.abs(gestureState.touchMoveY)) {
        gestureState.isSwipeActive = true;
        dom.flashcard.style.transition = "none";
      } else {
        return;
      }
    }

    if (Math.abs(gestureState.touchMoveX) > Math.abs(gestureState.touchMoveY) && e.cancelable) e.preventDefault();
    const rot = gestureState.touchMoveX * 0.05;
    dom.flashcard.style.transform = `rotateY(180deg) translate3d(${gestureState.touchMoveX}px, ${gestureState.touchMoveY}px, 0) rotate(${rot}deg)`;
    dom.flashcard.style.borderColor = gestureState.touchMoveX > 40 ? "var(--accent-color)" : gestureState.touchMoveX < -40 ? "var(--danger-color)" : "var(--panel-border)";
  }, { passive: false });

  const endSwipe = () => {
    if (!gestureState.isSwipeActive) {
      gestureState.touchMoveX = 0;
      gestureState.touchMoveY = 0;
      return;
    }
    gestureState.isSwipeActive = false;
    dom.flashcard.style.transition = "";
    dom.flashcard.style.borderColor = "";
    dom.flashcard.style.transform = "";
    const threshold = 120;
    const moveX = gestureState.touchMoveX;
    gestureState.touchMoveX = 0;
    gestureState.touchMoveY = 0;
    if (moveX > threshold) {
      submitCardGrade(3);
    } else if (moveX < -threshold) {
      submitCardGrade(1);
    }
  };

  dom.flashcard.addEventListener("touchend", endSwipe);
  dom.flashcard.addEventListener("touchcancel", endSwipe);
}

export function initKeyboardShortcuts() {
  window.addEventListener("keydown", e => {
    if (document.querySelector(".modal-overlay:not(.hidden)")) return;
    const studyView = document.getElementById("subview-study");
    if (!studyView || !studyView.classList.contains("active")) return;
    if (["INPUT","TEXTAREA","SELECT"].includes(e.target.tagName)) return;
    if (e.target.closest?.('button, summary') && (e.key === 'Enter' || e.key === ' ' || e.code === 'Space')) return;

    // Ctrl+Z or Cmd+Z for Undo
    if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z" || e.code === "KeyZ")) {
      e.preventDefault();
      undoLastStudyCard();
      return;
    }

    // S key: skip/park card to end of session
    if (e.key === "s" || e.key === "S" || e.code === "KeyS") {
      e.preventDefault();
      skipCurrentCard();
      return;
    }

    if (e.code === "Space" || e.code === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!studyState.isFlipped) {
        flipCard();
      } else if (e.code === "Space") {
        submitCardGrade(3); // Anki-style: Space flips, Space again = Got it
      } else {
        flipCard();
      }
      return;
    }

    let grade = null;
    if (e.key === "1" || e.code === "Digit1" || e.code === "Numpad1") grade = 1;
    else if (e.key === "2" || e.code === "Digit2" || e.code === "Numpad2") grade = 2;
    else if (e.key === "3" || e.code === "Digit3" || e.code === "Numpad3") grade = 3;
    else if (e.key === "4" || e.code === "Digit4" || e.code === "Numpad4") grade = 4;

    if (grade !== null) {
      e.preventDefault();
      if (!studyState.isFlipped) {
        flipCard();
      }
      submitCardGrade(grade);
      return;
    }

    if (e.key === "r" || e.key === "R" || e.code === "KeyR") {
      const card = studyState.studySessionCards[studyState.currentCardIndex];
      if (card) speakCardText(getSpeechTextForCard(card, studyState.isFlipped), card);
    } else if (e.code === "Escape" || e.key === "Escape") {
      exitStudySession();
    }
  });
}

export function initStudyEventListeners() {
  if (dom.btnStartReview) dom.btnStartReview.addEventListener("click", () => startStudySession(false));
  if (dom.btnForceReview) dom.btnForceReview.addEventListener("click", () => startStudySession(true, null, null, false));
  if (dom.btnRestartStudy) dom.btnRestartStudy.addEventListener("click", () => {
    showModal(
      "Restart Review Session?",
      "Do you want to restart reviewing this collection from the beginning?",
      () => {
        restartStudySession();
      },
      null,
      {
        confirmText: "Restart Session",
        confirmClass: "btn btn-primary",
        cancelText: "Keep Reviewing"
      }
    );
  });

  const skipBtn = document.getElementById("btn-skip-card") || dom.btnSkipCard;
  if (skipBtn) {
    skipBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      skipCurrentCard();
    });
  }

  const undoBtn = document.getElementById("btn-undo-study") || dom.btnUndoStudy;
  if (undoBtn) {
    undoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      undoLastStudyCard();
    });
  }

  const exitBtn = document.getElementById("btn-cancel-study");
  if (exitBtn) {
    exitBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      exitStudySession();
    };
  }

  if (dom.flashcard) {
    dom.flashcard.addEventListener("click", e => {
      const wordBtn = e.target.closest("[data-speak-word]");
      if (wordBtn) {
        e.stopPropagation();
        const card = studyState.studySessionCards[studyState.currentCardIndex];
        speakCardText(wordBtn.getAttribute("data-speak-word"), card || { lang: "ja-JP" });
        return;
      }
      if (e.target.closest(".kanji-readings-details, summary, .btn-grade") || gestureState.isSwipeActive) return;
      flipCard();
    });
  }

  if (dom.studyHintBar) {
    dom.studyHintBar.addEventListener("click", () => {
      if (!studyState.isFlipped) flipCard();
    });
  }
  
  // Grade button clicks: delegate on grading bar
  const gradingBar = document.getElementById("study-grading-bar");
  if (gradingBar) {
    gradingBar.addEventListener("click", e => {
      const btn = e.target.closest(".btn-grade");
      if (!btn) return;
      e.stopPropagation();
      const grade = parseInt(btn.getAttribute("data-grade"), 10);
      if (!isNaN(grade)) submitCardGrade(grade);
    });
  }

  if (dom.btnTtsSpeak) {
    dom.btnTtsSpeak.addEventListener("click", e => {
      e.stopPropagation();
      const card = studyState.studySessionCards[studyState.currentCardIndex];
      if (card) speakCardText(getSpeechTextForCard(card, studyState.isFlipped), card);
    });
  }
}



