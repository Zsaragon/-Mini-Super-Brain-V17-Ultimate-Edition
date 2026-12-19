import { useEffect, useMemo, useState } from 'react';
import { EXIT_GATES, PHASES } from '../data/manualData';
import { DEFAULT_PALACES, SEED_PATTERNS } from '../data/referenceData';
import type {
  AppThemeId,
  BlindspotAuditEntry,
  BossTestEntry,
  CornellNoteEntry,
  CosUserState,
  DailyLogEntry,
  DecisionQuickLogEntry,
  DrillRunEntry,
  FieldNoteEntry,
  ForgeTowerRun,
  KnowledgeMapNode,
  ManualChapterId,
  MentalModelEntry,
  NameFaceEntry,
  PalaceSpot,
  PatternEntry,
  ReaderPrefs,
  ReadingTone,
  SpacedBoxDay,
  SpacedCardEntry,
  StudySessionEntry,
  TrainingModality,
  ViewLens,
  WorkspaceTab,
} from '../types/cos';

const STORAGE_KEY = 'msb_v17_cos_state_v1';
const THEME_STORAGE_KEY = 'msb_v17_theme';
const SCROLL_POSITIONS_KEY = 'msb_v17_scroll_positions_v1';

export function getLocalIsoDate(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function readAllScrollPositions(): Partial<Record<ManualChapterId, number>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SCROLL_POSITIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<Record<ManualChapterId, number>>) : {};
  } catch {
    return {};
  }
}

function writeAllScrollPositions(positions: Partial<Record<ManualChapterId, number>>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SCROLL_POSITIONS_KEY, JSON.stringify(positions));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getChapterScrollPosition(chapterId: ManualChapterId): number {
  const positions = readAllScrollPositions();
  const val = positions[chapterId];
  return typeof val === 'number' && Number.isFinite(val) ? Math.max(0, val) : 0;
}

export function saveChapterScrollPosition(chapterId: ManualChapterId, scrollY: number): void {
  const positions = readAllScrollPositions();
  positions[chapterId] = Math.max(0, Math.round(scrollY));
  writeAllScrollPositions(positions);
}

function isValidTheme(val: unknown): val is AppThemeId {
  return val === 'cyber-blue' || val === 'ninja-black' || val === 'gilded-ronin';
}

const DEFAULT_READER_PREFS: ReaderPrefs = {
  fontSize: 'base',
  lineSpacing: 'relaxed',
  measure: 'focused',
};

const DEFAULT_STATE: CosUserState = {
  version: 1,
  profile: {
    activePhaseId: 'phase-1',
    currentMonth: 1,
    lens: 'crew',
    modality: 'embodied',
    explorerMode: true,
    soundEnabled: true,
    deepDiveMode: true,
    academicMode: false,
    bookmarks: ['overview', 'part-1b-phase-1', 'part-7-forge-tower'],
    lastWorkspaceTab: 'manual',
    lastChapterId: 'overview',
    chapterScrollPositions: {},
    readerPrefs: DEFAULT_READER_PREFS,
    theme: 'cyber-blue',
    readingTone: 'standard',
  },
  verifiedGates: {},
  dailyLogs: [],
  bossTests: [],
  drillHistory: [],
  palaces: DEFAULT_PALACES,
  forgeRuns: [],
  quickDecisions: [],
  patterns: SEED_PATTERNS,
  blindspotAudits: [],
  fieldNotes: [],
  knowledgeNodes: [
    {
      id: 'kn-1',
      subject: 'Neurobiology COS',
      label: 'Myelination',
      kind: 'process',
      priority: 'core',
      linksTo: 'Saltatory Conduction · Speed Thinking',
    },
    {
      id: 'kn-2',
      subject: 'Neurobiology COS',
      label: 'Hippocampus CA3→CA1',
      kind: 'structure',
      priority: 'core',
      linksTo: 'Slow-Wave Sleep Spindles · 5-Palace Maps',
    },
    {
      id: 'kn-3',
      subject: 'Neurobiology COS',
      label: 'Basal Ganglia D1/D2',
      kind: 'structure',
      priority: 'normal',
      linksTo: 'STDP · 4-Glyph Reflexes',
    },
  ],
  mentalModels: [
    {
      id: 'mm-1',
      title: 'Compounding Feedback Loop',
      archetype: 'Feedback Loop',
      rule: 'Small daily outputs feed back as next-day inputs, producing non-linear curves over 6–42 months.',
      crossDomainExamples: 'Sleep → SWS consolidation; savings interest; spaced-repetition mastery',
      palaceAnchor: 'Palace 3 · Spot 1',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: 'mm-2',
      title: 'Second-Order Opportunity Cost',
      archetype: 'Trade-Off',
      rule: 'Every hour or resource locked into Option A silently forfeits the top alternative B across 1–3 years.',
      crossDomainExamples: 'Safe job vs startup; scrolling at night vs 8.5h sleep',
      palaceAnchor: 'Palace 3 · Spot 2',
      createdAt: '2026-01-01T00:00:00.000Z',
    },
  ],
  studySessions: [],
  flashcards: [
    {
      id: 'fc-seed-1',
      frontQuestion: 'How does H1.7 Wakeful Rest boost retention without extra studying?',
      backAnswer: '5–15 min of quiet, eyes-closed zero-input rest allows hippocampal sharp-wave ripples to replay and stabilize traces before retroactive interference overwrites them.',
      visualCue: 'Fresh wet concrete curing cleanly behind a barrier',
      boxDay: 1,
      handwrittenChecked: false,
      correctCount: 0,
      reviewCount: 0,
      createdAt: '2026-12-01T09:00:00.000Z',
    },
    {
      id: 'fc-seed-2',
      frontQuestion: 'Major System consonants for 1, 4, 9, and 2 (and concrete example for 1492)?',
      backAnswer: '1 = t/d, 4 = r, 9 = p/b, 2 = n → 14 = TiRe, 92 = PeN (burning rubber tire crushing a leaking fountain pen).',
      visualCue: 'TiRe + PeN',
      boxDay: 2,
      handwrittenChecked: false,
      correctCount: 1,
      reviewCount: 1,
      createdAt: '2026-12-01T09:05:00.000Z',
    },
  ],
  namesFacesLogs: [],
  cornellNotes: [],
};

