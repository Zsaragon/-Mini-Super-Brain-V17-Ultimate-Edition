export type ViewLens = 'crew' | 'neuro';
export type ReadingTone = 'standard' | 'fool';
export type TrainingModality = 'embodied' | 'silent';
export type TrafficBand = 'green' | 'yellow' | 'red';
export type DailySymbol = 'full' | 'mini' | 'rest';
export type AppThemeId = 'cyber-blue' | 'ninja-black' | 'gilded-ronin';

export type ManualChapterId =
  | 'overview'
  | 'part-1a'
  | 'part-1b-phase-1'
  | 'part-2a-phase-2'
  | 'part-2b-phase-3'
  | 'part-3a-phase-4'
  | 'part-3b-phase-5'
  | 'part-3c-phase-6'
  | 'part-4-phase-7'
  | 'part-4-phase-8'
  | 'part-5-hlabs'
  | 'part-6-appendix'
  | 'part-7-forge-tower';

export type WorkspaceTab =
  | 'manual'
  | 'drills'
  | 'forge'
  | 'palaces'
  | 'scorecard'
  | 'logbook';

export interface BrainCrewMember {
  id: string;
  crewName: string;
  emoji: string;
  anatomicalStructure: string;
  crewAnalogy: string;
  neuroFunction: string;
}

export interface EmojiKeyItem {
  emoji: string;
  meaning: string;
  example: string;
}

export interface ExitGateDefinition {
  id: string;
  phaseId: string;
  category: 'core' | 'hlab' | 'architecture' | 'maintenance';
  title: string;
  target: string;
  crewHint: string;
  neuroRationale: string;
}

export interface WeeklyDayBlueprint {
  day: string;
  warmup: string;
  coreBlock: string;
  finisher: string;
}

export interface TroubleshootingItem {
  id: string;
  symptom: string;
  bottleneck: string;
  remediation: string;
  phaseTags: string[];
  linkedDrillId?: string;
}

export interface PhaseOverviewData {
  id: string;
  numberLabel: string;
  title: string;
  months: string;
  colorToken: string;
  chapterId: ManualChapterId;
  kidSummary: string;
  neuroFocus: string;
  keyExitGatesSummary: string;
  dailyCommitment: string;
  powerBars: { label: string; delta: string; mechanism: string }[];
  brainMap: { protocol: string; structures: string; adaptation: string }[];
  weeklyTimeline?: { block: string; duration: string; protocol: string }[];
  weeklyMatrix: WeeklyDayBlueprint[];
  nonNegotiableRule: string;
}

export interface HLabProtocol {
  code: string;
  domain: 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6' | 'H7' | 'H8';
  domainName: string;
  title: string;
  tier: 'Essential' | 'High Value' | 'Supporting';
  phaseTags: string[];
  setup: string;
  crewAnalogy: string;
  neuroMechanism: string;
  steps: string[];
  targetsAndGate: string;
  realWorldTransfer: string;
  interactiveDrillId?: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  crewNote: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface DailyLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  symbol: DailySymbol;
  phaseId: string;
  modality: TrainingModality;
  durationMinutes: number;
  sleepHours?: number;
  curfewKept?: boolean;
  bdnfMovement?: boolean;
  notes: string;
  createdAt: string;
}

export interface BossTestEntry {
  id: string;
  date: string;
  phaseId: string;
  band: TrafficBand;
  metrics: {
    speedSeconds?: number;
    speedAccuracy?: number;
    chunkingScore?: number; // out of 10
    palaceRecallPct?: number;
    recordingRecallPct?: number;
    decisionChainSeconds?: number;
    activeRecallPct?: number;
    notes?: string;
  };
  createdAt: string;
}

export interface DrillRunEntry {
  id: string;
  drillId: string;
  drillName: string;
  modality: TrainingModality;
  scoreLabel: string;
  numericValue?: number;
  accuracyPct?: number;
  passedGate: boolean;
  notes?: string;
  createdAt: string;
}

export interface SubZoneItem {
  position: 'Top' | 'Middle' | 'Bottom';
  label: string;
  sasebImage: string;
  createdAt: string;
}

export interface PalaceSpot {
  index: number;
  locusName: string;
  inscribedWord: string;
  sasebImage: string;
  sasebChecks: {
    size: boolean;
    action: boolean;
    senses: boolean;
    emotion: boolean;
    bizarre: boolean;
  };
  subZones: SubZoneItem[];
  lastSubZoneAddedAt?: string;
}

export interface MemoryPalace {
  id: string;
  number: number;
  name: string;
  physicalSpace: string;
  domain: string;
  targetCapacity: string;
  transitCorridorToNext: string;
  type: 'indoor' | 'landscape';
  spots: PalaceSpot[];
}

export type RootNeed = 'Safety' | 'Connection' | 'Growth' | 'Freedom' | 'Meaning';

export interface ForgeTowerRun {
  id: string;
  title: string;
  createdAt: string;
  status: 'in_progress' | 'completed' | 'bypassed' | 'halted';
  currentStation: number; // 0 = Gate, 1..7 = Stations
  initialHeat: number;
  postClosetHeat: number;
  incineratedEmotion: string;
  mirrorCheckDone: boolean;
  mirrorState?: 'clear' | 'clouded_nameable' | 'clouded_halt';
  cloudedEmotionNote?: string;
  mirrorRetryCount?: number;
  needRatings: Record<RootNeed, number>;
  rootNeed: RootNeed | '';
  rootReason: string;
  phonologicalLockSpoken: boolean;
  compassStatus: 'locked' | 'wobbling' | 'reanchored';
  midCommitCompassOk?: boolean;
  actWall: string[];
  stopWall: string[];
  waitWall: string[];
  convergenceInsight: string;
  doubleFear1: string;
  doubleFear2: string;
  temporalVerdicts: {
    commitWord: string;
    holdWord: string;
    exitWord: string;
  };
  sixChairs: {
    white: string;
    red: string;
    black: string;
    yellow: string;
    green: string;
    blue: string;
  };
  lockWallOption: string;
  lockWallClockTime: string;
  lockWallFirstAction: string;
  lockWallFormula: string;
  finalBodyCheckPassed: boolean;
  bypassReason?: string;
  bypassRealDecision?: string;
  satisfaction30Day?: number;
  auditNotes?: string;
}

