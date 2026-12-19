import type { ManualChapterId, RootNeed, TrafficBand, WorkspaceTab } from '../types/cos';

export type DomainColor = 'sky' | 'emerald' | 'amber' | 'violet' | 'rose' | 'slate';

export interface ColorPaletteClasses {
  text: string;
  softText: string;
  border: string;
  surface: string;
  activeTab: string;
  barFill: string;
  underline: string;
}

export const DOMAIN_PALETTES: Record<DomainColor, ColorPaletteClasses> = {
  sky: {
    text: 'text-sky-300',
    softText: 'text-sky-400',
    border: 'border-sky-500/40',
    surface: 'bg-sky-950/25',
    activeTab: 'border-sky-400/70 bg-sky-500/20 text-sky-100',
    barFill: 'bg-sky-400',
    underline: 'border-sky-400 text-sky-200',
  },
  emerald: {
    text: 'text-emerald-300',
    softText: 'text-emerald-400',
    border: 'border-emerald-500/40',
    surface: 'bg-emerald-950/25',
    activeTab: 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100',
    barFill: 'bg-emerald-400',
    underline: 'border-emerald-400 text-emerald-200',
  },
  amber: {
    text: 'text-amber-300',
    softText: 'text-amber-400',
    border: 'border-amber-500/40',
    surface: 'bg-amber-950/25',
    activeTab: 'border-amber-400/70 bg-amber-500/20 text-amber-100',
    barFill: 'bg-amber-400',
    underline: 'border-amber-400 text-amber-200',
  },
  violet: {
    text: 'text-violet-300',
    softText: 'text-violet-400',
    border: 'border-violet-500/40',
    surface: 'bg-violet-950/25',
    activeTab: 'border-violet-400/70 bg-violet-500/20 text-violet-100',
    barFill: 'bg-violet-400',
    underline: 'border-violet-400 text-violet-200',
  },
  rose: {
    text: 'text-rose-300',
    softText: 'text-rose-400',
    border: 'border-rose-500/40',
    surface: 'bg-rose-950/25',
    activeTab: 'border-rose-400/70 bg-rose-500/20 text-rose-100',
    barFill: 'bg-rose-400',
    underline: 'border-rose-400 text-rose-200',
  },
  slate: {
    text: 'text-slate-200',
    softText: 'text-slate-400',
    border: 'border-slate-600/60',
    surface: 'bg-slate-900/50',
    activeTab: 'border-slate-400/60 bg-slate-700/40 text-slate-100',
    barFill: 'bg-slate-400',
    underline: 'border-slate-300 text-slate-100',
  },
};

export interface WorkspaceVisual {
  emoji: string;
  color: DomainColor;
  label: string;
  shortLabel: string;
  plainHint: string;
}

export const WORKSPACE_THEMES: Record<WorkspaceTab, WorkspaceVisual> = {
  manual: {
    emoji: '📖',
    color: 'sky',
    label: 'Manual',
    shortLabel: 'Manual',
    plainHint: 'Step-by-step playbook, Brain Crew stories, & rules',
  },
  drills: {
    emoji: '⚡',
    color: 'emerald',
    label: 'Drill Bench',
    shortLabel: 'Drills',
    plainHint: 'Interactive speed, focus, memory, study & decision trainers',
  },
  forge: {
    emoji: '🔥',
    color: 'amber',
    label: 'Forge Tower',
    shortLabel: 'Forge',
    plainHint: '7-room high-stakes emotional clear & decision climb',
  },
  palaces: {
    emoji: '🏰',
    color: 'violet',
    label: 'Palaces & Patterns',
    shortLabel: 'Palaces',
    plainHint: '5 Memory Palaces, 850+ pattern cards & concept maps',
  },
  scorecard: {
    emoji: '📊',
    color: 'rose',
    label: 'Scorecard & Logbook',
    shortLabel: 'Scorecard',
    plainHint: 'Daily check-ins, Sunday Boss Tests, Exit Gates & backups',
  },
  logbook: {
    emoji: '📓',
    color: 'rose',
    label: 'Logbook',
    shortLabel: 'Logbook',
    plainHint: 'Unified searchable record of every session & backup',
  },
};

