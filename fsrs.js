/**
 * FSRS-5 (Free Spaced Repetition Scheduler v5) Engine
 *
 * Implements the full FSRS-5 specification:
 * - Power forgetting curve: R(t, S) = (1 + (19/81) * (t / S))^-0.5
 * - Initial stability S0(G) and difficulty D0(G)
 * - Linear-damped difficulty update with mean reversion toward D0(Easy)
 * - Short-term (same-day) stability update using w[17] and w[18]
 * - Long-term recall & forget stability updates
 * - Configurable maximum interval & 4:00 AM logical day boundary
 */

export const DEFAULT_FSRS_WEIGHTS = Object.freeze([
  0.40255, 1.18385, 3.173, 15.69105,
  7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395,
  0.11, 0.29605, 2.2698, 0.2315,
  2.9898, 0.51655, 0.6621
]);

export const DEFAULT_TARGET_RETENTION = 0.90;
export const DESIRED_RETENTION = DEFAULT_TARGET_RETENTION;
export const DEFAULT_MAX_INTERVAL_DAYS = 36500; // 100 years cap

const DECAY = -0.5;
const FACTOR = 19 / 81; // Ensures R(S, S) = 0.90
const MS_PER_DAY = 86_400_000;
const MIN_SPACING_MS = 12 * 3_600_000;

export { getTargetRetention, setTargetRetention } from './js/services/preferences.js';

export const Rating = Object.freeze({
  Again: 1,
  Hard: 2,
  Good: 3,
  Easy: 4
});

export const State = Object.freeze({
  New: 0,
  Learning: 1,
  Review: 2,
  Relearning: 3
});

const VALID_RATINGS = new Set(Object.values(Rating));

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Calculates Retrievability R(t, S) using FSRS-5 power forgetting curve.
 * @param {number} daysElapsed
 * @param {number} stability
 * @returns {number} Probability of recall in [0, 1]
 */
export function calculateRetrievability(daysElapsed, stability) {
  if (!Number.isFinite(stability) || stability <= 0) return 0;
  const elapsed = Math.max(0, Number.isFinite(daysElapsed) ? daysElapsed : 0);
  return Math.pow(1 + FACTOR * (elapsed / stability), DECAY);
}

/**
 * Calculates optimal interval in days for target stability and desired retention.
 * @param {number} stability
 * @param {number} requestRetention
 * @param {number} maxInterval
 * @returns {number} Interval in days (>= 1)
 */
export function calculateInterval(
  stability,
  requestRetention = DEFAULT_TARGET_RETENTION,
  maxInterval = DEFAULT_MAX_INTERVAL_DAYS
) {
  if (
    !Number.isFinite(stability) ||
    !Number.isFinite(requestRetention) ||
    requestRetention <= 0 ||
    requestRetention >= 1
  ) {
    throw new Error('Invalid scheduler retention or stability.');
  }
  if (stability <= 0) return 1;
  // Inverse of R(t, S) = (1 + FACTOR * t / S)^DECAY
  const raw = (stability / FACTOR) * (Math.pow(requestRetention, 1 / DECAY) - 1);
  return clamp(Math.round(raw), 1, maxInterval);
}

function initStability(grade, w = DEFAULT_FSRS_WEIGHTS) {
  return Math.max(0.1, w[grade - 1]);
}

function initDifficulty(grade, w = DEFAULT_FSRS_WEIGHTS) {
  const d0 = w[4] - Math.exp(w[5] * (grade - 1)) + 1;
  return clamp(d0, 1, 10);
}

/**
 * FSRS-5 difficulty update:
 * Linear damping prevents "ease hell" at D=10, followed by mean reversion toward D0(Easy).
 */
function nextDifficulty(difficulty, grade, w = DEFAULT_FSRS_WEIGHTS) {
  const deltaD = -w[6] * (grade - 3);
  const damped = difficulty + deltaD * ((10 - difficulty) / 9);
  const target = initDifficulty(Rating.Easy, w);
  const reverted = w[7] * target + (1 - w[7]) * damped;
  return clamp(reverted, 1, 10);
}

