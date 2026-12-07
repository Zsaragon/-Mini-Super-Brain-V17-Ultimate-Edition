import React, { useMemo, useState } from 'react';
import {
  Activity,
  Bookmark,
  BookOpen,
  Brain,
  Castle,
  ClipboardCheck,
  Compass,
  Download,
  Flame,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ForgeTowerStudio } from './components/ForgeTowerStudio';
import { DeepDiveProvider } from './components/DeepDive';
import { DrillWorkbench } from './components/InteractiveDrills';
import { ManualReader } from './components/ManualReader';
import { PatternAndKnowledgeStudio } from './components/PalaceAndPatternStudio';
import { ScorecardAndGates } from './components/ScorecardAndGates';
import { EXIT_GATES, MANUAL_CHAPTERS, PHASES } from './data/manualData';
import {
  DIAGNOSTIC_MATRIX,
  FORGE_TOWER_STATIONS,
  GLOSSARY_TERMS,
  HLAB_PROTOCOLS,
} from './data/referenceData';
import { useCosStore } from './store/useCosStore';
import { CHAPTER_VISUALS, DOMAIN_PALETTES, WORKSPACE_THEMES } from './data/visualSemantics';
import type { ManualChapterId, WorkspaceTab } from './types/cos';

interface SearchHit {
  label: string;
  sub: string;
  chapterId: ManualChapterId;
}

