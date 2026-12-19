import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Bookmark,
  BookOpen,
  Castle,
  ChevronDown,
  ClipboardCheck,
  Command,
  Compass,
  Download,
  Flame,
  Menu,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  HeaderCenterDiamond,
  HeaderCrestLogo,
  HeaderStarFlourish,
  OrnateCornerHardware,
} from './components/OrnateFrame';
import { DeepDiveProvider, useDeepDive } from './components/DeepDive';
import { ReadingToneProvider } from './components/FoolModeKit';
import { ManualReader } from './components/ManualReader';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { QuickLogDrawer } from './components/QuickLogDrawer';
import { ToastProvider, useToast } from './components/ToastProvider';

const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);
const DrillWorkbench = lazy(() =>
  import('./components/InteractiveDrills').then((m) => ({ default: m.DrillWorkbench }))
);
const ForgeTowerStudio = lazy(() =>
  import('./components/ForgeTowerStudio').then((m) => ({ default: m.ForgeTowerStudio }))
);
const PatternAndKnowledgeStudio = lazy(() =>
  import('./components/PalaceAndPatternStudio').then((m) => ({
    default: m.PatternAndKnowledgeStudio,
  }))
);
const ScorecardAndGates = lazy(() =>
  import('./components/ScorecardAndGates').then((m) => ({ default: m.ScorecardAndGates }))
);
const ThemeSwitcherModal = lazy(() =>
  import('./components/ThemeSwitcherModal').then((m) => ({ default: m.ThemeSwitcherModal }))
);
import { useAndroidBackButton } from './hooks/useAndroidBackButton';
import {
  EXIT_GATES,
  MANUAL_CHAPTERS,
  PHASES,
  getRecommendedPrerequisite,
} from './data/manualData';
import {
  APPENDIX_A_TOOLS,
  DIAGNOSTIC_MATRIX,
  FORGE_TOWER_STATIONS,
  GLOSSARY_TERMS,
  HLAB_PROTOCOLS,
} from './data/referenceData';
import {
  getChapterScrollPosition,
  getLocalIsoDate,
  saveChapterScrollPosition,
  useCosStore,
} from './store/useCosStore';
import { softenLabel } from './data/foolModeData';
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
  const { lens, deepDiveMode, readingTone } = store.state.profile;
  const safeTone = readingTone === 'fool' ? 'fool' : 'standard';

  return (
    <ReadingToneProvider readingTone={safeTone} onChangeTone={store.setReadingTone}>
      <DeepDiveProvider deepDiveMode={deepDiveMode} lens={lens}>
        <AppShell store={store} />
      </DeepDiveProvider>
    </ReadingToneProvider>
  );
}