function loadInitialState(): CosUserState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CosUserState>;
    const legacyScrolls = parsed.profile?.chapterScrollPositions;
    if (
      legacyScrolls &&
      typeof legacyScrolls === 'object' &&
      Object.keys(legacyScrolls).length > 0 &&
      !window.localStorage.getItem(SCROLL_POSITIONS_KEY)
    ) {
      writeAllScrollPositions(legacyScrolls);
    }
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile || {}),
        deepDiveMode: parsed.profile?.deepDiveMode ?? true,
        academicMode: parsed.profile?.academicMode ?? false,
        lastWorkspaceTab: parsed.profile?.lastWorkspaceTab ?? 'manual',
        lastChapterId: parsed.profile?.lastChapterId ?? 'overview',
        chapterScrollPositions: {},
        readerPrefs: {
          ...DEFAULT_READER_PREFS,
          ...(parsed.profile?.readerPrefs || {}),
        },
        theme: isValidTheme(parsed.profile?.theme)
          ? parsed.profile?.theme
          : isValidTheme(window.localStorage.getItem(THEME_STORAGE_KEY))
          ? (window.localStorage.getItem(THEME_STORAGE_KEY) as AppThemeId)
          : 'cyber-blue',
        readingTone: parsed.profile?.readingTone === 'fool' ? 'fool' : 'standard',
        lastBackupAt:
          typeof parsed.profile?.lastBackupAt === 'string' ? parsed.profile.lastBackupAt : undefined,
      },
      palaces: parsed.palaces && parsed.palaces.length > 0 ? parsed.palaces : DEFAULT_PALACES,
      patterns: Array.isArray(parsed.patterns) ? parsed.patterns : SEED_PATTERNS,
      knowledgeNodes: parsed.knowledgeNodes ?? DEFAULT_STATE.knowledgeNodes,
      mentalModels: Array.isArray(parsed.mentalModels) ? parsed.mentalModels : DEFAULT_STATE.mentalModels,
      studySessions: Array.isArray(parsed.studySessions) ? parsed.studySessions : [],
      flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : DEFAULT_STATE.flashcards,
      namesFacesLogs: Array.isArray(parsed.namesFacesLogs) ? parsed.namesFacesLogs : [],
      cornellNotes: Array.isArray(parsed.cornellNotes) ? parsed.cornellNotes : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export interface PacingDirective {
  status: 'nominal' | 'stretch' | 'consolidate' | 'recalibrate';
  headline: string;
  detail: string;
  lightTrackActive: boolean;
  suggestModalitySwitch: boolean;
}

