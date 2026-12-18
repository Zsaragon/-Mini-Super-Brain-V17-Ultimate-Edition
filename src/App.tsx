import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Bookmark,
  BookOpen,
  Brain,
  Castle,
  ClipboardCheck,
  Command,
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
import { CommandPalette } from './components/CommandPalette';
import { ForgeTowerStudio } from './components/ForgeTowerStudio';
import { DeepDiveProvider, useDeepDive } from './components/DeepDive';
import { DrillWorkbench } from './components/InteractiveDrills';
import { ManualReader } from './components/ManualReader';
import { PatternAndKnowledgeStudio } from './components/PalaceAndPatternStudio';
import { QuickLogDrawer } from './components/QuickLogDrawer';
import { ScorecardAndGates } from './components/ScorecardAndGates';
import { ToastProvider, useToast } from './components/ToastProvider';
import { useAndroidBackButton } from './hooks/useAndroidBackButton';
import { EXIT_GATES, MANUAL_CHAPTERS, PHASES } from './data/manualData';
import {
  APPENDIX_A_TOOLS,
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
  return (
    <ToastProvider>
      <AppRoot />
    </ToastProvider>
  );
}

function AppRoot() {
  const store = useCosStore();
  const { lens, deepDiveMode } = store.state.profile;

  return (
    <DeepDiveProvider deepDiveMode={deepDiveMode} lens={lens}>
      <AppShell store={store} />
    </DeepDiveProvider>
  );
}