function AppShell({ store }: { store: ReturnType<typeof useCosStore> }) {
  const {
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
    setLastWorkspaceTab,
    setLastChapterId,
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
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [quickLogOpen, setQuickLogOpen] = useState(false);
  const [themeModalOpen, setThemeModalOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const moreMenuRef = useRef<HTMLButtonElement | null>(null);
  const moreMenuPanelRef = useRef<HTMLDivElement | null>(null);
  const [globalQuery, setGlobalQuery] = useState('');
  const [drillFocusRequest, setDrillFocusRequest] = useState<{
    domainId: string;
    drillId: string;
    nonce: number;
  } | null>(null);

  const { lens, modality, soundEnabled, deepDiveMode, currentMonth, bookmarks } = state.profile;
  const readingTone = state.profile.readingTone === 'fool' ? 'fool' : 'standard';
  const activeTheme = state.profile.theme || 'cyber-blue';
  const academicMode = Boolean(state.profile.academicMode);
  const restoredInitialScrollRef = useRef(false);
  const prevWorkspaceTabRef = useRef<WorkspaceTab>(workspaceTab);
  const lastBackPressRef = useRef(0);
  const [backupNudgeDismissed, setBackupNudgeDismissed] = useState(false);
  const [dismissedDailyNudgeDate, setDismissedDailyNudgeDate] = useState<string>(() => {
    try {
      return window.localStorage.getItem('msb_v17_dismissed_daily_nudge') || '';
    } catch {
      return '';
    }
  });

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
      const savedY = getChapterScrollPosition(chapterId);
      if (savedY > 0) {
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: savedY, behavior: 'auto' });
        });
      }
      return;
    }

    if (returningToManual) {
      const savedY = getChapterScrollPosition(chapterId);
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      });
    }
  }, [chapterId, workspaceTab]);

  // Persist manual reading scroll position (debounced, without triggering React re-renders)
  useEffect(() => {
    if (workspaceTab !== 'manual') return;
    let timer: number | null = null;
    const onScroll = () => {
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        saveChapterScrollPosition(chapterId, window.scrollY || 0);
      }, 250);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [chapterId, workspaceTab]);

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
        hits.push({
          label: `${c.partLabel}: ${c.title}`,
          sub: softenLabel(c.subtitle, readingTone === 'fool'),
          chapterId: c.id,
        });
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
  }, [globalQuery, readingTone]);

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
    if (themeModalOpen) {
      setThemeModalOpen(false);
      return true;
    }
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
    if (moreMenuOpen) {
      setMoreMenuOpen(false);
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

  const handleOneTapDailyLog = useCallback(
    (symbol: 'full' | 'mini' | 'rest') => {
      const todayLocalIso = getLocalIsoDate();
      const durationMinutes = symbol === 'full' ? 30 : symbol === 'mini' ? 15 : 0;
      const createdId = addDailyLog({
        date: todayLocalIso,
        symbol,
        phaseId: activePhase.id,
        modality,
        durationMinutes,
        sleepHours: 8.5,
        curfewKept: true,
        bdnfMovement: true,
        notes: '',
      });
      showToast({
        tone: 'success',
        title:
          symbol === 'full'
            ? '⭐ Full session logged'
            : symbol === 'mini'
            ? '🔸 Mini session logged'
            : '⭕ Rest day logged',
        detail: `${todayLocalIso}${durationMinutes > 0 ? ` · ${durationMinutes}m` : ''} · Tap Details to edit sleep/notes`,
        actionLabel: 'Undo',
        onAction: () => {
          deleteDailyLog(createdId);
          showToast({ tone: 'info', title: 'Session log undone', durationMs: 2200 });
        },
      });
    },
    [activePhase.id, addDailyLog, deleteDailyLog, modality, showToast]
  );

  useEffect(() => {
    if (!moreMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        moreMenuRef.current?.contains(target) ||
        moreMenuPanelRef.current?.contains(target)
      ) {
        return;
      }
      setMoreMenuOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreMenuOpen(false);
        moreMenuRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [moreMenuOpen]);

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

  const getPhaseSoftRec = (phaseId: string) => {
    if (state.profile.explorerMode) return null;
    return getRecommendedPrerequisite(phaseId, state.verifiedGates);
  };

  const isNinjaBlack = activeTheme === 'ninja-black';
  const isGildedRonin = activeTheme === 'gilded-ronin';
  const morePanelClasses = isNinjaBlack
    ? 'border-[#B08D57] bg-[#1A1714] text-[#E4D8C8]'
    : isGildedRonin
      ? 'border-[#C5A059] bg-[#1B1916] text-[#F2ECE1]'
      : 'border-[var(--border-frame-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]';
  const moreLabelClasses = isNinjaBlack
    ? 'text-[#B9A68B]'
    : isGildedRonin
      ? 'text-[#B8A88A]'
      : 'text-slate-400';
  const moreDividerClasses = isNinjaBlack
    ? 'border-[#3A2E20]'
    : isGildedRonin
      ? 'border-[#3D3222]'
      : 'border-[var(--border-subtle)]';
  const moreInputBoxClasses = isNinjaBlack
    ? 'border-[#6E5630] bg-[#120F0D] text-[#F2EAE0]'
    : isGildedRonin
      ? 'border-[#8C6B2D] bg-[#141311] text-[#F2ECE1]'
      : 'border-[var(--border-frame)] bg-[var(--bg-canvas)] text-[var(--text-primary)]';
  const moreButtonActiveClasses = isNinjaBlack
    ? 'border-[#B08D57] bg-[#4A1718] text-[#F2EAE0]'
    : isGildedRonin
      ? 'border-[#C5A059] bg-[#2C2418] text-[#F7EFDE]'
      : 'border-[var(--accent-primary)] bg-[var(--accent-active-bg)] text-[var(--accent-active-text)]';
  const moreButtonIdleClasses = isNinjaBlack
    ? 'border-[#4D3D24] bg-[#120F0D] text-[#C8B89F] hover:border-[#B08D57] hover:text-[#F2EAE0]'
    : isGildedRonin
      ? 'border-[#594624] bg-[#141311] text-[#CBBDA2] hover:border-[#C5A059] hover:text-[#F2ECE1]'
      : 'border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-300 hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)]';

  const renderTocList = () => (
    <div className="space-y-4">
      {bookmarks.length > 0 && (
        <div className="space-y-1">
          <div
            className={`px-2 text-[11px] font-semibold uppercase tracking-wider ${
              isNinjaBlack ? 'text-[#D4B475]' : 'text-amber-400'
            }`}
          >
            🔖 Bookmarked Chapters
          </div>
          {bookmarks
            .map((bId) => MANUAL_CHAPTERS.find((c) => c.id === bId))
            .filter(Boolean)
            .map((c) => {
              const vis = CHAPTER_VISUALS[c!.id];
              const isBmCurrent = chapterId === c!.id && workspaceTab === 'manual';
              return (
                <button
                  key={`bm-${c!.id}`}
                  type="button"
                  onClick={() => handleJumpChapter(c!.id)}
                  className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isNinjaBlack
                      ? isBmCurrent
                        ? 'bg-gradient-to-b from-[#4A1417] to-[#2A0B0D] border border-[#C5A059] text-[#F2EAE0] font-semibold'
                        : 'border border-transparent text-[#E4D8C8] hover:bg-[#1E1A16] hover:border-[#6E5630]'
                      : isBmCurrent
                        ? 'bg-[var(--accent-active-bg)] text-[var(--accent-active-text)] font-semibold'
                        : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <Bookmark
                    className={`h-3 w-3 shrink-0 ${
                      isNinjaBlack ? 'text-[#D4B475]' : 'text-amber-400'
                    }`}
                  />
                  <span aria-hidden="true">{vis.emoji}</span>
                  <span className="truncate">{c!.title}</span>
                </button>
              );
            })}
        </div>
      )}

      <div className="space-y-1.5">
        <div
          className={`px-2 text-[11px] font-semibold uppercase tracking-wider ${
            isNinjaBlack ? 'text-[#D4B475] tracking-[0.12em]' : 'text-slate-500'
          }`}
        >
          📖 V17 Codex Contents
        </div>
        {MANUAL_CHAPTERS.map((chap) => {
          const isCurrent = chapterId === chap.id && workspaceTab === 'manual';
          const linkedPhases = PHASES.filter((p) => p.chapterId === chap.id);
          const gateStats =
            linkedPhases.length > 0
              ? linkedPhases.reduce(
                  (acc, p) => {
                    const g = getPhaseGateProgress(p.id);
                    return {
                      done: acc.done + g.done,
                      total: acc.total + g.total,
                      allGreen: acc.allGreen && g.allGreen,
                    };
                  },
                  { done: 0, total: 0, allGreen: true }
                )
              : null;
          const recommendedNote =
            linkedPhases.length > 0
              ? linkedPhases
                  .map((p) => getPhaseSoftRec(p.id))
                  .find((r) => r !== null) ?? null
              : null;
          const vis = CHAPTER_VISUALS[chap.id];
          const pal = DOMAIN_PALETTES[vis.color];
          const statusEmoji = !gateStats
            ? null
            : gateStats.allGreen
            ? '✅'
            : recommendedNote
            ? '🧭'
            : gateStats.done > 0
            ? '🟡'
            : '⛩️';

          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => handleJumpChapter(chap.id)}
              className={`w-full rounded-md px-2.5 py-2 text-left transition-colors border ${
                isNinjaBlack
                  ? isCurrent
                    ? 'bg-gradient-to-b from-[#4A1417] to-[#2A0B0D] border-[#C5A059] text-[#F2EAE0] shadow-[inset_0_1px_0_rgba(212,180,117,0.2)]'
                    : 'bg-[#161310]/90 border-[#33291D] text-[#E4D8C8] hover:bg-[#1E1A16] hover:border-[#6E5630]'
                  : isCurrent
                    ? `${pal.surface} ${pal.border} text-slate-100`
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200 border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span
                  className={
                    isNinjaBlack
                      ? isCurrent
                        ? 'text-[#D4B475] font-semibold'
                        : 'text-[#A99882]'
                      : isCurrent
                        ? `${pal.text} font-semibold`
                        : 'text-slate-500'
                  }
                >
                  {chap.partLabel}
                </span>
                {gateStats && (
                  <span
                    title={recommendedNote?.reason}
                    className={`inline-flex items-center gap-1 font-mono-tabular ${
                      isNinjaBlack
                        ? gateStats.allGreen
                          ? 'text-[#D4B475]'
                          : recommendedNote
                            ? 'text-[#C99B63]'
                            : 'text-[#C99B63]'
                        : gateStats.allGreen
                          ? 'text-emerald-400'
                          : recommendedNote
                            ? 'text-amber-300/90'
                            : 'text-amber-300'
                    }`}
                  >
                    <span aria-hidden="true">{statusEmoji}</span>
                    {gateStats.done}/{gateStats.total}
                  </span>
                )}
              </div>
              <div
                className={`flex items-center gap-1.5 text-xs font-medium leading-snug mt-0.5 ${
                  isNinjaBlack
                    ? isCurrent
                      ? 'text-[#F2EAE0]'
                      : 'text-[#E4D8C8]'
                    : 'text-slate-200'
                }`}
              >
                <span aria-hidden="true" className="shrink-0">{vis.emoji}</span>
                <span className="truncate">{chap.title}</span>
              </div>
              {gateStats && gateStats.total > 0 && (
                <div
                  className={`mt-1.5 h-1 w-full rounded-full theme-progress-track overflow-hidden ${
                    isNinjaBlack ? 'border border-[#33291D]' : ''
                  }`}
                >
                  <div
                    className={`h-full transition-all duration-300 ${
                      isNinjaBlack
                        ? gateStats.allGreen
                          ? 'bg-[#C59B4E]'
                          : 'bg-gradient-to-r from-[#8F2E32] to-[#B08D57]'
                        : gateStats.allGreen
                          ? 'bg-emerald-400'
                          : pal.barFill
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

  const isBackupDue = useMemo(() => {
    if (backupNudgeDismissed) return false;
    if (state.dailyLogs.length < 3) return false;
    if (!state.profile.lastBackupAt) return true;
    const ageMs = Date.now() - new Date(state.profile.lastBackupAt).getTime();
    return Number.isFinite(ageMs) && ageMs > 14 * 24 * 60 * 60 * 1000;
  }, [backupNudgeDismissed, state.dailyLogs.length, state.profile.lastBackupAt]);

  const showDailyNudge =
    !streakMetrics.todayLogged && dismissedDailyNudgeDate !== streakMetrics.todayIso;

  const dismissDailyNudge = () => {
    setDismissedDailyNudgeDate(streakMetrics.todayIso);
    try {
      window.localStorage.setItem('msb_v17_dismissed_daily_nudge', streakMetrics.todayIso);
    } catch {
      // Ignore storage errors
    }
  };

  const tabLoadingFallback = (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-xs text-slate-400">
      Loading workspace…
    </div>
  );

  return (
    <div className="min-h-screen theme-app-shell text-[var(--text-primary)] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:border focus:border-[var(--border-frame-strong)] focus:bg-[var(--bg-surface)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-100 focus:shadow-lg"
      >
        Skip to main content
      </a>
      {/* ==================================================================== */}
      {/* STRICT 3-ZONE TOP HEADER                                             */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 h-14 sm:h-16 border-b border-[var(--border-frame)] bg-[var(--bg-header)] backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 sm:gap-6 px-3 sm:px-6">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => handleJumpChapter('overview')}
            className="flex items-center gap-2 text-left whitespace-nowrap shrink-0"
          >
            <HeaderCrestLogo activeTheme={activeTheme} />
            <span
              className={`font-editorial text-base sm:text-lg font-semibold tracking-tight inline-flex items-center ${
                isNinjaBlack ? 'text-[#E6D3B3]' : 'text-[var(--text-primary)]'
              }`}
            >
              <span>
                Mini Super Brain{' '}
                <span style={{ color: isNinjaBlack ? '#C84B4E' : 'var(--accent-primary)' }}>
                  V17
                </span>
              </span>
              <HeaderStarFlourish activeTheme={activeTheme} />
            </span>
          </button>

          {/* Zone 2: Single-line Workspace Links (Desktop / Tablet) */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6">
            {navTabs.map((tab) => {
              const active =
                workspaceTab === tab.id ||
                (tab.id === 'scorecard' && workspaceTab === 'logbook');
              const activeBorderStyle =
                active && activeTheme === 'gilded-ronin'
                  ? { borderColor: 'var(--accent-primary)', color: 'var(--text-primary)' }
                  : undefined;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWorkspaceTab(tab.id)}
                  style={activeBorderStyle}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-medium transition-colors px-1.5 py-1.5 border-b-2 ${
                    active
                      ? isNinjaBlack
                        ? 'ninja-header-tab-active font-semibold'
                        : activeTheme === 'cyber-blue'
                          ? `${tab.activeBorder} text-slate-100`
                          : 'text-[var(--text-primary)]'
                      : isNinjaBlack
                        ? 'border-transparent text-[#A99882] hover:text-[#E6D3B3]'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span aria-hidden="true">{tab.emoji}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Install App (when eligible) + Primary Backup CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={handleExportBackupWithToast}
              className={`${
                activeTheme === 'cyber-blue' ? 'theme-btn-primary' : 'theme-brass-btn'
              } inline-flex items-center gap-1.5 rounded-md px-3 sm:px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all`}
            >
              <OrnateCornerHardware variant="compact" />
              <Download
                className="h-3.5 w-3.5"
                style={{ color: activeTheme === 'cyber-blue' ? undefined : 'var(--accent-primary)' }}
              />
              <span className="hidden sm:inline">Export Backup</span>
              <span className="sm:hidden">Backup</span>
            </button>
          </div>
        </div>
        <HeaderCenterDiamond activeTheme={activeTheme} />
      </header>

      {/* ==================================================================== */}
      {/* COCKPIT WORKSPACE CONTROL BAR (SINGLE SCROLLABLE ROW ON DESKTOP)     */}
      {/* ==================================================================== */}
      <div className="relative z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-toolbar)]">
        <div className="relative mx-auto max-w-[1440px]">
          <div className="flex items-center gap-2 px-3 py-2 sm:px-6 sm:py-2.5 md:overflow-x-auto no-scrollbar">
            {/* Primary Strip: Contents + Compact Search + Command + Streak + Desktop Voice + One-Tap More */}
            <div className="flex w-full items-center gap-1.5 sm:gap-2 shrink-0">
              {workspaceTab === 'manual' && (
                <>
                  <button
                    type="button"
                    onClick={() => setMobileTocOpen(true)}
                    className={`lg:hidden theme-brass-control inline-flex min-h-[38px] sm:min-h-[34px] items-center gap-1.5 rounded-md border px-2 sm:px-2.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isNinjaBlack
                        ? 'border-[#6E5630] bg-[#1E1A16] text-[#E6D3B3] hover:border-[#B08D57]'
                        : 'border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-200 hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    <Menu className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                    <span className="hidden sm:inline">Chapters</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTocOpenDesktop((o) => !o)}
                    className={`hidden lg:inline-flex theme-brass-control items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isNinjaBlack
                        ? 'border-[#6E5630] bg-[#1E1A16] text-[#E6D3B3] hover:border-[#B08D57]'
                        : 'border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    {tocOpenDesktop ? (
                      <PanelLeftClose
                        className={`h-3.5 w-3.5 ${isNinjaBlack ? 'text-[#D4B475]' : 'text-slate-400'}`}
                      />
                    ) : (
                      <PanelLeftOpen className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                    )}
                    <span>Contents</span>
                  </button>
                </>
              )}

              <div className="relative flex-1 min-w-[96px] md:flex-none md:w-40 lg:w-44 xl:w-52 shrink-0">
                <Search
                  className={`h-3.5 w-3.5 absolute left-2.5 top-2.5 sm:top-2 ${
                    isNinjaBlack ? 'text-[#A99882]' : 'text-slate-500'
                  }`}
                />
                <input
                  type="text"
                  value={globalQuery}
                  onChange={(e) => {
                    const next = e.target.value;
                    setGlobalQuery(next);
                    if (next.trim()) setMoreMenuOpen(false);
                  }}
                  placeholder="Jump to chapter, H-Lab..."
                  aria-label="Jump to chapter, H-Lab, or symptom"
                  className={`theme-brass-control w-full rounded-md border pl-8 pr-7 py-2 sm:py-1.5 text-xs focus:outline-none ${
                    isNinjaBlack
                      ? 'border-[#6E5630] bg-[#1E1A16] text-[#F2EAE0] placeholder:text-[#8E7E69] focus:border-[#D4B475]'
                      : 'border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-100 placeholder:text-slate-500 focus:border-[var(--accent-primary)]'
                  }`}
                />
                {globalQuery && (
                  <button
                    type="button"
                    onClick={() => setGlobalQuery('')}
                    aria-label="Clear quick jump search"
                    className={`absolute right-2 top-2.5 sm:top-2 ${
                      isNinjaBlack ? 'text-[#A99882] hover:text-[#F2EAE0]' : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Command Palette Quick Trigger (Cmd/Ctrl+K) */}
              <button
                type="button"
                onClick={() => {
                  setMoreMenuOpen(false);
                  setCommandPaletteOpen(true);
                }}
                title="Open Command Palette (Cmd/Ctrl + K)"
                aria-label="Open Command Palette"
                className={`theme-brass-control inline-flex min-h-[38px] sm:min-h-[34px] items-center gap-1.5 rounded-md border px-2 sm:px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isNinjaBlack
                    ? 'border-[#6E5630] bg-[#1E1A16] text-[#E6D3B3] hover:border-[#B08D57]'
                    : 'border-[var(--border-frame)] bg-[var(--bg-canvas)] text-slate-300 hover:border-[var(--accent-primary)] hover:text-slate-100'
                }`}
              >
                <Command className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                <span className="hidden sm:inline font-mono-tabular">⌘K</span>
              </button>

              {/* Quick-Log & Streak Drawer Trigger */}
              <button
                type="button"
                onClick={() => {
                  setMoreMenuOpen(false);
                  setQuickLogOpen(true);
                }}
                title="Open Daily Quick-Log & Streak"
                className={`inline-flex min-h-[38px] sm:min-h-[34px] items-center gap-1.5 rounded-md border px-2 sm:px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isNinjaBlack
                    ? streakMetrics.todayLogged
                      ? 'border-[#C59B4E] bg-[#4A1718] text-[#F2EAE0] theme-streak-glow'
                      : 'border-[#B08D57] bg-[#241312] text-[#E6D3B3] hover:border-[#D4B475] theme-streak-glow'
                    : `${
                        streakMetrics.todayLogged
                          ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-200 hover:border-emerald-400'
                          : 'border-amber-500/55 bg-amber-500/15 text-amber-200 hover:border-amber-400'
                      } ${activeTheme !== 'cyber-blue' ? 'theme-streak-glow' : ''}`
                }`}
              >
                <Flame
                  className={`h-3.5 w-3.5 shrink-0 ${isNinjaBlack ? 'text-[#D4B475]' : ''}`}
                />
                <span className="font-mono-tabular">{streakMetrics.currentStreak}d</span>
                <span className="hidden 2xl:inline">
                  · {streakMetrics.todayLogged ? 'Logged' : 'Log Today'}
                </span>
              </button>

              {/* Reading Tone: Standard vs Fool Mode (visible on desktop; also inside More on mobile) */}
              <div
                className={`hidden md:flex md:ml-auto items-center rounded-md border p-0.5 shrink-0 text-xs ${
                  isNinjaBlack
                    ? 'border-[#6E5630] bg-[#1E1A16]'
                    : isGildedRonin
                      ? 'border-[#8C6B2D] bg-[#141311]'
                      : 'border-[var(--border-frame)] bg-[var(--bg-canvas)]'
                }`}
                title="Switch coaching voice between Standard Manual and Fool Mode (warm plain English, deep science tucked into collapsible notes)"
              >
                <button
                  type="button"
                  onClick={() => setReadingTone('standard')}
                  aria-pressed={readingTone === 'standard'}
                  className={`rounded border px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isNinjaBlack
                      ? readingTone === 'standard'
                        ? 'bg-[#4A1718] border-[#B08D57] text-[#F2EAE0]'
                        : 'border-transparent text-[#A99882] hover:text-[#E6D3B3]'
                      : isGildedRonin
                        ? readingTone === 'standard'
                          ? 'bg-[#2C2418] border-[#C5A059] text-[#F7EFDE]'
                          : 'border-transparent text-[#B8A88A] hover:text-[#F2ECE1]'
                        : readingTone === 'standard'
                          ? 'border-transparent bg-slate-700/70 text-slate-100'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  onClick={() => setReadingTone('fool')}
                  aria-pressed={readingTone === 'fool'}
                  className={`rounded border px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isNinjaBlack
                      ? readingTone === 'fool'
                        ? 'bg-[#4A1718] border-[#B08D57] text-[#F2EAE0]'
                        : 'border-transparent text-[#A99882] hover:text-[#E6D3B3]'
                      : isGildedRonin
                        ? readingTone === 'fool'
                          ? 'bg-[#2C2418] border-[#C5A059] text-[#F7EFDE]'
                          : 'border-transparent text-[#B8A88A] hover:text-[#F2ECE1]'
                        : readingTone === 'fool'
                          ? 'border-transparent bg-amber-500/20 text-amber-200'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Fool Mode
                </button>
              </div>

              {/* One-tap More Controls Trigger (desktop + mobile) */}
              <button
                ref={moreMenuRef}
                type="button"
                onClick={() => {
                  setMoreMenuOpen((open) => {
                    const next = !open;
                    if (next) setGlobalQuery('');
                    return next;
                  });
                }}
                aria-expanded={moreMenuOpen}
                aria-controls="more-workspace-controls"
                className={`theme-brass-control inline-flex min-h-[38px] sm:min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  moreMenuOpen ? moreButtonActiveClasses : moreButtonIdleClasses
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                <span>More</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${moreMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Detached More Controls Popover (rendered outside overflow-x-auto track so it never clips) */}
          {moreMenuOpen && (
            <div
              id="more-workspace-controls"
              ref={moreMenuPanelRef}
              role="region"
              aria-label="More workspace controls"
              className={`absolute left-3 right-3 sm:left-auto sm:right-6 sm:w-80 top-full mt-1 z-50 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-xl border p-3.5 shadow-2xl space-y-3 text-xs ${morePanelClasses}`}
            >
              {/* Reading Voice (Mobile only — visible on desktop toolbar) */}
              <div className={`space-y-1.5 md:hidden border-b pb-2.5 ${moreDividerClasses}`}>
                <div className={`text-[11px] font-semibold uppercase tracking-wider ${moreLabelClasses}`}>
                  Reading Voice
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setReadingTone('standard')}
                    aria-pressed={readingTone === 'standard'}
                    className={`rounded-md border px-2 py-2 font-medium transition-colors ${
                      readingTone === 'standard' ? moreButtonActiveClasses : moreButtonIdleClasses
                    }`}
                  >
                    Standard
                  </button>
                  <button
                    type="button"
                    onClick={() => setReadingTone('fool')}
                    aria-pressed={readingTone === 'fool'}
                    className={`rounded-md border px-2 py-2 font-medium transition-colors ${
                      readingTone === 'fool' ? moreButtonActiveClasses : moreButtonIdleClasses
                    }`}
                  >
                    Fool Mode
                  </button>
                </div>
              </div>

              {/* Phase, Month & Gates */}
              <div className="space-y-1.5">
                <div className={`text-[11px] font-semibold uppercase tracking-wider ${moreLabelClasses}`}>
                  Active Phase &amp; Progress
                </div>
                <div className={`flex items-center gap-1.5 rounded-md border px-2.5 py-2 sm:py-1.5 ${moreInputBoxClasses}`}>
                  <Compass className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                  <select
                    aria-label="Active COS Phase"
                    value={activePhase.id}
                    onChange={(e) => setActivePhase(e.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-xs font-medium text-inherit focus:outline-none cursor-pointer"
                  >
                    {PHASES.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                        className="bg-[var(--bg-canvas)] text-[var(--text-primary)]"
                      >
                        {p.numberLabel}
                      </option>
                    ))}
                  </select>
                  <span className={moreLabelClasses}>·</span>
                  <label className={`inline-flex items-center gap-1 ${moreLabelClasses}`}>
                    Mo
                    <input
                      type="number"
                      min={1}
                      max={42}
                      value={currentMonth}
                      onChange={(e) => setCurrentMonth(Number(e.target.value))}
                      className={`w-9 bg-transparent font-mono-tabular focus:outline-none ${
                        isNinjaBlack
                          ? 'text-[#F2EAE0]'
                          : isGildedRonin
                            ? 'text-[#F2ECE1]'
                            : 'text-[var(--text-primary)]'
                      }`}
                    />
                  </label>
                </div>
                <div className={`text-[11px] font-mono-tabular ${moreLabelClasses}`}>
                  {totalGatesDone}/{EXIT_GATES.length}{' '}
                  {readingTone === 'fool' ? 'Check-Ins Done' : 'Exit Gates Verified'}
                </div>
              </div>

              {/* Lens: Brain Crew vs Neuro-Engineer */}
              <div className={`space-y-1.5 border-t pt-2.5 ${moreDividerClasses}`}>
                <div className={`text-[11px] font-semibold uppercase tracking-wider ${moreLabelClasses}`}>
                  Explanation Lens
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLens('crew')}
                    aria-pressed={lens === 'crew'}
                    className={`rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                      lens === 'crew' ? moreButtonActiveClasses : moreButtonIdleClasses
                    }`}
                  >
                    🎭 Brain Crew
                  </button>
                  <button
                    type="button"
                    onClick={() => setLens('neuro')}
                    aria-pressed={lens === 'neuro'}
                    className={`rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                      lens === 'neuro' ? moreButtonActiveClasses : moreButtonIdleClasses
                    }`}
                  >
                    🧠 Neuro-Engineer
                  </button>
                </div>
              </div>

              {/* Modality: Embodied vs Silent */}
              <div className={`space-y-1.5 border-t pt-2.5 ${moreDividerClasses}`}>
                <div className={`text-[11px] font-semibold uppercase tracking-wider ${moreLabelClasses}`}>
                  Practice Modality
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setModality('embodied')}
                    aria-pressed={modality === 'embodied'}
                    className={`rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                      modality === 'embodied' ? moreButtonActiveClasses : moreButtonIdleClasses
                    }`}
                  >
                    🗣️ Embodied
                  </button>
                  <button
                    type="button"
                    onClick={() => setModality('silent')}
                    aria-pressed={modality === 'silent'}
                    className={`rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                      modality === 'silent' ? moreButtonActiveClasses : moreButtonIdleClasses
                    }`}
                  >
                    🤫 Silent
                  </button>
                </div>
              </div>

              {/* Quick Toggles */}
              <div className={`grid grid-cols-2 gap-1.5 border-t pt-2.5 ${moreDividerClasses}`}>
                <button
                  type="button"
                  onClick={toggleDeepDiveMode}
                  aria-pressed={deepDiveMode}
                  className={`rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                    deepDiveMode ? moreButtonActiveClasses : moreButtonIdleClasses
                  }`}
                >
                  🔍 Deep-Dive: {deepDiveMode ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={handleToggleAcademicWithToast}
                  aria-pressed={academicMode}
                  className={`rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                    academicMode ? moreButtonActiveClasses : moreButtonIdleClasses
                  }`}
                >
                  🎓 Academic: {academicMode ? 'On' : 'Off'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMoreMenuOpen(false);
                    setThemeModalOpen(true);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${moreButtonIdleClasses}`}
                >
                  <Palette className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                  <span>Themes</span>
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-pressed={soundEnabled}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 sm:py-1.5 font-medium transition-colors ${
                    soundEnabled ? moreButtonActiveClasses : moreButtonIdleClasses
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5" style={{ color: 'var(--accent-primary)' }} />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 opacity-70" />
                  )}
                  <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Search dropdown rendered outside overflow-x-auto track so results never clip */}
          {searchHits.length > 0 && (
            <div
              className={`absolute left-3 right-3 sm:left-6 sm:right-auto sm:w-96 top-full mt-1 z-50 rounded-md border shadow-2xl divide-y max-h-72 overflow-y-auto ${
                isNinjaBlack
                  ? 'border-[#A68446] bg-[#171411] divide-[#33291D]'
                  : 'border-[var(--border-frame)] bg-[var(--bg-surface)] divide-slate-800'
              }`}
            >
              {searchHits.map((hit, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpChapter(hit.chapterId)}
                  className={`w-full px-3 py-2.5 text-left transition-colors ${
                    isNinjaBlack ? 'hover:bg-[#241E19]' : 'hover:bg-slate-800/70'
                  }`}
                >
                  <div className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {hit.label}
                  </div>
                  <div className={`text-[11px] truncate ${isNinjaBlack ? 'text-[#A99882]' : 'text-slate-400'}`}>
                    {hit.sub}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* MOBILE SLIDE-OUT TOC DRAWER                                          */}
      {/* ==================================================================== */}
      {mobileTocOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-black/65"
            onClick={() => setMobileTocOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[88vw] bg-[var(--bg-surface)] border-r border-[var(--border-frame)] p-4 pb-20 overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-3">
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
            <div className="sticky top-24 theme-framed-card theme-corner-bevels rounded-lg">
              <OrnateCornerHardware variant="card" />
              <div className="relative z-10 max-h-[calc(100vh-7rem)] overflow-y-auto p-3">
                {renderTocList()}
              </div>
            </div>
          </aside>
        )}

        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1 focus:outline-none">
          {(showDailyNudge || isBackupDue) && (
            <div className="mb-4 space-y-2">
              {showDailyNudge && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-frame)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs">
                  <div className="min-w-0 flex-1 text-slate-200 leading-snug">
                    <span className="font-semibold text-amber-300">
                      {readingTone === 'fool' ? "Today's gentle check-in:" : "Today's Session:"}
                    </span>{' '}
                    <span>
                      {activePhase.numberLabel} ({activePhase.dailyCommitment}) —{' '}
                      {readingTone === 'fool'
                        ? activePhase.kidSummary
                        : activePhase.keyExitGatesSummary}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOneTapDailyLog('full')}
                      className="rounded border border-emerald-500/45 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25"
                      title="Log a 30-minute Full session for today (with Undo)"
                    >
                      ⭐ Full
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOneTapDailyLog('mini')}
                      className="rounded border border-amber-500/45 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/25"
                      title="Log a 15-minute Mini session for today (with Undo)"
                    >
                      🔸 Mini
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOneTapDailyLog('rest')}
                      className="rounded border border-slate-600/70 bg-slate-700/30 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700/50"
                      title="Log a planned Rest day for today (with Undo)"
                    >
                      ⭕ Rest
                    </button>
                    <button
                      type="button"
                      onClick={() => setWorkspaceTab('drills')}
                      className="rounded border border-[var(--border-frame)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:border-[var(--accent-primary)]"
                    >
                      Start Drills
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuickLogOpen(true)}
                      className="rounded border border-transparent px-2 py-1 text-[11px] font-medium text-slate-400 hover:text-slate-100"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={dismissDailyNudge}
                      aria-label="Dismiss today's session nudge"
                      className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
              {isBackupDue && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-500/35 bg-amber-950/20 px-3.5 py-2 text-xs">
                  <span className="text-amber-100 leading-snug">
                    {state.profile.lastBackupAt
                      ? 'Backup reminder: it has been over 14 days since your last saved copy.'
                      : 'Safety nudge: you have 3+ logged sessions stored locally—save a quick backup copy anytime.'}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleExportBackupWithToast}
                      className="rounded border border-amber-400/50 bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-100 hover:bg-amber-500/30"
                    >
                      Export Backup
                    </button>
                    <button
                      type="button"
                      onClick={() => setBackupNudgeDismissed(true)}
                      aria-label="Dismiss backup reminder"
                      className="rounded p-1 text-amber-300/80 hover:bg-amber-900/40 hover:text-amber-100"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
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

          <Suspense fallback={tabLoadingFallback}>
          {workspaceTab === 'drills' && (
            <DrillWorkbench
              modality={modality}
              soundEnabled={soundEnabled}
              activePhaseId={activePhase.id}
              activePhaseLabel={activePhase.numberLabel}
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
          </Suspense>
          </div>
        </main>
      </div>

      {/* ==================================================================== */}
      {/* MOBILE BOTTOM NAVIGATION BAR (THUMB-FRIENDLY)                        */}
      {/* ==================================================================== */}
      <nav
        aria-label="Primary Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-frame)] bg-[var(--bg-header)] backdrop-blur px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_rgba(0,0,0,0.45)]"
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
                style={
                  active && activeTheme !== 'cyber-blue'
                    ? { color: 'var(--accent-primary)', borderTopColor: 'var(--accent-primary)' }
                    : undefined
                }
                className={`flex flex-col items-center justify-center gap-1 py-2 min-h-[56px] text-[11px] font-medium border-t-2 transition-all ${
                  active
                    ? activeTheme === 'cyber-blue'
                      ? `${tab.activeText} font-semibold border-transparent`
                      : 'theme-bottom-nav-active font-semibold'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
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

      {commandPaletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            open={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
            lens={lens}
            readingTone={readingTone}
            modality={modality}
            soundEnabled={soundEnabled}
            deepDiveMode={deepDiveMode}
            academicMode={academicMode}
            bookmarks={bookmarks}
            onJumpChapter={handleJumpChapter}
            onNavigateWorkspace={setWorkspaceTab}
            onOpenQuickLog={() => setQuickLogOpen(true)}
            onOpenThemeModal={() => setThemeModalOpen(true)}
            onToggleLens={() => setLens(lens === 'crew' ? 'neuro' : 'crew')}
            onToggleReadingTone={() => {
              const next = readingTone === 'fool' ? 'standard' : 'fool';
              setReadingTone(next);
              showToast({
                tone: 'success',
                title:
                  next === 'fool'
                    ? 'Fool Mode enabled (Plain English)'
                    : 'Standard Mode restored',
                durationMs: 2200,
              });
            }}
            onToggleModality={() => setModality(modality === 'embodied' ? 'silent' : 'embodied')}
            onToggleDeepDive={toggleDeepDiveMode}
            onToggleAcademicMode={handleToggleAcademicWithToast}
            onToggleSound={toggleSound}
            onCopyBackup={() => {
              void handleCopyBackupWithToast();
            }}
            onExportBackup={handleExportBackupWithToast}
          />
        </Suspense>
      )}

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

      {themeModalOpen && (
        <Suspense fallback={null}>
          <ThemeSwitcherModal
            open={themeModalOpen}
            currentTheme={activeTheme}
            onClose={() => setThemeModalOpen(false)}
            onApplyTheme={(nextTheme) => {
              setTheme(nextTheme);
              const labels: Record<typeof nextTheme, string> = {
                'cyber-blue': 'Classic Cyber Blue',
                'ninja-black': 'Ninja Black (Red & Gold)',
                'gilded-ronin': 'Gilded Ronin',
              };
              showToast({
                tone: 'success',
                title: `Theme applied: ${labels[nextTheme]}`,
                durationMs: 2200,
              });
            }}
          />
        </Suspense>
      )}

      <OfflineIndicator />
    </div>
  );
}

export default App;