export function evaluatePacingDirective(bossTests: BossTestEntry[]): PacingDirective {
  if (bossTests.length === 0) {
    return {
      status: 'nominal',
      headline: 'Baseline Calibration Active',
      detail: 'Run your weekly Sunday Boss Test to activate automated Green / Yellow / Red pacing directives.',
      lightTrackActive: false,
      suggestModalitySwitch: false,
    };
  }
  const sorted = [...bossTests].sort((a, b) => b.date.localeCompare(a.date));
  const lastTwo = sorted.slice(0, 2);
  const lastFour = sorted.slice(0, 4);

  if (lastTwo.length === 2 && lastTwo.every((b) => b.band === 'red')) {
    return {
      status: 'recalibrate',
      headline: '2 Consecutive RED Weeks — Strategic Recalibration',
      detail:
        'Exit Gate targets remain locked. Light Track is recommended: cut daily reps in half, run double Flame Seed / Spirit Zone / Reverse-Inhibition warm-ups, and take 1 consolidation week.',
      lightTrackActive: true,
      suggestModalitySwitch: true,
    };
  }

  const yellowCount = lastFour.filter((b) => b.band === 'yellow').length;
  if (lastFour.length >= 3 && yellowCount >= 3) {
    return {
      status: 'consolidate',
      headline: '3+ YELLOW Weeks — Consolidate Gains',
      detail:
        'Hold current phase targets steady and add 2–4 extra consolidation weeks. Switch modalities (Embodied ↔ Silent) or split daily training into morning + evening blocks.',
      lightTrackActive: false,
      suggestModalitySwitch: true,
    };
  }

  if (lastTwo.length === 2 && lastTwo.every((b) => b.band === 'green')) {
    return {
      status: 'stretch',
      headline: '2 Consecutive GREEN Weeks — Stretch Within Phase',
      detail:
        'Cleared to push into higher difficulty tiers inside your current phase (faster speed targets, 8–12 digit chunking, denser palace items). Stay in phase until every Exit Gate is GREEN.',
      lightTrackActive: false,
      suggestModalitySwitch: false,
    };
  }

  return {
    status: 'nominal',
    headline: `Latest Sunday Audit: ${sorted[0].band.toUpperCase()}`,
    detail: 'Maintain 5 scheduled sessions/week and protect 8.5 hours of sleep + 90-min digital curfew.',
    lightTrackActive: false,
    suggestModalitySwitch: false,
  };
}

export interface StreakMetrics {
  todayIso: string;
  todayLogged: boolean;
  todaySymbol: DailyLogEntry['symbol'] | null;
  currentStreak: number;
  trainingDaysLast7: number;
}

export function calculateStreakMetrics(
  dailyLogs: DailyLogEntry[],
  now: Date = new Date()
): StreakMetrics {
  const todayIso = getLocalIsoDate(now);
  const byDate = new Map<string, DailyLogEntry>();
  dailyLogs.forEach((entry) => {
    if (!byDate.has(entry.date)) {
      byDate.set(entry.date, entry);
    }
  });

  const todayEntry = byDate.get(todayIso) || null;

  // Calculate consecutive logged days ending today (or yesterday if today not logged yet)
  let currentStreak = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!todayEntry) {
    cursor.setDate(cursor.getDate() - 1);
  }
  for (let i = 0; i < 365; i += 1) {
    const iso = getLocalIsoDate(cursor);
    if (byDate.has(iso)) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  const cutoff7 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  cutoff7.setDate(cutoff7.getDate() - 6);
  const cutoff7Iso = getLocalIsoDate(cutoff7);
  const trainingDaysLast7 = new Set(
    dailyLogs
      .filter((d) => d.date >= cutoff7Iso && (d.symbol === 'full' || d.symbol === 'mini'))
      .map((d) => d.date)
  ).size;

  return {
    todayIso,
    todayLogged: Boolean(todayEntry),
    todaySymbol: todayEntry?.symbol ?? null,
    currentStreak,
    trainingDaysLast7,
  };
}

const LEITNER_BOXES: SpacedBoxDay[] = [1, 2, 4, 7, 14];

export function computeNextFlashcardReview(
  card: SpacedCardEntry,
  rating: 'easy' | 'good' | 'fair' | 'hard',
  handwrittenChecked: boolean,
  reviewedAtIso: string = new Date().toISOString()
): SpacedCardEntry {
  const idx = LEITNER_BOXES.indexOf(card.boxDay);
  const safeIdx = idx >= 0 ? idx : 0;
  let nextBox: SpacedBoxDay = card.boxDay;
  if (rating === 'easy') {
    nextBox = LEITNER_BOXES[Math.min(LEITNER_BOXES.length - 1, safeIdx + 2)];
  } else if (rating === 'good') {
    nextBox = LEITNER_BOXES[Math.min(LEITNER_BOXES.length - 1, safeIdx + 1)];
  } else if (rating === 'fair') {
    nextBox = card.boxDay;
  } else {
    nextBox = 1; // Hard resets to Day 1 loop with error rewrite
  }
  return {
    ...card,
    boxDay: nextBox,
    handwrittenChecked,
    reviewCount: card.reviewCount + 1,
    correctCount: rating === 'hard' ? card.correctCount : card.correctCount + 1,
    lastReviewedAt: reviewedAtIso,
  };
}