export interface PatternEntry {
  id: string;
  title: string;
  category: string;
  coreMechanism: string;
  glyph: 'SPARK' | 'WEB' | 'PRISM' | 'BLOOM';
  palace5Spot: string;
  countermeasure: string;
  createdAt: string;
}

export interface BlindspotAuditEntry {
  id: string;
  date: string;
  eventSummary: string;
  distortionPoint: string;
  biasName: string;
  ifThenRule: string;
}

export interface FieldNoteEntry {
  id: string;
  chapterId: ManualChapterId;
  sectionTitle: string;
  content: string;
  createdAt: string;
}

export interface DecisionQuickLogEntry {
  id: string;
  date: string;
  mode: '8-Step Chain' | '4-Glyph' | 'Dice Oracle';
  decision: string;
  mainNeed: RootNeed | '';
  choice: string;
  firstAction: string;
  outcome: string;
}

export interface KnowledgeMapNode {
  id: string;
  subject: string;
  label: string;
  kind: 'structure' | 'process';
  priority: 'core' | 'unclear' | 'normal';
  linksTo: string;
}

export type MentalModelArchetype =
  | 'Process'
  | 'Feedback Loop'
  | 'Trade-Off'
  | 'Threshold';

export interface MentalModelEntry {
  id: string;
  title: string;
  archetype: MentalModelArchetype;
  rule: string;
  crossDomainExamples: string;
  palaceAnchor: string;
  createdAt: string;
}

export interface StudySessionEntry {
  id: string;
  date: string;
  topic: string;
  recallTotal: number;
  recallCorrect: number;
  feynmanSeconds?: number;
  feynmanCycles?: number;
  wpm?: number;
  comprehensionOutOf10?: number;
  notes: string;
}

export type ReaderFontSize = 'sm' | 'base' | 'lg' | 'xl';
export type ReaderLineSpacing = 'snug' | 'relaxed' | 'loose';
export type ReaderMeasure = 'focused' | 'wide';

export interface ReaderPrefs {
  fontSize: ReaderFontSize;
  lineSpacing: ReaderLineSpacing;
  measure: ReaderMeasure;
}

export type SpacedBoxDay = 1 | 2 | 4 | 7 | 14;

export interface SpacedCardEntry {
  id: string;
  frontQuestion: string;
  backAnswer: string;
  visualCue?: string;
  boxDay: SpacedBoxDay;
  handwrittenChecked: boolean;
  correctCount: number;
  reviewCount: number;
  lastReviewedAt?: string;
  createdAt: string;
}

export interface NameFaceEntry {
  id: string;
  personName: string;
  facialFeature: string;
  soundAlikeObject: string;
  sasebBind: string;
  contextNote?: string;
  recalled24h?: boolean | null;
  createdAt: string;
}

export interface CornellNoteEntry {
  id: string;
  topic: string;
  cueQuestions: string;
  notesBody: string;
  summarySentence: string;
  createdAt: string;
}

export interface MajorSystemDigit {
  digit: string;
  consonants: string;
  memoryHook: string;
  sampleWords: string;
}

export interface AppendixATool {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  bestFor: string;
  cosIntegration: string;
  palaceLink?: string;
}

export interface AcademicPluginRow {
  day: string;
  coreSlot: string;
  pluginAddition: string;
}

export interface CosUserState {
  version: number;
  profile: {
    activePhaseId: string;
    currentMonth: number;
    lens: ViewLens;
    modality: TrainingModality;
    explorerMode: boolean; // Allows inspecting/logging all phases anytime
    soundEnabled: boolean;
    deepDiveMode: boolean; // Global hover/tap step-by-step explanation mode
    academicMode?: boolean; // Optional toggle for Appendix A & Student Plug-In Schedule
    bookmarks: string[];
    lastWorkspaceTab?: WorkspaceTab;
    lastChapterId?: ManualChapterId;
    chapterScrollPositions?: Partial<Record<ManualChapterId, number>>;
    readerPrefs?: ReaderPrefs;
    theme?: AppThemeId;
    readingTone?: ReadingTone;
    lastBackupAt?: string;
  };
  verifiedGates: Record<string, string>; // gateId -> ISO timestamp
  dailyLogs: DailyLogEntry[];
  bossTests: BossTestEntry[];
  drillHistory: DrillRunEntry[];
  palaces: MemoryPalace[];
  forgeRuns: ForgeTowerRun[];
  quickDecisions: DecisionQuickLogEntry[];
  patterns: PatternEntry[];
  blindspotAudits: BlindspotAuditEntry[];
  fieldNotes: FieldNoteEntry[];
  knowledgeNodes: KnowledgeMapNode[];
  mentalModels: MentalModelEntry[];
  studySessions: StudySessionEntry[];
  flashcards?: SpacedCardEntry[];
  namesFacesLogs?: NameFaceEntry[];
  cornellNotes?: CornellNoteEntry[];
}