export function App() {
  const {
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
    exportBackupJson,
    importBackupJson,
    resetAllData,
    getPhaseGateProgress,
  } = useCosStore();

  const [workspaceTab, setWorkspaceTab] = useState<WorkspaceTab>('manual');
  const [chapterId, setChapterId] = useState<ManualChapterId>('overview');
  const [tocOpenDesktop, setTocOpenDesktop] = useState(true);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');

  const { lens, modality, soundEnabled, deepDiveMode, currentMonth, bookmarks } = state.profile;

  const searchHits = useMemo<SearchHit[]>(() => {
    const q = globalQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: SearchHit[] = [];

    MANUAL_CHAPTERS.forEach((c) => {
      if (
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.partLabel.toLowerCase().includes(q)
      ) {
        hits.push({ label: `${c.partLabel}: ${c.title}`, sub: c.subtitle, chapterId: c.id });
      }
    });

    HLAB_PROTOCOLS.forEach((h) => {
      if (
        h.code.toLowerCase().includes(q) ||
        h.title.toLowerCase().includes(q) ||
        h.crewAnalogy.toLowerCase().includes(q)
      ) {
        hits.push({
          label: `${h.code} · ${h.title}`,
          sub: `H-Lab (${h.domainName})`,
          chapterId: 'part-5-hlabs',
        });
      }
    });

    DIAGNOSTIC_MATRIX.forEach((m) => {
      if (m.symptom.toLowerCase().includes(q) || m.remediation.toLowerCase().includes(q)) {
        hits.push({
          label: `Fix: ${m.symptom}`,
          sub: 'Diagnostic Troubleshooting Matrix',
          chapterId: 'part-6-appendix',
        });
      }
    });

    PHASES.forEach((p) => {
      if (
        p.title.toLowerCase().includes(q) ||
        p.numberLabel.toLowerCase().includes(q) ||
        p.months.toLowerCase().includes(q)
      ) {
        hits.push({
          label: `${p.numberLabel}: ${p.title}`,
          sub: `${p.months} · ${p.dailyCommitment}`,
          chapterId: p.chapterId,
        });
      }
    });

    FORGE_TOWER_STATIONS.forEach((st) => {
      if (
        st.name.toLowerCase().includes(q) ||
        st.subtitle.toLowerCase().includes(q) ||
        st.protocol.some((line) => line.toLowerCase().includes(q))
      ) {
        hits.push({
          label: st.name,
          sub: `${st.layerTitle} · ${st.subtitle}`,
          chapterId: 'part-7-forge-tower',
        });
      }
    });

    GLOSSARY_TERMS.forEach((g) => {
      if (g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)) {
        hits.push({
          label: `Glossary: ${g.term}`,
          sub: g.crewNote,
          chapterId: 'part-6-appendix',
        });
      }
    });

    return hits.slice(0, 10);
  }, [globalQuery]);

  const handleJumpChapter = (id: ManualChapterId) => {
    setChapterId(id);
    setWorkspaceTab('manual');
    setGlobalQuery('');
    setMobileTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalGatesDone = Object.keys(state.verifiedGates).length;

  const navTabs: {
    id: WorkspaceTab;
    label: string;
    shortLabel: string;
    emoji: string;
    activeBorder: string;
    activeText: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'manual',
      label: WORKSPACE_THEMES.manual.label,
      shortLabel: WORKSPACE_THEMES.manual.shortLabel,
      emoji: WORKSPACE_THEMES.manual.emoji,
      activeBorder: 'border-sky-400',
      activeText: 'text-sky-300',
      icon: BookOpen,
    },
    {
      id: 'drills',
      label: WORKSPACE_THEMES.drills.label,
      shortLabel: WORKSPACE_THEMES.drills.shortLabel,
      emoji: WORKSPACE_THEMES.drills.emoji,
      activeBorder: 'border-emerald-400',
      activeText: 'text-emerald-300',
      icon: Activity,
    },
    {
      id: 'forge',
      label: WORKSPACE_THEMES.forge.label,
      shortLabel: WORKSPACE_THEMES.forge.shortLabel,
      emoji: WORKSPACE_THEMES.forge.emoji,
      activeBorder: 'border-amber-400',
      activeText: 'text-amber-300',
      icon: Flame,
    },
    {
      id: 'palaces',
      label: WORKSPACE_THEMES.palaces.label,
      shortLabel: WORKSPACE_THEMES.palaces.shortLabel,
      emoji: WORKSPACE_THEMES.palaces.emoji,
      activeBorder: 'border-violet-400',
      activeText: 'text-violet-300',
      icon: Castle,
    },
    {
      id: 'scorecard',
      label: WORKSPACE_THEMES.scorecard.label,
      shortLabel: WORKSPACE_THEMES.scorecard.shortLabel,
      emoji: WORKSPACE_THEMES.scorecard.emoji,
      activeBorder: 'border-rose-400',
      activeText: 'text-rose-300',
      icon: ClipboardCheck,
    },
  ];

  const isPhaseLockedStrict = (phaseId: string) => {
    if (state.profile.explorerMode) return false;
    const orderedIds = PHASES.map((p) => p.id);
    const idx = orderedIds.indexOf(phaseId);
    if (idx <= 0) return false;
    const prevId = orderedIds[idx - 1];
    return EXIT_GATES.filter((g) => g.phaseId === prevId).some((g) => !state.verifiedGates[g.id]);
  };

  const renderTocList = () => (
    <div className="space-y-4">
      {bookmarks.length > 0 && (
        <div className="space-y-1">
          <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-amber-400">
            🔖 Bookmarked Chapters
          </div>
          {bookmarks
            .map((bId) => MANUAL_CHAPTERS.find((c) => c.id === bId))
            .filter(Boolean)
            .map((c) => {
              const vis = CHAPTER_VISUALS[c!.id];
              return (
                <button
                  key={`bm-${c!.id}`}
                  type="button"
                  onClick={() => handleJumpChapter(c!.id)}
                  className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                    chapterId === c!.id && workspaceTab === 'manual'
                      ? 'bg-sky-500/15 text-sky-300 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <Bookmark className="h-3 w-3 shrink-0 text-amber-400" />
                  <span aria-hidden="true">{vis.emoji}</span>
                  <span className="truncate">{c!.title}</span>
                </button>
              );
            })}
        </div>
      )}

      <div className="space-y-1">
        <div className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          📖 V17 Codex Contents
        </div>
        {MANUAL_CHAPTERS.map((chap) => {
          const isCurrent = chapterId === chap.id && workspaceTab === 'manual';
          const linkedPhase = PHASES.find((p) => p.chapterId === chap.id);
          const gateStats = linkedPhase ? getPhaseGateProgress(linkedPhase.id) : null;
          const locked = linkedPhase ? isPhaseLockedStrict(linkedPhase.id) : false;
          const vis = CHAPTER_VISUALS[chap.id];
          const pal = DOMAIN_PALETTES[vis.color];
          const statusEmoji = !gateStats
            ? null
            : gateStats.allGreen
            ? '✅'
            : locked
            ? '🔒'
            : gateStats.done > 0
            ? '🟡'
            : '⛩️';

          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => handleJumpChapter(chap.id)}
              className={`w-full rounded-md px-2.5 py-2 text-left transition-colors ${
                isCurrent
                  ? `${pal.surface} ${pal.border} text-slate-100 border`
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className={isCurrent ? `${pal.text} font-semibold` : 'text-slate-500'}>
                  {chap.partLabel}
                </span>
                {gateStats && (
                  <span
                    className={`inline-flex items-center gap-1 font-mono-tabular ${
                      gateStats.allGreen ? 'text-emerald-400' : locked ? 'text-slate-500' : 'text-amber-300'
                    }`}
                  >
                    <span aria-hidden="true">{statusEmoji}</span>
                    {gateStats.done}/{gateStats.total}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium leading-snug mt-0.5 text-slate-200">
                <span aria-hidden="true" className="shrink-0">{vis.emoji}</span>
                <span className="truncate">{chap.title}</span>
              </div>
              {gateStats && gateStats.total > 0 && (
                <div className="mt-1.5 h-1 w-full rounded-full bg-slate-800/90 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      gateStats.allGreen ? 'bg-emerald-400' : pal.barFill
                    }`}
                    style={{ width: `${Math.round((gateStats.done / gateStats.total) * 100)}%` }}
                  />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <DeepDiveProvider deepDiveMode={deepDiveMode} lens={lens}>
    <div className="min-h-screen bg-[#0B111E] text-[#F1F5F9] flex flex-col">
      {/* ==================================================================== */}
      {/* STRICT 3-ZONE TOP HEADER                                             */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 h-14 sm:h-16 border-b border-slate-800 bg-[#0B111E]/95 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 sm:gap-6 px-3 sm:px-6">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => handleJumpChapter('overview')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0"
          >
            <Brain className="h-5 w-5 text-sky-400" />
            <span className="font-editorial text-base sm:text-lg font-semibold tracking-tight text-slate-100">
              Mini Super Brain <span className="text-sky-400">V17</span>
            </span>
          </button>

          {/* Zone 2: Single-line Workspace Links (Desktop / Tablet) */}
          <nav className="hidden md:flex items-center gap-6">
            {navTabs.map((tab) => {
              const active =
                workspaceTab === tab.id ||
                (tab.id === 'scorecard' && workspaceTab === 'logbook');
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWorkspaceTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b-2 ${
                    active
                      ? `${tab.activeBorder} text-slate-100`
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span aria-hidden="true">{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={exportBackupJson}
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-500 px-3 sm:px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Export Backup</span>
              <span className="sm:hidden">Backup</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* COCKPIT WORKSPACE CONTROL BAR (MOBILE-COMPACT + FULL DESKTOP)        */}
      {/* ==================================================================== */}
      <div className="border-b border-slate-800/80 bg-[#121A2B]/85">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-3 py-2 sm:px-6 sm:py-2.5">
          {/* Left: Chapters Drawer (mobile/tablet) + TOC Toggle (desktop) + Instant Search */}
          <div className="flex flex-1 items-center gap-2 min-w-[220px]">
            {workspaceTab === 'manual' && (
              <>
                <button
                  type="button"
                  onClick={() => setMobileTocOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0B111E] px-2.5 py-2 text-xs font-medium text-slate-200 hover:border-sky-400 whitespace-nowrap shrink-0"
                >
                  <Menu className="h-3.5 w-3.5 text-sky-400" />
                  <span>Chapters</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTocOpenDesktop((o) => !o)}
                  className="hidden lg:inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0B111E] px-2.5 py-1.5 text-xs text-slate-300 hover:border-slate-500 whitespace-nowrap shrink-0"
                >
                  {tocOpenDesktop ? (
                    <PanelLeftClose className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <PanelLeftOpen className="h-3.5 w-3.5 text-sky-400" />
                  )}
                  <span>Contents</span>
                </button>
              </>
            )}

            <div className="relative flex-1 max-w-md">
              <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Jump to chapter, H-Lab, symptom..."
                className="w-full rounded-md border border-slate-700/80 bg-[#0B111E] pl-8 pr-8 py-2 sm:py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {globalQuery && (
                <button
                  type="button"
                  onClick={() => setGlobalQuery('')}
                  className="absolute right-2.5 top-2.5 sm:top-2 text-slate-500 hover:text-slate-300"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {searchHits.length > 0 && (
                <div className="absolute left-0 right-0 top-10 sm:top-9 z-50 rounded-md border border-slate-700 bg-[#121A2B] shadow-2xl divide-y divide-slate-800 max-h-72 overflow-y-auto">
                  {searchHits.map((hit, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleJumpChapter(hit.chapterId)}
                      className="w-full px-3 py-2.5 text-left hover:bg-slate-800/70"
                    >
                      <div className="text-xs font-semibold text-sky-300">{hit.label}</div>
                      <div className="text-[11px] text-slate-400 truncate">{hit.sub}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Controls Expander Button */}
            <button
              type="button"
              onClick={() => setMobileControlsOpen((o) => !o)}
              aria-expanded={mobileControlsOpen}
              className={`md:hidden inline-flex items-center gap-1.5 rounded-md border px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                mobileControlsOpen
                  ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                  : 'border-slate-700 bg-[#0B111E] text-slate-200'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-sky-400" />
              <span className="font-mono-tabular">Mo {currentMonth}</span>
            </button>
          </div>

          {/* Right: Lens, Modality, Phase/Month/Gates & Sound (always open on md+, collapsible on mobile) */}
          <div
            className={`${
              mobileControlsOpen ? 'flex w-full pt-1 border-t border-slate-800/70' : 'hidden'
            } md:flex md:w-auto md:pt-0 md:border-t-0 flex-wrap items-center gap-2 text-xs`}
          >
            {/* Brain Crew vs Neuro-Engineer */}
            <div className="flex items-center rounded-md border border-slate-700 bg-[#0B111E] p-0.5">
              <button
                type="button"
                onClick={() => setLens('crew')}
                className={`rounded px-2.5 py-1.5 sm:py-1 font-medium transition-colors whitespace-nowrap ${
                  lens === 'crew' ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🎭 Brain Crew
              </button>
              <button
                type="button"
                onClick={() => setLens('neuro')}
                className={`rounded px-2.5 py-1.5 sm:py-1 font-medium transition-colors whitespace-nowrap ${
                  lens === 'neuro' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🧠 Neuro-Engineer
              </button>
            </div>

            {/* Embodied vs Silent */}
            <div className="flex items-center rounded-md border border-slate-700 bg-[#0B111E] p-0.5">
              <button
                type="button"
                onClick={() => setModality('embodied')}
                className={`rounded px-2.5 py-1.5 sm:py-1 font-medium transition-colors whitespace-nowrap ${
                  modality === 'embodied'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🗣️ Embodied
              </button>
              <button
                type="button"
                onClick={() => setModality('silent')}
                className={`rounded px-2.5 py-1.5 sm:py-1 font-medium transition-colors whitespace-nowrap ${
                  modality === 'silent'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                🤫 Silent
              </button>
            </div>

            {/* Month & Active Phase quick metadata (visible across ALL sizes now) */}
            <div className="flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0B111E] px-2.5 py-1.5 sm:py-1 text-slate-300">
              <Compass className="h-3.5 w-3.5 text-sky-400 shrink-0" />
              <select
                aria-label="Active COS Phase"
                value={activePhase.id}
                onChange={(e) => setActivePhase(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-100 focus:outline-none cursor-pointer"
              >
                {PHASES.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#0B111E] text-slate-100">
                    {p.numberLabel}
                  </option>
                ))}
              </select>
              <span className="text-slate-600">·</span>
              <label className="inline-flex items-center gap-1 text-slate-400">
                Mo
                <input
                  type="number"
                  min={1}
                  max={42}
                  value={currentMonth}
                  onChange={(e) => setCurrentMonth(Number(e.target.value))}
                  className="w-9 bg-transparent text-slate-100 font-mono-tabular focus:outline-none"
                />
              </label>
              <span className="text-slate-600">·</span>
              <span className="font-mono-tabular text-emerald-300 whitespace-nowrap">
                {totalGatesDone}/{EXIT_GATES.length} Gates
              </span>
            </div>

            <button
              type="button"
              onClick={toggleDeepDiveMode}
              aria-pressed={deepDiveMode}
              title={
                deepDiveMode
                  ? 'Deep-Dive Mode ON: hover or tap underlined terms for step-by-step why'
                  : 'Deep-Dive Mode OFF: click to highlight concepts with step-by-step explanations'
              }
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 sm:py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                deepDiveMode
                  ? 'border-sky-400/70 bg-sky-500/20 text-sky-200'
                  : 'border-slate-700 bg-[#0B111E] text-slate-400 hover:text-slate-200'
              }`}
            >
              <span aria-hidden="true">🔍</span>
              <span>Deep-Dive: {deepDiveMode ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={toggleSound}
              title={soundEnabled ? 'Mute drill audio cues' : 'Enable drill audio cues'}
              className="rounded-md border border-slate-700 bg-[#0B111E] p-2 sm:p-1.5 text-slate-300 hover:border-slate-500"
            >
              {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-sky-400" /> : <VolumeX className="h-3.5 w-3.5 text-slate-500" />}
            </button>
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* MOBILE SLIDE-OUT TOC DRAWER                                          */}
      {/* ==================================================================== */}
      {mobileTocOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/65" onClick={() => setMobileTocOpen(false)} />
          <aside className="relative z-10 w-80 max-w-[88vw] bg-[#121A2B] border-r border-slate-800 p-4 pb-20 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
              <div>
                <span className="text-sm font-semibold text-slate-100">V17 Manual Contents</span>
                <div className="text-[11px] text-slate-400">
                  {activePhase.numberLabel} · Mo {currentMonth} · {totalGatesDone}/{EXIT_GATES.length} Gates
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderTocList()}
          </aside>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MAIN WORKSPACE BODY (Extra bottom clearance for Mobile Nav Bar)      */}
      {/* ==================================================================== */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-3 pt-4 pb-24 sm:px-6 sm:py-6">
        {workspaceTab === 'manual' && tocOpenDesktop && (
          <aside className="hidden lg:block w-[264px] shrink-0">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-lg border border-slate-800 bg-[#121A2B] p-3">
              {renderTocList()}
            </div>
          </aside>
        )}

        <main className="min-w-0 flex-1">
          <div key={workspaceTab} className="animate-cockpit-enter">
            {workspaceTab === 'manual' && (
            <ManualReader
              chapterId={chapterId}
              state={state}
              onSelectChapter={handleJumpChapter}
              onNavigateWorkspace={(tab) => setWorkspaceTab(tab)}
              onToggleBookmark={toggleBookmark}
              onToggleGate={toggleGate}
              onAddDailyLog={addDailyLog}
              onLogDrill={addDrillRun}
              onSaveQuickDecision={addQuickDecision}
              onSaveStudySession={addStudySession}
              onUpdateSpot={updatePalaceSpot}
              onUpdatePalaceMeta={updatePalaceMeta}
              onUpsertForgeRun={upsertForgeRun}
              onDeleteForgeRun={deleteForgeRun}
              onAddFieldNote={addFieldNote}
              onDeleteFieldNote={deleteFieldNote}
              onSetActivePhase={setActivePhase}
            />
          )}

          {workspaceTab === 'drills' && (
            <DrillWorkbench
              modality={modality}
              soundEnabled={soundEnabled}
              drillHistory={state.drillHistory}
              onLogDrill={addDrillRun}
              onSaveQuickDecision={addQuickDecision}
              onSaveStudySession={addStudySession}
            />
          )}

          {workspaceTab === 'forge' && (
            <ForgeTowerStudio
              lens={lens}
              runs={state.forgeRuns}
              onUpsertRun={upsertForgeRun}
              onDeleteRun={deleteForgeRun}
            />
          )}

          {workspaceTab === 'palaces' && (
            <PatternAndKnowledgeStudio
              palaces={state.palaces}
              patterns={state.patterns}
              blindspotAudits={state.blindspotAudits}
              knowledgeNodes={state.knowledgeNodes}
              mentalModels={state.mentalModels}
              onUpdateSpot={updatePalaceSpot}
              onUpdatePalaceMeta={updatePalaceMeta}
              onAddPattern={addPattern}
              onDeletePattern={deletePattern}
              onAddAudit={addBlindspotAudit}
              onAddKnowledgeNode={addKnowledgeNode}
              onDeleteKnowledgeNode={deleteKnowledgeNode}
              onAddMentalModel={addMentalModel}
              onDeleteMentalModel={deleteMentalModel}
            />
          )}

          {(workspaceTab === 'scorecard' || workspaceTab === 'logbook') && (
            <ScorecardAndGates
              state={state}
              pacingDirective={pacingDirective}
              lens={lens}
              onAddDailyLog={addDailyLog}
              onDeleteDailyLog={deleteDailyLog}
              onAddBossTest={addBossTest}
              onToggleGate={toggleGate}
              onToggleExplorerMode={toggleExplorerMode}
              onSetActivePhase={setActivePhase}
              onSetModality={setModality}
              onDeleteFieldNote={deleteFieldNote}
              onExportBackup={exportBackupJson}
              onImportBackup={importBackupJson}
              onResetAll={resetAllData}
              defaultTab={workspaceTab === 'logbook' ? 'logbook' : 'scorecard'}
            />
          )}
          </div>
        </main>
      </div>

      {/* ==================================================================== */}
      {/* MOBILE BOTTOM NAVIGATION BAR (THUMB-FRIENDLY)                        */}
      {/* ==================================================================== */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-800 bg-[#0B111E]/95 backdrop-blur px-1 pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5">
          {navTabs.map((tab) => {
            const active =
              workspaceTab === tab.id ||
              (tab.id === 'scorecard' && workspaceTab === 'logbook');
            return (
              <button
                key={`bot-${tab.id}`}
                type="button"
                onClick={() => {
                  setWorkspaceTab(tab.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center gap-1 py-2 min-h-[56px] text-[11px] font-medium transition-colors ${
                  active ? `${tab.activeText} font-semibold` : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span aria-hidden="true" className="text-base leading-none">
                  {tab.emoji}
                </span>
                <span className="leading-none">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
    </DeepDiveProvider>
  );
}

export default App;