export function parseAndNormalizeBackup(rawText: string):
  | {
      ok: true;
      state: CosUserState;
      scrollPositions: Partial<Record<ManualChapterId, number>> | null;
    }
  | { ok: false; message: string } {
  try {
    const parsed = JSON.parse(rawText) as Partial<CosUserState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
      return { ok: false, message: 'Invalid backup file: missing profile object.' };
    }
    const scrollPositions =
      parsed.profile.chapterScrollPositions &&
      typeof parsed.profile.chapterScrollPositions === 'object'
        ? parsed.profile.chapterScrollPositions
        : null;
    return {
      ok: true,
      scrollPositions,
      state: {
        ...DEFAULT_STATE,
        ...parsed,
        profile: {
          ...DEFAULT_STATE.profile,
          ...parsed.profile,
          deepDiveMode: parsed.profile.deepDiveMode ?? true,
          academicMode: parsed.profile.academicMode ?? false,
          lastWorkspaceTab: parsed.profile.lastWorkspaceTab ?? 'manual',
          lastChapterId: parsed.profile.lastChapterId ?? 'overview',
          chapterScrollPositions: {},
          readerPrefs: {
            ...DEFAULT_READER_PREFS,
            ...(parsed.profile.readerPrefs || {}),
          },
          theme: isValidTheme(parsed.profile.theme) ? parsed.profile.theme : 'cyber-blue',
        },
        palaces: Array.isArray(parsed.palaces) && parsed.palaces.length > 0 ? parsed.palaces : DEFAULT_PALACES,
        patterns: Array.isArray(parsed.patterns) ? parsed.patterns : SEED_PATTERNS,
        dailyLogs: Array.isArray(parsed.dailyLogs) ? parsed.dailyLogs : [],
        bossTests: Array.isArray(parsed.bossTests) ? parsed.bossTests : [],
        drillHistory: Array.isArray(parsed.drillHistory) ? parsed.drillHistory : [],
        forgeRuns: Array.isArray(parsed.forgeRuns) ? parsed.forgeRuns : [],
        quickDecisions: Array.isArray(parsed.quickDecisions) ? parsed.quickDecisions : [],
        blindspotAudits: Array.isArray(parsed.blindspotAudits) ? parsed.blindspotAudits : [],
        fieldNotes: Array.isArray(parsed.fieldNotes) ? parsed.fieldNotes : [],
        knowledgeNodes: Array.isArray(parsed.knowledgeNodes) ? parsed.knowledgeNodes : DEFAULT_STATE.knowledgeNodes,
        mentalModels: Array.isArray(parsed.mentalModels) ? parsed.mentalModels : DEFAULT_STATE.mentalModels,
        studySessions: Array.isArray(parsed.studySessions) ? parsed.studySessions : [],
        flashcards: Array.isArray(parsed.flashcards) ? parsed.flashcards : DEFAULT_STATE.flashcards,
        namesFacesLogs: Array.isArray(parsed.namesFacesLogs) ? parsed.namesFacesLogs : [],
        cornellNotes: Array.isArray(parsed.cornellNotes) ? parsed.cornellNotes : [],
      },
    };
  } catch {
    return { ok: false, message: 'Could not parse JSON backup file.' };
  }
}

