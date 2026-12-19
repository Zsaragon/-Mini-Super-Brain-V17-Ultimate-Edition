import { describe, expect, it } from 'vitest';
import type { BossTestEntry, DailyLogEntry, SpacedCardEntry } from '../types/cos';
import {
  calculateStreakMetrics,
  computeNextFlashcardReview,
  evaluatePacingDirective,
  getLocalIsoDate,
  parseAndNormalizeBackup,
} from './useCosStore';

function makeBoss(date: string, band: BossTestEntry['band'], id = date): BossTestEntry {
  return {
    id,
    date,
    phaseId: 'phase-1',
    band,
    metrics: {},
    createdAt: `${date}T12:00:00.000Z`,
  };
}

function makeDailyLog(
  date: string,
  symbol: DailyLogEntry['symbol'] = 'full',
  id = `day-${date}`
): DailyLogEntry {
  return {
    id,
    date,
    symbol,
    phaseId: 'phase-1',
    modality: 'embodied',
    durationMinutes: symbol === 'full' ? 30 : symbol === 'mini' ? 15 : 0,
    notes: '',
    createdAt: `${date}T20:00:00.000Z`,
  };
}

function makeCard(boxDay: SpacedCardEntry['boxDay'] = 1): SpacedCardEntry {
  return {
    id: 'fc-test-1',
    frontQuestion: 'What does digit 7 map to in the Major System?',
    backAnswer: 'k, hard c, hard g, q',
    boxDay,
    handwrittenChecked: false,
    correctCount: 0,
    reviewCount: 0,
    createdAt: '2026-12-01T09:00:00.000Z',
  };
}

describe('evaluatePacingDirective', () => {
  it('returns nominal calibration when no boss tests exist', () => {
    const res = evaluatePacingDirective([]);
    expect(res.status).toBe('nominal');
    expect(res.lightTrackActive).toBe(false);
    expect(res.suggestModalitySwitch).toBe(false);
  });

  it('returns nominal for a single boss test', () => {
    const res = evaluatePacingDirective([makeBoss('2026-12-13', 'yellow')]);
    expect(res.status).toBe('nominal');
    expect(res.headline).toContain('YELLOW');
  });

  it('returns recalibrate on 2 consecutive red weeks', () => {
    const res = evaluatePacingDirective([
      makeBoss('2026-12-06', 'red'),
      makeBoss('2026-12-13', 'red'),
      makeBoss('2026-11-29', 'green'),
    ]);
    expect(res.status).toBe('recalibrate');
    expect(res.lightTrackActive).toBe(true);
    expect(res.suggestModalitySwitch).toBe(true);
  });

  it('returns consolidate on 3+ yellow weeks in the last 4', () => {
    const res = evaluatePacingDirective([
      makeBoss('2026-12-13', 'yellow'),
      makeBoss('2026-12-06', 'green'),
      makeBoss('2026-11-29', 'yellow'),
      makeBoss('2026-11-22', 'yellow'),
    ]);
    expect(res.status).toBe('consolidate');
    expect(res.lightTrackActive).toBe(false);
    expect(res.suggestModalitySwitch).toBe(true);
  });

  it('returns stretch on 2 consecutive green weeks', () => {
    const res = evaluatePacingDirective([
      makeBoss('2026-12-13', 'green'),
      makeBoss('2026-12-06', 'green'),
      makeBoss('2026-11-29', 'yellow'),
    ]);
    expect(res.status).toBe('stretch');
    expect(res.lightTrackActive).toBe(false);
    expect(res.suggestModalitySwitch).toBe(false);
  });
});