export interface ChapterVisual {
  emoji: string;
  color: DomainColor;
  tldr: string;
  focusTag: string;
}

export const CHAPTER_VISUALS: Record<ManualChapterId, ChapterVisual> = {
  overview: {
    emoji: '🧭',
    color: 'sky',
    focusTag: 'Roadmap & Daily Log',
    tldr: 'Start here: log today’s session in 5 seconds, check your active phase, and jump straight into any chapter or Exit Gate.',
  },
  'part-1a': {
    emoji: '🧠',
    color: 'sky',
    focusTag: 'Hardware & Rules',
    tldr: 'Meet your 8 Brain Crew teammates and learn the 3 core habits: show up 4–5×/week, start any Day-1 track using readiness checks, and protect sleep & movement.',
  },
  'part-1b-phase-1': {
    emoji: '⚡',
    color: 'sky',
    focusTag: 'Months 1–6 · CPU & RAM',
    tldr: 'Build raw mental horsepower first: rapid counting (1–250), 7-digit number chunking, your 15-spot Bathroom Palace, and exact listening.',
  },
  'part-2a-phase-2': {
    emoji: '⚖️',
    color: 'sky',
    focusTag: 'Months 7–12 · Steering',
    tldr: 'Install the 8-Step Decision Machine and emotional cooling labs, then lock everything solid during the Month 12 Pit-Stop Buffer.',
  },
  'part-2b-phase-3': {
    emoji: '📚',
    color: 'emerald',
    focusTag: 'Months 13–18 · Study Engine',
    tldr: 'Replace slow re-reading with Active Recall quizzes, <3-minute plain-English Feynman teaching, 2D Knowledge Maps, and faster phrase reading.',
  },
  'part-3a-phase-4': {
    emoji: '🧩',
    color: 'emerald',
    focusTag: 'Months 19–22 · 4 Glyphs',
    tldr: 'Compress the slow 8-step checklist into 4 instant visual symbols (⚡ SPARK, 🕸️ WEB, 💎 PRISM, 🌸 BLOOM) so tough choices fire in 20–30 seconds.',
  },
  'part-3b-phase-5': {
    emoji: '🔥',
    color: 'amber',
    focusTag: 'Months 23–26 · Pressure Proof',
    tldr: 'Keep thinking cleanly under movement, countdowns, and stress—walk briskly while subtracting backward by 7s and cool emotional spikes fast.',
  },
  'part-3c-phase-6': {
    emoji: '🏰',
    color: 'amber',
    focusTag: 'Months 27–34 · 5 Palaces',
    tldr: 'Scale from 1 room to 5 linked Memory Palaces plus outdoor walking routes holding 150–250 vivid items with 90%+ recall.',
  },
  'part-4-phase-7': {
    emoji: '🚿',
    color: 'rose',
    focusTag: 'Months 35–38 · 850+ Patterns',
    tldr: 'Capture recurring life patterns into Palace 5 so you spot traps early, run weekly blindspot hunts, and flush every circuit in Sunday Brain Showers.',
  },
  'part-4-phase-8': {
    emoji: '🌊',
    color: 'rose',
    focusTag: 'Months 39–42+ · Flow Forever',
    tldr: 'Lock in ~99% automatic competence across all 8 brain circuits and keep them sharp for life with a single 15–20 minute daily anchor.',
  },
  'part-5-hlabs': {
    emoji: '🧪',
    color: 'violet',
    focusTag: 'H1–H8 Lab Manual',
    tldr: 'Browse every cognitive lab recipe filtered by domain (Memory, Attention, Spatial, Strategy, Dual-Task) and launch matching live drills in one click.',
  },
  'part-6-appendix': {
    emoji: '🛠️',
    color: 'violet',
    focusTag: 'Fixes, Glossary & FAQ',
    tldr: 'Stuck on a plateau? Look up the exact symptom in the Diagnostic Matrix, check plain-English definitions, or review the neuroscience circuits.',
  },
  'part-7-forge-tower': {
    emoji: '🏔️',
    color: 'amber',
    focusTag: '3-Layer Decision Tower',
    tldr: 'Climb the 3-floor Forge Tower whenever emotions run hot: cool the fire first, lock your true North Root Need, then build and commit in <5 minutes.',
  },
};

