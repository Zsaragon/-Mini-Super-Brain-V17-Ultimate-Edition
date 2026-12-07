import { useEffect, useMemo, useState } from 'react';
import { EXIT_GATES, PHASES } from '../data/manualData';
import { DEFAULT_PALACES, SEED_PATTERNS } from '../data/referenceData';
import type {
  BlindspotAuditEntry,
  BossTestEntry,
  CosUserState,
  DailyLogEntry,
  DecisionQuickLogEntry,
  DrillRunEntry,
  FieldNoteEntry,
  ForgeTowerRun,
  KnowledgeMapNode,
  ManualChapterId,
  MentalModelEntry,
  PalaceSpot,
  PatternEntry,
  StudySessionEntry,
  TrainingModality,
  ViewLens,
} from '../types/cos';

const STORAGE_KEY = 'msb_v17_cos_state_v1';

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
    bookmarks: ['overview', 'part-1b-phase-1', 'part-7-forge-tower'],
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
};

function loadInitialState(): CosUserState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<CosUserState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: {
        ...DEFAULT_STATE.profile,
        ...(parsed.profile || {}),
        deepDiveMode: parsed.profile?.deepDiveMode ?? true,
      },
      palaces: parsed.palaces && parsed.palaces.length > 0 ? parsed.palaces : DEFAULT_PALACES,
      patterns: parsed.patterns && parsed.patterns.length > 0 ? parsed.patterns : SEED_PATTERNS,
      knowledgeNodes: parsed.knowledgeNodes ?? DEFAULT_STATE.knowledgeNodes,
      mentalModels: Array.isArray(parsed.mentalModels) ? parsed.mentalModels : DEFAULT_STATE.mentalModels,
      studySessions: Array.isArray(parsed.studySessions) ? parsed.studySessions : [],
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

export function useCosStore() {
  const [state, setState] = useState<CosUserState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const pacingDirective = useMemo(() => evaluatePacingDirective(state.bossTests), [state.bossTests]);

  const setLens = (lens: ViewLens) =>
    setState((s) => ({ ...s, profile: { ...s.profile, lens } }));

  const setModality = (modality: TrainingModality) =>
    setState((s) => ({ ...s, profile: { ...s.profile, modality } }));

  const setActivePhase = (activePhaseId: string) =>
    setState((s) => ({ ...s, profile: { ...s.profile, activePhaseId } }));

  const setCurrentMonth = (currentMonth: number) =>
    setState((s) => ({ ...s, profile: { ...s.profile, currentMonth: Math.max(1, Math.min(42, currentMonth)) } }));

  const toggleExplorerMode = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, explorerMode: !s.profile.explorerMode } }));

  const toggleSound = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, soundEnabled: !s.profile.soundEnabled } }));

  const toggleDeepDiveMode = () =>
    setState((s) => ({ ...s, profile: { ...s.profile, deepDiveMode: !s.profile.deepDiveMode } }));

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

  const addDailyLog = (entry: Omit<DailyLogEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      dailyLogs: [
        {
          ...entry,
          id: `day-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString(),
        },
        ...s.dailyLogs,
      ],
    }));

  const deleteDailyLog = (id: string) =>
    setState((s) => ({ ...s, dailyLogs: s.dailyLogs.filter((d) => d.id !== id) }));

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

  const deleteForgeRun = (id: string) =>
    setState((s) => ({ ...s, forgeRuns: s.forgeRuns.filter((r) => r.id !== id) }));

  const addQuickDecision = (entry: Omit<DecisionQuickLogEntry, 'id'>) =>
    setState((s) => ({
      ...s,
      quickDecisions: [
        { ...entry, id: `qd-${Date.now()}` },
        ...s.quickDecisions,
      ],
    }));

  const addPattern = (entry: Omit<PatternEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      patterns: [
        { ...entry, id: `pat-${Date.now()}`, createdAt: new Date().toISOString() },
        ...s.patterns,
      ],
    }));

  const deletePattern = (id: string) =>
    setState((s) => ({ ...s, patterns: s.patterns.filter((p) => p.id !== id) }));

  const addBlindspotAudit = (entry: Omit<BlindspotAuditEntry, 'id'>) =>
    setState((s) => ({
      ...s,
      blindspotAudits: [{ ...entry, id: `audit-${Date.now()}` }, ...s.blindspotAudits],
    }));

  const addFieldNote = (chapterId: ManualChapterId, sectionTitle: string, content: string) =>
    setState((s) => ({
      ...s,
      fieldNotes: [
        {
          id: `note-${Date.now()}`,
          chapterId,
          sectionTitle,
          content,
          createdAt: new Date().toISOString(),
        },
        ...s.fieldNotes,
      ],
    }));

  const deleteFieldNote = (id: string) =>
    setState((s) => ({ ...s, fieldNotes: s.fieldNotes.filter((n) => n.id !== id) }));

  const addKnowledgeNode = (node: Omit<KnowledgeMapNode, 'id'>) =>
    setState((s) => ({
      ...s,
      knowledgeNodes: [{ ...node, id: `kn-${Date.now()}` }, ...s.knowledgeNodes],
    }));

  const deleteKnowledgeNode = (id: string) =>
    setState((s) => ({ ...s, knowledgeNodes: s.knowledgeNodes.filter((n) => n.id !== id) }));

  const addMentalModel = (model: Omit<MentalModelEntry, 'id' | 'createdAt'>) =>
    setState((s) => ({
      ...s,
      mentalModels: [
        { ...model, id: `mm-${Date.now()}`, createdAt: new Date().toISOString() },
        ...s.mentalModels,
      ],
    }));

  const deleteMentalModel = (id: string) =>
    setState((s) => ({ ...s, mentalModels: s.mentalModels.filter((m) => m.id !== id) }));

  const addStudySession = (session: Omit<StudySessionEntry, 'id'>) =>
    setState((s) => ({
      ...s,
      studySessions: [{ ...session, id: `study-${Date.now()}` }, ...s.studySessions],
    }));

  const deleteStudySession = (id: string) =>
    setState((s) => ({ ...s, studySessions: s.studySessions.filter((st) => st.id !== id) }));

  const exportBackupJson = () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mini-super-brain-v17-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackupJson = (rawText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(rawText) as Partial<CosUserState>;
      if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
        return { ok: false, message: 'Invalid backup file: missing profile object.' };
      }
      setState({
        ...DEFAULT_STATE,
        ...parsed,
        profile: {
          ...DEFAULT_STATE.profile,
          ...parsed.profile,
          deepDiveMode: parsed.profile.deepDiveMode ?? true,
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
      });
      return { ok: true, message: 'Backup restored successfully.' };
    } catch {
      return { ok: false, message: 'Could not parse JSON backup file.' };
    }
  };

  const resetAllData = () => {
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
    setLens,
    setModality,
    setActivePhase,
    setCurrentMonth,
    toggleExplorerMode,
    toggleSound,
    toggleDeepDiveMode,
    toggleBookmark,
    toggleGate,
    addDailyLog,
    deleteDailyLog,
    addBossTest,
    addDrillRun,
    updatePalaceSpot,
    updatePalaceMeta,
    upsertForgeRun,
    deleteForgeRun,
    addQuickDecision,
    addPattern,
    deletePattern,
    addBlindspotAudit,
    addFieldNote,
    deleteFieldNote,
    addKnowledgeNode,
    deleteKnowledgeNode,
    addMentalModel,
    deleteMentalModel,
    addStudySession,
    deleteStudySession,
    exportBackupJson,
    importBackupJson,
    resetAllData,
    getPhaseGateProgress,
  };
}