describe('getLocalIsoDate & calculateStreakMetrics', () => {
  it('formats local calendar date without UTC off-by-one shift', () => {
    const lateEvening = new Date(2026, 11, 18, 23, 55, 0);
    expect(getLocalIsoDate(lateEvening)).toBe('2026-12-18');
    const justAfterMidnight = new Date(2026, 11, 19, 0, 5, 0);
    expect(getLocalIsoDate(justAfterMidnight)).toBe('2026-12-19');
  });

  it('counts consecutive days across local midnight rollover and spring DST weekend', () => {
    // Sunday March 8, 2026 (US spring-forward DST day) at 00:30 local time
    const dstNow = new Date(2026, 2, 8, 0, 30, 0);
    const logs: DailyLogEntry[] = [
      makeDailyLog('2026-03-08', 'full'),
      makeDailyLog('2026-03-07', 'mini'),
      makeDailyLog('2026-03-06', 'rest'),
      makeDailyLog('2026-03-05', 'full'),
    ];
    const metrics = calculateStreakMetrics(logs, dstNow);
    expect(metrics.todayIso).toBe('2026-03-08');
    expect(metrics.todayLogged).toBe(true);
    expect(metrics.todaySymbol).toBe('full');
    expect(metrics.currentStreak).toBe(4);
    // Rest day does not count as a training day in the 7-day window
    expect(metrics.trainingDaysLast7).toBe(3);
  });

  it('preserves streak across fall-back DST day when today is not yet logged', () => {
    // Monday November 2, 2026 (day after US fall-back DST)
    const now = new Date(2026, 10, 2, 8, 0, 0);
    const logs: DailyLogEntry[] = [
      makeDailyLog('2026-11-01', 'full'),
      makeDailyLog('2026-10-31', 'mini'),
      makeDailyLog('2026-10-29', 'full'), // gap on Oct 30 stops streak
    ];
    const metrics = calculateStreakMetrics(logs, now);
    expect(metrics.todayLogged).toBe(false);
    expect(metrics.currentStreak).toBe(2);
    expect(metrics.trainingDaysLast7).toBe(3);
  });
});

describe('computeNextFlashcardReview (Leitner box transitions)', () => {
  const stamp = '2026-12-19T08:00:00.000Z';

  it('advances +2 boxes on easy and clamps at Day 14', () => {
    const step1 = computeNextFlashcardReview(makeCard(1), 'easy', true, stamp);
    expect(step1.boxDay).toBe(4);
    expect(step1.handwrittenChecked).toBe(true);
    expect(step1.reviewCount).toBe(1);
    expect(step1.correctCount).toBe(1);
    expect(step1.lastReviewedAt).toBe(stamp);

    const clamped = computeNextFlashcardReview(makeCard(7), 'easy', true, stamp);
    expect(clamped.boxDay).toBe(14);
  });

  it('advances +1 box on good and clamps at Day 14', () => {
    expect(computeNextFlashcardReview(makeCard(2), 'good', false, stamp).boxDay).toBe(4);
    expect(computeNextFlashcardReview(makeCard(14), 'good', true, stamp).boxDay).toBe(14);
  });

  it('keeps the same box on fair while counting as reviewed and correct', () => {
    const res = computeNextFlashcardReview(makeCard(4), 'fair', true, stamp);
    expect(res.boxDay).toBe(4);
    expect(res.reviewCount).toBe(1);
    expect(res.correctCount).toBe(1);
  });

  it('resets to box 1 on hard without incrementing correctCount', () => {
    const res = computeNextFlashcardReview(makeCard(14), 'hard', false, stamp);
    expect(res.boxDay).toBe(1);
    expect(res.reviewCount).toBe(1);
    expect(res.correctCount).toBe(0);
  });
});

describe('parseAndNormalizeBackup', () => {
  it('rejects malformed JSON cleanly', () => {
    const res = parseAndNormalizeBackup('{not valid json');
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.message).toMatch(/parse/i);
  });

  it('rejects JSON missing profile object', () => {
    const res = parseAndNormalizeBackup(JSON.stringify({ version: 1, patterns: [] }));
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.message).toMatch(/profile/i);
  });

  it('round-trips valid backup, migrates scrollPositions, and preserves empty patterns array', () => {
    const payload = JSON.stringify({
      version: 1,
      profile: {
        activePhaseId: 'phase-3',
        currentMonth: 15,
        lens: 'neuro',
        modality: 'silent',
        explorerMode: true,
        soundEnabled: false,
        deepDiveMode: true,
        academicMode: true,
        bookmarks: ['overview'],
        lastWorkspaceTab: 'scorecard',
        lastChapterId: 'part-1d-phase-3',
        chapterScrollPositions: { 'part-1d-phase-3': 640 },
        theme: 'gilded-ronin',
        readingTone: 'fool',
      },
      patterns: [],
      dailyLogs: [makeDailyLog('2026-12-18', 'mini')],
      flashcards: [makeCard(4)],
    });

    const res = parseAndNormalizeBackup(payload);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.state.profile.activePhaseId).toBe('phase-3');
    expect(res.state.profile.theme).toBe('gilded-ronin');
    expect(res.state.profile.readingTone).toBe('fool');
    expect(res.state.patterns).toEqual([]);
    expect(res.state.dailyLogs).toHaveLength(1);
    expect(res.state.flashcards?.[0]?.boxDay).toBe(4);
    expect(res.state.profile.chapterScrollPositions).toEqual({});
    expect(res.scrollPositions).toEqual({ 'part-1d-phase-3': 640 });
  });
});