export interface PhaseVisual {
  emoji: string;
  color: DomainColor;
  stageTag: string;
}

export const PHASE_VISUALS: Record<string, PhaseVisual> = {
  'phase-1': { emoji: '⚡', color: 'sky', stageTag: 'CPU & Speed' },
  'phase-2': { emoji: '⚖️', color: 'sky', stageTag: 'Decision Machine' },
  'buffer-12': { emoji: '🛡️', color: 'slate', stageTag: 'Reset Pit-Stop' },
  'phase-3': { emoji: '📚', color: 'emerald', stageTag: 'Study Systems' },
  'phase-4': { emoji: '🧩', color: 'emerald', stageTag: '4-Glyph Reflex' },
  'phase-5': { emoji: '🔥', color: 'amber', stageTag: 'Stress Armor' },
  'phase-6': { emoji: '🏰', color: 'amber', stageTag: '5-Palace World' },
  'phase-7': { emoji: '🚿', color: 'rose', stageTag: 'Pattern Library' },
  'phase-8': { emoji: '🌊', color: 'rose', stageTag: 'Lifelong Flow' },
};

export interface DrillDomainVisual {
  id: string;
  emoji: string;
  color: DomainColor;
  shortName: string;
  plainSummary: string;
}

export const DRILL_DOMAIN_VISUALS: Record<string, DrillDomainVisual> = {
  core: {
    id: 'core',
    emoji: '⚡',
    color: 'sky',
    shortName: 'Core Foundations',
    plainSummary: 'Phase 1 essentials: boost raw counting speed, snap numbers into chunks, practice verbatim listening, and steady mental imagery.',
  },
  h1: {
    id: 'h1',
    emoji: '🧠',
    color: 'emerald',
    shortName: 'H1 · Memory & Cards',
    plainSummary: 'Lock facts, stories, and rapid card flashes into durable long-term memory using the 4-step WRAP loop.',
  },
  h2h3: {
    id: 'h2h3',
    emoji: '🎯',
    color: 'amber',
    shortName: 'H2–H3 · Focus & Study',
    plainSummary: 'Sharpen selective listening, filter distractions, expand working memory span, and practice Feynman teaching + speed reading.',
  },
  h4: {
    id: 'h4',
    emoji: '🏰',
    color: 'violet',
    shortName: 'H4 · Spatial & Scribe',
    plainSummary: 'Train your mind’s eye with flashing Corsi grids, desk spot-the-difference sweeps, and stroke-by-stroke Inner Scribe writing.',
  },
  h5h6: {
    id: 'h5h6',
    emoji: '🔥',
    color: 'rose',
    shortName: 'H5–H6 · Strategy & Load',
    plainSummary: 'Handle multi-step Tower of Hanoi planning, rapid schedule triage, and dual-tasking while walking or listening live.',
  },
  h7h8: {
    id: 'h7h8',
    emoji: '🎲',
    color: 'sky',
    shortName: 'H7–H8 · Fluency & Glyphs',
    plainSummary: 'Run timed Sudoku, fast word fluency, daily 15-minute maintenance routines, 4 Glyphs, and the anti-paralysis Dice Oracle.',
  },
  academic: {
    id: 'academic',
    emoji: '🎓',
    color: 'violet',
    shortName: 'Appendix A · Academic Toolkit',
    plainSummary: 'Optional academic plug-in tools: Cornell 3-zone notes, Elaborative Interrogation, Story Link, Keyword Method, Number Pegs, Binary Converter, and Memory Town.',
  },
};