export function useCosStore() {
  const [state, setState] = useState<CosUserState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const activeTheme: AppThemeId = isValidTheme(state.profile.theme) ? state.profile.theme : 'cyber-blue';
      window.localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
      document.documentElement.setAttribute('data-theme', activeTheme);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute(
          'content',
          activeTheme === 'ninja-black' ? '#0E0D0C' : activeTheme === 'gilded-ronin' ? '#141311' : '#0B111E'
        );
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const pacingDirective = useMemo(() => evaluatePacingDirective(state.bossTests), [state.bossTests]);

  const streakMetrics = useMemo(
    () => calculateStreakMetrics(state.dailyLogs),
    [state.dailyLogs]
  );

  const setLens = (lens: ViewLens) =>
    setState((s) => ({ ...s, profile: { ...s.profile, lens } }));

  const setReadingTone = (readingTone: ReadingTone) =>
    setState((s) => ({ ...s, profile: { ...s.profile, readingTone } }));

  const setModality = (modality: TrainingModality) =>
    setState((s) => ({ ...s, profile: { ...s.profile, modality } }));

  const PHASE_MONTH_RANGES: Record<string, [number, number]> = {
    'phase-1': [1, 6],
    'phase-2': [7, 11],
    'buffer-12': [12, 12],
    'phase-3': [13, 18],
    'phase-4': [19, 22],
    'phase-5': [23, 26],
    'phase-6': [27, 34],
    'phase-7': [35, 38],
    'phase-8': [39, 42],
  };

  const setActivePhase = (activePhaseId: string) =>
    setState((s) => {
      const range = PHASE_MONTH_RANGES[activePhaseId];
      let nextMonth = s.profile.currentMonth;
      if (range && (nextMonth < range[0] || nextMonth > range[1])) {
        nextMonth = range[0];
      }
      return { ...s, profile: { ...s.profile, activePhaseId, currentMonth: nextMonth } };
    });

  const setCurrentMonth = (rawMonth: number) =>
    setState((s) => {
      const currentMonth = Math.max(1, Math.min(42, Number.isFinite(rawMonth) ? rawMonth : 1));
      const matched = Object.entries(PHASE_MONTH_RANGES).find(
        ([, [minM, maxM]]) => currentMonth >= minM && currentMonth <= maxM
      );
      return {
        ...s,
        profile: {
          ...s.profile,
          currentMonth,
          activePhaseId: matched ? matched[0] : s.profile.activePhaseId,
        },
      };
    });

  const toggleExplorerMode = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, explorerMode: !s.profile.explorerMode } }));

  const toggleSound = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, soundEnabled: !s.profile.soundEnabled } }));

  const toggleDeepDiveMode = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, deepDiveMode: !s.profile.deepDiveMode } }));

  const toggleAcademicMode = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, academicMode: !s.profile.academicMode } }));

  const setAcademicMode = (academicMode: boolean) =>
    setState((s) => ({ ...s, profile: { ...s.profile, academicMode } }));

  const setLastWorkspaceTab = (lastWorkspaceTab: WorkspaceTab) =>
    setState((s) => ({ ...s, profile: { ...s.profile, lastWorkspaceTab } }));

  const setLastChapterId = (lastChapterId: ManualChapterId) =>
    setState((s) => ({ ...s, profile: { ...s.profile, lastChapterId } }));

  const setChapterScrollPosition = (chapterId: ManualChapterId, scrollY: number) => {
    saveChapterScrollPosition(chapterId, scrollY);
  };

  const updateReaderPrefs = (patch: Partial<ReaderPrefs>) =>
    setState((s) => ({
      ...s,
      profile: {
        ...s.profile,
        readerPrefs: {
          ...DEFAULT_READER_PREFS,
          ...(s.profile.readerPrefs || {}),
          ...patch,
        },
      },
    }));

  const setTheme = (theme: AppThemeId) =>
    setState((s) => ({
      ...s,
      profile: { ...s.profile, theme },
    }));

  const toggleBookmark = (chapterId: string) =>
    setState((s) => {
      const exists = s.profile.bookmarks.includes(chapterId);
      const bookmarks = exists
        ? s.profile.bookmarks.filter((b) => b !== chapterId)
        : [...s.profile.bookmarks, chapterId];
      return { ...s, profile: { ...s.profile, bookmarks } };
    });

  const toggleGate = (gateId: string) =>
    setState((s) => {
      const next = { ...s.verifiedGates };
      if (next[gateId]) {
        delete next[gateId];
      } else {
        next[gateId] = new Date().toISOString();
      }
      return { ...s, verifiedGates: next };
    });

  const addDailyLog = (entry: Omit<DailyLogEntry, 'id' | 'createdAt'>): string => {
    const id = `day-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setState((s) => ({
      ...s,
      dailyLogs: [
        {
          ...entry,
          id,
          createdAt: new Date().toISOString(),
        },
        ...s.dailyLogs,
      ],
    }));
    return id;
  };

  const deleteDailyLog = (id: string): DailyLogEntry | null => {
    const removed = state.dailyLogs.find((d) => d.id === id) || null;
    setState((s) => ({ ...s, dailyLogs: s.dailyLogs.filter((d) => d.id !== id) }));
    return removed;
  };

  const restoreDailyLog = (entry: DailyLogEntry) =>
    setState((s) => ({
      ...s,
      dailyLogs: s.dailyLogs.some((d) => d.id === entry.id)
        ? s.dailyLogs
        : [entry, ...s.dailyLogs].sort((a, b) => b.date.localeCompare(a.date)),
    }));

  const addBossTest = (entry: Omit<BossTestEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      bossTests: [
        {
          ...entry,
          id: `boss-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString(),
        },
        ...s.bossTests,
      ],
    }));

  const addDrillRun = (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      drillHistory: [
        {
          ...entry,
          id: `drill-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString(),
        },
        ...s.drillHistory,
      ],
    }));

  const updatePalaceSpot = (palaceId: string, spotIndex: number, updater: (spot: PalaceSpot) => PalaceSpot) =>
    setState((s) => ({
      ...s,
      palaces: s.palaces.map((p) =>
        p.id === palaceId
          ? {
              ...p,
              spots: p.spots.map((sp) => (sp.index === spotIndex ? updater(sp) : sp)),
            }
          : p
      ),
    }));

  const updatePalaceMeta = (palaceId: string, physicalSpace: string, transitCorridorToNext: string) =>
    setState((s) => ({
      ...s,
      palaces: s.palaces.map((p) =>
        p.id === palaceId ? { ...p, physicalSpace, transitCorridorToNext } : p
      ),
    }));

  const upsertForgeRun = (run: ForgeTowerRun) =>
    setState((s) => {
      const exists = s.forgeRuns.some((r) => r.id === run.id);
      return {
        ...s,
        forgeRuns: exists
          ? s.forgeRuns.map((r) => (r.id === run.id ? run : r))
          : [run, ...s.forgeRuns],
      };
    });

  const deleteForgeRun = (id: string): ForgeTowerRun | null => {
    const removed = state.forgeRuns.find((r) => r.id === id) || null;
    setState((s) => ({ ...s, forgeRuns: s.forgeRuns.filter((r) => r.id !== id) }));
    return removed;
  };

  const restoreForgeRun = (run: ForgeTowerRun) =>
    setState((s) => ({
      ...s,
      forgeRuns: s.forgeRuns.some((r) => r.id === run.id) ? s.forgeRuns : [run, ...s.forgeRuns],
    }));

  const addQuickDecision = (entry: Omit<DecisionQuickLogEntry, 'id'>) =>
    setState((s) => ({
      ...s,
      quickDecisions: [
        { ...entry, id: makeId('qd') },
        ...s.quickDecisions,
      ],
    }));

  const addPattern = (entry: Omit<PatternEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      patterns: [
        { ...entry, id: makeId('pat'), createdAt: new Date().toISOString() },
        ...s.patterns,
      ],
    }));

  const deletePattern = (id: string): PatternEntry | null => {
    const removed = state.patterns.find((p) => p.id === id) || null;
    setState((s) => ({ ...s, patterns: s.patterns.filter((p) => p.id !== id) }));
    return removed;
  };

  const restorePattern = (pattern: PatternEntry) =>
    setState((s) => ({
      ...s,
      patterns: s.patterns.some((p) => p.id === pattern.id) ? s.patterns : [pattern, ...s.patterns],
    }));

  const addBlindspotAudit = (entry: Omit<BlindspotAuditEntry, 'id'>) =>
    setState((s) => ({
      ...s,
      blindspotAudits: [{ ...entry, id: makeId('audit') }, ...s.blindspotAudits],
    }));

  const addFieldNote = (chapterId: ManualChapterId, sectionTitle: string, content: string) =>
    setState((s) => ({
      ...s,
      fieldNotes: [
        {
          id: makeId('note'),
          chapterId,
          sectionTitle,
          content,
          createdAt: new Date().toISOString(),
        },
        ...s.fieldNotes,
      ],
    }));

  const deleteFieldNote = (id: string): FieldNoteEntry | null => {
    const removed = state.fieldNotes.find((n) => n.id === id) || null;
    setState((s) => ({ ...s, fieldNotes: s.fieldNotes.filter((n) => n.id !== id) }));
    return removed;
  };

  const restoreFieldNote = (note: FieldNoteEntry) =>
    setState((s) => ({
      ...s,
      fieldNotes: s.fieldNotes.some((n) => n.id === note.id) ? s.fieldNotes : [note, ...s.fieldNotes],
    }));

  const addKnowledgeNode = (node: Omit<KnowledgeMapNode, 'id'>) =>
    setState((s) => ({
      ...s,
      knowledgeNodes: [{ ...node, id: makeId('kn') }, ...s.knowledgeNodes],
    }));

  const deleteKnowledgeNode = (id: string): KnowledgeMapNode | null => {
    const removed = state.knowledgeNodes.find((n) => n.id === id) || null;
    setState((s) => ({ ...s, knowledgeNodes: s.knowledgeNodes.filter((n) => n.id !== id) }));
    return removed;
  };

  const restoreKnowledgeNode = (node: KnowledgeMapNode) =>
    setState((s) => ({
      ...s,
      knowledgeNodes: s.knowledgeNodes.some((n) => n.id === node.id)
        ? s.knowledgeNodes
        : [node, ...s.knowledgeNodes],
    }));

  const addMentalModel = (model: Omit<MentalModelEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      mentalModels: [
        { ...model, id: makeId('mm'), createdAt: new Date().toISOString() },
        ...s.mentalModels,
      ],
    }));

  const deleteMentalModel = (id: string): MentalModelEntry | null => {
    const removed = state.mentalModels.find((m) => m.id === id) || null;
    setState((s) => ({ ...s, mentalModels: s.mentalModels.filter((m) => m.id !== id) }));
    return removed;
  };

  const restoreMentalModel = (model: MentalModelEntry) =>
    setState((s) => ({
      ...s,
      mentalModels: s.mentalModels.some((m) => m.id === model.id)
        ? s.mentalModels
        : [model, ...s.mentalModels],
    }));

  const addStudySession = (session: Omit<StudySessionEntry, 'id'>) =>
    setState((s) => ({
      ...s,
      studySessions: [{ ...session, id: makeId('study') }, ...s.studySessions],
    }));

  const deleteStudySession = (id: string) =>
    setState((s) => ({ ...s, studySessions: s.studySessions.filter((st) => st.id !== id) }));

  // H3.5 Spaced Repetition Flashcards
  const addFlashcard = (card: { frontQuestion: string; backAnswer: string; visualCue?: string; boxDay?: SpacedBoxDay }) =>
    setState((s) => ({
      ...s,
      flashcards: [
        {
          id: `fc-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          frontQuestion: card.frontQuestion,
          backAnswer: card.backAnswer,
          visualCue: card.visualCue,
          boxDay: card.boxDay || 1,
          handwrittenChecked: false,
          correctCount: 0,
          reviewCount: 0,
          createdAt: new Date().toISOString(),
        },
        ...(s.flashcards || []),
      ],
    }));

  const reviewFlashcard = (id: string, rating: 'easy' | 'good' | 'fair' | 'hard', handwrittenChecked: boolean) =>
    setState((s) => ({
      ...s,
      flashcards: (s.flashcards || []).map((c) =>
        c.id === id ? computeNextFlashcardReview(c, rating, handwrittenChecked) : c
      ),
    }));

  const deleteFlashcard = (id: string): SpacedCardEntry | null => {
    const removed = (state.flashcards || []).find((c) => c.id === id) || null;
    setState((s) => ({ ...s, flashcards: (s.flashcards || []).filter((c) => c.id !== id) }));
    return removed;
  };

  const restoreFlashcard = (card: SpacedCardEntry) =>
    setState((s) => ({
      ...s,
      flashcards: (s.flashcards || []).some((c) => c.id === card.id) ? s.flashcards : [card, ...(s.flashcards || [])],
    }));

  // H1.8 Names & Faces Rapid Lock
  const addNameFaceEntry = (entry: Omit<NameFaceEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      namesFacesLogs: [
        { ...entry, id: `nf-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, createdAt: new Date().toISOString() },
        ...(s.namesFacesLogs || []),
      ],
    }));

  const markNameFaceRecall = (id: string, recalled24h: boolean | null) =>
    setState((s) => ({
      ...s,
      namesFacesLogs: (s.namesFacesLogs || []).map((n) => (n.id === id ? { ...n, recalled24h } : n)),
    }));

  const deleteNameFaceEntry = (id: string): NameFaceEntry | null => {
    const removed = (state.namesFacesLogs || []).find((n) => n.id === id) || null;
    setState((s) => ({ ...s, namesFacesLogs: (s.namesFacesLogs || []).filter((n) => n.id !== id) }));
    return removed;
  };

  const restoreNameFaceEntry = (entry: NameFaceEntry) =>
    setState((s) => ({
      ...s,
      namesFacesLogs: (s.namesFacesLogs || []).some((n) => n.id === entry.id)
        ? s.namesFacesLogs
        : [entry, ...(s.namesFacesLogs || [])],
    }));

  // Appendix A Cornell Notes
  const addCornellNote = (entry: Omit<CornellNoteEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      cornellNotes: [
        { ...entry, id: `cn-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`, createdAt: new Date().toISOString() },
        ...(s.cornellNotes || []),
      ],
    }));

  const deleteCornellNote = (id: string): CornellNoteEntry | null => {
    const removed = (state.cornellNotes || []).find((n) => n.id === id) || null;
    setState((s) => ({ ...s, cornellNotes: (s.cornellNotes || []).filter((n) => n.id !== id) }));
    return removed;
  };

  const restoreCornellNote = (entry: CornellNoteEntry) =>
    setState((s) => ({
      ...s,
      cornellNotes: (s.cornellNotes || []).some((n) => n.id === entry.id)
        ? s.cornellNotes
        : [entry, ...(s.cornellNotes || [])],
    }));

  const exportBackupJson = () => {
    const stampedAt = new Date().toISOString();
    const nextState: CosUserState = {
      ...state,
      profile: {
        ...state.profile,
        chapterScrollPositions: readAllScrollPositions(),
        lastBackupAt: stampedAt,
      },
    };
    const payload = JSON.stringify(nextState, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mini-super-brain-v17-backup-${getLocalIsoDate()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setState((s) => ({ ...s, profile: { ...s.profile, lastBackupAt: stampedAt } }));
  };

  const copyBackupToClipboard = async (): Promise<{ ok: boolean; message: string }> => {
    const stampedAt = new Date().toISOString();
    const nextState: CosUserState = {
      ...state,
      profile: {
        ...state.profile,
        chapterScrollPositions: readAllScrollPositions(),
        lastBackupAt: stampedAt,
      },
    };
    const payload = JSON.stringify(nextState, null, 2);
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(payload);
        setState((s) => ({ ...s, profile: { ...s.profile, lastBackupAt: stampedAt } }));
        return { ok: true, message: 'Backup JSON copied to clipboard.' };
      }
    } catch {
      // Fallback below for restricted WebViews
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = payload;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(ta);
      if (copied) {
        setState((s) => ({ ...s, profile: { ...s.profile, lastBackupAt: stampedAt } }));
        return { ok: true, message: 'Backup JSON copied to clipboard.' };
      }
      return { ok: false, message: 'Clipboard access blocked. Use Download JSON instead.' };
    } catch {
      return { ok: false, message: 'Clipboard access blocked. Use Download JSON instead.' };
    }
  };

  const importBackupJson = (rawText: string): { ok: boolean; message: string } => {
    const result = parseAndNormalizeBackup(rawText);
    if (!result.ok) {
      return result;
    }
    if (result.scrollPositions) {
      writeAllScrollPositions(result.scrollPositions);
    }
    setState(result.state);
    return { ok: true, message: 'Backup restored successfully.' };
  };

  const resetAllData = () => {
    try {
      window.localStorage.removeItem(SCROLL_POSITIONS_KEY);
    } catch {
      // Ignore storage access errors cleanly
    }
    setState(DEFAULT_STATE);
  };

  const getPhaseGateProgress = (phaseId: string) => {
    const gates = EXIT_GATES.filter((g) => g.phaseId === phaseId);
    const done = gates.filter((g) => Boolean(state.verifiedGates[g.id])).length;
    return { done, total: gates.length, allGreen: gates.length > 0 && done === gates.length };
  };

  const activePhase = PHASES.find((p) => p.id === state.profile.activePhaseId) || PHASES[0];

  return {
    state,
    activePhase,
    pacingDirective,
    streakMetrics,
    setLens,
    setReadingTone,
    setModality,
    setActivePhase,
    setCurrentMonth,
    toggleExplorerMode,
    toggleSound,
    toggleDeepDiveMode,
    toggleAcademicMode,
    setAcademicMode,
    setLastWorkspaceTab,
    setLastChapterId,
    setChapterScrollPosition,
    updateReaderPrefs,
    setTheme,
    toggleBookmark,
    toggleGate,
    addDailyLog,
    deleteDailyLog,
    restoreDailyLog,
    addBossTest,
    addDrillRun,
    updatePalaceSpot,
    updatePalaceMeta,
    upsertForgeRun,
    deleteForgeRun,
    restoreForgeRun,
    addQuickDecision,
    addPattern,
    deletePattern,
    restorePattern,
    addBlindspotAudit,
    addFieldNote,
    deleteFieldNote,
    restoreFieldNote,
    addKnowledgeNode,
    deleteKnowledgeNode,
    restoreKnowledgeNode,
    addMentalModel,
    deleteMentalModel,
    restoreMentalModel,
    addStudySession,
    deleteStudySession,
    addFlashcard,
    reviewFlashcard,
    deleteFlashcard,
    restoreFlashcard,
    addNameFaceEntry,
    markNameFaceRecall,
    deleteNameFaceEntry,
    restoreNameFaceEntry,
    addCornellNote,
    deleteCornellNote,
    restoreCornellNote,
    exportBackupJson,
    copyBackupToClipboard,
    importBackupJson,
    resetAllData,
    getPhaseGateProgress,
  };
}
