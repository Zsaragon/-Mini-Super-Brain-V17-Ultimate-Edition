import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  FileText,
  Layers,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import {
  BRAIN_CREW_MEMBERS,
  EMOJI_KEY,
  EXIT_GATES,
  GLOBAL_BENCHMARKS,
  MANUAL_CHAPTERS,
  PHASES,
  getRecommendedPrerequisite,
} from '../data/manualData';
import { getLocalIsoDate } from '../store/useCosStore';
import {
  DIAGNOSTIC_MATRIX,
  FAQ_ITEMS,
  FORGE_TOWER_MOTTO,
  FORGE_TOWER_PREREQUISITES,
  FORGE_TOWER_STATIONS,
  GLOSSARY_TERMS,
  HLAB_PROTOCOLS,
} from '../data/referenceData';
import {
  PART_1A_DIRECTIVES,
  PART_1A_VOICE_TRAITS,
  CALLOUT_CONVENTIONS,
  PHASE1_BOSS_TEST_TABLE,
  PHASE1_PROTOCOL_STEPS,
  PHASE2_EXECUTION_DETAILS,
  PHASE3_EXTENDED,
  PHASE4_EXTENDED,
  PHASE5_EXTENDED,
  PHASE6_EXTENDED,
  PHASE7_8_EXTENDED,
  PART_6_EXTENDED,
  PART_7_SYNTHESIS_TABLE,
  FORGE_6_REGIONS,
  FORGE_ALEX_WALKTHROUGH,
  FORGE_6_POINT_CHEATSHEET,
} from '../data/extendedManualData';
import {
  CALLOUT_VISUALS,
  CHAPTER_VISUALS,
  DOMAIN_PALETTES,
  FORGE_STATION_EMOJIS,
  GLYPH_VISUALS,
  LEGEND_ITEMS,
  PHASE_VISUALS,
  type CalloutKind,
} from '../data/visualSemantics';
import type {
  CornellNoteEntry,
  CosUserState,
  DailyLogEntry,
  DailySymbol,
  DecisionQuickLogEntry,
  DrillRunEntry,
  ForgeTowerRun,
  ManualChapterId,
  NameFaceEntry,
  PalaceSpot,
  PhaseOverviewData,
  ReaderPrefs,
  SpacedBoxDay,
  StudySessionEntry,
  WorkspaceTab,
} from '../types/cos';
const ForgeTowerStudio = lazy(() =>
  import('./ForgeTowerStudio').then((m) => ({ default: m.ForgeTowerStudio }))
);
const MockScheduleAndSequenceTrainer = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.MockScheduleAndSequenceTrainer }))
);
const PhaseRitualAndSupportRunner = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.PhaseRitualAndSupportRunner }))
);
const SpeedReadingTrainer = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.SpeedReadingTrainer }))
);
const StudyLoopRunner = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.StudyLoopRunner }))
);
const TimedSudokuTrainer = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.TimedSudokuTrainer }))
);
const TrailMakingTrainer = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.TrailMakingTrainer }))
);
const WorkingMemoryArithmeticSuite = lazy(() =>
  import('./ExtendedDrills').then((m) => ({ default: m.WorkingMemoryArithmeticSuite }))
);
const CategoryFluencyTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.CategoryFluencyTrainer }))
);
const ChunkingTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.ChunkingTrainer }))
);
const CorsiGridTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.CorsiGridTrainer }))
);
const DecisionChainAndGlyphRunner = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.DecisionChainAndGlyphRunner }))
);
const DualNBackTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.DualNBackTrainer }))
);
const FocusBlockTimer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.FocusBlockTimer }))
);
const QuickHLabLogger = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.QuickHLabLogger }))
);
const RecordingTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.RecordingTrainer }))
);
const ReverseInhibitionTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.ReverseInhibitionTrainer }))
);
const SpeedThinkingTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.SpeedThinkingTrainer }))
);
const TowerOfHanoiTrainer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.TowerOfHanoiTrainer }))
);
const VisualizationTimer = lazy(() =>
  import('./InteractiveDrills').then((m) => ({ default: m.VisualizationTimer }))
);
const AppliedDualTaskLab = lazy(() =>
  import('./MasteryLabs').then((m) => ({ default: m.AppliedDualTaskLab }))
);
const AuditoryAndListeningLab = lazy(() =>
  import('./MasteryLabs').then((m) => ({ default: m.AuditoryAndListeningLab }))
);
const CardExposureTrainer = lazy(() =>
  import('./MasteryLabs').then((m) => ({ default: m.CardExposureTrainer }))
);
const SpatialDrawAndScribeLab = lazy(() =>
  import('./MasteryLabs').then((m) => ({ default: m.SpatialDrawAndScribeLab }))
);
const VisualDiffAndSequenceLab = lazy(() =>
  import('./MasteryLabs').then((m) => ({ default: m.VisualDiffAndSequenceLab }))
);
const WrapAndNarrativeLab = lazy(() =>
  import('./MasteryLabs').then((m) => ({ default: m.WrapAndNarrativeLab }))
);
import { DeepDiveButton, DeepDiveText } from './DeepDive';
const PalaceArchitect = lazy(() =>
  import('./PalaceAndPatternStudio').then((m) => ({ default: m.PalaceArchitect }))
);
const AcademicToolkitPanel = lazy(() =>
  import('./ExpansionDrills').then((m) => ({ default: m.AcademicToolkitPanel }))
);
const InterleavedPracticeLab = lazy(() =>
  import('./ExpansionDrills').then((m) => ({ default: m.InterleavedPracticeLab }))
);
const MajorSystemTrainer = lazy(() =>
  import('./ExpansionDrills').then((m) => ({ default: m.MajorSystemTrainer }))
);
const NamesFacesTrainer = lazy(() =>
  import('./ExpansionDrills').then((m) => ({ default: m.NamesFacesTrainer }))
);
const SpacedFlashcardLab = lazy(() =>
  import('./ExpansionDrills').then((m) => ({ default: m.SpacedFlashcardLab }))
);
const WakefulRestTrainer = lazy(() =>
  import('./ExpansionDrills').then((m) => ({ default: m.WakefulRestTrainer }))
);
import { NinjaDragonBackdrop, OrnateCornerHardware } from './OrnateFrame';
import {
  FOOL_HLAB_GUIDES,
  FOOL_MODE_CORE,
  FOOL_PHASE_GUIDES,
  FOOL_POWER_BAR_PLAIN,
  softenLabel,
} from '../data/foolModeData';
import {
  FoolWhyAndReuseStrip,
  OneRuleAnchor,
  ScienceNotesDrawer,
  ThompsonReassuranceBanner,
  useReadingTone,
} from './FoolModeKit';

interface ManualReaderProps {
  chapterId: ManualChapterId;
  state: CosUserState;
  onSelectChapter: (id: ManualChapterId) => void;
  onNavigateWorkspace: (tab: WorkspaceTab) => void;
  onToggleBookmark: (id: string) => void;
  onToggleGate: (gateId: string) => void;
  onAddDailyLog: (entry: Omit<DailyLogEntry, 'id' | 'createdAt'>) => void;
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
  onSaveQuickDecision: (entry: Omit<DecisionQuickLogEntry, 'id'>) => void;
  onSaveStudySession?: (entry: Omit<StudySessionEntry, 'id'>) => void;
  onUpdateSpot: (palaceId: string, spotIndex: number, updater: (s: PalaceSpot) => PalaceSpot) => void;
  onUpdatePalaceMeta: (palaceId: string, physicalSpace: string, corridor: string) => void;
  onUpsertForgeRun: (run: ForgeTowerRun) => void;
  onDeleteForgeRun: (id: string) => void;
  onAddFieldNote: (chapterId: ManualChapterId, sectionTitle: string, content: string) => void;
  onDeleteFieldNote: (id: string) => void;
  onSetActivePhase: (phaseId: string) => void;
  onUpdateReaderPrefs?: (patch: Partial<ReaderPrefs>) => void;
  onToggleAcademicMode?: () => void;
  onLaunchDrill?: (domainId: string, drillId: string) => void;
  onAddFlashcard?: (card: { frontQuestion: string; backAnswer: string; visualCue?: string; boxDay?: SpacedBoxDay }) => void;
  onReviewFlashcard?: (id: string, rating: 'easy' | 'good' | 'fair' | 'hard', handwrittenChecked: boolean) => void;
  onDeleteFlashcard?: (id: string) => void;
  onAddNameFaceEntry?: (entry: Omit<NameFaceEntry, 'id' | 'createdAt'>) => void;
  onMarkNameFaceRecall?: (id: string, recalled24h: boolean | null) => void;
  onDeleteNameFaceEntry?: (id: string) => void;
  onAddCornellNote?: (entry: Omit<CornellNoteEntry, 'id' | 'createdAt'>) => void;
  onDeleteCornellNote?: (id: string) => void;
}

const inlineDrillFallback = (
  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-center text-xs text-slate-400">
    Loading interactive drill…
  </div>
);

const SectionHeading: React.FC<{ kicker?: string; title: string; subtitle?: string }> = ({
  kicker,
  title,
  subtitle,
}) => (
  <div className="border-b border-[var(--border-subtle)] pb-3 pt-2">
    {kicker && (
      <p
        className="text-xs font-semibold uppercase tracking-wider"
        style={{ color: 'var(--accent-primary)' }}
      >
        {kicker}
      </p>
    )}
    <h3 className="font-editorial text-xl font-semibold text-slate-100 mt-0.5">{title}</h3>
    {subtitle && <p className="text-sm text-slate-400 mt-1 leading-relaxed">{subtitle}</p>}
  </div>
);