export const DRILL_EMOJIS: Record<string, string> = {
  speed: '⚡',
  chunking: '🧱',
  recording: '🎙️',
  viz: '🕯️',
  wrap: '📝',
  cards: '🃏',
  wakefulrest: '❄️',
  namesfaces: '👤',
  auditory: '🎧',
  trail: '🔀',
  nback: '🔁',
  focus: '⏱️',
  wm: '🔢',
  study: '🎓',
  speedread: '📖',
  reverse: '🔄',
  spacedcards: '🃏',
  interleaved: '🔀',
  corsi: '🟦',
  visualdiff: '🔍',
  drawscribe: '✏️',
  majorsystem: '🔢',
  hanoi: '🗼',
  schedule: '📅',
  dualtask: '🚶',
  sudoku: '🧩',
  fluency: '💬',
  rituals: '🚿',
  decision: '🎲',
  academic: '📚',
};

export type GlyphKey = 'SPARK' | 'WEB' | 'PRISM' | 'BLOOM';

export interface GlyphVisual {
  key: GlyphKey;
  emoji: string;
  color: DomainColor;
  role: string;
  plainCue: string;
}

export const GLYPH_VISUALS: Record<GlyphKey, GlyphVisual> = {
  SPARK: {
    key: 'SPARK',
    emoji: '⚡',
    color: 'amber',
    role: 'Scan State, Needs & Options',
    plainCue: 'Flash lightning: feel your body, light up your 5 Need-dots, and spot 5+ paths.',
  },
  WEB: {
    key: 'WEB',
    emoji: '🕸️',
    color: 'sky',
    role: 'Map Pros, Cons & Future Roads',
    plainCue: 'Open a 2×2 grid and trace 3 timelines (3 Months, 1 Year, 3 Years) at once.',
  },
  PRISM: {
    key: 'PRISM',
    emoji: '💎',
    color: 'violet',
    role: 'Cut Noise to 1 Winner',
    plainCue: 'Filter weak choices through crystal and keep the single strongest beam.',
  },
  BLOOM: {
    key: 'BLOOM',
    emoji: '🌸',
    color: 'emerald',
    role: '6-Angle Check & Instant Action',
    plainCue: 'Open all 6 thinking hats, then drop one golden petal onto an exact clock time.',
  },
};

export const FORGE_LAYER_VISUALS: Record<
  1 | 2 | 3,
  { emoji: string; color: DomainColor; plainPurpose: string }
> = {
  1: {
    emoji: '🪨',
    color: 'amber',
    plainPurpose: 'Cool emotional heat to ≤5/10 and burn off your #1 surface emotion before thinking.',
  },
  2: {
    emoji: '⚓',
    color: 'sky',
    plainPurpose: 'Verify crystal clarity at the Mirror Gate and lock your single True North Root Need.',
  },
  3: {
    emoji: '🏛️',
    color: 'emerald',
    plainPurpose: 'Generate bold moves, stress-test time horizons, check all 6 hats, and lock a real <5-min action.',
  },
};

export const FORGE_STATION_EMOJIS: Record<number, string> = {
  0: '🚧',
  1: '🔥',
  2: '🪞',
  3: '🧭',
  4: '🧱',
  5: '⏳',
  6: '🪑',
  7: '🔒',
};

export const ROOT_NEED_VISUALS: Record<
  RootNeed,
  { emoji: string; color: DomainColor; veinText: string; activeSurface: string }