function AppShell({ store }: { store: ReturnType<typeof useCosStore> }) {
  const {
    state,
    activePhase,
    pacingDirective,
    streakMetrics,
    setLens,
    setModality,
    setActivePhase,
    setCurrentMonth,
    toggleExplorerMode,
    toggleSound,
    toggleDeepDiveMode,
    toggleAcademicMode,
    setLastWorkspaceTab,
    setLastChapterId,
    setChapterScrollPosition,
    updateReaderPrefs,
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
  } = store;

  const { showToast } = useToast();
  const deepDive = useDeepDive();

  const [workspaceTab, setWorkspaceTabState] = useState<WorkspaceTab>(
    () => state.profile.lastWorkspaceTab || 'manual'
  );
  const [chapterId, setChapterIdState] = useState<ManualChapterId>(
    () => state.profile.lastChapterId || 'overview'
  );
  const [tocOpenDesktop, setTocOpenDesktop] = useState(true);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [mobileControlsOpen, setMobileControlsOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [quickLogOpen, setQuickLogOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [drillFocusRequest, setDrillFocusRequest] = useState<{
    domainId: string;
    drillId: string;
    nonce: number;
  } | null>(null);

  const { lens, modality, soundEnabled, deepDiveMode, currentMonth, bookmarks } = state.profile;
  const academicMode = Boolean(state.profile.academicMode);
  const restoredInitialScrollRef = useRef(false);
  const prevWorkspaceTabRef = useRef<WorkspaceTab>(workspaceTab);
  const lastBackPressRef = useRef(0);

  const setWorkspaceTab = useCallback(
    (tab: WorkspaceTab) => {
      setWorkspaceTabState(tab);
      setLastWorkspaceTab(tab);
    },
    [setLastWorkspaceTab]
  );

  // Restore saved chapter scroll position on initial launch or when returning to Manual tab
  useEffect(() => {
    const returningToManual =
      workspaceTab === 'manual' && prevWorkspaceTabRef.current !== 'manual';
    prevWorkspaceTabRef.current = workspaceTab;

    if (!restoredInitialScrollRef.current) {
      restoredInitialScrollRef.current = true;
      if (workspaceTab !== 'manual') return;
      const savedY = state.profile.chapterScrollPositions?.[chapterId] ?? 0;
      if (savedY > 0) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      }
      return;
    }

    if (returningToManual) {
      const savedY = state.profile.chapterScrollPositions?.[chapterId] ?? 0;
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      });
    }
  }, [chapterId, state.profile.chapterScrollPositions, workspaceTab]);

  // Persist manual reading scroll position (debounced)
  useEffect(() => {
    if (workspaceTab !== 'manual') return;
    let timer: number | null = null;
    const onScroll = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setChapterScrollPosition(chapterId, window.scrollY || 0);
      }, 250);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [chapterId, setChapterScrollPosition, workspaceTab]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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

    APPENDIX_A_TOOLS.forEach((tool) => {
      if (
        tool.title.toLowerCase().includes(q) ||
        tool.bestFor.toLowerCase().includes(q) ||
        tool.cosIntegration.toLowerCase().includes(q)
      ) {
        hits.push({
          label: `Appendix A #${tool.number}: ${tool.title}`,
          sub: tool.bestFor,
          chapterId: 'part-6-appendix',
        });
      }
    });

    return hits.slice(0, 10);
  }, [globalQuery]);

  const handleJumpChapter = useCallback(
    (id: ManualChapterId) => {
      setChapterIdState(id);
      setLastChapterId(id);
      setWorkspaceTab('manual');
      setGlobalQuery('');
      setMobileTocOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setLastChapterId, setWorkspaceTab]
  );

  const handleLaunchDrill = useCallback(
    (domainId: string, drillId: string) => {
      setDrillFocusRequest({ domainId, drillId, nonce: Date.now() });
      setWorkspaceTab('drills');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setWorkspaceTab]
  );

  // Android hardware back-button priority stack
  useAndroidBackButton(() => {
    if (commandPaletteOpen) {
      setCommandPaletteOpen(false);
      return true;
    }
    if (quickLogOpen) {
      setQuickLogOpen(false);
      return true;
    }
    if (mobileTocOpen) {
      setMobileTocOpen(false);
      return true;
    }
    if (mobileControlsOpen) {
      setMobileControlsOpen(false);
      return true;
    }
    if (deepDive?.activeId) {
      deepDive.close();
      return true;
    }
    if (workspaceTab !== 'manual') {
      setWorkspaceTab('manual');
      return true;
    }
    if (chapterId !== 'overview') {
      handleJumpChapter('overview');
      return true;
    }
    const now = Date.now();
    if (now - lastBackPressRef.current < 2000) {
      return false;
    }
    lastBackPressRef.current = now;
    showToast({ tone: 'info', title: 'Press back again to exit', durationMs: 2000 });
    return true;
  });

  // Toast + Undo wrappers
  const handleAddDailyLogWithToast = useCallback(
    (entry: Parameters<typeof addDailyLog>[0]) => {
      addDailyLog(entry);
      showToast({
        tone: 'success',
        title:
          entry.symbol === 'full'
            ? '⭐ Full session logged'
            : entry.symbol === 'mini'
            ? '🔸 Mini session logged'
            : '⭕ Rest day logged',
        detail: `${entry.date}${entry.durationMinutes > 0 ? ` · ${entry.durationMinutes}m` : ''}`,
      });
    },
    [addDailyLog, showToast]
  );

  const handleDeleteDailyLogWithUndo = useCallback(
    (id: string) => {
      const removed = deleteDailyLog(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Daily log deleted',
        detail: `${removed.date} (${removed.symbol})`,
        actionLabel: 'Undo',
        onAction: () => restoreDailyLog(removed),
      });
    },
    [deleteDailyLog, restoreDailyLog, showToast]
  );

  const handleDeleteFieldNoteWithUndo = useCallback(
    (id: string) => {
      const removed = deleteFieldNote(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Field note deleted',
        detail: removed.sectionTitle,
        actionLabel: 'Undo',
        onAction: () => restoreFieldNote(removed),
      });
    },
    [deleteFieldNote, restoreFieldNote, showToast]
  );

  const handleDeleteForgeRunWithUndo = useCallback(
    (id: string) => {
      const removed = deleteForgeRun(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Forge Tower run deleted',
        detail: removed.title,
        actionLabel: 'Undo',
        onAction: () => restoreForgeRun(removed),
      });
    },
    [deleteForgeRun, restoreForgeRun, showToast]
  );

  const handleDeletePatternWithUndo = useCallback(
    (id: string) => {
      const removed = deletePattern(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Pattern removed',
        detail: removed.title,
        actionLabel: 'Undo',
        onAction: () => restorePattern(removed),
      });
    },
    [deletePattern, restorePattern, showToast]
  );

  const handleDeleteKnowledgeNodeWithUndo = useCallback(
    (id: string) => {
      const removed = deleteKnowledgeNode(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Knowledge node removed',
        detail: removed.label,
        actionLabel: 'Undo',
        onAction: () => restoreKnowledgeNode(removed),
      });
    },
    [deleteKnowledgeNode, restoreKnowledgeNode, showToast]
  );

  const handleDeleteMentalModelWithUndo = useCallback(
    (id: string) => {
      const removed = deleteMentalModel(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Mental model removed',
        detail: removed.title,
        actionLabel: 'Undo',
        onAction: () => restoreMentalModel(removed),
      });
    },
    [deleteMentalModel, restoreMentalModel, showToast]
  );

  const handleToggleBookmarkWithToast = useCallback(
    (id: string) => {
      const wasBookmarked = bookmarks.includes(id);
      toggleBookmark(id);
      const title = MANUAL_CHAPTERS.find((c) => c.id === id)?.title || 'Chapter';
      showToast({
        tone: 'success',
        title: wasBookmarked ? 'Bookmark removed' : 'Chapter bookmarked',
        detail: title,
        durationMs: 2200,
      });
    },
    [bookmarks, showToast, toggleBookmark]
  );

  const handleToggleGateWithToast = useCallback(
    (gateId: string) => {
      const wasVerified = Boolean(state.verifiedGates[gateId]);
      toggleGate(gateId);
      const gate = EXIT_GATES.find((g) => g.id === gateId);
      showToast({
        tone: wasVerified ? 'info' : 'success',
        title: wasVerified ? 'Exit Gate unmarked' : 'Exit Gate verified GREEN',
        detail: gate?.title,
        durationMs: 2400,
      });
    },
    [showToast, state.verifiedGates, toggleGate]
  );

  const handleExportBackupWithToast = useCallback(() => {
    exportBackupJson();
    showToast({
      tone: 'success',
      title: 'JSON backup downloaded',
      detail: 'Store safely for device transfer or recovery.',
    });
  }, [exportBackupJson, showToast]);

  const handleCopyBackupWithToast = useCallback(async () => {
    const res = await copyBackupToClipboard();
    showToast({
      tone: res.ok ? 'success' : 'warning',
      title: res.ok ? 'Backup JSON copied' : 'Copy unavailable',
      detail: res.message,
    });
    return res;
  }, [copyBackupToClipboard, showToast]);

  const handleDeleteFlashcardWithUndo = useCallback(
    (id: string) => {
      const removed = deleteFlashcard(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Flashcard removed',
        detail: removed.frontQuestion.slice(0, 48),
        actionLabel: 'Undo',
        onAction: () => restoreFlashcard(removed),
      });
    },
    [deleteFlashcard, restoreFlashcard, showToast]
  );

  const handleDeleteNameFaceWithUndo = useCallback(
    (id: string) => {
      const removed = deleteNameFaceEntry(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Name lock removed',
        detail: removed.personName,
        actionLabel: 'Undo',
        onAction: () => restoreNameFaceEntry(removed),
      });
    },
    [deleteNameFaceEntry, restoreNameFaceEntry, showToast]
  );

  const handleDeleteCornellWithUndo = useCallback(
    (id: string) => {
      const removed = deleteCornellNote(id);
      if (!removed) return;
      showToast({
        tone: 'info',
        title: 'Cornell sheet deleted',
        detail: removed.topic,
        actionLabel: 'Undo',
        onAction: () => restoreCornellNote(removed),
      });
    },
    [deleteCornellNote, restoreCornellNote, showToast]
  );

  const handleToggleAcademicWithToast = useCallback(() => {
    const next = !academicMode;
    toggleAcademicMode();
    showToast({
      tone: next ? 'success' : 'info',
      title: next ? '🎓 Academic Mode enabled' : 'Core COS lean view active',
      detail: next
        ? 'Appendix A toolkit & Mon–Fri plug-in schedule unlocked.'
        : 'Appendix A tucked neatly back into Part 6.',
      durationMs: 2400,
    });
  }, [academicMode, showToast, toggleAcademicMode]);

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
              onClick={handleExportBackupWithToast}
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

            {/* Command Palette Quick Trigger (Cmd/Ctrl+K) */}
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              title="Open Command Palette (Cmd/Ctrl + K)"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-700 bg-[#0B111E] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400 hover:text-sky-200 whitespace-nowrap shrink-0 transition-colors"
            >
              <Command className="h-3.5 w-3.5 text-sky-400" />
              <span className="hidden sm:inline font-mono-tabular">⌘K</span>
            </button>

            {/* Quick-Log & Streak Drawer Trigger */}
            <button
              type="button"
              onClick={() => setQuickLogOpen(true)}
              title="Open Daily Quick-Log & Streak"
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                streakMetrics.todayLogged
                  ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400'
                  : 'border-amber-500/45 bg-amber-500/15 text-amber-200 hover:border-amber-400'
              }`}
            >
              <Flame className="h-3.5 w-3.5 shrink-0" />
              <span className="font-mono-tabular">{streakMetrics.currentStreak}d</span>
              <span className="hidden sm:inline">
                · {streakMetrics.todayLogged ? 'Logged' : 'Log Today'}
              </span>
            </button>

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
              onClick={handleToggleAcademicWithToast}
              aria-pressed={academicMode}
              title={
                academicMode
                  ? 'Academic Mode ON: Appendix A toolkit & weekly plug-in schedule active'
                  : 'Academic Mode OFF: toggle optional Appendix A study tools & plug-in schedule'
              }
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 sm:py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                academicMode
                  ? 'border-violet-400/70 bg-violet-500/20 text-violet-200'
                  : 'border-slate-700 bg-[#0B111E] text-slate-400 hover:text-slate-200'
              }`}
            >
              <span aria-hidden="true">🎓</span>
              <span>Academic: {academicMode ? 'On' : 'Off'}</span>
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
              onToggleBookmark={handleToggleBookmarkWithToast}
              onToggleGate={handleToggleGateWithToast}
              onAddDailyLog={handleAddDailyLogWithToast}
              onLogDrill={addDrillRun}
              onSaveQuickDecision={addQuickDecision}
              onSaveStudySession={addStudySession}
              onUpdateSpot={updatePalaceSpot}
              onUpdatePalaceMeta={updatePalaceMeta}
              onUpsertForgeRun={upsertForgeRun}
              onDeleteForgeRun={handleDeleteForgeRunWithUndo}
              onAddFieldNote={addFieldNote}
              onDeleteFieldNote={handleDeleteFieldNoteWithUndo}
              onSetActivePhase={setActivePhase}
              onUpdateReaderPrefs={updateReaderPrefs}
              onToggleAcademicMode={handleToggleAcademicWithToast}
              onLaunchDrill={handleLaunchDrill}
              onAddFlashcard={addFlashcard}
              onReviewFlashcard={reviewFlashcard}
              onDeleteFlashcard={handleDeleteFlashcardWithUndo}
              onAddNameFaceEntry={addNameFaceEntry}
              onMarkNameFaceRecall={markNameFaceRecall}
              onDeleteNameFaceEntry={handleDeleteNameFaceWithUndo}
              onAddCornellNote={addCornellNote}
              onDeleteCornellNote={handleDeleteCornellWithUndo}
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
              academicMode={academicMode}
              onToggleAcademicMode={handleToggleAcademicWithToast}
              flashcards={state.flashcards}
              onAddFlashcard={addFlashcard}
              onReviewFlashcard={reviewFlashcard}
              onDeleteFlashcard={handleDeleteFlashcardWithUndo}
              namesFacesLogs={state.namesFacesLogs}
              onAddNameFaceEntry={addNameFaceEntry}
              onMarkNameFaceRecall={markNameFaceRecall}
              onDeleteNameFaceEntry={handleDeleteNameFaceWithUndo}
              cornellNotes={state.cornellNotes}
              onAddCornellNote={addCornellNote}
              onDeleteCornellNote={handleDeleteCornellWithUndo}
              drillFocusRequest={drillFocusRequest}
            />
          )}

          {workspaceTab === 'forge' && (
            <ForgeTowerStudio
              lens={lens}
              runs={state.forgeRuns}
              onUpsertRun={upsertForgeRun}
              onDeleteRun={handleDeleteForgeRunWithUndo}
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
              onDeletePattern={handleDeletePatternWithUndo}
              onAddAudit={addBlindspotAudit}
              onAddKnowledgeNode={addKnowledgeNode}
              onDeleteKnowledgeNode={handleDeleteKnowledgeNodeWithUndo}
              onAddMentalModel={addMentalModel}
              onDeleteMentalModel={handleDeleteMentalModelWithUndo}
            />
          )}

          {(workspaceTab === 'scorecard' || workspaceTab === 'logbook') && (
            <ScorecardAndGates
              state={state}
              pacingDirective={pacingDirective}
              lens={lens}
              onAddDailyLog={handleAddDailyLogWithToast}
              onDeleteDailyLog={handleDeleteDailyLogWithUndo}
              onAddBossTest={addBossTest}
              onToggleGate={handleToggleGateWithToast}
              onToggleExplorerMode={toggleExplorerMode}
              onSetActivePhase={setActivePhase}
              onSetModality={setModality}
              onDeleteFieldNote={handleDeleteFieldNoteWithUndo}
              onExportBackup={handleExportBackupWithToast}
              onCopyBackup={handleCopyBackupWithToast}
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

      <CommandPalette
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        lens={lens}
        modality={modality}
        soundEnabled={soundEnabled}
        deepDiveMode={deepDiveMode}
        academicMode={academicMode}
        bookmarks={bookmarks}
        onJumpChapter={handleJumpChapter}
        onNavigateWorkspace={setWorkspaceTab}
        onOpenQuickLog={() => setQuickLogOpen(true)}
        onToggleLens={() => setLens(lens === 'crew' ? 'neuro' : 'crew')}
        onToggleModality={() => setModality(modality === 'embodied' ? 'silent' : 'embodied')}
        onToggleDeepDive={toggleDeepDiveMode}
        onToggleAcademicMode={handleToggleAcademicWithToast}
        onToggleSound={toggleSound}
        onCopyBackup={() => {
          void handleCopyBackupWithToast();
        }}
        onExportBackup={handleExportBackupWithToast}
      />

      <QuickLogDrawer
        open={quickLogOpen}
        onClose={() => setQuickLogOpen(false)}
        activePhaseId={activePhase.id}
        modality={modality}
        dailyLogs={state.dailyLogs}
        streakMetrics={streakMetrics}
        onAddDailyLog={handleAddDailyLogWithToast}
        onDeleteDailyLog={handleDeleteDailyLogWithUndo}
      />
    </div>
  );
}

export default App;