const SemanticCallout: React.FC<{
  kind: CalloutKind;
  title: string;
  deepDiveId?: string;
  children: React.ReactNode;
}> = ({ kind, title, deepDiveId, children }) => {
  const { isFoolMode } = useReadingTone();
  const style = CALLOUT_VISUALS[kind];
  return (
    <div className={`rounded-lg border p-4 space-y-1.5 ${style.wrapper}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className={`inline-flex items-center gap-1.5 ${style.heading}`}>
          <span aria-hidden="true">{style.emoji}</span>
          <span>{softenLabel(title, isFoolMode)}</span>
        </span>
        <div className="flex items-center gap-2">
          {deepDiveId && <DeepDiveButton id={deepDiveId} compact />}
          <span className="text-[11px] font-medium opacity-75">
            {softenLabel(style.badge, isFoolMode)}
          </span>
        </div>
      </div>
      <div className="text-xs sm:text-sm leading-relaxed opacity-95">{children}</div>
    </div>
  );
};

const DualCallout: React.FC<{
  lens: 'crew' | 'neuro';
  title: string;
  crewBody: string;
  neuroBody: string;
}> = ({ lens, title, crewBody, neuroBody }) => {
  const style = CALLOUT_VISUALS[lens === 'crew' ? 'crew' : 'neuro'];
  return (
    <div className={`rounded-lg border p-4 space-y-1.5 ${style.wrapper}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className={`inline-flex items-center gap-1.5 ${style.heading}`}>
          <span aria-hidden="true">{style.emoji}</span>
          <span>{title}</span>
        </span>
        <span className="text-[11px] font-medium opacity-80">
          {lens === 'crew' ? '🎭 Brain Crew Lens' : '🧠 Neuro-Engineer Lens'}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-slate-200">{lens === 'crew' ? crewBody : neuroBody}</p>
    </div>
  );
};

const PhaseHeaderCard: React.FC<{
  phase: PhaseOverviewData;
  lens: 'crew' | 'neuro';
  gateDone: number;
  gateTotal: number;
}> = ({ phase, lens, gateDone, gateTotal }) => {
  const { isFoolMode } = useReadingTone();
  const pVis = PHASE_VISUALS[phase.id] || { emoji: '⚡', color: 'sky' as const, stageTag: 'Training' };
  const pal = DOMAIN_PALETTES[pVis.color];
  const allGreen = gateTotal > 0 && gateDone === gateTotal;
  const foolGuide = FOOL_PHASE_GUIDES[phase.id];

  const brainMapTable = (
    <div className="overflow-x-auto rounded-md border border-slate-800 bg-[var(--bg-canvas)]">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
          <tr>
            <th className="px-3 py-2">Protocol</th>
            <th className="px-3 py-2">Neural Structures</th>
            <th className="px-3 py-2">Plasticity Adaptation</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/70">
          {phase.brainMap.map((row) => (
            <tr key={row.protocol}>
              <td className="px-3 py-2 font-semibold text-sky-300 whitespace-nowrap">{row.protocol}</td>
              <td className="px-3 py-2 text-slate-300">{row.structures}</td>
              <td className="px-3 py-2 text-slate-400 leading-relaxed">{row.adaptation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className={`theme-framed-card theme-corner-bevels rounded-lg border ${pal.border} p-5`}>
      <OrnateCornerHardware variant="card" />
      <div className="relative z-10 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="min-w-0 flex-1">
          <div className={`flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider ${pal.softText}`}>
            <span aria-hidden="true">{pVis.emoji}</span>
            <span>{phase.numberLabel}</span>
            <span className="text-slate-600">·</span>
            <span>{phase.months}</span>
            <span className="text-slate-600">·</span>
            <span>{phase.dailyCommitment}</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-slate-100 mt-1">
            {phase.title}
          </h2>
          <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
            {isFoolMode && foolGuide
              ? foolGuide.dayOneSummary
              : lens === 'crew'
                ? phase.kidSummary
                : phase.neuroFocus}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <div className={`rounded-md border px-3.5 py-2 text-right ${allGreen ? 'border-emerald-500/50 bg-emerald-950/30' : `${pal.border} bg-[var(--bg-canvas)]`}`}>
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              {allGreen
                ? '✅ Gates Cleared'
                : isFoolMode
                  ? '⛩️ Check-Ins'
                  : '⛩️ Exit Gates'}
            </div>
            <div className={`font-mono-tabular text-lg font-bold ${allGreen ? 'text-emerald-300' : pal.text}`}>
              {gateDone} / {gateTotal}
            </div>
          </div>
          <DeepDiveButton id={phase.id} label={isFoolMode ? 'Why this works' : 'Why this phase works'} compact />
        </div>
      </div>

      {/* Fool Mode: Rule 1 Reassurance, Rule 4/5 Why + Earlier Win, Rule 3 One Rule Anchor */}
      {isFoolMode && foolGuide && (
        <div className="space-y-2.5">
          <ThompsonReassuranceBanner body={foolGuide.reassurance} compact />
          <FoolWhyAndReuseStrip
            whyHeadache={foolGuide.whyHeadache}
            reusesWin={foolGuide.reusesWin}
          />
          <OneRuleAnchor compact />
        </div>
      )}

    {/* Power Bars (all numbers intact in both modes; plain mechanism phrases in Fool Mode) */}
    <div className="grid gap-3 sm:grid-cols-2">
      {phase.powerBars.map((bar) => (
        <div
          key={bar.label}
          className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 space-y-1"
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-200">{bar.label}</span>
            <span className="font-mono-tabular font-bold text-emerald-300">{bar.delta}</span>
          </div>
          <p className="text-[11px] text-slate-400">
            {isFoolMode ? (FOOL_POWER_BAR_PLAIN[bar.mechanism] ?? bar.mechanism) : bar.mechanism}
          </p>
        </div>
      ))}
    </div>

    {/* Brain Map Table: inline in Standard Mode, tucked into Science Notes in Fool Mode */}
    {!isFoolMode && brainMapTable}

    {/* Weekly Blueprint & Rotation Matrix */}
    {phase.weeklyTimeline && (
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Daily Session Architecture
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {phase.weeklyTimeline.map((blk) => (
            <div key={blk.block} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5 text-xs">
              <div className="flex items-center justify-between text-sky-300 font-semibold">
                <span>{blk.block}</span>
                <span className="font-mono-tabular text-[11px] text-slate-400">{blk.duration}</span>
              </div>
              <p className="text-slate-300 mt-1 leading-relaxed">{blk.protocol}</p>
            </div>
          ))}
        </div>
      </div>
    )}

    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
        Weekly Rotation Matrix
      </p>
      <div className="overflow-x-auto rounded-md border border-slate-800 bg-[var(--bg-canvas)]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
            <tr>
              <th className="px-3 py-2">Day</th>
              <th className="px-3 py-2">Warm-Up</th>
              <th className="px-3 py-2">Core Block</th>
              <th className="px-3 py-2">Finisher / H-Lab</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {phase.weeklyMatrix.map((d) => (
              <tr key={d.day}>
                <td className="px-3 py-2 font-semibold text-slate-200 whitespace-nowrap">{d.day}</td>
                <td className="px-3 py-2 text-slate-400">{d.warmup}</td>
                <td className="px-3 py-2 text-slate-300">{d.coreBlock}</td>
                <td className="px-3 py-2 text-slate-400">{d.finisher}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <div className={`rounded-md border p-3.5 text-xs space-y-1 ${CALLOUT_VISUALS.rule.wrapper}`}>
      <div className={`font-semibold flex items-center gap-1.5 ${CALLOUT_VISUALS.rule.heading}`}>
        <span aria-hidden="true">{isFoolMode ? '🤝' : '🔒'}</span>
        <span>{softenLabel('Non-Negotiable Rule', isFoolMode)}</span>
      </div>
      <p className="leading-relaxed">
        {isFoolMode && foolGuide ? foolGuide.calmGroundRule : phase.nonNegotiableRule}
      </p>
    </div>

    {/* Rule 7: The Thompson Split — Deep Science Notes collapsed by default in Fool Mode */}
    {isFoolMode && (
      <ScienceNotesDrawer
        key={`phase-sci-${phase.id}`}
        leadIn={foolGuide?.scienceLeadIn || FOOL_MODE_CORE.scienceNotesHint}
        defaultOpen={false}
      >
        <p className="text-slate-300 leading-relaxed">
          <span className="font-semibold text-sky-300">Neuro Focus: </span>
          {phase.neuroFocus}
        </p>
        <ul className="space-y-1 text-[11px] text-slate-400 list-disc list-inside">
          {phase.powerBars.map((bar) => (
            <li key={`sci-pb-${bar.label}`}>
              <span className="font-semibold text-slate-300">{bar.label} ({bar.delta}):</span> {bar.mechanism}
            </li>
          ))}
        </ul>
        {brainMapTable}
        <p className="text-[11px] text-slate-400 pt-1">
          <span className="font-semibold text-slate-300">Original Manual Rule: </span>
          {phase.nonNegotiableRule}
        </p>
      </ScienceNotesDrawer>
    )}
    </div>
  </div>
  );
};

const PhaseExitGateInline: React.FC<{
  phaseId: string;
  lens: 'crew' | 'neuro';
  verifiedGates: Record<string, string>;
  explorerMode: boolean;
  onToggleGate: (gateId: string) => void;
}> = ({ phaseId, lens, verifiedGates, explorerMode, onToggleGate }) => {
  const { isFoolMode } = useReadingTone();
  const gates = EXIT_GATES.filter((g) => g.phaseId === phaseId);
  const doneCount = gates.filter((g) => Boolean(verifiedGates[g.id])).length;

  const softRec = useMemo(() => {
    if (explorerMode) return null;
    return getRecommendedPrerequisite(phaseId, verifiedGates);
  }, [explorerMode, phaseId, verifiedGates]);

  return (
    <div className="theme-framed-card theme-corner-bevels rounded-lg p-5">
      <OrnateCornerHardware variant="card" />
      <div className="relative z-10 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            {isFoolMode ? '🤝 Friendly Track Check-In' : '⛩️ Skill-Track Readiness Check'}
          </p>
          <h4 className="text-base font-semibold text-slate-100">
            {doneCount === gates.length && gates.length > 0 ? '✅ ' : '🟡 '}
            {isFoolMode ? 'Checkpoint List' : 'Phase Exit Gates'} ({doneCount}/{gates.length} GREEN)
          </h4>
        </div>
        {softRec && (
          <span className="inline-flex items-center gap-1.5 text-xs text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Recommended first
          </span>
        )}
      </div>
      {softRec && (
        <div className="rounded-md border border-amber-500/35 bg-amber-950/20 px-3 py-2 text-xs text-amber-200">
          {softRec.reason}
        </div>
      )}
      {isFoolMode && (
        <p className="text-xs text-slate-300 leading-relaxed">{FOOL_MODE_CORE.gatesWhy}</p>
      )}
      {gates.length > 0 && (
        <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-emerald-400 transition-all duration-300"
            style={{ width: `${Math.round((doneCount / gates.length) * 100)}%` }}
          />
        </div>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        {gates.map((gate) => {
          const done = Boolean(verifiedGates[gate.id]);
          return (
            <button
              key={gate.id}
              type="button"
              onClick={() => onToggleGate(gate.id)}
              className={`flex items-start gap-2.5 rounded-md border p-3 text-left transition-colors ${
                done
                  ? 'border-emerald-500/40 bg-emerald-950/20'
                  : 'border-slate-800 bg-[var(--bg-canvas)] hover:border-slate-600'
              }`}
            >
              <CheckCircle2
                className={`h-4 w-4 shrink-0 mt-0.5 ${done ? 'text-emerald-400' : 'text-slate-600'}`}
              />
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-slate-100">{gate.title}</div>
                <div className="text-[11px] text-sky-300">{gate.target}</div>
                <div className="text-[11px] text-slate-400">
                  {isFoolMode
                    ? gate.crewHint
                    : lens === 'crew'
                      ? gate.crewHint
                      : gate.neuroRationale}
                </div>
              </div>
            </button>
          );
        })}
      </div>
      </div>
    </div>
  );
};

export const ManualReader: React.FC<ManualReaderProps> = ({
  chapterId,
  state,
  onSelectChapter,
  onNavigateWorkspace,
  onToggleBookmark,
  onToggleGate,
  onAddDailyLog,
  onLogDrill,
  onSaveQuickDecision,
  onSaveStudySession,
  onUpdateSpot,
  onUpdatePalaceMeta,
  onUpsertForgeRun,
  onDeleteForgeRun,
  onAddFieldNote,
  onDeleteFieldNote,
  onSetActivePhase,
  onUpdateReaderPrefs,
  onToggleAcademicMode,
  onLaunchDrill,
  onAddFlashcard,
  onReviewFlashcard,
  onDeleteFlashcard,
  onAddNameFaceEntry,
  onMarkNameFaceRecall,
  onDeleteNameFaceEntry,
  onAddCornellNote,
  onDeleteCornellNote,
}) => {
  const { isFoolMode } = useReadingTone();
  const { lens, modality, soundEnabled } = state.profile;
  const academicMode = Boolean(state.profile.academicMode);
  const readerPrefs: ReaderPrefs = state.profile.readerPrefs || {
    fontSize: 'base',
    lineSpacing: 'relaxed',
    measure: 'focused',
  };
  const [typographyOpen, setTypographyOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))));
      setShowBackTop(scrollTop > 520);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [chapterId]);

  const chapterIndex = MANUAL_CHAPTERS.findIndex((c) => c.id === chapterId);
  const currentMeta = MANUAL_CHAPTERS[chapterIndex] || MANUAL_CHAPTERS[0];
  const prevChapter = chapterIndex > 0 ? MANUAL_CHAPTERS[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < MANUAL_CHAPTERS.length - 1 ? MANUAL_CHAPTERS[chapterIndex + 1] : null;
  const isBookmarked = state.profile.bookmarks.includes(chapterId);

  // Local interactive states for Overview Quick Log, H-Labs filter, & Appendix search
  const [quickSym, setQuickSym] = useState<DailySymbol>('full');
  const [quickMin, setQuickMin] = useState(30);
  const [quickNote, setQuickNote] = useState('');
  const [quickSaved, setQuickSaved] = useState(false);

  const [hDomainFilter, setHDomainFilter] = useState<string>('ALL');
  const [hTierFilter, setHTierFilter] = useState<string>('ALL');
  const [hQuery, setHQuery] = useState('');

  const [matrixSearch, setMatrixSearch] = useState('');
  const [glossarySearch, setGlossarySearch] = useState('');

  // Chapter Field Note form
  const [noteSection, setNoteSection] = useState('');
  const [noteBody, setNoteBody] = useState('');

  const chapterNotes = state.fieldNotes.filter((n) => n.chapterId === chapterId);

  const phaseById = (id: string) => PHASES.find((p) => p.id === id) || PHASES[0];
  const gateCounts = (phaseId: string) => {
    const list = EXIT_GATES.filter((g) => g.phaseId === phaseId);
    return {
      done: list.filter((g) => Boolean(state.verifiedGates[g.id])).length,
      total: list.length,
    };
  };

  const handleSaveChapterNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    onAddFieldNote(chapterId, noteSection.trim() || currentMeta.title, noteBody.trim());
    setNoteSection('');
    setNoteBody('');
  };

  const filteredHLabs = useMemo(() => {
    const q = hQuery.trim().toLowerCase();
    return HLAB_PROTOCOLS.filter((h) => {
      if (hDomainFilter !== 'ALL' && h.domain !== hDomainFilter) return false;
      if (hTierFilter !== 'ALL' && h.tier !== hTierFilter) return false;
      if (!q) return true;
      return (
        h.code.toLowerCase().includes(q) ||
        h.title.toLowerCase().includes(q) ||
        h.crewAnalogy.toLowerCase().includes(q) ||
        h.neuroMechanism.toLowerCase().includes(q)
      );
    });
  }, [hDomainFilter, hTierFilter, hQuery]);

  const filteredMatrix = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    if (!q) return DIAGNOSTIC_MATRIX;
    return DIAGNOSTIC_MATRIX.filter(
      (m) =>
        m.symptom.toLowerCase().includes(q) ||
        m.bottleneck.toLowerCase().includes(q) ||
        m.remediation.toLowerCase().includes(q)
    );
  }, [matrixSearch]);

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.definition.toLowerCase().includes(q) ||
        g.crewNote.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  const chapterVisual = CHAPTER_VISUALS[chapterId] || CHAPTER_VISUALS.overview;
  const chapterPalette = DOMAIN_PALETTES[chapterVisual.color];
  const activeTheme = state.profile.theme || 'cyber-blue';
  const isCyberBlue = activeTheme === 'cyber-blue';
  const isNinjaBlack = activeTheme === 'ninja-black';
  const chapterProgressPct = Math.round(((chapterIndex + 1) / MANUAL_CHAPTERS.length) * 100);

  const ninjaGuideCardStyles: Record<
    string,
    { background: string; borderColor: string; titleColor: string }
  > = {
    sky: {
      background: 'linear-gradient(180deg, rgba(84, 24, 27, 0.72) 0%, rgba(28, 16, 16, 0.94) 100%)',
      borderColor: '#8E5A3C',
      titleColor: '#F2EAE0',
    },
    emerald: {
      background: 'linear-gradient(180deg, rgba(35, 30, 25, 0.9) 0%, rgba(20, 17, 14, 0.95) 100%)',
      borderColor: '#6E5630',
      titleColor: '#E6D3B3',
    },
    amber: {
      background: 'linear-gradient(180deg, rgba(72, 44, 20, 0.75) 0%, rgba(26, 18, 12, 0.94) 100%)',
      borderColor: '#9E7840',
      titleColor: '#F2EAE0',
    },
    violet: {
      background: 'linear-gradient(180deg, rgba(38, 33, 28, 0.88) 0%, rgba(20, 18, 15, 0.95) 100%)',
      borderColor: '#746144',
      titleColor: '#E6D3B3',
    },
    rose: {
      background: 'linear-gradient(180deg, rgba(64, 22, 28, 0.72) 0%, rgba(24, 15, 16, 0.94) 100%)',
      borderColor: '#8A5648',
      titleColor: '#F2EAE0',
    },
  };

  return (
    <article
      key={chapterId}
      data-font-size={readerPrefs.fontSize}
      data-line-spacing={readerPrefs.lineSpacing}
      className={`reader-prose space-y-8 animate-cockpit-enter ${
        readerPrefs.measure === 'focused' ? 'max-w-4xl mx-auto' : ''
      }`}
    >
      <Suspense
        fallback={
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center text-xs text-slate-400">
            Loading interactive panel…
          </div>
        }
      >
      {/* Fixed thin scroll progress line */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent pointer-events-none"
      >
        <div
          className={`h-full transition-[width] duration-150 ${isCyberBlue ? chapterPalette.barFill : 'theme-progress-fill'}`}
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Chapter Ribbon Header */}
      <div
        className={
          isCyberBlue
            ? `rounded-lg border ${chapterPalette.border} bg-[var(--bg-surface)] px-5 py-4 space-y-3`
            : 'theme-hero-card theme-corner-bevels rounded-lg px-5 py-4 sm:py-5'
        }
      >
        {!isCyberBlue && <OrnateCornerHardware variant="hero" />}
        <NinjaDragonBackdrop activeTheme={activeTheme} showSeal variant="hero" />

        <div className={isCyberBlue ? 'space-y-3' : 'relative z-10 space-y-3.5'}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className={!isCyberBlue ? 'pr-16 sm:pr-24' : undefined}>
            <div
              className={`flex flex-wrap items-center gap-2 text-xs font-medium ${isCyberBlue ? chapterPalette.softText : ''}`}
              style={!isCyberBlue ? { color: 'var(--accent-primary)' } : undefined}
            >
              <span>{currentMeta.partLabel}</span>
              {currentMeta.months && (
                <>
                  <span className={isNinjaBlack ? 'text-[#8A6D3B]' : 'text-slate-600'}>·</span>
                  <span>{currentMeta.months}</span>
                </>
              )}
              <span className={isNinjaBlack ? 'text-[#8A6D3B]' : 'text-slate-600'}>·</span>
              <span className={isNinjaBlack ? 'text-[#C9B9A4]' : 'text-slate-300'}>
                Section {chapterIndex + 1} of {MANUAL_CHAPTERS.length}
              </span>
              <span className={isNinjaBlack ? 'text-[#8A6D3B]' : 'text-slate-600'}>·</span>
              <span className={`font-mono-tabular ${isNinjaBlack ? 'text-[#C9B9A4]' : 'text-slate-300'}`}>
                {scrollPct}% read
              </span>
            </div>
            <h1
              className={`font-editorial text-2xl sm:text-3xl font-semibold mt-1 flex items-center gap-2.5 ${
                isNinjaBlack ? 'uppercase tracking-[0.04em] text-[#E6D3B3]' : 'text-slate-100'
              }`}
            >
              <span aria-hidden="true">{chapterVisual.emoji}</span>
              <span>{currentMeta.title}</span>
            </h1>
            <p className={`text-sm mt-0.5 ${isNinjaBlack ? 'text-[#C9B9A4]' : 'text-slate-300'}`}>
              {softenLabel(currentMeta.subtitle, isFoolMode)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onUpdateReaderPrefs && (
              <button
                type="button"
                onClick={() => setTypographyOpen((o) => !o)}
                aria-expanded={typographyOpen}
                title="Adjust reading font size, spacing, and width"
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  !isCyberBlue
                    ? `theme-brass-btn ${typographyOpen ? 'border-[var(--accent-primary)] ring-1 ring-[var(--accent-primary)]/40' : ''}`
                    : typographyOpen
                    ? 'border border-[var(--accent-primary)] bg-[var(--accent-active-bg)] text-[var(--accent-active-text)]'
                    : 'border border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-200 hover:border-[var(--accent-primary)]'
                }`}
              >
                {!isCyberBlue && <OrnateCornerHardware variant="compact" />}
                <Type className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>Aa</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleBookmark(chapterId)}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                !isCyberBlue
                  ? `theme-brass-btn ${isBookmarked ? 'border-[#D4B475] text-[#E6D3B3]' : ''}`
                  : isBookmarked
                  ? 'border border-amber-400/60 bg-amber-500/15 text-amber-300'
                  : 'border border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-200 hover:border-[var(--accent-primary)]'
              }`}
            >
              {!isCyberBlue && <OrnateCornerHardware variant="compact" />}
              {isBookmarked ? (
                <BookmarkCheck className="h-3.5 w-3.5" style={!isCyberBlue ? { color: 'var(--accent-primary)' } : undefined} />
              ) : (
                <Bookmark className="h-3.5 w-3.5" style={!isCyberBlue ? { color: 'var(--accent-primary)' } : undefined} />
              )}
              {isBookmarked ? '🔖 Bookmarked' : 'Bookmark Chapter'}
            </button>
          </div>
        </div>

        {/* Inline Reader Comfort Controls */}
        {typographyOpen && onUpdateReaderPrefs && (
          <div
            className={`rounded-md border p-3 text-xs space-y-2.5 animate-panel-reveal ${
              isNinjaBlack
                ? 'border-[#6E5630] bg-[#14110F]'
                : 'border-slate-700/80 bg-[var(--bg-canvas)]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`mr-1 ${isNinjaBlack ? 'text-[#A99882]' : 'text-slate-400'}`}>
                  Text Size:
                </span>
                {(
                  [
                    { id: 'sm', label: 'Compact' },
                    { id: 'base', label: 'Standard' },
                    { id: 'lg', label: 'Large' },
                    { id: 'xl', label: 'XL' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateReaderPrefs({ fontSize: opt.id })}
                    className={`min-h-[32px] rounded px-2.5 py-1 font-medium transition-colors border ${
                      isNinjaBlack
                        ? readerPrefs.fontSize === opt.id
                          ? 'bg-[#4A1718] text-[#F2EAE0] border-[#B08D57]'
                          : 'text-[#A99882] hover:text-[#E6D3B3] border-[#33291D]'
                        : readerPrefs.fontSize === opt.id
                          ? 'bg-sky-500/20 text-sky-300 border-sky-400/50'
                          : 'text-slate-400 hover:text-slate-200 border-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`mr-1 ${isNinjaBlack ? 'text-[#A99882]' : 'text-slate-400'}`}>
                  Spacing:
                </span>
                {(
                  [
                    { id: 'snug', label: 'Snug' },
                    { id: 'relaxed', label: 'Comfort' },
                    { id: 'loose', label: 'Airy' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateReaderPrefs({ lineSpacing: opt.id })}
                    className={`min-h-[32px] rounded px-2.5 py-1 font-medium transition-colors border ${
                      isNinjaBlack
                        ? readerPrefs.lineSpacing === opt.id
                          ? 'bg-[#4A1718] text-[#F2EAE0] border-[#B08D57]'
                          : 'text-[#A99882] hover:text-[#E6D3B3] border-[#33291D]'
                        : readerPrefs.lineSpacing === opt.id
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                          : 'text-slate-400 hover:text-slate-200 border-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`mr-1 ${isNinjaBlack ? 'text-[#A99882]' : 'text-slate-400'}`}>
                  Width:
                </span>
                {(
                  [
                    { id: 'focused', label: 'Focused' },
                    { id: 'wide', label: 'Wide' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdateReaderPrefs({ measure: opt.id })}
                    className={`min-h-[32px] rounded px-2.5 py-1 font-medium transition-colors border ${
                      isNinjaBlack
                        ? readerPrefs.measure === opt.id
                          ? 'bg-[#4A1718] text-[#F2EAE0] border-[#B08D57]'
                          : 'text-[#A99882] hover:text-[#E6D3B3] border-[#33291D]'
                        : readerPrefs.measure === opt.id
                          ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                          : 'text-slate-400 hover:text-slate-200 border-slate-800'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Plain-English TL;DR Strip */}
        <div
          className={
            isCyberBlue
              ? `rounded-md border px-3.5 py-2.5 text-xs leading-relaxed ${chapterPalette.border} ${chapterPalette.surface}`
              : 'theme-hero-callout rounded-md px-3.5 py-2.5 text-xs leading-relaxed'
          }
        >
          <span
            className={`font-semibold ${isCyberBlue ? chapterPalette.text : ''}`}
            style={!isCyberBlue ? { color: 'var(--accent-primary)' } : undefined}
          >
            💡 In Plain English (TL;DR):{' '}
          </span>
          <span className={isNinjaBlack ? 'text-[#E4D8C8]' : 'text-slate-100'}>
            <DeepDiveText text={chapterVisual.tldr} />
          </span>
        </div>

        {/* Thin Codex Progress Track */}
        <div className="relative flex items-center pt-0.5">
          <div className={`h-2 w-full rounded-full overflow-hidden ${isCyberBlue ? 'h-1.5 bg-slate-800' : 'theme-progress-track border border-[var(--border-subtle)]'}`}>
            <div
              className={`h-full transition-all duration-300 ${isCyberBlue ? chapterPalette.barFill : 'theme-progress-fill rounded-full'}`}
              style={{ width: `${chapterProgressPct}%` }}
            />
          </div>
          {!isCyberBlue && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-4 w-4 rounded-full border border-[#4D3712]"
              style={{
                left: `${chapterProgressPct}%`,
                background: 'radial-gradient(circle at 32% 30%, #FFF7DC, #E4BE6E 52%, #7C5C23 100%)',
                boxShadow: '0 0 10px rgba(212, 175, 106, 0.5), inset 0 1px 1px rgba(255,255,255,0.65)',
              }}
            />
          )}
        </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* CHAPTER 0: OVERVIEW COCKPIT & 42-MONTH ROADMAP                       */}
      {/* ==================================================================== */}
      {chapterId === 'overview' && (
        <div className="space-y-7">
          {/* Quick Visual Color & Emote Legend */}
          <div className="theme-framed-card theme-corner-bevels rounded-lg p-4">
            <OrnateCornerHardware variant="card" />
            <NinjaDragonBackdrop activeTheme={activeTheme} variant="subtle" />
            <div className="relative z-10 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={`font-semibold ${isNinjaBlack ? 'text-[#F2EAE0]' : 'text-slate-100'}`}>
                🎨 Visual Color &amp; Emote Guide (How to Scan Fast)
              </span>
              <span className={`text-[11px] ${isNinjaBlack ? 'text-[#A99882]' : 'text-slate-400'}`}>
                Colors always pair with emotes + labels
              </span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {LEGEND_ITEMS.map((item) => {
                const pal = DOMAIN_PALETTES[item.color];
                const ninjaStyle = ninjaGuideCardStyles[item.color] || ninjaGuideCardStyles.emerald;
                if (isNinjaBlack) {
                  return (
                    <div
                      key={item.label}
                      className="rounded-md border px-3 py-2 text-xs shadow-[inset_0_1px_0_rgba(212,180,117,0.12)]"
                      style={{
                        background: ninjaStyle.background,
                        borderColor: ninjaStyle.borderColor,
                      }}
                    >
                      <div
                        className="font-semibold flex items-center gap-1.5"
                        style={{ color: ninjaStyle.titleColor }}
                      >
                        <span aria-hidden="true">{item.emoji}</span>
                        <span>{softenLabel(item.label, isFoolMode)}</span>
                      </div>
                      <div className="text-[11px] text-[#C9B9A4] mt-0.5">{item.hint}</div>
                    </div>
                  );
                }
                return (
                  <div
                    key={item.label}
                    className={`rounded-md border px-3 py-2 text-xs ${pal.border} ${pal.surface}`}
                  >
                    <div className={`font-semibold flex items-center gap-1.5 ${pal.text}`}>
                      <span aria-hidden="true">{item.emoji}</span>
                      <span>{softenLabel(item.label, isFoolMode)}</span>
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">{item.hint}</div>
                  </div>
                );
              })}
            </div>
            </div>
          </div>

          <div className="theme-framed-card theme-corner-bevels rounded-lg p-6">
            <OrnateCornerHardware variant="card" />
            <NinjaDragonBackdrop activeTheme={activeTheme} variant="subtle" />
            <div className="relative z-10 space-y-4">
            <p
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--accent-primary)' }}
            >
              🧭 Mini Super Brain V17 · Ultimate Edition
            </p>
            <h2
              className={`font-editorial text-2xl sm:text-3xl font-semibold leading-tight ${
                isNinjaBlack ? 'uppercase tracking-[0.03em] text-[#E6D3B3]' : 'text-slate-100'
              }`}
            >
              The Complete 42-Month Cognitive Operating System
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed max-w-3xl ${isNinjaBlack ? 'text-[#E4D8C8]' : 'text-slate-300'}`}>
              <DeepDiveText
                text={
                  isFoolMode
                    ? FOOL_MODE_CORE.welcomeBody
                    : lens === 'crew'
                      ? 'Welcome to your interactive upgrade manual! Across 8 careful phases (42 months), you will train your 8 Brain Crew teammates—speeding up your mental computer, snapping loose numbers into Lego chunks, building 5 vivid 3D Memory Palaces, and locking in a calm 7-room decision tower.'
                      : 'Mini Super Brain V17 integrates activity-dependent myelination, parietal working memory chunking, hippocampal-neocortical spatial mapping, basal ganglia proceduralization, and vmPFC-amygdala executive regulation into one verified 42-month neuro-engineering architecture.'
                }
              />
            </p>
            {isFoolMode && (
              <div className="space-y-2.5 pt-1">
                <ThompsonReassuranceBanner
                  headline={FOOL_MODE_CORE.welcomeHeadline}
                  body="Every single number, minute, protocol, and checkpoint is still right here—we simply took out the frightening tone and tucked the dense brain biology into Science note buttons."
                  compact
                />
                <OneRuleAnchor compact />
              </div>
            )}

            {/* Start Any Track Today — Compact 3-button Day-1 selector */}
            <div
              className={`rounded-md border px-3.5 py-3 space-y-2 ${
                isNinjaBlack
                  ? 'border-[#6E5630] bg-[#14110F]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider ${
                    isNinjaBlack ? 'text-[#E6D3B3]' : 'text-sky-300'
                  }`}
                >
                  Start Any Track Today
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectChapter('part-2b-phase-3')}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isNinjaBlack
                        ? 'border-[#8A6D3B] bg-[#1E1A16] text-[#F2EAE0] hover:border-[#D4B475]'
                        : 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400'
                    }`}
                  >
                    Learning Loops
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectChapter('part-7-forge-tower')}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isNinjaBlack
                        ? 'border-[#8A6D3B] bg-[#1E1A16] text-[#F2EAE0] hover:border-[#D4B475]'
                        : 'border-amber-500/40 bg-amber-950/25 text-amber-200 hover:border-amber-400'
                    }`}
                  >
                    Guided Decisions
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectChapter('part-1b-phase-1')}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isNinjaBlack
                        ? 'border-[#8A6D3B] bg-[#1E1A16] text-[#F2EAE0] hover:border-[#D4B475]'
                        : 'border-sky-500/40 bg-sky-950/25 text-sky-200 hover:border-sky-400'
                    }`}
                  >
                    Practical Memory
                  </button>
                </div>
              </div>
              <p className={`text-[11px] leading-relaxed ${isNinjaBlack ? 'text-[#A99882]' : 'text-slate-400'}`}>
                No Phase 1 wait required: jump into Learning Loops (H1.7, H3.1–H3.3, H3.5–H3.6), written Forge Tower (≤5/10 check), or your starter 15-spot Palace (plus H1.8 &amp; H4.5). Speed Thinking (1–250), Dual N-Back, Bilateral Writing, and 100-word Recording are optional fluency tracks.
              </p>
            </div>

            {/* Quick Daily Check-In Widget directly inside Overview */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onAddDailyLog({
                  date: getLocalIsoDate(),
                  symbol: quickSym,
                  phaseId: state.profile.activePhaseId,
                  modality,
                  durationMinutes: quickSym === 'rest' ? 0 : quickMin,
                  notes: quickNote.trim(),
                });
                setQuickNote('');
                setQuickSaved(true);
                setTimeout(() => setQuickSaved(false), 2000);
              }}
              className={`rounded-md border p-4 space-y-3 ${
                isNinjaBlack
                  ? 'border-[#6E5630] bg-[#14110F]'
                  : 'border-slate-800 bg-[var(--bg-canvas)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className={`text-xs font-semibold ${isNinjaBlack ? 'text-[#E6D3B3]' : 'text-slate-200'}`}>
                  Quick Daily Check-In ({phaseById(state.profile.activePhaseId).numberLabel} · {modality})
                </span>
                <button
                  type="button"
                  onClick={() => onNavigateWorkspace('scorecard')}
                  className={`text-xs hover:underline ${
                    isNinjaBlack ? 'text-[#D4B475]' : 'text-sky-400'
                  }`}
                >
                  Open Full Scorecard & Sunday Boss Test →
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'full', label: '⭐ Full', min: 30 },
                    { id: 'mini', label: '🔸 Mini (10m)', min: 10 },
                    { id: 'rest', label: '⭕ Rest', min: 0 },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setQuickSym(item.id);
                      setQuickMin(item.min);
                    }}
                    className={`rounded border px-3 py-1.5 text-xs font-medium ${
                      isNinjaBlack
                        ? quickSym === item.id
                          ? 'border-[#B08D57] bg-[#4A1718] text-[#F2EAE0]'
                          : 'border-[#6E5630] bg-[#1E1A16] text-[#A99882] hover:text-[#E6D3B3]'
                        : quickSym === item.id
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-active-bg)] text-[var(--accent-active-text)]'
                          : 'border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <input
                  type="number"
                  min={0}
                  max={180}
                  disabled={quickSym === 'rest'}
                  value={quickMin}
                  onChange={(e) => setQuickMin(Number(e.target.value))}
                  className={`w-20 rounded border px-2.5 py-1.5 text-xs tabular-nums ${
                    isNinjaBlack
                      ? 'border-[#6E5630] bg-[#1E1A16] text-[#F2EAE0]'
                      : 'border-slate-700 bg-[var(--bg-surface)] text-slate-100'
                  }`}
                  title="Duration minutes"
                />
                <input
                  type="text"
                  value={quickNote}
                  onChange={(e) => setQuickNote(e.target.value)}
                  placeholder="Quick session note (optional)..."
                  className={`flex-1 min-w-[180px] rounded border px-3 py-1.5 text-xs ${
                    isNinjaBlack
                      ? 'border-[#6E5630] bg-[#1E1A16] text-[#F2EAE0] placeholder:text-[#8E7E69]'
                      : 'border-slate-700 bg-[var(--bg-surface)] text-slate-100'
                  }`}
                />
                <button
                  type="submit"
                  className="theme-btn-primary rounded px-3.5 py-1.5 text-xs font-semibold transition-colors"
                >
                  {quickSaved ? 'Logged ✓' : 'Log Today'}
                </button>
              </div>
            </form>
            </div>
          </div>

          {/* 42-Month Interactive Phase Roadmap */}
          <SectionHeading
            kicker="Curriculum Map"
            title="All 8 Phases & Month 12 Reset Buffer"
            subtitle="Click any phase card to read its complete chapter, run its embedded drills, or set it as your active training phase."
          />

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {PHASES.map((phase) => {
              const gc = gateCounts(phase.id);
              const isActive = state.profile.activePhaseId === phase.id;
              const pVis = PHASE_VISUALS[phase.id] || { emoji: '⚡', color: 'sky' as const, stageTag: 'Phase' };
              const pal = DOMAIN_PALETTES[pVis.color];
              const allGreen = gc.total > 0 && gc.done === gc.total;
              const gateEmoji = allGreen ? '✅' : gc.done > 0 ? '🟡' : '⛩️';
              return (
                <div
                  key={phase.id}
                  className={`rounded-lg border p-4 flex flex-col justify-between gap-3 transition-colors ${
                    isActive
                      ? `${pal.border} ${pal.surface}`
                      : 'theme-framed-card border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-semibold inline-flex items-center gap-1.5 ${pal.text}`}>
                        <span aria-hidden="true">{pVis.emoji}</span>
                        <span>{phase.numberLabel} · {phase.months}</span>
                      </span>
                      <span className={`font-mono-tabular ${allGreen ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {gateEmoji} {gc.done}/{gc.total}
                      </span>
                    </div>
                    <h4 className="text-base font-semibold text-slate-100">{phase.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {lens === 'crew' ? phase.kidSummary : phase.neuroFocus}
                    </p>
                    <p className="text-[11px] text-slate-400 pt-1">
                      Exit: {phase.keyExitGatesSummary}
                    </p>
                  </div>

                  <div className="space-y-2 pt-1">
                    {gc.total > 0 && (
                      <div className="h-1 w-full rounded-full theme-progress-track overflow-hidden">
                        <div
                          className={`h-full ${allGreen ? 'bg-emerald-400' : pal.barFill}`}
                          style={{ width: `${Math.round((gc.done / gc.total) * 100)}%` }}
                        />
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
                      <button
                        type="button"
                        onClick={() => onSelectChapter(phase.chapterId)}
                        className={`text-xs font-semibold hover:underline ${pal.text}`}
                      >
                        Open Chapter →
                      </button>
                      {isActive ? (
                        <span className="text-[11px] font-semibold text-emerald-400">🟢 ACTIVE PHASE</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSetActivePhase(phase.id)}
                          className="text-[11px] text-slate-400 hover:text-slate-200"
                        >
                          Set Active
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Global Benchmarks Table */}
          <SectionHeading
            kicker="42-Month Transformation"
            title="Global Cognitive Operating System Benchmarks"
          />
          <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[var(--bg-surface)]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-3">Cognitive Dimension</th>
                  <th className="px-4 py-3">Untrained Baseline</th>
                  <th className="px-4 py-3 text-emerald-300">Phase 8 Mastery (Month 42+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {GLOBAL_BENCHMARKS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-4 py-3 font-semibold text-slate-100">{row.dimension}</td>
                    <td className="px-4 py-3 text-slate-400">{row.baseline}</td>
                    <td className="px-4 py-3 text-emerald-200">{row.mastery}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 1A: CH. 1 FOUNDATIONS & CH. 2 NAVIGATION / SCORECARD            */}
      {/* ==================================================================== */}
      {chapterId === 'part-1a' && (
        <div className="space-y-7">
          {/* 1.1 Four Directives */}
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                {softenLabel('1.1 Four Non-Negotiable Directives', isFoolMode)}
              </div>
              <h3 className="text-base font-semibold text-slate-100">
                {isFoolMode ? 'Four Steady Ground Rules for Every Session' : '1.1 Four Non-Negotiable Directives'}
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              {PART_1A_DIRECTIVES.map((d) => (
                <div key={d.num} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                  <div className="font-mono-tabular font-bold text-sky-400">
                    {isFoolMode ? `RULE ${d.num}` : `DIRECTIVE ${d.num}`}
                  </div>
                  <div className="font-semibold text-slate-100">{d.title}</div>
                  <p className="text-slate-400 leading-relaxed">{d.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <SectionHeading
            kicker={isFoolMode ? '1.2 · How It Works (Plain English)' : '1.2 · Core Architecture'}
            title={
              isFoolMode
                ? 'Three Very Simple Ways Practice Changes Your Habits'
                : 'The Neural Engine & Three Pillars of Remodeling'
            }
            subtitle={
              isFoolMode
                ? 'No biology exam needed—these three ideas explain why short calm daily sessions beat cramming.'
                : 'Every drill alters physical white-matter tracts, hippocampal place maps, or basal ganglia loops.'
            }
          />

          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
            {isFoolMode ? (
              <div className="rounded-md border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-slate-100 leading-relaxed">
                <span className="font-semibold text-emerald-300">The Simple Path: </span>
                Start slow and deliberate → walk the path calmly every day until it smooths out → park key facts in familiar rooms → let practiced moves run quietly on autopilot.
              </div>
            ) : (
              <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 font-mono-tabular text-xs text-sky-300 overflow-x-auto">
                [Prefrontal Cortex: Deliberate Slow Reasoning] → Repetitive Myelination + Spatial Mapping → [Hippocampus: 5-Palace Storage] → Automatic Basal Ganglia Loops [Habit Engine: 20s Glyphs & Flow]
              </div>
            )}
            <div className="grid gap-4 md:grid-cols-3 text-sm">
              <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-amber-300">
                    {isFoolMode ? '1.2.1 Paving the Path (Speed)' : '1.2.1 Myelination (Speed)'}
                  </h4>
                  <DeepDiveButton id="myelination" compact label="Why" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <DeepDiveText
                    text={
                      isFoolMode
                        ? 'Walking the same calm route every day turns a bumpy dirt path into a smooth road, so answers click faster without strain. (Science name: Myelination.)'
                        : lens === 'crew'
                          ? 'Paves bumpy dirt roads in your brain into smooth, super-fast electric highways so numbers and words click fast.'
                          : 'Repeated high-precision neural firing triggers oligodendrocytes to wrap axons in thicker myelin sheaths, driving high-velocity saltatory conduction across Nodes of Ranvier.'
                    }
                  />
                </p>
              </div>
              <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-emerald-300">
                    {isFoolMode ? '1.2.2 Overnight Filing (Memory)' : '1.2.2 Hippocampal Transfer'}
                  </h4>
                  <DeepDiveButton id="hippocampus" compact label="Why" />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <DeepDiveText
                    text={
                      isFoolMode
                        ? 'Pin facts onto rooms you already know well during the day, and let sleep quietly file them onto permanent shelves overnight. (Science name: Hippocampal Transfer.)'
                        : lens === 'crew'
                          ? 'The Palace Builder nails ideas to real rooms during the day and replays them cleanly while you sleep.'
                          : 'Place cells and grid cells anchor facts to 3D space. During Slow-Wave Sleep (SWS), 140–200Hz ripples replay daytime traces into permanent neocortical networks.'
                    }
                  />
                </p>
              </div>
              <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold text-sky-300">
                    {isFoolMode ? '1.2.3 Quiet Autopilot (Habits)' : '1.2.3 Basal Ganglia STDP'}
                  </h4>
                  <div className="flex items-center gap-1">
                    <DeepDiveButton id="basal-ganglia" compact label="Why" />
                    <DeepDiveButton id="stdp" compact label="STDP" />
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <DeepDiveText
                    text={
                      isFoolMode
                        ? 'Once you practice a sequence cleanly enough, your brain hands it over to quiet autopilot—just like tying your shoes. (Science name: Basal Ganglia STDP.)'
                        : lens === 'crew'
                          ? 'Moves heavy thinking out of the tired front desk into effortless autopilot routines like riding a bike.'
                          : 'Dopaminergic D1 (Go) and D2 (No-Go) striatal medium spiny neurons convert slow prefrontal chains into automatic 20–30s cortical reflexes.'
                    }
                  />
                </p>
              </div>
            </div>
            {isFoolMode && (
              <ScienceNotesDrawer
                key="part1a-pillars-sci"
                leadIn="The exact biology terms behind these 3 simple ideas."
                defaultOpen={false}
              >
                <div className="space-y-2 text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-amber-300">Myelination:</strong> Repeated high-precision neural firing triggers oligodendrocytes to wrap axons in thicker myelin sheaths, driving high-velocity saltatory conduction across Nodes of Ranvier.
                  </p>
                  <p>
                    <strong className="text-emerald-300">Hippocampal Transfer:</strong> Place cells and grid cells anchor facts to 3D space. During Slow-Wave Sleep (SWS), 140–200Hz ripples replay daytime traces into permanent neocortical networks.
                  </p>
                  <p>
                    <strong className="text-sky-300">Basal Ganglia STDP:</strong> Dopaminergic D1 (Go) and D2 (No-Go) striatal medium spiny neurons convert slow prefrontal chains into automatic 20–30s cortical reflexes.
                  </p>
                </div>
              </ScienceNotesDrawer>
            )}
          </div>

          {/* 3 Unbreakable Rules */}
          <SectionHeading
            kicker={softenLabel('1.3 Non-Negotiables', isFoolMode)}
            title={isFoolMode ? '🤝 The Three Steady Ground Rules' : '🔒 The Three Unbreakable System Rules'}
          />
          <div className="grid gap-4 md:grid-cols-3">
            <SemanticCallout
              kind="neuro"
              title={isFoolMode ? '🔁 Rule 1 · Steady Rhythm' : '🔁 Rule 1 · Absolute Consistency'}
              deepDiveId="rule-consistency"
            >
              <DeepDiveText
                text={
                  isFoolMode
                    ? 'Aim for 4–5 short sessions a week (30–40 min). On busy or tired days, a 10-min 🔸 Mini Session (1 Speed Thinking sprint + 1 Palace walk) keeps your path swept clear without burnout.'
                    : '4–5 scheduled sessions per week (30–40 min). On emergencies, run a 10-min 🔸 Mini Session (1 Speed Thinking sprint + 1 Palace walk) to keep the anti-pruning signal alive.'
                }
              />
            </SemanticCallout>
            <SemanticCallout
              kind="rule"
              title={isFoolMode ? '🤝 Rule 2 · Check Readiness Per Track' : '⛩️ Rule 2 · Skill-Track Readiness Checks'}
              deepDiveId="rule-gates"
            >
              <DeepDiveText
                text={
                  isFoolMode
                    ? 'Use each check-in to measure readiness inside its own track before stacking harder habits (like 5 Palaces or 20–30s Glyphs). You never have to wait on speed or N-Back drills to use Learning Loops or Guided Forge Tower.'
                    : 'Use Exit Gates as readiness checks for true dependencies (1 steady Palace before 5 Palaces; written 8-Step Chain before 20–30s Glyphs). Learning Loops, Guided Forge Tower, and your starter Palace stay open from Day 1—optional speed and N-Back tracks never block them.'
                }
              />
            </SemanticCallout>
            <SemanticCallout
              kind="tip"
              title={isFoolMode ? '🌿 Rule 3 · Sleep, Move & Stay Calm' : '🌿 Rule 3 · Environmental Optimization'}
              deepDiveId="rule-sleep"
            >
              <DeepDiveText
                text={
                  isFoolMode
                    ? 'Protect 8.5 hours sleep + a 90-min screen wind-down (so your brain files today’s notes overnight), add daily movement, eat/hydrate simply, and cool big feelings in the Mental Incineration Closet.'
                    : 'Protect 8.5 hours sleep + 90-min digital curfew (screens block SWS consolidation), daily movement (BDNF growth), hydration/nutrition, and cortisol control via the Mental Incineration Closet.'
                }
              />
            </SemanticCallout>
          </div>

          {/* 1.4 Voice of This Manual */}
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                {isFoolMode ? '1.4 · How This Guide Speaks' : '1.4 · Voice of This Manual'}
              </div>
              <h4 className="text-sm font-semibold text-slate-100">
                {isFoolMode ? 'Plain, Calm Guidance — With Full Science One Click Away' : 'How This Manual Communicates'}
              </h4>
            </div>
            <ul className="space-y-1 text-xs text-slate-300 list-disc list-inside">
              {PART_1A_VOICE_TRAITS.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>

          {/* Interactive 8-Member Brain Crew Roster */}
          <SectionHeading
            kicker="1.5 Meet Your Hardware Team"
            title="The 8 Brain Crew Members"
            subtitle={
              isFoolMode
                ? 'In Fool Mode every card opens in plain English first—peek inside Science Notes whenever you want the exact brain structure name and job.'
                : 'Switch the Brain Crew / Neuro-Engineer lens in the top toolbar to compare kid-friendly analogies against exact anatomical circuits.'
            }
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BRAIN_CREW_MEMBERS.map((member) => {
              const crewDeepMap: Record<string, string> = {
                boss: 'pfc',
                'habit-engine': 'basal-ganglia',
                'timing-wizard': 'cerebellum',
                'palace-builder': 'hippocampus',
                'mental-workspaces': 'chunking',
                'left-right-bridge': 'corpus-callosum',
                spotlight: 'drill-focus',
                'alarm-bell': 'amygdala',
              };
              const ddId = crewDeepMap[member.id];
              return (
              <div
                key={member.id}
                className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-2xl">{member.emoji}</span>
                  {!isFoolMode && (
                    <span className="text-[11px] font-medium text-sky-400 text-right">
                      {member.anatomicalStructure}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-100">{member.crewName}</h4>
                  {ddId && <DeepDiveButton id={ddId} compact label="Steps" />}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <DeepDiveText
                    text={isFoolMode ? member.crewAnalogy : lens === 'crew' ? member.crewAnalogy : member.neuroFunction}
                  />
                </p>
                {isFoolMode && (
                  <ScienceNotesDrawer
                    key={`crew-sci-${member.id}`}
                    title="Science note"
                    leadIn=""
                    defaultOpen={false}
                  >
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-sky-300">{member.anatomicalStructure}:</strong> {member.neuroFunction}
                    </p>
                  </ScienceNotesDrawer>
                )}
              </div>
              );
            })}
          </div>

          {/* Chapter 2: Emoji Key + Scorecard Rules */}
          <SectionHeading
            kicker="Chapter 2 · Visual Navigation & Scorecard"
            title="Visual Key (29 System Symbols) & Auto-Adjust Rules"
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 max-h-[420px] overflow-y-auto pr-1 rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-3">
            {EMOJI_KEY.map((item) => (
              <div
                key={item.meaning}
                className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 text-xs space-y-1"
              >
                <div className="flex items-center gap-2 font-semibold text-slate-100">
                  <span className="text-base">{item.emoji}</span>
                  <span>{softenLabel(item.meaning.split(':')[0], isFoolMode)}</span>
                </div>
                <p className="text-slate-400">
                  {softenLabel(item.meaning, isFoolMode).split(':').slice(1).join(':').trim()}
                </p>
                <p className="text-[11px] text-sky-300">
                  Example: {softenLabel(item.example, isFoolMode)}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-3">
            <h4 className="text-sm font-semibold text-slate-100">
              Callout Box Conventions &amp; Phase 1 Sunday Boss Test Reference Table
            </h4>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5 text-xs">
              {CALLOUT_CONVENTIONS.map((c) => (
                <div key={c.badge} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5 space-y-1">
                  <div className="font-semibold text-amber-300">{c.badge}</div>
                  <p className="text-slate-400 leading-relaxed">{c.meaning}</p>
                </div>
              ))}
            </div>
            <div className="overflow-x-auto rounded-md border border-slate-800 bg-[var(--bg-canvas)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-3 py-2">Phase 1 Boss Test</th>
                    <th className="px-3 py-2 text-emerald-300">GREEN (Pass)</th>
                    <th className="px-3 py-2 text-amber-300">YELLOW (Consolidate)</th>
                    <th className="px-3 py-2 text-rose-300">RED (Light Track)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PHASE1_BOSS_TEST_TABLE.map((r) => (
                    <tr key={r.skill}>
                      <td className="px-3 py-2 font-semibold text-slate-100">{r.skill}</td>
                      <td className="px-3 py-2 text-emerald-200">{r.green}</td>
                      <td className="px-3 py-2 text-amber-200">{r.yellow}</td>
                      <td className="px-3 py-2 text-rose-200">{r.red}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-400">
              Later-phase Boss Tests retain these 4 core skills as warm maintenance checks while scoring the active phase’s primary Exit Gates (e.g., 8-Step latency in Phase 2, Active Recall % in Phase 3, Glyphs in Phase 4, H6.1 Walk in Phase 5, 5-Palace Sweep in Phase 6).
            </p>
          </div>

          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-3">
            <h4 className="text-sm font-semibold text-slate-100">
              🚦 Tiny Brain Scorecard · Automated Traffic-Light Rules
            </h4>
            <div className="grid gap-3 md:grid-cols-3 text-xs">
              <div className="rounded border border-emerald-500/35 bg-emerald-950/20 p-3 text-emerald-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold">🟢 GREEN × 2 Weeks</div>
                  <DeepDiveButton id="boss-green" compact label="Why" />
                </div>
                <p>Met all Exit Gate targets cleanly. Cleared to stretch into harder reps inside the current phase.</p>
              </div>
              <div className="rounded border border-amber-500/35 bg-amber-950/20 p-3 text-amber-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold">🟡 YELLOW × 3–4 Weeks</div>
                  <DeepDiveButton id="boss-yellow" compact label="Why" />
                </div>
                <p>Close (1–2 gaps). Hold steady, add 2–4 consolidation weeks, and toggle 🗣️ Embodied ↔ 🤫 Silent modality.</p>
              </div>
              <div className="rounded border border-rose-500/35 bg-rose-950/20 p-3 text-rose-200 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-bold">🔴 RED × 2 Weeks</div>
                  <DeepDiveButton id="boss-red" compact label="Why" />
                </div>
                <p>Missed multiple / strained. Activate Light Track (50% reps), double Flame Seed / Spirit Zone warm-ups, take 1-week reset. Exit Gates never drop.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 1B: PHASE 1 — THE ENGINE BUILD (MONTHS 1–6)                     */}
      {/* ==================================================================== */}
      {chapterId === 'part-1b-phase-1' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-1')}
            lens={lens}
            gateDone={gateCounts('phase-1').done}
            gateTotal={gateCounts('phase-1').total}
          />

          <DualCallout
            lens={lens}
            title="The Computer Hardware Analogy (3.2)"
            crewBody="Speed Thinking upgrades your CPU clock speed (~40s 1–250). Chunking upgrades your desk RAM (3–4 Lego blocks instead of 7 loose marbles). The 15-Spot Bathroom Palace upgrades your permanent 3D Hard Drive. Recording upgrades your ears into a verbatim studio microphone."
            neuroBody="Phase 1 establishes subcortical myelination (Speed Thinking), compressed prefrontal-parietal slot allocation (Chunking), hippocampal trisynaptic encoding (Bathroom Palace + H4.4 Inner Scribe), and sustained phonological loop fidelity (Recording)."
          />

          {/* Core Skill 1 */}
          <SectionHeading
            kicker="Core Skill 1 · 3.3"
            title="Speed Thinking ('Turbo Counting')"
            subtitle={`Active Modality: ${modality === 'embodied' ? 'Embodied (Whisper + Thigh Tap + IN-odd/OUT-even breath)' : 'Silent (Inner-voice + 3-color flashes + Internal drumbeat)'}`}
          />
          <p className="text-sm text-slate-300 leading-relaxed">
            Progress systematically across three timed levels: Level 1 (1–50 in 20–25s), Level 2 (1–100 in 45–55s), and Level 3 (1–250 in ~40s Embodied / ~48–58s Silent with 90%+ clean articulation). Drop the word "and" after 100 ("one-hundred-one") to shatter the 100-Wall syllable bottleneck.
          </p>
          <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5 text-xs">
            <div className="font-semibold text-sky-300">
              {modality === 'embodied' ? 'Embodied Steps 1–4' : 'Silent Steps 1–4 & Early Checkpoint'}
            </div>
            {(modality === 'embodied'
              ? PHASE1_PROTOCOL_STEPS.speedThinking.embodied
              : PHASE1_PROTOCOL_STEPS.speedThinking.silent
            ).map((step) => (
              <p key={step} className="text-slate-300 leading-relaxed">{step}</p>
            ))}
          </div>
          <SpeedThinkingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />

          {/* Core Skill 2 */}
          <SectionHeading
            kicker="Core Skill 2 · 3.4"
            title="Chunking (7-Digit 3–4 Split & 8–12 Digit Stretch)"
            subtitle="Turn 7 isolated digits into 2 unified multi-digit mental objects inside Mental Workspaces."
          />
          <p className="text-sm text-slate-300 leading-relaxed">
            Never read single digits ("4, 8, 2..."). Group cleanly as a 3-digit chunk + 4-digit chunk ("Four-eighty-two ... ninety-one-forty-seven"). When ready, push into 8–12 digit 4–4–4 grouped stretches.
          </p>
          <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5 text-xs">
            <div className="font-semibold text-sky-300">
              {modality === 'embodied' ? 'Embodied Finger-Anchor Protocol' : 'Silent Glowing Red/Blue Box Protocol'}
            </div>
            {(modality === 'embodied'
              ? PHASE1_PROTOCOL_STEPS.chunking.embodied
              : PHASE1_PROTOCOL_STEPS.chunking.silent
            ).map((step) => (
              <p key={step} className="text-slate-300 leading-relaxed">{step}</p>
            ))}
          </div>
          <ChunkingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />

          {/* Core Skill 3 */}
          <SectionHeading
            kicker="Core Skill 3 · 3.5"
            title="Bathroom Memory Palace (15 Fixed Spots + SASEB)"
            subtitle="Walk strictly from Doorknob (Spot 1) to Laundry Hamper (Spot 15) with zero teleporting, applying Size, Action, Senses, Emotion, and Bizarre rules + H4.4 Inner Scribe pre-burn."
          />
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-emerald-300">5-Walk Palace Consolidation Protocol</div>
              {PHASE1_PROTOCOL_STEPS.palaceWalks.map((w) => (
                <p key={w} className="text-slate-300 leading-relaxed">{w}</p>
              ))}
            </div>
            <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-amber-300">4 Phase 1 Palace Troubleshooting Fixes</div>
              {PHASE1_PROTOCOL_STEPS.palaceTroubleshooting.map((t) => (
                <p key={t.issue} className="text-slate-300 leading-relaxed">
                  <strong className="text-slate-100">{t.issue}:</strong> {t.fix}
                </p>
              ))}
            </div>
          </div>
          <PalaceArchitect
            palaces={state.palaces}
            onUpdateSpot={onUpdateSpot}
            onUpdatePalaceMeta={onUpdatePalaceMeta}
            initialPalaceNumber={1}
          />

          {/* Core Skill 4 */}
          <SectionHeading
            kicker="Core Skill 4 · 3.6"
            title="Recording (Verbatim Phonological Fidelity · 3-Step Ladder)"
            subtitle="Reconstruct 100 words at 90%+ exact-word accuracy—catching every verb, number, and modifier rather than lazy gist."
          />
          <div className="grid gap-2.5 md:grid-cols-3 text-xs">
            {PHASE1_PROTOCOL_STEPS.recordingLadder.map((r) => (
              <div key={r.rung} className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3.5 space-y-1">
                <div className="font-semibold text-sky-300">{r.rung}</div>
                <p className="text-slate-300 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
          <RecordingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />

          {/* Interactive H-Lab Suite for Phase 1 */}
          <SectionHeading
            kicker="Phase 1 H-Lab Interactive Drills"
            title="H1.1–1.6, H2.1–2.3, H3.1–3.3 & H4.4 Inner Scribe"
          />
          <Suspense fallback={inlineDrillFallback}>
            <WrapAndNarrativeLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <CardExposureTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <TrailMakingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <WorkingMemoryArithmeticSuite modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <SpatialDrawAndScribeLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          {/* Visualization Warmups */}
          <SectionHeading
            kicker="3.7 Visualization Warmups"
            title="Flame Seed, Spirit Zone Bubble & Inner Symphony"
            subtitle="Builds background imagery stability and phonological gating prior to Phases 3 and 5."
          />
          <Suspense fallback={inlineDrillFallback}>
            <VisualizationTimer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          {/* Post-Encoding Cool-Down & Social Transfer (H1.7 & H1.8) */}
          <SectionHeading
            kicker="3.7B Cool-Down Consolidation & Social Transfer"
            title="H1.7 Wakeful Rest & H1.8 Names & Faces Rapid Lock"
            subtitle="Protect post-encoding sharp-wave ripples with a mandatory 5–10m quiet rest buffer, and lock real names via permanent landmarks."
          />
          <Suspense fallback={inlineDrillFallback}>
            <WakefulRestTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <NamesFacesTrainer
              modality={modality}
              soundEnabled={soundEnabled}
              onLogDrill={onLogDrill}
              entries={state.namesFacesLogs}
              onAddEntry={onAddNameFaceEntry}
              onMarkRecall={onMarkNameFaceRecall}
              onDeleteEntry={onDeleteNameFaceEntry}
            />
          </Suspense>

          {/* Phase 1 Normalized 3.8–3.10 Reference */}
          <SectionHeading
            kicker="Sections 3.8–3.9 · Lifestyle & Troubleshooting"
            title="Nighttime Consolidation & Phase 1 Bottleneck Fixes"
          />
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-emerald-300">Rule 3 · Lifestyle Pillar Checklist</div>
              <p className="text-slate-300 leading-relaxed">
                8.5 hours sleep · 90-min pre-bed screen curfew · 20–30 min daily movement (BDNF) · Consistent hydration &amp; omega-3 nutrition · Cortisol management.
              </p>
            </div>
            <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-amber-300">3.9 Key Phase 1 Fixes (Normalized Sequencing)</div>
              <p className="text-slate-300 leading-relaxed">
                100-Wall? Run 5 micro-reps on 90–110 dropping "and". Dropping Chunk 2? Snap eyes right at 1.5s &amp; speak Chunk 2 first. Using synonyms in Recording? Drop down to 60–75w passages for 5 days.
              </p>
            </div>
          </div>

          <PhaseExitGateInline
            phaseId="phase-1"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 2A: PHASE 2 DECISION POWER & MONTH 12 BUFFER                    */}
      {/* ==================================================================== */}
      {chapterId === 'part-2a-phase-2' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-2')}
            lens={lens}
            gateDone={gateCounts('phase-2').done}
            gateTotal={gateCounts('phase-2').total}
          />

          <SectionHeading
            kicker="4A.3 Core Architecture"
            title="The 8-Step Decision Chain (~145s Assembly)"
            subtitle="Peak Anchor → Human Needs → Idea Web → SWOT → Lateral Leap → Critical Cut → Six Hats Audit → Bloom Reality."
          />

          <div className="rounded-md border border-amber-500/30 bg-amber-950/20 p-4 text-xs text-amber-200 leading-relaxed">
            <strong>4.2 Real Talk · Strain Is the Signal: </strong>
            {PHASE2_EXECUTION_DETAILS.realTalk}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {PHASE2_EXECUTION_DETAILS.versionASteps.map((s) => (
              <div key={s.code} className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-3 text-xs space-y-1">
                <div className="font-mono-tabular font-semibold text-sky-400">{s.code}</div>
                <div className="font-semibold text-slate-100">{s.title}</div>
                <p className="text-slate-400 leading-relaxed">{s.spec}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-sky-300">Version B Pacing &amp; 4.5 Three Real-Life Mission Domains</div>
            <p className="text-slate-300 leading-relaxed">{PHASE2_EXECUTION_DETAILS.versionBRules}</p>
            <div className="grid gap-2 sm:grid-cols-3 pt-1">
              {PHASE2_EXECUTION_DETAILS.missions.map((m) => (
                <div key={m.name} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5">
                  <div className="font-semibold text-emerald-300">{m.name}</div>
                  <p className="text-slate-400 mt-0.5">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Walkthrough */}
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-2">
            <h4 className="text-sm font-semibold text-amber-300">
              Complete Worked Walkthrough: Safe Corporate Job A vs. Uncertain Startup B
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              1. Peak Anchor (Heat cooled via Closet to 4/10) → 2. Human Needs (Safety vs. Growth; Sequential Necessity locks Growth) → 3. Idea Web (10+ paths: Take Startup B · Stay at Job A + build side lab · Negotiate 6-mo B advisory split) → 4. SWOT (Runway &amp; equity upside vs. cash cushion) → 5. Lateral Leap (+3m / +1y / +3y somatic expansion on B vs stagnation on A) → 6. Critical Cut (Zero 5-year regret testing B now) → 7. Six Hats Audit (Black risk cushioned by 9-mo runway; Green converts jump into milestone contract) → 8. Bloom Reality ("Message Startup B founder at 2:00 PM today for compensation structure details").
            </p>
          </div>

          <DecisionChainAndGlyphRunner
            modality={modality}
            soundEnabled={soundEnabled}
            onSaveQuickDecision={onSaveQuickDecision}
          />

          <SectionHeading
            kicker="4A.4 Support Labs"
            title="Emotional Control & Working Memory Support"
            subtitle="Bilateral Writing (1–20 / A–T), H2.1 Number Grouping, H2.2 Dual N-Back, H5.6 Story Sprint, Perspective Carousel, Dice Oracle & Mental Incineration Closet."
          />

          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            {PHASE2_EXECUTION_DETAILS.supportLabs.map((lab) => (
              <div key={lab.title} className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3.5 space-y-1">
                <div className="font-semibold text-sky-300">{lab.title}</div>
                <p className="text-slate-300 leading-relaxed">{lab.desc}</p>
              </div>
            ))}
          </div>

          <Suspense fallback={inlineDrillFallback}>
            <DualNBackTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <PhaseRitualAndSupportRunner modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <PhaseExitGateInline
            phaseId="phase-2"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />

          {/* Ch. 4B Month 12 Buffer */}
          <PhaseHeaderCard
            phase={phaseById('buffer-12')}
            lens={lens}
            gateDone={gateCounts('buffer-12').done}
            gateTotal={gateCounts('buffer-12').total}
          />
          <PhaseExitGateInline
            phaseId="buffer-12"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 2B: PHASE 3 — LEARNING SYSTEMS (MONTHS 13–18)                   */}
      {/* ==================================================================== */}
      {chapterId === 'part-2b-phase-3' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-3')}
            lens={lens}
            gateDone={gateCounts('phase-3').done}
            gateTotal={gateCounts('phase-3').total}
          />

          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
            <div className="font-semibold text-sky-300">
              How Phase 1 &amp; Phase 2 Hardware Directly Powers Phase 3
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {PHASE3_EXTENDED.hardwareMapping.map((m) => (
                <div key={m.p12} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                  <div className="font-semibold text-emerald-300">{m.p12}</div>
                  <p className="text-slate-300 leading-relaxed">{m.powers}</p>
                </div>
              ))}
            </div>
          </div>

          <SectionHeading
            kicker="Normalized Skills 12–16 & 5.4 Compound Loop"
            title="The Compound Learning Loop"
            subtitle="Replace passive highlighting (~20% retention) with H3.1 Active Recall → H3.2 Feynman → Mental Models → H3.3 Living Knowledge Maps → H3.4 Speed Reading."
          />

          <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3.5 font-mono-tabular text-xs text-emerald-300 overflow-x-auto">
            {PHASE3_EXTENDED.loopDiagram}
            <div className="mt-1.5 text-[11px] font-sans text-slate-400">
              Mandatory H-Labs: {PHASE3_EXTENDED.mandatoryIntegrations}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 text-xs">
            {[
              {
                title: 'Skill 12 · Active Recall Chains (H3.1)',
                body: 'Convert headings into 5–10 closed-book questions before reading notes. Grade ✓ (nailed), ~ (partial), ✗ (missed). Immediately run H1.1 WRAP on every ~ and ✗ item, then re-test closed-book right away. Retest 1 week later.',
              },
              {
                title: 'Skill 13 · Feynman Learning Loops (H3.2)',
                body: 'Explain the mechanism aloud to an imagined curious 10-year-old in <3 minutes with zero notes or jargon. Every hesitation ("uh...") marks a gap—repair only that exact paragraph (max 5m) and repeat (max 3 cycles).',
              },
              {
                title: 'Skill 14 · Mental Models (4 Archetypes · 50–100 Schemas)',
                body: `${PHASE3_EXTENDED.sixStepModelBuild} Archetypes: ${PHASE3_EXTENDED.archetypes.map((a) => `${a.name} (${a.ex})`).join(' · ')}.`,
              },
              {
                title: 'Skill 15 · Living Knowledge Maps (H3.3)',
                body: 'Build one growing 2D spatial node-and-link map per subject. Label every arrow ("causes", "inhibits", "requires"), mark core hubs (★) and weak links (?), and review inside Palace & Maps studio.',
              },
              {
                title: 'Skill 16 · Full Speed Reading + Inner Symphony (H3.4)',
                body: 'Prime 3 minutes holding an Inner Symphony tone/melody in the phonological loop to silence throat subvocalization, then glide eyes across 3–4 word phrase fixations at 300+ WPM (7/10+ comprehension).',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
                <h4 className="text-sm font-semibold text-emerald-300">{card.title}</h4>
                <p className="text-slate-300 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          <Suspense fallback={inlineDrillFallback}>
            <StudyLoopRunner
              modality={modality}
              soundEnabled={soundEnabled}
              onLogDrill={onLogDrill}
              onSaveStudySession={onSaveStudySession}
            />
            <SpeedReadingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <FocusBlockTimer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          {/* H3.5 Spaced Flashcard Loop & H3.6 Interleaved Practice */}
          <SectionHeading
            kicker="Phase 3 Retrieval & Discrimination Upgrades"
            title="H3.5 Handwritten Flashcard Loop & H3.6 Interleaved Practice"
            subtitle="Track multi-week Day 1/2/4/7/14 forgetting curves via handwritten blind recall, and mix unlabeled problem types with a 2-item cap."
          />
          <Suspense fallback={inlineDrillFallback}>
            <SpacedFlashcardLab
              modality={modality}
              soundEnabled={soundEnabled}
              onLogDrill={onLogDrill}
              cards={state.flashcards}
              onAddCard={onAddFlashcard}
              onReviewCard={onReviewFlashcard}
              onDeleteCard={onDeleteFlashcard}
            />
            <InterleavedPracticeLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <WakefulRestTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-amber-300">5.6 Phase 3 Diagnostic Troubleshooting</div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {PHASE3_EXTENDED.troubleshooting.map((t) => (
                <div key={t.issue} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
                  <div className="font-semibold text-slate-100">{t.issue}</div>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">{t.fix}</p>
                </div>
              ))}
            </div>
          </div>

          <PhaseExitGateInline
            phaseId="phase-3"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 3A: PHASE 4 — GLYPH COMPRESSION (MONTHS 19–22)                  */}
      {/* ==================================================================== */}
      {chapterId === 'part-3a-phase-4' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-4')}
            lens={lens}
            gateDone={gateCounts('phase-4').done}
            gateTotal={gateCounts('phase-4').total}
          />

          <SectionHeading
            kicker="6.2–6.3 Visual Compression Pipeline & Synergies"
            title="The Four Decision Glyphs: SPARK → WEB → PRISM → BLOOM"
            subtitle="Each glyph operates like an instant app icon firing 2–3 steps of the Phase 2 chain simultaneously via striatal reflexes."
          />

          <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3.5 font-mono-tabular text-xs text-amber-300 overflow-x-auto">
            {PHASE4_EXTENDED.pipelineDiagram}
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            {PHASE4_EXTENDED.synergies.map((syn) => (
              <div key={syn.region} className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 space-y-1">
                <div className="font-semibold text-sky-300">{syn.region}</div>
                <p className="text-slate-400 leading-relaxed">{syn.role}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                key: 'SPARK' as const,
                timing: 'Steps 1–3 · ~5–8s',
                spec: 'Glowing lightning spark hitting calm water + 5 glowing colored need-dots + 3+ green option rays shooting outward.',
                phrase: '"State + Needs + Options"',
              },
              {
                key: 'WEB' as const,
                timing: 'Steps 4–5 · ~5–8s',
                spec: '2×2 crystal SWOT grid pulsing in depth + 3 radiating future trajectory lines showing 3-mo / 1-yr / 3-yr compound consequences.',
                phrase: '"Pros/Cons Grid + Future Paths"',
              },
              {
                key: 'PRISM' as const,
                timing: 'Step 6 · ~4–5s',
                spec: 'Suspended crystal prism blocking regret-heavy choices cleanly so only 1 bright winning beam passes straight into the chest.',
                phrase: '"Cut to One Winner"',
              },
              {
                key: 'BLOOM' as const,
                timing: 'Steps 7–8 · ~6–9s',
                spec: '6-petal Six-Hats flower spinning to completion as 1 golden petal lands onto your exact clock face + immediate <5m real trace.',
                phrase: '"6-Angle Check + Lock & Act"',
              },
            ].map((g) => {
              const gv = GLYPH_VISUALS[g.key];
              const pal = DOMAIN_PALETTES[gv.color];
              return (
                <div key={g.key} className={`rounded-lg border ${pal.border} ${pal.surface} p-4 space-y-1.5`}>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`text-sm font-semibold inline-flex items-center gap-1.5 ${pal.text}`}>
                      <span aria-hidden="true">{gv.emoji}</span>
                      <span>{g.key} ({g.timing})</span>
                    </h4>
                    <DeepDiveButton id={`glyph-${g.key}`} compact label="Why it works" />
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    <DeepDiveText text={g.spec} />
                  </p>
                  <p className="text-xs font-mono-tabular text-slate-300">Anchor: {g.phrase}</p>
                </div>
              );
            })}
          </div>

          {/* 6.4 4-Stage Glyph Installation Ladder */}
          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-emerald-300">6.4 The 4-Stage Glyph Installation Ladder (Months 19–22)</div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {PHASE4_EXTENDED.installationLadder.map((st) => (
                <div key={st.month} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                  <div className="font-semibold text-slate-100">{st.month}</div>
                  <p className="text-slate-400 leading-relaxed">{st.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <DecisionChainAndGlyphRunner
            modality={modality}
            soundEnabled={soundEnabled}
            onSaveQuickDecision={onSaveQuickDecision}
          />

          <SectionHeading
            kicker="6.5 Executive Load Labs & Analyst's Toolkit"
            title="H5.1 Tower of Hanoi Dual-Load & H5.3 / H5.5 Planning"
            subtitle="Solve 31 optimal moves while holding a 5-item verbal recall list in working memory, and clear H5.3 schedule conflicts under 12 min."
          />

          <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[var(--bg-surface)]">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-3 py-2">Code</th>
                  <th className="px-3 py-2">Analyst Protocol</th>
                  <th className="px-3 py-2">Exit Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {PHASE4_EXTENDED.analystToolkit.map((row) => (
                  <tr key={row.code}>
                    <td className="px-3 py-2 font-mono-tabular font-semibold text-sky-400">{row.code}</td>
                    <td className="px-3 py-2 text-slate-100 font-medium">{row.name}</td>
                    <td className="px-3 py-2 text-slate-300">{row.target}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Suspense fallback={inlineDrillFallback}>
            <TowerOfHanoiTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <MockScheduleAndSequenceTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-amber-300">6.7 Phase 4 Diagnostic Troubleshooting</div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {PHASE4_EXTENDED.troubleshooting.map((t) => (
                <div key={t.issue} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
                  <div className="font-semibold text-slate-100">{t.issue}</div>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">{t.fix}</p>
                </div>
              ))}
            </div>
          </div>

          <PhaseExitGateInline
            phaseId="phase-4"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 3B: PHASE 5 — STRESS-PROOF MASTERY (MONTHS 23–26)               */}
      {/* ==================================================================== */}
      {chapterId === 'part-3b-phase-5' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-5')}
            lens={lens}
            gateDone={gateCounts('phase-5').done}
            gateTotal={gateCounts('phase-5').total}
          />

          <SectionHeading
            kicker="Normalized Skills 17–19"
            title="Dual-Task Segregation, Stress Scribe & Emotional Pressure Ladder"
          />

          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-amber-300">Skill 17 · Cognitive-Motor Dual-Tasking</h4>
              <p className="text-slate-300 leading-relaxed">
                H6.1 Walk + Backward 7s (brisk un-slowed stride), H6.2 Physical Rhythm + 12+ words/min, H5.4 Cooking Questions (4–5/5 + zero food errors), H6.3 Unpaused 10m Audio + Notes, H6.4 Ecological Errands.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-sky-300">Skill 18 · Upgraded Reverse-Inhibition</h4>
              <p className="text-slate-300 leading-relaxed">
                Execute H3.4 (100→2 by 7s or Z→A) at 1.5× speed or standing on one leg for 3 consecutive 2-minute blocks with zero errors.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-emerald-300">Skill 19 · Stress-Proof Glyphs & H4.4 Stage 4</h4>
              <p className="text-slate-300 leading-relaxed">
                Induce acute arousal (60s sprint or cold splash), cool via Mental Incineration Closet to ≤5/10, then inscribe 10 symbols (H4.4) or fire 20–30s glyphs cleanly.
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-sky-300">H6.1 4-Level Dual-Task Gait Progression</div>
              {PHASE5_EXTENDED.h61Levels.map((lvl) => (
                <p key={lvl} className="text-slate-300 leading-relaxed">{lvl}</p>
              ))}
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-amber-300">7.4 The 4-Week Emotional Pressure Ladder (≤1–2 Variance)</div>
              {PHASE5_EXTENDED.pressureLadder.map((p) => (
                <p key={p.week} className="text-slate-300 leading-relaxed">
                  <strong className="text-slate-100">{p.week}:</strong> {p.detail}
                </p>
              ))}
            </div>
          </div>

          <SemanticCallout kind="warning" title="7.5 Troubleshooting Protocol · The 3-Anchor Emergency Floor">
            When acute stress overwhelms working memory, do not force all 8 steps or abandon structure. Touch strictly three anchors: (1) <span className="font-semibold text-amber-300">⚡ SPARK</span> Main Driving Need, (2) <span className="font-semibold text-sky-300">🕸️ WEB</span> Brightest Opportunity Quadrant, (3) <span className="font-semibold text-emerald-300">🌸 BLOOM</span> Immediate &lt;24h First Action.
          </SemanticCallout>

          <div className="rounded-lg border border-rose-500/30 bg-[var(--bg-surface)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-rose-300">🛠️ 7.6 Phase 5 Diagnostic Troubleshooting</div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {PHASE5_EXTENDED.troubleshooting.map((t) => (
                <div key={t.issue} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
                  <div className="font-semibold text-amber-200">⚠️ {t.issue}</div>
                  <p className="text-slate-300 mt-0.5 leading-relaxed">{t.fix}</p>
                </div>
              ))}
            </div>
          </div>

          <Suspense fallback={inlineDrillFallback}>
            <ReverseInhibitionTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <AuditoryAndListeningLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <AppliedDualTaskLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <PhaseExitGateInline
            phaseId="phase-5"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 3C: PHASE 6 — 5-PALACE ARCHITECTURE (MONTHS 27–34)              */}
      {/* ==================================================================== */}
      {chapterId === 'part-3c-phase-6' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-6')}
            lens={lens}
            gateDone={gateCounts('phase-6').done}
            gateTotal={gateCounts('phase-6').total}
          />

          <SectionHeading
            kicker="8.2–8.5 Multi-Palace Engineering"
            title="5 Domain Palaces, Sub-Zones (24h Rule), Landscape Routes & Cross-Sweep"
            subtitle="Never build two palaces at once. Stitch all 5 palaces via impossible skybridges and portals until you can sweep P1→P5 in under 5 minutes."
          />

          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
            <div className="font-semibold text-sky-300">8.1 Phase 5 Prerequisites &amp; 8.3 5-Palace Domain Assignment</div>
            <div className="grid gap-2 sm:grid-cols-4">
              {PHASE6_EXTENDED.prerequisites.map((p) => (
                <div key={p} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5 text-slate-200">
                  {p}
                </div>
              ))}
            </div>
            <div className="overflow-x-auto rounded border border-slate-800 bg-[var(--bg-canvas)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="px-3 py-2">Palace</th>
                    <th className="px-3 py-2">Assigned Domain</th>
                    <th className="px-3 py-2">Physical Space</th>
                    <th className="px-3 py-2">Sub-Zone Capacity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PHASE6_EXTENDED.fivePalacesTable.map((r) => (
                    <tr key={r.num}>
                      <td className="px-3 py-2 font-semibold text-amber-300">{r.num}</td>
                      <td className="px-3 py-2 text-slate-100">{r.domain}</td>
                      <td className="px-3 py-2 text-slate-400">{r.space}</td>
                      <td className="px-3 py-2 text-emerald-300 font-mono-tabular">{r.capacity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-emerald-300">3-Stage 8-Week Sequential Build &amp; Sub-Zone Methods</div>
              {PHASE6_EXTENDED.threeStageBuild.map((s) => (
                <p key={s} className="text-slate-300 leading-relaxed">{s}</p>
              ))}
              <div className="border-t border-slate-800 pt-2 mt-2 text-amber-300 font-semibold">3 Sub-Zone Stacking Methods</div>
              {PHASE6_EXTENDED.subZoneMethods.map((m) => (
                <p key={m} className="text-slate-300">{m}</p>
              ))}
              <p className="text-slate-400 pt-1">{PHASE6_EXTENDED.subZoneSteps}</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-2">
              <div className="font-semibold text-sky-300">8.6 8-Month Build Roadmap (Months 26–34)</div>
              {PHASE6_EXTENDED.roadmap8Month.map((rm) => (
                <div key={rm.months} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5">
                  <div className="font-mono-tabular font-semibold text-amber-300">{rm.months}</div>
                  <p className="text-slate-300">{rm.milestone}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-emerald-300">8.4 Landscape Memory (3 Stages)</div>
              {PHASE6_EXTENDED.landscapeStages.map((s) => (
                <p key={s} className="text-slate-300 leading-relaxed">{s}</p>
              ))}
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <div className="font-semibold text-amber-300">8.5 Cross-Palace Portals &amp; P1→P5 Retrieval</div>
              {PHASE6_EXTENDED.crossPalaceSteps.map((s) => (
                <p key={s} className="text-slate-300 leading-relaxed">{s}</p>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-amber-500/35 bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
            <div>
              <div className="font-semibold text-amber-300">
                🧹 {PHASE6_EXTENDED.ghostClearingProtocol.title}
              </div>
              <p className="text-slate-300 mt-1 leading-relaxed">
                {PHASE6_EXTENDED.ghostClearingProtocol.intro}
              </p>
            </div>
            <div className="grid gap-2.5 md:grid-cols-3">
              {PHASE6_EXTENDED.ghostClearingProtocol.steps.map((s) => (
                <div
                  key={s.step}
                  className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1"
                >
                  <div className="font-semibold text-slate-100">{s.step}</div>
                  <p className="text-slate-300 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <PalaceArchitect
            palaces={state.palaces}
            onUpdateSpot={onUpdateSpot}
            onUpdatePalaceMeta={onUpdatePalaceMeta}
            initialPalaceNumber={2}
          />

          <Suspense fallback={inlineDrillFallback}>
            <CorsiGridTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <VisualDiffAndSequenceLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <MajorSystemTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-2 text-xs">
            <div className="font-semibold text-rose-300">8.8 Phase 6 Diagnostic Troubleshooting</div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {PHASE6_EXTENDED.troubleshooting.map((t) => (
                <div key={t.issue} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
                  <div className="font-semibold text-slate-100">{t.issue}</div>
                  <p className="text-slate-400 mt-0.5 leading-relaxed">{t.fix}</p>
                </div>
              ))}
            </div>
          </div>

          <PhaseExitGateInline
            phaseId="phase-6"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 4A: PHASE 7 — PATTERN LIBRARY & BRAIN SHOWER (MONTHS 35–38)     */}
      {/* ==================================================================== */}
      {chapterId === 'part-4-phase-7' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-7')}
            lens={lens}
            gateDone={gateCounts('phase-7').done}
            gateTotal={gateCounts('phase-7').total}
          />

          <SectionHeading
            kicker="Normalized Skills 20–23"
            title="H7.1 Blindspot Hunt, H7.2 850+ Pattern Library, H7.3 Brain Shower & NeuroMotor"
          />

          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-rose-300">H7.1 4-Step Blindspot Hunt &amp; H7.3 Sunday Brain Shower</h4>
              {PHASE7_8_EXTENDED.h71BlindspotSteps.map((s) => (
                <p key={s} className="text-slate-300 leading-relaxed">{s}</p>
              ))}
              <div className="border-t border-slate-800 pt-2 mt-2 font-semibold text-amber-300">5-Stage Brain Shower Timer Spec</div>
              {PHASE7_8_EXTENDED.h73BrainShowerStages.map((st) => (
                <p key={st.stage} className="text-slate-300">
                  <strong className="text-slate-100">{st.stage}:</strong> {st.detail}
                </p>
              ))}
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-sky-300">H7.2 Pattern Alchemist Workflow &amp; 9.5 NeuroMotor Lab</h4>
              {PHASE7_8_EXTENDED.h72Workflow.map((w) => (
                <p key={w} className="text-slate-300 leading-relaxed">{w}</p>
              ))}
              <p className="text-slate-300 leading-relaxed border-t border-slate-800 pt-2 mt-2">
                <strong className="text-slate-100">9.5 NeuroMotor Lab (5–10m · 3×/wk):</strong> Bear Crawl + Reverse Alphabet, Backward Walk + Category Fluency, and Bilateral Mirror Writing (1–20 / A–T simultaneously).
              </p>
            </div>
          </div>

          <Suspense fallback={inlineDrillFallback}>
            <TimedSudokuTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <CategoryFluencyTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
            <PhaseRitualAndSupportRunner modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-300">
              Ready to add to your 850+ Pattern Library or log a weekly H7.1 Blindspot Hunt?
            </div>
            <button
              type="button"
              onClick={() => onNavigateWorkspace('palaces')}
              className="rounded-md bg-rose-500/20 border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:bg-rose-500/30"
            >
              Open Pattern Library &amp; Blindspot Audit →
            </button>
          </div>

          <PhaseExitGateInline
            phaseId="phase-7"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 4B: PHASE 8 — FULL SYSTEM INTEGRATION (MONTHS 39–42+)           */}
      {/* ==================================================================== */}
      {chapterId === 'part-4-phase-8' && (
        <div className="space-y-8">
          <PhaseHeaderCard
            phase={phaseById('phase-8')}
            lens={lens}
            gateDone={gateCounts('phase-8').done}
            gateTotal={gateCounts('phase-8').total}
          />

          <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-5 space-y-2">
            <h4 className="text-sm font-semibold text-emerald-300">
              10.2 The Anti-Pruning Vow (Use It or Lose It)
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Your brain ruthlessly optimizes metabolic energy. Even heavily myelinated neural highways will gradually undergo activity-dependent synaptic pruning if abandoned for 6–12 months. The 15–20 minute H8.3 Daily Minimum Anchor sends a continuous trophic signal across all 8 circuits: "Keep every upgrade alive."
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-sky-300">H8.1 Full Stack Gauntlet</h4>
              <p className="text-slate-300 leading-relaxed">
                Unfamiliar high-stakes crisis → Closet (≤5/10) + 60m Focus → Speed Read + WRAP → Knowledge Map + &lt;3m Feynman → 850-Pattern match + 20–30s Glyphs → 5-Palace H4.4 storage.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-amber-300">H8.2 Teach a Novice</h4>
              <p className="text-slate-300 leading-relaxed">
                Mentor one friend/colleague through Phase 1 hardware (Speed, Chunking, Bathroom Palace, Recording) and Phase 2 P-H-I-S-L-C-S-B, diagnosing their stumbles live.
              </p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
              <h4 className="text-sm font-semibold text-emerald-300">H8.3 15–20m Daily Anchor</h4>
              <p className="text-slate-300 leading-relaxed">
                4×5-min daily blocks (Hardware &amp; Space · Executive Glyphs · Learning Loop · Rotating Support) + 3×/wk 10-min H6.1 Commute Walk. Optional Hero Mode on weekends.
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
            <div className="font-semibold text-emerald-300">H8.3 Lifelong Daily Anchor Breakdown (Mon–Fri + Commute/Hero Mode)</div>
            <div className="overflow-x-auto rounded border border-slate-800 bg-[var(--bg-canvas)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="px-3 py-2">Block</th>
                    <th className="px-3 py-2">Primary Target</th>
                    <th className="px-3 py-2">Daily Tasks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PHASE7_8_EXTENDED.h83BlocksTable.map((b) => (
                    <tr key={b.block}>
                      <td className="px-3 py-2 font-mono-tabular font-semibold text-sky-400">{b.block}</td>
                      <td className="px-3 py-2 text-slate-100">{b.focus}</td>
                      <td className="px-3 py-2 text-slate-300">{b.tasks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-400">{PHASE7_8_EXTENDED.heroMode}</p>
          </div>

          <div className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
            <div className="font-semibold text-sky-300">
              10.3 Final 42-Month Benchmark Snapshot &amp; Verification Checklists
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                <div className="font-semibold text-amber-300">H8.1 Full Stack Challenge Protocol</div>
                <p className="text-slate-300 leading-relaxed">
                  Take one high-stakes unfamiliar real problem and verify: (1) Closet cools arousal ≤5/10; (2) 60m single-task Focus Block holds zero unplanned tabs; (3) Speed Read + H1.4 WRAP captures core mechanism; (4) &lt;3m Feynman passes jargon-free; (5) 20–30s Glyphs + Pattern Library yield an external commitment; (6) Key rules lock into Palace 5 via H4.4 Inner Scribe.
                </p>
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                <div className="font-semibold text-emerald-300">H8.2 Teach a Novice &amp; 42-Month Standard</div>
                <p className="text-slate-300 leading-relaxed">
                  Teach Speed Thinking (dropping "and" at 100), 3–4 Chunking, Bathroom Palace SASEB placement, and the 8-Step Chain to another person while diagnosing live stumbles. Final Baseline: 1–250 in ~40s · 9–12d chunks · ≥90% Recording · 150–250+ P1–P5 items &lt;5m · 850+ Patterns · 20–30s Glyphs under load.
                </p>
              </div>
            </div>
          </div>

          <Suspense fallback={inlineDrillFallback}>
            <PhaseRitualAndSupportRunner modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
          </Suspense>

          <PhaseExitGateInline
            phaseId="phase-8"
            lens={lens}
            verifiedGates={state.verifiedGates}
            explorerMode={state.profile.explorerMode}
            onToggleGate={onToggleGate}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 5: MASTER H-LAB REFERENCE LIBRARY (H1–H8)                       */}
      {/* ==================================================================== */}
      {chapterId === 'part-5-hlabs' && (
        <div className="space-y-6">
          {isFoolMode && (
            <div className="space-y-2.5">
              <ThompsonReassuranceBanner
                headline="39 small sandboxes—pick one calm tool at a time."
                body="You never run all of these at once. Each protocol solves one ordinary everyday headache, keeps its exact score target intact, and tucks the brain wiring neatly inside Science note buttons."
                compact
              />
              <OneRuleAnchor compact />
            </div>
          )}
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={hQuery}
                onChange={(e) => setHQuery(e.target.value)}
                placeholder="Search H1.1–H8.3 protocols, mechanisms, or skills..."
                className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] pl-8 pr-3 py-1.5 text-xs text-slate-100"
              />
            </div>
            <select
              value={hDomainFilter}
              onChange={(e) => setHDomainFilter(e.target.value)}
              className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-200"
            >
              <option value="ALL">All Domains (H1–H8)</option>
              <option value="H1">H1 · Encoding & Memory</option>
              <option value="H2">H2 · Attention & Inhibition</option>
              <option value="H3">H3 · Working Memory & Speed</option>
              <option value="H4">H4 · Visuospatial & Palace</option>
              <option value="H5">H5 · Executive Planning</option>
              <option value="H6">H6 · Dual-Task & Stress</option>
              <option value="H7">H7 · Retrieval & Patterns</option>
              <option value="H8">H8 · System Integration</option>
            </select>
            <select
              value={hTierFilter}
              onChange={(e) => setHTierFilter(e.target.value)}
              className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-200"
            >
              <option value="ALL">All Tiers</option>
              <option value="Essential">Essential</option>
              <option value="High Value">High Value</option>
              <option value="Supporting">Supporting</option>
            </select>
          </div>

          <div className="space-y-4">
            {filteredHLabs.map((lab) => {
              const domainMap: Record<string, { emoji: string; color: 'sky' | 'emerald' | 'amber' | 'violet' | 'rose' }> = {
                H1: { emoji: '🧠', color: 'emerald' },
                H2: { emoji: '🎯', color: 'amber' },
                H3: { emoji: '🔢', color: 'sky' },
                H4: { emoji: '🏰', color: 'violet' },
                H5: { emoji: '♟️', color: 'sky' },
                H6: { emoji: '🔥', color: 'rose' },
                H7: { emoji: '🧩', color: 'violet' },
                H8: { emoji: '🌊', color: 'emerald' },
              };
              const drillTargetMap: Record<string, { domainId: string; drillId: string }> = {
                wrap: { domainId: 'h1', drillId: 'wrap' },
                cards: { domainId: 'h1', drillId: 'cards' },
                wakefulrest: { domainId: 'h1', drillId: 'wakefulrest' },
                namesfaces: { domainId: 'h1', drillId: 'namesfaces' },
                auditory: { domainId: 'h2h3', drillId: 'auditory' },
                'dual-nback': { domainId: 'h2h3', drillId: 'nback' },
                'focus-block': { domainId: 'h2h3', drillId: 'focus' },
                'mental-chains': { domainId: 'h2h3', drillId: 'wm' },
                'reverse-inhibition': { domainId: 'h2h3', drillId: 'reverse' },
                spacedcards: { domainId: 'h2h3', drillId: 'spacedcards' },
                interleaved: { domainId: 'h2h3', drillId: 'interleaved' },
                'corsi-grid': { domainId: 'h4', drillId: 'corsi' },
                visualdiff: { domainId: 'h4', drillId: 'visualdiff' },
                drawscribe: { domainId: 'h4', drillId: 'drawscribe' },
                majorsystem: { domainId: 'h4', drillId: 'majorsystem' },
                'tower-of-hanoi': { domainId: 'h5h6', drillId: 'hanoi' },
                schedule: { domainId: 'h5h6', drillId: 'schedule' },
                dualtask: { domainId: 'h5h6', drillId: 'dualtask' },
                sudoku: { domainId: 'h7h8', drillId: 'sudoku' },
                'category-fluency': { domainId: 'h7h8', drillId: 'fluency' },
                rituals: { domainId: 'h7h8', drillId: 'rituals' },
              };
              const drillLink = lab.interactiveDrillId ? drillTargetMap[lab.interactiveDrillId] : undefined;
              const dMeta = domainMap[lab.domain] || { emoji: '🧪', color: 'sky' as const };
              const pal = DOMAIN_PALETTES[dMeta.color];
              return (
              <div
                key={lab.code}
                className={`rounded-lg border ${pal.border} bg-[var(--bg-surface)] p-5 space-y-3`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span aria-hidden="true">{dMeta.emoji}</span>
                      <span className={`font-mono-tabular font-bold ${pal.text}`}>{lab.code}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-300">{lab.domainName}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-amber-300 font-medium">{lab.tier}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-400">{lab.phaseTags.join(', ')}</span>
                    </div>
                    <h4 className="text-base font-semibold text-slate-100 mt-1">{lab.title}</h4>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {drillLink && (
                      <DeepDiveButton id={`drill-${drillLink.drillId}`} compact label="Why it works" />
                    )}
                    {drillLink && onLaunchDrill && (
                      <button
                        type="button"
                        onClick={() => onLaunchDrill(drillLink.domainId, drillLink.drillId)}
                        className="rounded border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                      >
                        Launch Live Drill →
                      </button>
                    )}
                  </div>
                </div>

                {isFoolMode && FOOL_HLAB_GUIDES[lab.code] ? (
                  <FoolWhyAndReuseStrip
                    whyHeadache={FOOL_HLAB_GUIDES[lab.code].whyHeadache}
                    reusesWin={FOOL_HLAB_GUIDES[lab.code].reusesWin}
                    plainSummary={FOOL_HLAB_GUIDES[lab.code].plainSummary}
                    compact
                  />
                ) : (
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-200">
                      {lens === 'crew' ? 'Brain Crew Analogy: ' : 'Neural Mechanism: '}
                    </span>
                    <DeepDiveText text={lens === 'crew' ? lab.crewAnalogy : lab.neuroMechanism} />
                  </p>
                )}

                <div className="text-xs text-slate-400">
                  <span className="font-semibold text-slate-300">Setup: </span>
                  {lab.setup}
                </div>

                <ol className="space-y-1 text-xs text-slate-300 list-decimal list-inside">
                  {lab.steps.map((st, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {st}
                    </li>
                  ))}
                </ol>

                <div className="grid gap-2 sm:grid-cols-2 text-xs pt-1">
                  <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5">
                    <span className="font-semibold text-emerald-300">Targets & Exit Gate: </span>
                    <span className="text-slate-300">
                      <DeepDiveText text={lab.targetsAndGate} />
                    </span>
                  </div>
                  <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5">
                    <span className="font-semibold text-sky-300">Real-World Transfer: </span>
                    <span className="text-slate-300">
                      <DeepDiveText text={lab.realWorldTransfer} />
                    </span>
                  </div>
                </div>

                {isFoolMode && (
                  <ScienceNotesDrawer
                    key={`hlab-sci-${lab.code}`}
                    leadIn="The brain science behind this protocol."
                    defaultOpen={false}
                  >
                    <p className="text-slate-300 leading-relaxed">
                      <span className="font-semibold text-violet-300">Neural Mechanism: </span>
                      <DeepDiveText text={lab.neuroMechanism} />
                    </p>
                    <p className="text-slate-400 leading-relaxed">
                      <span className="font-semibold text-amber-300">Brain Crew Picture: </span>
                      {lab.crewAnalogy}
                    </p>
                  </ScienceNotesDrawer>
                )}

                <QuickHLabLogger
                  protocolCode={lab.code}
                  protocolTitle={lab.title}
                  modality={modality}
                  onLogDrill={onLogDrill}
                />
              </div>
              );
            })}
          </div>

          <div className="rounded-lg border border-violet-500/35 bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div>
              <div className="font-semibold text-violet-200">
                Looking for Specialized Academic Tools (Cornell Notes, Keyword Method, Formula Symbol Lexicon, Binary, Number Pegs)?
              </div>
              <p className="text-slate-400 mt-0.5">
                Per System Rule 2, those 9 tools live in optional Appendix A &amp; the Student/Academic Plug-In Schedule.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectChapter('part-6-appendix')}
              className="rounded-md border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 font-semibold text-violet-200 hover:bg-violet-500/25 whitespace-nowrap"
            >
              Open Appendix A →
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 6: NEURO-APPENDIX, MATRIX, GLOSSARY, FAQ & MANIFESTO            */}
      {/* ==================================================================== */}
      {chapterId === 'part-6-appendix' && (
        <div className="space-y-8">
          <SectionHeading
            kicker={isFoolMode ? 'Chapter 11 · Science Notes' : 'Chapter 11 · Microcircuit Neurobiology'}
            title={isFoolMode ? 'How the Brain Wiring Works (Read Only When Curious)' : 'Synaptic Mechanics Inside the COS'}
          />

          {isFoolMode ? (
            <div className="space-y-3">
              <ThompsonReassuranceBanner
                headline="You do not need any of these long names to build every habit."
                body={FOOL_MODE_CORE.appendixIntro}
                compact
              />
              <ScienceNotesDrawer
                key="part6-microcircuit-notes"
                title="Science notes (11.1–11.6)"
                leadIn="Receptors, brain waves, and microcircuit mechanics."
                defaultOpen={false}
              >
                <div className="grid gap-3 md:grid-cols-2 text-xs">
                  {[
                    {
                      title: '11.1 NMDA Receptor Kinetics & Persistent Working Memory',
                      plain: 'Plain English: Sticky memory hinges that keep two thoughts connected for a few extra seconds.',
                      body: 'Slow-decay GluN2B-containing NMDA channels sustain reverberatory firing across Layer III pyramidal microcircuits in dlPFC without continuous sensory input—the cellular engine holding 3-Back Dual N-Back and Chunking slots.',
                    },
                    {
                      title: '11.2 PV / SST Interneurons & Cognitive Disinhibition',
                      plain: 'Plain English: Quiet bouncers that keep noise down for focus, then step aside briefly so you can swap viewpoints.',
                      body: 'Parvalbumin (PV) basket cells clamp cortical noise for razor-sharp focus, while Somatostatin (SST) Martinotti interneurons transiently inhibit PV cells so Perspective Carousel and Dice Oracle can shift mental frames.',
                    },
                    {
                      title: '11.3 Basal Ganglia D1/D2 STDP Reflex Routing',
                      plain: 'Plain English: Your brain’s green-light/red-light autopilot switch for practiced moves and braking habits.',
                      body: 'Dopamine reinforces direct D1 "Go" action streams (SPARK → BLOOM execution) while indirect D2 "No-Go" paths suppress knee-jerk forward counting during H3.4 Reverse-Inhibition.',
                    },
                    {
                      title: '11.4 Trisynaptic Loop & SWS Ripples',
                      plain: 'Plain English: Your overnight filing clerk replaying today’s lessons gently while you sleep.',
                      body: 'Entorhinal Cortex → Dentate Gyrus (pattern separation) → CA3 (auto-associative completion) → CA1. During Slow-Wave Sleep, 140–200Hz ripples phase-lock with 12–16Hz thalamocortical spindles and slow oscillations.',
                    },
                    {
                      title: '11.5 vmPFC → Amygdala ITC Top-Down Gating',
                      plain: 'Plain English: Putting an exact honest word on a feeling pulls the calm front-of-brain brake pedal.',
                      body: 'Exact affect labeling ("Ashamed", never "kinda bad") recruits ventromedial PFC to fire intercalated GABAergic amygdala neurons, suppressing catecholamine overload above 5/10 heat.',
                    },
                    {
                      title: '11.6 6-Region Integrated Encoding (Lock Wall)',
                      plain: 'Plain English: Writing one real next step wakes up words, pictures, feeling, and action together so it sticks.',
                      body: 'Forge Tower Station 7 engages Hippocampus + vmPFC + Motor Cortex + Broca’s Area + Basal Ganglia + Insula together through integrated multi-channel encoding (think of ~200ms as an optional analogy, not a literal stopwatch) so external action outlasts late-night doubt.',
                    },
                  ].map((item) => (
                    <div key={item.title} className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
                      <h4 className="text-sm font-semibold text-sky-300">{item.title}</h4>
                      <p className="text-emerald-300 text-[11px] font-medium">{item.plain}</p>
                      <p className="text-slate-300 leading-relaxed">{item.body}</p>
                    </div>
                  ))}
                </div>
              </ScienceNotesDrawer>
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2 text-xs">
              {[
                {
                  title: '11.1 NMDA Receptor Kinetics & Persistent Working Memory',
                  body: 'Slow-decay GluN2B-containing NMDA channels sustain reverberatory firing across Layer III pyramidal microcircuits in dlPFC without continuous sensory input—the cellular engine holding 3-Back Dual N-Back and Chunking slots.',
                },
                {
                  title: '11.2 PV / SST Interneurons & Cognitive Disinhibition',
                  body: 'Parvalbumin (PV) basket cells clamp cortical noise for razor-sharp focus, while Somatostatin (SST) Martinotti interneurons transiently inhibit PV cells so Perspective Carousel and Dice Oracle can shift mental frames.',
                },
                {
                  title: '11.3 Basal Ganglia D1/D2 STDP Reflex Routing',
                  body: 'Dopamine reinforces direct D1 "Go" action streams (SPARK → BLOOM execution) while indirect D2 "No-Go" paths suppress knee-jerk forward counting during H3.4 Reverse-Inhibition.',
                },
                {
                  title: '11.4 Trisynaptic Loop & SWS Ripples',
                  body: 'Entorhinal Cortex → Dentate Gyrus (pattern separation) → CA3 (auto-associative completion) → CA1. During Slow-Wave Sleep, 140–200Hz ripples phase-lock with 12–16Hz thalamocortical spindles and slow oscillations.',
                },
                {
                  title: '11.5 vmPFC → Amygdala ITC Top-Down Gating',
                  body: 'Exact affect labeling ("Ashamed", never "kinda bad") recruits ventromedial PFC to fire intercalated GABAergic amygdala neurons, suppressing catecholamine overload above 5/10 heat.',
                },
                {
                  title: '11.6 6-Region Integrated Encoding (Lock Wall)',
                  body: 'Forge Tower Station 7 engages Hippocampus + vmPFC + Motor Cortex + Broca’s Area + Basal Ganglia + Insula together through integrated multi-channel encoding (think of ~200ms as an optional analogy, not a literal stopwatch) so external action outlasts late-night doubt.',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5">
                  <h4 className="text-sm font-semibold text-sky-300">{item.title}</h4>
                  <p className="text-slate-300 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          )}

          {/* Searchable Master Diagnostic Matrix */}
          <SectionHeading
            kicker="Master Diagnostic Matrix"
            title="16 Failure Signatures & Root-Cause Fixes"
          />
          <div className="space-y-3">
            <div className="relative max-w-md">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={matrixSearch}
                onChange={(e) => setMatrixSearch(e.target.value)}
                placeholder="Search symptom (e.g., 100-wall, teleporting, fade, hijack)..."
                className="w-full rounded-md border border-slate-700 bg-[var(--bg-surface)] pl-8 pr-3 py-1.5 text-xs text-slate-100"
              />
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[var(--bg-surface)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                  <tr>
                    <th className="px-3.5 py-2.5">Observable Symptom</th>
                    <th className="px-3.5 py-2.5">Neurobiological Bottleneck</th>
                    <th className="px-3.5 py-2.5">Exact Remediation</th>
                    <th className="px-3.5 py-2.5">Drill / Why</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {filteredMatrix.map((row) => {
                    const diagLinkMap: Record<string, { domainId: string; drillId: string; deepDiveId: string }> = {
                      'speed-thinking': { domainId: 'core', drillId: 'speed', deepDiveId: 'drill-speed' },
                      chunking: { domainId: 'core', drillId: 'chunking', deepDiveId: 'drill-chunking' },
                      recording: { domainId: 'core', drillId: 'recording', deepDiveId: 'drill-recording' },
                      closet: { domainId: 'core', drillId: 'viz', deepDiveId: 'mental-incineration-closet' },
                      'glyph-pipeline': { domainId: 'core', drillId: 'decision', deepDiveId: 'drill-decision' },
                    };
                    const linkInfo = row.linkedDrillId ? diagLinkMap[row.linkedDrillId] : undefined;
                    return (
                      <tr key={row.id}>
                        <td className="px-3.5 py-2.5 font-semibold text-rose-300 align-top">{row.symptom}</td>
                        <td className="px-3.5 py-2.5 text-slate-400 align-top">
                          <DeepDiveText text={row.bottleneck} />
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-200 leading-relaxed align-top">
                          <DeepDiveText text={row.remediation} />
                        </td>
                        <td className="px-3.5 py-2.5 align-top whitespace-nowrap">
                          {linkInfo ? (
                            <div className="flex flex-col gap-1.5 items-start">
                              <DeepDiveButton id={linkInfo.deepDiveId} compact label="Why" />
                              {onLaunchDrill && (
                                <button
                                  type="button"
                                  onClick={() => onLaunchDrill(linkInfo.domainId, linkInfo.drillId)}
                                  className="rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                                >
                                  Open Drill →
                                </button>
                              )}
                            </div>
                          ) : (
                            <span className="text-slate-600">—</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Glossary */}
          <SectionHeading
            kicker="System Lexicon"
            title={`COS Glossary (${GLOSSARY_TERMS.length} Core Terms)`}
          />
          <div className="space-y-3">
            <div className="relative max-w-md">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                placeholder="Filter glossary terms..."
                className="w-full rounded-md border border-slate-700 bg-[var(--bg-surface)] pl-8 pr-3 py-1.5 text-xs text-slate-100"
              />
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {filteredGlossary.map((g) => {
                const glossaryDeepMap: Record<string, string> = {
                  Amygdala: 'amygdala',
                  'Basal Ganglia': 'basal-ganglia',
                  'BDNF (Brain-Derived Neurotrophic Factor)': 'rule-sleep',
                  'Brain Shower (H7.3)': 'brain-shower',
                  Cerebellum: 'cerebellum',
                  Chunking: 'chunking',
                  'Cognitive Operating System (COS)': 'phase-1',
                  'Corpus Callosum': 'corpus-callosum',
                  'Dual-Modality Training': 'dual-modality',
                  'Exit Gate': 'rule-gates',
                  'Feynman Learning Loop (H3.2)': 'feynman',
                  'Flame Seed': 'flame-seed',
                  'Forge Tower v2.1': 'forge-station-0',
                  'Glyph (SPARK, WEB, PRISM, BLOOM)': 'glyph-SPARK',
                  Hippocampus: 'hippocampus',
                  'Inner Scribe (H4.4)': 'inner-scribe',
                  'Inner Symphony': 'inner-symphony',
                  'Knowledge Map (H3.3)': 'knowledge-map',
                  'Landscape Memory': 'phase-6',
                  'Memory Palace (Method of Loci)': 'palace-5-system',
                  'Mental Incineration Closet': 'mental-incineration-closet',
                  Myelination: 'myelination',
                  'N-Back Task (H2.2)': 'drill-nback',
                  'Pattern Library (H7.2)': 'pattern-catalog',
                  Proceduralization: 'basal-ganglia',
                  Recording: 'recording',
                  'Spirit Zone Bubble': 'spirit-zone',
                  'Sub-Zones': 'sub-zones',
                  'Tiny Brain Scorecard': 'boss-test',
                  'Interleaved Practice (H3.6)': 'drill-interleaved',
                  'Major System (H4.5)': 'drill-majorsystem',
                  'Wakeful Rest (H1.7)': 'drill-wakefulrest',
                  'WRAP Encoding (H1.1)': 'wrap',
                };
                const ddId = glossaryDeepMap[g.term];
                return (
                  <div key={g.term} className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-3.5 text-xs space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-semibold text-sky-300">{g.term}</div>
                      {ddId && <DeepDiveButton id={ddId} compact label="Steps" />}
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      <DeepDiveText
                        text={
                          isFoolMode
                            ? g.crewNote
                            : lens === 'crew'
                              ? g.crewNote
                              : g.definition
                        }
                      />
                    </p>
                    {isFoolMode ? (
                      <ScienceNotesDrawer
                        key={`gloss-sci-${g.term}`}
                        title="Science note"
                        leadIn=""
                        defaultOpen={false}
                      >
                        <p className="text-[11px] text-slate-300 leading-relaxed">{g.definition}</p>
                      </ScienceNotesDrawer>
                    ) : (
                      <p className="text-[11px] text-slate-500">
                        {lens === 'crew' ? `Neuro: ${g.definition}` : `Brain Crew: ${g.crewNote}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* FAQ & Manifesto */}
          <SectionHeading kicker="FAQ & Manifesto" title="Frequently Asked Questions & Concluding Oath" />
          <div className="space-y-2.5">
            {FAQ_ITEMS.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-slate-800 bg-[var(--bg-surface)] p-4 space-y-1.5 text-xs">
                <div className="font-semibold text-slate-100">{faq.question}</div>
                <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-5 space-y-3 text-xs">
            <div className="font-semibold text-amber-300">
              11.7 Diagnostic Emotion Rule · Nameable Signal vs. Pre-Conscious Clouding
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {PART_6_EXTENDED.diagnosticEmotionRule.map((r) => (
                <div key={r.state} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                  <div className="font-semibold text-slate-100">{r.state}</div>
                  <p className="text-slate-300 leading-relaxed">{r.action}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-sky-500/30 bg-sky-950/20 p-5 space-y-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
            <div className="flex items-center gap-2 font-semibold text-sky-300">
              <Sparkles className="h-4 w-4" />
              Concluding Manifesto · The 42-Month Standard
            </div>
            <div className="grid gap-3 md:grid-cols-3 text-xs">
              {PART_6_EXTENDED.manifestoSections.map((sec) => (
                <div key={sec.heading} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3.5 space-y-1.5">
                  <div className="font-semibold text-sky-300">{sec.heading}</div>
                  <p className="text-slate-300 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Appendix A — Optional Specialized & Academic Encoding Toolkit + Schedule */}
          <SectionHeading
            kicker="Appendix A · Optional Academic Plug-In (System Rule 2)"
            title="Specialized & Academic Encoding Toolkit & Plug-In Schedule"
            subtitle="Keep your 42-month Core COS lean by default, or enable Academic Mode anytime to unlock Cornell Notes, Elaborative Interrogation, Keyword Method, Number Pegs, Binary Systems, Formula & Equation Symbol Lexicon, and the Mon–Fri Schedule."
          />

          {academicMode ? (
            <Suspense fallback={inlineDrillFallback}>
              <AcademicToolkitPanel
                academicMode={academicMode}
                onToggleAcademicMode={() => onToggleAcademicMode?.()}
                cornellNotes={state.cornellNotes}
                onAddCornellNote={onAddCornellNote}
                onDeleteCornellNote={onDeleteCornellNote}
                onAddFlashcard={onAddFlashcard}
              />
            </Suspense>
          ) : (
            <div className="rounded-lg border border-violet-500/35 bg-[var(--bg-surface)] p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="text-sm font-semibold text-violet-200">
                  Academic Mode is currently OFF (Core COS Lean View)
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Per System Rule 2, specialized encoders (Cornell 3-Zone Notes, Elaborative Interrogation, Story/Link Method, Foreign-Language Keyword Method, 1–10 Number Pegs, Binary Converter, Memory Town, Auditory/Musical Mnemonics, Formula &amp; Equation Symbol Lexicon) and the Student/Academic Weekly Plug-In Schedule stay tucked cleanly inside Appendix A until needed.
                </p>
              </div>
              {onToggleAcademicMode && (
                <button
                  type="button"
                  onClick={onToggleAcademicMode}
                  className="min-h-[44px] rounded-md bg-violet-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-violet-400 whitespace-nowrap"
                >
                  Enable Academic Mode &amp; Open Appendix A
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* PART 7: FORGE TOWER v2.1 MANUAL + LIVE INTERACTIVE STUDIO            */}
      {/* ==================================================================== */}
      {chapterId === 'part-7-forge-tower' && (
        <div className="space-y-8">
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <Compass className="h-4 w-4" />
                Part 7 · Spatial Decision Architecture
              </div>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('live-forge-tower')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="rounded border border-sky-500/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold text-sky-200 hover:bg-sky-500/25 whitespace-nowrap shrink-0"
              >
                Jump to Live Interactive Tower ↓
              </button>
            </div>
            <h2 className="font-editorial text-2xl font-semibold text-slate-100">
              Forge Tower v2.1 — Complete Field Guide &amp; Walkthrough
            </h2>
            <p className="font-editorial text-base italic text-amber-200/90">
              "{FORGE_TOWER_MOTTO}"
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              {isFoolMode
                ? FOOL_MODE_CORE.forgeIntro
                : lens === 'crew'
                  ? 'Forge Tower is a 3-layer, 7-room mental citadel where emotional cooling, Mirror Gate clarity check, root needs, wild options (ACT/STOP/WAIT), 3-year body gut checks, Six Hats analysis, and real-world stone lock commitment each get their own locked room.'
                  : 'Forge Tower v2.1 integrates Phases 1–7 into a three-layer segregated decision palace: Layer 1 Substrate (Entry Gate ≤5/10 + Incinerator), Layer 2 Anchor (Room 2 Clear/Clouded Mirror Gate + Phonological ROOT Compass), and Layer 3 Architecture (Three-Wall Flood with Double Fear 3-second pause, Insular Temporal Corridor, Hexagonal Six-Hat Table, and integrated multi-channel 6-Region Lock Wall).'}
            </p>
            {isFoolMode && (
              <OneRuleAnchor compact />
            )}
            <div className="grid gap-2 sm:grid-cols-3 text-xs pt-1">
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1">
                <div className="font-semibold text-emerald-300">Needed on Day 1</div>
                <p className="text-slate-300 leading-relaxed">
                  {FORGE_TOWER_PREREQUISITES.dayOne.join(' · ')}
                </p>
                <div className="font-semibold text-sky-300 pt-1">Optional Eyes-Closed Mastery Boosters</div>
                <p className="text-slate-400 leading-relaxed">
                  {FORGE_TOWER_PREREQUISITES.boosters.join(' · ')}.
                </p>
                <p className="text-[11px] text-amber-200/90 pt-1">
                  Pass rule: one direction per pass; reset cleanly to Station 1 or 3 if a gate trips.
                </p>
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
                <div className="font-semibold text-amber-300">Plain-Language Walkthrough (Alex)</div>
                <p className="text-slate-400 mt-0.5">
                  Alex delays a tough money-boundary talk with a close friend: cools heat 6→4 outside Gate, burns "Ashamed", confirms Clear Mirror at Room 2, breaks Connection vs Freedom tie via Sequential Necessity, surfaces the identity shift on Double Fear 2, and seals a 5:30 PM text plan at the Lock Wall.
                </p>
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
                <div className="font-semibold text-emerald-300">Room 2 Mirror Rule &amp; Bypass Shaft</div>
                <p className="text-slate-400 mt-0.5">
                  One look only: if clouded and nameable, reset to Station 1 once (max 1 retry). Two clouded looks or unnameable fog end the session cleanly. Pull the Bypass Shaft anytime you spot you are arguing the wrong question.
                </p>
              </div>
            </div>

            {/* Part 1 Synthesis Table (Phases 1-8 -> Forge Tower) */}
            <div className="overflow-x-auto rounded border border-slate-800 bg-[var(--bg-canvas)]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-[11px] uppercase text-slate-400">
                  <tr>
                    <th className="px-3 py-2">COS Phase</th>
                    <th className="px-3 py-2">Hardware / System Built</th>
                    <th className="px-3 py-2">How It Powers Forge Tower v2.1</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {PART_7_SYNTHESIS_TABLE.map((row) => (
                    <tr key={row.phase}>
                      <td className="px-3 py-2 font-semibold text-amber-300 whitespace-nowrap">{row.phase}</td>
                      <td className="px-3 py-2 text-slate-200">{row.build}</td>
                      <td className="px-3 py-2 text-slate-400 leading-relaxed">{row.powers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 6 Integrated Brain Regions + 6-Point Cheat Sheet */}
            <div className="grid gap-3 md:grid-cols-2 text-xs">
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3.5 space-y-1.5">
                <div className="font-semibold text-sky-300">
                  6 Brain Regions (Integrated Multi-Channel Encoding)
                </div>
                {FORGE_6_REGIONS.map((r) => (
                  <p key={r.region} className="text-slate-300">
                    <strong className="text-slate-100">{r.region}:</strong> {r.role}
                  </p>
                ))}
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3.5 space-y-1.5">
                <div className="font-semibold text-emerald-300">6-Point Summary Cheat-Sheet</div>
                {FORGE_6_POINT_CHEATSHEET.map((pt) => (
                  <p key={pt} className="text-slate-300">{pt}</p>
                ))}
              </div>
            </div>

            {/* Collapsed-by-default atmospheric narrative & full walkthrough drawer */}
            <details className="group rounded border border-slate-800 bg-[var(--bg-canvas)] text-xs">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 font-semibold text-amber-300 hover:bg-slate-800/30">
                <span className="inline-flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-open:hidden" />
                  <ChevronDown className="w-3.5 h-3.5 hidden transition-transform group-open:inline" />
                  <span>Full Room Walkthrough</span>
                </span>
                <span className="text-[11px] font-normal text-slate-400">
                  Room atmosphere &amp; Alex’s complete Gate–Station 7 story
                </span>
              </summary>
              <div className="border-t border-slate-800 p-3.5 space-y-4">
                <div className="space-y-1.5">
                  <div className="font-semibold text-sky-300">Room-by-Room Atmosphere</div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {FORGE_TOWER_STATIONS.map((st) => (
                      <p key={st.station} className="text-slate-300 leading-relaxed">
                        <strong className="text-slate-100">{st.name}:</strong>{' '}
                        <span className="italic text-slate-400">{st.spatialEnv}</span>
                      </p>
                    ))}
                  </div>
                </div>
                <div className="space-y-1.5 border-t border-slate-800/80 pt-3">
                  <div className="font-semibold text-amber-300">
                    Complete Alex Walkthrough (Gate + Stations 1–7)
                  </div>
                  {FORGE_ALEX_WALKTHROUGH.map((step) => (
                    <p key={step} className="text-slate-300 leading-relaxed">{step}</p>
                  ))}
                </div>
              </div>
            </details>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {FORGE_TOWER_STATIONS.map((st) => {
              const layerPal =
                st.layerNumber === 1
                  ? DOMAIN_PALETTES.amber
                  : st.layerNumber === 2
                  ? DOMAIN_PALETTES.sky
                  : DOMAIN_PALETTES.emerald;
              return (
              <div key={st.station} className={`rounded-lg border ${layerPal.border} bg-[var(--bg-surface)] p-4 space-y-2 text-xs`}>
                <div className="flex items-center justify-between gap-2">
                  <div className={`text-[11px] font-semibold uppercase tracking-wider ${layerPal.softText}`}>
                    {st.layerNumber === 1 ? '🪨 ' : st.layerNumber === 2 ? '⚓ ' : '🏛️ '}
                    {st.layerTitle} · {st.layerSubtitle}
                  </div>
                  <DeepDiveButton id={`forge-station-${st.station}`} compact label="Why it works" />
                </div>
                <div className={`flex flex-wrap items-center justify-between gap-2 font-semibold ${layerPal.text}`}>
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true">{FORGE_STATION_EMOJIS[st.station] || '📍'}</span>
                    <span>{st.name}</span>
                  </span>
                  <span className="text-slate-400 font-normal">{st.subtitle}</span>
                </div>
                <ul className="space-y-1 text-slate-300 list-disc list-inside">
                  {st.protocol.map((p, idx) => (
                    <li key={idx}>
                      <DeepDiveText text={p} />
                    </li>
                  ))}
                </ul>
                <p className="text-[11px] text-emerald-300 pt-1">
                  💡 Why it works: <DeepDiveText text={st.whyItWorks} />
                </p>
              </div>
              );
            })}
          </div>

          <div id="live-forge-tower" className="scroll-mt-24 space-y-4">
            <SectionHeading
              kicker="Live Execution Walkthrough"
              title="Interactive 7-Station Forge Tower v2.1"
            />
            <ForgeTowerStudio
              lens={lens}
              runs={state.forgeRuns}
              onUpsertRun={onUpsertForgeRun}
              onDeleteRun={onDeleteForgeRun}
            />
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* CHAPTER FIELD NOTE LOGGER (PERSISTED PER CHAPTER)                    */}
      {/* ==================================================================== */}
      <section className="theme-framed-card theme-corner-bevels rounded-lg p-5">
        <OrnateCornerHardware variant="card" />
        <div className="relative z-10 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-slate-100">
              Chapter Field Notes · {currentMeta.title}
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono-tabular">
            {chapterNotes.length} saved
          </span>
        </div>

        <form onSubmit={handleSaveChapterNote} className="space-y-2.5">
          <input
            type="text"
            value={noteSection}
            onChange={(e) => setNoteSection(e.target.value)}
            placeholder="Section / topic tag (optional, e.g., 100-Wall fix or Palace Spot 7)..."
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-600"
          />
          <textarea
            rows={2}
            value={noteBody}
            onChange={(e) => setNoteBody(e.target.value)}
            placeholder="Write an insight, stumble, or personal calibration note for this chapter..."
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-600"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Save Field Note
          </button>
        </form>

        {chapterNotes.length > 0 && (
          <div className="space-y-2 pt-2">
            {chapterNotes.map((n) => (
              <div
                key={n.id}
                className="flex items-start justify-between gap-3 rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-semibold text-amber-300">
                    {n.sectionTitle}{' '}
                    <span className="font-mono-tabular text-[11px] text-slate-500">
                      · {n.createdAt.slice(0, 10)}
                    </span>
                  </div>
                  <p className="text-slate-200 whitespace-pre-wrap leading-relaxed">{n.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteFieldNote(n.id)}
                  className="text-slate-500 hover:text-rose-400 shrink-0"
                  aria-label="Delete field note"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* PREV / NEXT CHAPTER NAVIGATION FOOTER                                */}
      {/* ==================================================================== */}
      <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-800 pt-5">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => {
              onSelectChapter(prevChapter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center sm:justify-start gap-2 rounded-md px-4 py-2 text-xs font-medium transition-colors ${
              isCyberBlue
                ? 'border border-[var(--border-frame)] bg-[var(--bg-surface)] text-slate-200 hover:border-[var(--accent-primary)]'
                : 'theme-brass-btn'
            }`}
          >
            {!isCyberBlue && <OrnateCornerHardware variant="compact" />}
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
            <span>
              {CHAPTER_VISUALS[prevChapter.id].emoji} {prevChapter.partLabel}: {prevChapter.title}
            </span>
          </button>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextChapter ? (
          <button
            type="button"
            onClick={() => {
              onSelectChapter(nextChapter.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center sm:justify-end gap-2 rounded-md px-4 py-2 text-xs font-semibold transition-colors ${
              isCyberBlue
                ? 'border border-[var(--border-frame-strong)] bg-[var(--accent-active-bg)] text-[var(--accent-active-text)]'
                : 'theme-btn-primary'
            }`}
          >
            {!isCyberBlue && <OrnateCornerHardware variant="compact" />}
            <span>
              Next · {CHAPTER_VISUALS[nextChapter.id].emoji} {nextChapter.partLabel}: {nextChapter.title}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigateWorkspace('scorecard')}
            className="inline-flex w-full sm:w-auto min-h-[44px] items-center justify-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200"
          >
            <Layers className="h-3.5 w-3.5" />
            Open Scorecard &amp; Gates Summary
          </button>
        )}
      </footer>

      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-frame)] bg-[var(--bg-surface)]/95 text-slate-200 shadow-lg backdrop-blur hover:border-[var(--accent-primary)] transition-colors animate-panel-reveal"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
      </Suspense>
    </article>
  );
};
