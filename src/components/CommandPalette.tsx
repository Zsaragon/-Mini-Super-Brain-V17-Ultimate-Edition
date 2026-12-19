import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowUp,
  BookOpen,
  CalendarCheck,
  Castle,
  ClipboardCheck,
  Copy,
  Download,
  Flame,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { MANUAL_CHAPTERS, PHASES } from '../data/manualData';
import {
  APPENDIX_A_TOOLS,
  DIAGNOSTIC_MATRIX,
  FORGE_TOWER_STATIONS,
  GLOSSARY_TERMS,
  HLAB_PROTOCOLS,
} from '../data/referenceData';
import { CHAPTER_VISUALS, WORKSPACE_THEMES } from '../data/visualSemantics';
import type { ManualChapterId, ReadingTone, TrainingModality, ViewLens, WorkspaceTab } from '../types/cos';
import { OrnateCornerHardware } from './OrnateFrame';

interface PaletteItem {
  id: string;
  category: 'Action' | 'Workspace' | 'Chapter' | 'Phase' | 'H-Lab' | 'Forge' | 'Glossary' | 'Fix';
  title: string;
  subtitle: string;
  emoji?: string;
  keywords: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lens: ViewLens;
  readingTone: ReadingTone;
  modality: TrainingModality;
  soundEnabled: boolean;
  deepDiveMode: boolean;
  academicMode: boolean;
  bookmarks: string[];
  onJumpChapter: (id: ManualChapterId) => void;
  onNavigateWorkspace: (tab: WorkspaceTab) => void;
  onOpenQuickLog: () => void;
  onOpenThemeModal: () => void;
  onToggleLens: () => void;
  onToggleReadingTone: () => void;
  onToggleModality: () => void;
  onToggleDeepDive: () => void;
  onToggleAcademicMode: () => void;
  onToggleSound: () => void;
  onCopyBackup: () => void;
  onExportBackup: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  lens,
  readingTone,
  modality,
  soundEnabled,
  deepDiveMode,
  academicMode,
  bookmarks,
  onJumpChapter,
  onNavigateWorkspace,
  onOpenQuickLog,
  onOpenThemeModal,
  onToggleLens,
  onToggleReadingTone,
  onToggleModality,
  onToggleDeepDive,
  onToggleAcademicMode,
  onToggleSound,
  onCopyBackup,
  onExportBackup,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const items: PaletteItem[] = [
      {
        id: 'act-quick-log',
        category: 'Action',
        title: "Log Today's Session",
        subtitle: 'Open Daily Quick-Log Drawer (Full / Mini / Rest + Rule 3)',
        emoji: '⭐',
        keywords: 'daily log check in streak sleep curfew bdnf',
        onSelect: () => {
          onClose();
          onOpenQuickLog();
        },
      },
      {
        id: 'act-theme',
        category: 'Action',
        title: 'Change Appearance & Theme',
        subtitle: 'Switch between Classic Cyber Blue, Ninja Black, and Gilded Ronin',
        emoji: '🎨',
        keywords: 'theme appearance color palette ninja black gilded ronin cyber blue dark',
        onSelect: () => {
          onClose();
          onOpenThemeModal();
        },
      },
      {
        id: 'act-lens',
        category: 'Action',
        title: `Switch Lens to ${lens === 'crew' ? 'Neuro-Engineer' : 'Brain Crew'}`,
        subtitle: 'Toggle between kid-friendly analogies and clinical neuroscience',
        emoji: lens === 'crew' ? '🧠' : '🎭',
        keywords: 'lens brain crew neuro engineer view mode',
        onSelect: () => {
          onToggleLens();
          onClose();
        },
      },
      {
        id: 'act-reading-tone',
        category: 'Action',
        title: `Switch Reading Tone to ${readingTone === 'fool' ? 'Standard' : 'Fool Mode'}`,
        subtitle:
          readingTone === 'fool'
            ? 'Restore original Standard Manual voice across all screens'
            : 'Plain English coaching with deep science tucked into collapsible Science Notes',
        emoji: readingTone === 'fool' ? '📘' : '🪶',
        keywords: 'fool mode standard plain english thompson reading tone coaching calm easy',
        onSelect: () => {
          onToggleReadingTone();
          onClose();
        },
      },
      {
        id: 'act-modality',
        category: 'Action',
        title: `Switch Modality to ${modality === 'embodied' ? 'Silent' : 'Embodied'}`,
        subtitle: 'Adapt drill targets between vocal/gesture and silent execution',
        emoji: modality === 'embodied' ? '🤫' : '🗣️',
        keywords: 'modality embodied silent vocal training',
        onSelect: () => {
          onToggleModality();
          onClose();
        },
      },
      {
        id: 'act-deepdive',
        category: 'Action',
        title: `${deepDiveMode ? 'Disable' : 'Enable'} Deep-Dive Mode`,
        subtitle: 'Toggle inline concept highlights and step-by-step why popovers',
        emoji: '🔍',
        keywords: 'deep dive explain why popover terms',
        onSelect: () => {
          onToggleDeepDive();
          onClose();
        },
      },
      {
        id: 'act-academic',
        category: 'Action',
        title: `${academicMode ? 'Disable' : 'Enable'} Academic Mode (Appendix A & Schedule)`,
        subtitle: 'Toggle optional 9-tool academic toolkit & Mon–Fri plug-in schedule',
        emoji: '🎓',
        keywords: 'academic appendix cornell keyword number pegs binary memory town schedule',
        onSelect: () => {
          onToggleAcademicMode();
          onClose();
        },
      },
      {
        id: 'act-sound',
        category: 'Action',
        title: `${soundEnabled ? 'Mute' : 'Enable'} Drill Audio Cues`,
        subtitle: 'Control metronome clicks and spoken dual-n-back letters',
        emoji: soundEnabled ? '🔇' : '🔊',
        keywords: 'sound audio mute volume metronome cues',
        onSelect: () => {
          onToggleSound();
          onClose();
        },
      },
      {
        id: 'act-copy-backup',
        category: 'Action',
        title: 'Copy Backup JSON to Clipboard',
        subtitle: 'Copy full local state JSON for quick notes or device transfer',
        emoji: '📋',
        keywords: 'copy clipboard json backup export share',
        onSelect: () => {
          onCopyBackup();
          onClose();
        },
      },
      {
        id: 'act-download-backup',
        category: 'Action',
        title: 'Download JSON Backup File',
        subtitle: 'Save a local .json snapshot of logs, gates, palaces, and Forge runs',
        emoji: '💾',
        keywords: 'download file json backup export',
        onSelect: () => {
          onExportBackup();
          onClose();
        },
      },
      {
        id: 'act-top',
        category: 'Action',
        title: 'Scroll to Top of Page',
        subtitle: 'Jump back to the top of the current view',
        emoji: '⬆️',
        keywords: 'scroll top header',
        onSelect: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
    ];

    const workspaceEntries: { tab: WorkspaceTab; label: string; sub: string }[] = [
      { tab: 'manual', label: WORKSPACE_THEMES.manual.label, sub: 'Read the 42-month interactive COS manual' },
      { tab: 'drills', label: WORKSPACE_THEMES.drills.label, sub: 'Run live timers, metronomes, and cognitive drills' },
      { tab: 'forge', label: WORKSPACE_THEMES.forge.label, sub: 'Walk through the 7-station decision engine' },
      { tab: 'palaces', label: WORKSPACE_THEMES.palaces.label, sub: 'Edit 5 Memory Palaces, patterns, and mental models' },
      { tab: 'scorecard', label: WORKSPACE_THEMES.scorecard.label, sub: 'Check 28-day scorecard, Boss Tests, and Exit Gates' },
      { tab: 'logbook', label: 'Activity Logbook & Backup Vault', sub: 'Filter all logs, notes, and import/export JSON' },
    ];

    workspaceEntries.forEach((ws) => {
      const theme = WORKSPACE_THEMES[ws.tab === 'logbook' ? 'scorecard' : ws.tab];
      items.push({
        id: `ws-${ws.tab}`,
        category: 'Workspace',
        title: ws.label,
        subtitle: ws.sub,
        emoji: theme.emoji,
        keywords: `workspace tab ${ws.label} ${ws.sub}`,
        onSelect: () => {
          onNavigateWorkspace(ws.tab);
          onClose();
        },
      });
    });

    MANUAL_CHAPTERS.forEach((chap) => {
      const vis = CHAPTER_VISUALS[chap.id];
      const bookmarked = bookmarks.includes(chap.id);
      items.push({
        id: `chap-${chap.id}`,
        category: 'Chapter',
        title: `${chap.partLabel}: ${chap.title}`,
        subtitle: `${bookmarked ? 'Bookmarked · ' : ''}${chap.subtitle}`,
        emoji: vis.emoji,
        keywords: `${chap.partLabel} ${chap.title} ${chap.subtitle} ${chap.months || ''} ${bookmarked ? 'bookmark' : ''}`,
        onSelect: () => {
          onJumpChapter(chap.id);
          onClose();
        },
      });
    });

    PHASES.forEach((p) => {
      items.push({
        id: `phase-${p.id}`,
        category: 'Phase',
        title: `${p.numberLabel}: ${p.title}`,
        subtitle: `${p.months} · ${p.dailyCommitment}`,
        emoji: '🧭',
        keywords: `${p.numberLabel} ${p.title} ${p.months} ${p.kidSummary} ${p.neuroFocus}`,
        onSelect: () => {
          onJumpChapter(p.chapterId);
          onClose();
        },
      });
    });

    HLAB_PROTOCOLS.forEach((h) => {
      items.push({
        id: `hlab-${h.code}`,
        category: 'H-Lab',
        title: `${h.code} · ${h.title}`,
        subtitle: `${h.domainName} · ${h.tier}`,
        emoji: '🧪',
        keywords: `${h.code} ${h.title} ${h.domainName} ${h.crewAnalogy}`,
        onSelect: () => {
          onJumpChapter('part-5-hlabs');
          onClose();
        },
      });
    });

    FORGE_TOWER_STATIONS.forEach((st) => {
      items.push({
        id: `forge-${st.station}`,
        category: 'Forge',
        title: st.name,
        subtitle: `${st.layerTitle} · ${st.subtitle}`,
        emoji: '🔥',
        keywords: `${st.name} ${st.subtitle} ${st.layerTitle}`,
        onSelect: () => {
          onJumpChapter('part-7-forge-tower');
          onClose();
        },
      });
    });

    DIAGNOSTIC_MATRIX.forEach((m) => {
      items.push({
        id: `fix-${m.id}`,
        category: 'Fix',
        title: m.symptom,
        subtitle: m.remediation,
        emoji: '🩺',
        keywords: `${m.symptom} ${m.bottleneck} ${m.remediation}`,
        onSelect: () => {
          onJumpChapter('part-6-appendix');
          onClose();
        },
      });
    });

    GLOSSARY_TERMS.forEach((g) => {
      items.push({
        id: `gloss-${g.term}`,
        category: 'Glossary',
        title: g.term,
        subtitle: g.definition,
        emoji: '📘',
        keywords: `${g.term} ${g.definition} ${g.crewNote}`,
        onSelect: () => {
          onJumpChapter('part-6-appendix');
          onClose();
        },
      });
    });

    APPENDIX_A_TOOLS.forEach((tool) => {
      items.push({
        id: `appa-${tool.id}`,
        category: 'Glossary',
        title: `Appendix A #${tool.number}: ${tool.title}`,
        subtitle: `${tool.bestFor} · ${tool.cosIntegration}`,
        emoji: '🎓',
        keywords: `appendix academic ${tool.title} ${tool.bestFor} ${tool.cosIntegration}`,
        onSelect: () => {
          onJumpChapter('part-6-appendix');
          onClose();
        },
      });
    });

    return items;
  }, [
    academicMode,
    bookmarks,
    deepDiveMode,
    lens,
    modality,
    onClose,
    onCopyBackup,
    onExportBackup,
    onJumpChapter,
    onNavigateWorkspace,
    onOpenQuickLog,
    onOpenThemeModal,
    onToggleAcademicMode,
    onToggleDeepDive,
    onToggleLens,
    onToggleModality,
    onToggleSound,
    soundEnabled,
  ]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Prioritize Quick Actions + Workspaces + Bookmarked Chapters when query is empty
      const actions = allItems.filter((i) => i.category === 'Action').slice(0, 5);
      const workspaces = allItems.filter((i) => i.category === 'Workspace');
      const bookmarked = allItems.filter(
        (i) => i.category === 'Chapter' && bookmarks.includes(i.id.replace('chap-', ''))
      );
      return [...actions, ...workspaces, ...bookmarked].slice(0, 14);
    }

    const terms = q.split(/\s+/).filter(Boolean);
    return allItems
      .filter((item) => {
        const hay = `${item.title} ${item.subtitle} ${item.keywords} ${item.category}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      })
      .slice(0, 18);
  }, [allItems, bookmarks, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector(`[data-palette-index="${activeIndex}"]`);
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((idx) => (results.length > 0 ? (idx + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((idx) => (results.length > 0 ? (idx - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      results[activeIndex].onSelect();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    }
  };

  const renderCategoryIcon = (cat: PaletteItem['category'], emoji?: string) => {
    if (emoji) return <span aria-hidden="true" className="text-sm leading-none">{emoji}</span>;
    switch (cat) {
      case 'Workspace':
        return <BookOpen className="h-4 w-4 text-sky-400" />;
      case 'Action':
        return <Sparkles className="h-4 w-4 text-amber-400" />;
      case 'H-Lab':
        return <Activity className="h-4 w-4 text-emerald-400" />;
      case 'Forge':
        return <Flame className="h-4 w-4 text-amber-400" />;
      default:
        return <CompassIconFallback cat={cat} />;
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-[8vh] sm:pt-[12vh]"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl rounded-xl border border-[var(--border-frame-strong)] bg-[var(--bg-surface)] shadow-2xl animate-panel-reveal theme-corner-bevels">
        <OrnateCornerHardware variant="card" showDiamonds={false} />
        <div className="overflow-hidden rounded-[inherit]">
        <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] px-3.5 py-2.5">
          <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Jump to chapter, H-Lab, Forge station, or action..."
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[var(--border-frame)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-mono-tabular text-slate-400 hover:text-slate-200 whitespace-nowrap"
          >
            Esc
          </button>
        </div>

        <div ref={listRef} className="max-h-[62vh] overflow-y-auto divide-y divide-slate-800/60 p-1.5">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-xs text-slate-400">
              No matching chapters, protocols, or actions for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  data-palette-index={idx}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={item.onSelect}
                  className={`flex w-full min-h-[46px] items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                    selected
                      ? 'bg-[var(--accent-active-bg)] text-[var(--accent-active-text)]'
                      : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[var(--border-frame)] bg-[var(--bg-canvas)]">
                      {renderCategoryIcon(item.category, item.emoji)}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-xs sm:text-sm font-medium text-slate-100">
                        {item.title}
                      </div>
                      <div className="truncate text-[11px] text-slate-400">{item.subtitle}</div>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] font-mono-tabular text-slate-500">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>·</span>
            <span>Enter Open</span>
          </div>
          <div className="flex items-center gap-2 font-mono-tabular">
            {soundEnabled ? (
              <Volume2 className="h-3 w-3" style={{ color: 'var(--accent-primary)' }} />
            ) : (
              <VolumeX className="h-3 w-3" />
            )}
            <span>{lens === 'crew' ? 'Brain Crew' : 'Neuro'}</span>
            <span>·</span>
            <span>{modality === 'embodied' ? 'Embodied' : 'Silent'}</span>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
};

const CompassIconFallback: React.FC<{ cat: PaletteItem['category'] }> = ({ cat }) => {
  if (cat === 'Chapter') return <BookOpen className="h-4 w-4 text-sky-400" />;
  if (cat === 'Phase') return <CalendarCheck className="h-4 w-4 text-emerald-400" />;
  if (cat === 'Fix') return <ClipboardCheck className="h-4 w-4 text-rose-400" />;
  if (cat === 'Glossary') return <Castle className="h-4 w-4 text-violet-400" />;
  return <ArrowUp className="h-4 w-4 text-slate-400" />;
};

export { Copy, Download };