/**
 * FSRS-5 short-term (same-day) stability update using w[17] and w[18].
 */
function nextShortTermStability(stability, grade, w = DEFAULT_FSRS_WEIGHTS) {
  const factor = Math.exp(w[17] * (grade - 3 + w[18]));
  return Math.max(0.1, stability * factor);
}

/**
 * FSRS-5 long-term stability update on successful recall (Hard / Good / Easy).
 */
function nextRecallStability(difficulty, stability, retrievability, grade, w = DEFAULT_FSRS_WEIGHTS) {
  const hardPenalty = grade === Rating.Hard ? w[15] : 1.0;
  const easyBonus = grade === Rating.Easy ? w[16] : 1.0;

  const growth =
    1 +
    Math.exp(w[8]) *
      (11 - difficulty) *
      Math.pow(stability, -w[9]) *
      (Math.exp(w[10] * (1 - retrievability)) - 1) *
      hardPenalty *
      easyBonus;

  return Math.max(0.1, stability * growth);
}

/**
 * FSRS-5 long-term stability update on lapse (Again).
 */
function nextForgetStability(difficulty, stability, retrievability, w = DEFAULT_FSRS_WEIGHTS) {
  const nextS =
    w[11] *
    Math.pow(difficulty, -w[12]) *
    (Math.pow(stability + 1, w[13]) - 1) *
    Math.exp(w[14] * (1 - retrievability));

  return Math.min(stability, Math.max(0.1, nextS));
}

/**
 * Calculates the next review epoch timestamp aligned to the logical study day rollover (default 4:00 AM).
 */
export function calculateNextReviewTimestamp(nextInterval, now = Date.now(), rolloverHour = 4) {
  if (!Number.isFinite(nextInterval) || nextInterval <= 0) return now;

  const current = new Date(now);
  const logicalDate = new Date(now);

  if (current.getHours() < rolloverHour) {
    logicalDate.setDate(logicalDate.getDate() - 1);
  }
  logicalDate.setHours(rolloverHour, 0, 0, 0);
  logicalDate.setDate(logicalDate.getDate() + nextInterval);

  let targetTimestamp = logicalDate.getTime();
  if (nextInterval >= 1 && targetTimestamp - now < MIN_SPACING_MS) {
    targetTimestamp += MS_PER_DAY;
  }

  return targetTimestamp;
}

/**
 * Computes the next FSRS-5 state after rating a card.
 * Pure function: never mutates the input card.
 */