> = {
  Safety: {
    emoji: '🛡️',
    color: 'slate',
    veinText: 'text-slate-200',
    activeSurface: 'border-slate-400 bg-slate-500/20 text-slate-100',
  },
  Connection: {
    emoji: '🤝',
    color: 'emerald',
    veinText: 'text-emerald-300',
    activeSurface: 'border-emerald-400 bg-emerald-500/20 text-emerald-100',
  },
  Growth: {
    emoji: '🌱',
    color: 'amber',
    veinText: 'text-amber-300',
    activeSurface: 'border-amber-400 bg-amber-500/20 text-amber-100',
  },
  Freedom: {
    emoji: '🕊️',
    color: 'sky',
    veinText: 'text-sky-300',
    activeSurface: 'border-sky-400 bg-sky-500/20 text-sky-100',
  },
  Meaning: {
    emoji: '✨',
    color: 'rose',
    veinText: 'text-rose-300',
    activeSurface: 'border-rose-400 bg-rose-500/20 text-rose-100',
  },
};

export type CalloutKind = 'rule' | 'warning' | 'tip' | 'crew' | 'neuro';

export const CALLOUT_VISUALS: Record<
  CalloutKind,
  { emoji: string; badge: string; wrapper: string; heading: string }
> = {
  rule: {
    emoji: '🔒',
    badge: 'Non-Negotiable Rule',
    wrapper: 'border-rose-500/35 bg-rose-950/20 text-rose-100',
    heading: 'text-rose-300',
  },
  warning: {
    emoji: '⚠️',
    badge: 'Watch Out / Mistake',
    wrapper: 'border-amber-500/35 bg-amber-950/20 text-amber-100',
    heading: 'text-amber-300',
  },
  tip: {
    emoji: '💡',
    badge: 'Plain-English Insight',
    wrapper: 'border-emerald-500/35 bg-emerald-950/20 text-emerald-100',
    heading: 'text-emerald-300',
  },
  crew: {
    emoji: '🎭',
    badge: 'Brain Crew Story',
    wrapper: 'border-amber-500/35 bg-amber-950/20 text-amber-100',
    heading: 'text-amber-300',
  },
  neuro: {
    emoji: '🧠',
    badge: 'Neuroscience Circuit',
    wrapper: 'border-sky-500/35 bg-sky-950/20 text-sky-100',
    heading: 'text-sky-300',
  },
};

export const TRAFFIC_BAND_VISUALS: Record<
  TrafficBand,
  { emoji: string; short: string; label: string; boxClass: string; textClass: string }
> = {
  green: {
    emoji: '🟢',
    short: 'GREEN · Ready',
    label: '🟢 GREEN · Met all targets',
    boxClass: 'border-emerald-500/45 bg-emerald-500/15 text-emerald-200',
    textClass: 'text-emerald-300',
  },
  yellow: {
    emoji: '🟡',
    short: 'YELLOW · Hold & Polish',
    label: '🟡 YELLOW · Close (1–2 misses)',
    boxClass: 'border-amber-500/45 bg-amber-500/15 text-amber-200',
    textClass: 'text-amber-300',
  },
  red: {
    emoji: '🔴',
    short: 'RED · Reset & Recover',
    label: '🔴 RED · Multiple misses / strained',
    boxClass: 'border-rose-500/45 bg-rose-500/15 text-rose-200',
    textClass: 'text-rose-300',
  },
};

export const LEGEND_ITEMS = [
  { emoji: '📖', label: 'Manual & Foundations', color: 'sky' as DomainColor, hint: 'Concepts, stories & rules' },
  { emoji: '⚡', label: 'Drills & Learning', color: 'emerald' as DomainColor, hint: 'Active practice & growth' },
  { emoji: '🔥', label: 'Forge & Stress', color: 'amber' as DomainColor, hint: 'Heat control & caution' },
  { emoji: '🏰', label: 'Palaces & Patterns', color: 'violet' as DomainColor, hint: 'Spatial rooms & maps' },
  { emoji: '🔒', label: 'Hard Rules & Gates', color: 'rose' as DomainColor, hint: 'Stop rules & audits' },
];