export function calculateFSRS5(
  card,
  grade,
  now = Date.now(),
  requestRetention = DEFAULT_TARGET_RETENTION,
  weights = DEFAULT_FSRS_WEIGHTS
) {
  if (!card || !VALID_RATINGS.has(grade) || !Number.isFinite(now)) {
    throw new Error('Invalid scheduler input.');
  }

  const fsrs = card.fsrs_stats || {};
  let stability = Number(fsrs.stability) || 0;
  let difficulty = Number(fsrs.difficulty) || 0;
  let reps = fsrs.repetitions ?? card.sm2_stats?.repetitions ?? 0;
  let lapses = Number(fsrs.lapses) || 0;
  let state = fsrs.state ?? (reps === 0 ? State.New : State.Review);
  const lastReview = Number(fsrs.last_review || card.sm2_stats?.last_reviewed || 0);

  // Backwards-compatible migration from legacy SM-2 cards
  if (stability === 0 && card.sm2_stats?.interval > 0) {
    stability = card.sm2_stats.interval;
    difficulty = clamp(10 - ((card.sm2_stats.ease_factor || 2.5) - 1.3) * 5, 1, 10);
  }

  const daysElapsed = lastReview > 0 ? Math.max(0, (now - lastReview) / MS_PER_DAY) : 0;
  const isSameDay = lastReview > 0 && daysElapsed < 1;
  const retrievability = stability > 0 ? calculateRetrievability(daysElapsed, stability) : 1.0;

  let nextInterval = 0;

  if (state === State.New || stability <= 0) {
    // Brand-new card: failing initial learning is NOT a lapse
    stability = initStability(grade, weights);
    difficulty = initDifficulty(grade, weights);

    if (grade === Rating.Again) {
      state = State.Learning;
      nextInterval = 0;
    } else {
      state = State.Review;
      nextInterval = calculateInterval(stability, requestRetention);
      reps += 1;
    }
  } else {
    const wasReview = state === State.Review;
    difficulty = nextDifficulty(difficulty, grade, weights);

    if (grade === Rating.Again) {
      if (wasReview) lapses += 1;
      state = wasReview ? State.Relearning : State.Learning;
      stability = isSameDay
        ? Math.min(stability, nextShortTermStability(stability, grade, weights))
        : nextForgetStability(difficulty, stability, retrievability, weights);
      nextInterval = 0;
    } else {
      state = State.Review;
      stability = isSameDay
        ? nextShortTermStability(stability, grade, weights)
        : nextRecallStability(difficulty, stability, retrievability, grade, weights);
      nextInterval = calculateInterval(stability, requestRetention);
      reps += 1;
    }
  }

  const nextReviewTimestamp = calculateNextReviewTimestamp(nextInterval, now, 4);

  const updated = {
    ...card,
    fsrs_stats: {
      stability: round2(stability),
      difficulty: round2(difficulty),
      repetitions: reps,
      lapses,
      state,
      last_review: now,
      next_review: nextReviewTimestamp,
      interval: nextInterval
    },
    last_modified: now,
    updated_at: now
  };

  delete updated.sm2_stats;
  return updated;
}

/**
 * Maps FSRS stability (days) to a unified mastery stage for Kanji/Vocab/Grammar UI.
 */
export function getMasteryStage(fsrsStats) {
  if (!fsrsStats || fsrsStats.state === State.New || !fsrsStats.repetitions) {
    return { key: 'new', label: 'New', jp: '未習得' };
  }
  const s = Number(fsrsStats.stability) || 0;
  if (s < 4) return { key: 'apprentice', label: 'Apprentice', jp: '見習い' };
  if (s < 21) return { key: 'guru', label: 'Guru', jp: '初伝' };
  if (s < 60) return { key: 'master', label: 'Master', jp: '中伝' };
  if (s < 180) return { key: 'enlightened', label: 'Enlightened', jp: '奥伝' };
  return { key: 'burned', label: 'Mastered', jp: '皆伝' };
}

export function createDefaultFSRSStats() {
  return {
    stability: 0,
    difficulty: 0,
    repetitions: 0,
    lapses: 0,
    state: State.New,
    last_review: 0,
    next_review: 0,
    interval: 0
  };
}

export function getCardNextReview(card) {
  if (!card) return 0;
  return card.fsrs_stats?.next_review ?? 0;
}

export function isCardDue(card, now = Date.now()) {
  if (!card || card.deleted || card.suspended) return false;
  return getCardNextReview(card) <= now;
}

export function isCardNew(card) {
  if (!card || card.deleted) return false;
  if (!card.fsrs_stats) return true;
  const zeroReps = !card.fsrs_stats.repetitions;
  const newState = card.fsrs_stats.state === undefined || card.fsrs_stats.state === State.New;
  return zeroReps && newState;
}

export function formatIntervalLabel(days) {
  if (days <= 0) return '< 10m';
  if (days === 1) return '1d';
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.round((days / 30) * 10) / 10}mo`;
  return `${Math.round((days / 365) * 10) / 10}y`;
}

export function calculateProjectedIntervals(card, now = Date.now(), requestRetention = DEFAULT_TARGET_RETENTION) {
  const preview = (grade) => formatIntervalLabel(calculateFSRS5(card, grade, now, requestRetention).fsrs_stats.interval);
  return {
    again: preview(Rating.Again),
    hard: preview(Rating.Hard),
    good: preview(Rating.Good),
    easy: preview(Rating.Easy)
  };
}
