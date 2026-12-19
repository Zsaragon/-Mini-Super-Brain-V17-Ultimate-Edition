import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Pin, PinOff, Search, X } from 'lucide-react';
import {
  DEEP_DIVE_ENTRY_COLORS,
  DEEP_DIVE_TERM_PATTERNS,
  getCachedDeepDiveEntries,
  hasDeepDiveEntry,
  loadDeepDiveEntries,
} from '../data/deepDiveIndex';
import type { DeepDiveEntry } from '../data/deepDiveCoreData';
import { JARGON_PLAIN_MAP } from '../data/foolModeData';
import { DOMAIN_PALETTES } from '../data/visualSemantics';
import type { ViewLens } from '../types/cos';
import { ScienceNotesDrawer, useReadingTone } from './FoolModeKit';

interface AnchorRect {
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
}

interface DeepDiveContextValue {
  deepDiveMode: boolean;
  lens: ViewLens;
  activeId: string | null;
  pinned: boolean;
  ensureLoaded: () => void;
  openOnHover: (id: string, el: HTMLElement) => void;
  scheduleClose: () => void;
  cancelClose: () => void;
  togglePin: (id: string, el: HTMLElement) => void;
  openPinned: (id: string, el: HTMLElement) => void;
  close: () => void;
}

const DeepDiveContext = createContext<DeepDiveContextValue | null>(null);

export function useDeepDive() {
  return useContext(DeepDiveContext);
}

function readAnchorRect(el: HTMLElement): AnchorRect {
  const r = el.getBoundingClientRect();
  return {
    top: r.top,
    bottom: r.bottom,
    left: r.left,
    right: r.right,
    width: r.width,
  };
}

export const DeepDiveProvider: React.FC<{
  deepDiveMode: boolean;
  lens: ViewLens;
  children: React.ReactNode;
}> = ({ deepDiveMode, lens, children }) => {
  const { isFoolMode } = useReadingTone();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [historyIds, setHistoryIds] = useState<string[]>([]);
  const [pinned, setPinned] = useState(false);
  const [anchorRect, setAnchorRect] = useState<AnchorRect | null>(null);
  const [localLens, setLocalLens] = useState<ViewLens | 'both' | null>(null);
  const [viewport, setViewport] = useState(() =>
    typeof window !== 'undefined'
      ? { w: window.innerWidth, h: window.innerHeight }
      : { w: 1280, h: 800 }
  );

  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef(true);
  const [loadedEntries, setLoadedEntries] = useState<Record<string, DeepDiveEntry> | null>(
    () => getCachedDeepDiveEntries()
  );

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensureLoaded = useCallback(() => {
    if (getCachedDeepDiveEntries()) {
      setLoadedEntries((prev) => prev ?? getCachedDeepDiveEntries());
      return;
    }
    loadDeepDiveEntries()
      .then((data) => {
        if (mountedRef.current) setLoadedEntries(data);
      })
      .catch(() => {
        // Retry automatically on next user hover/click
      });
  }, []);

  // Warm the Deep-Dive chunk softly during idle time so first hover feels instant
  useEffect(() => {
    if (!deepDiveMode || loadedEntries) return;
    if (typeof window === 'undefined') return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const handle = win.requestIdleCallback(() => ensureLoaded(), { timeout: 2500 });
      return () => win.cancelIdleCallback?.(handle);
    }
    const timer = window.setTimeout(() => ensureLoaded(), 1800);
    return () => window.clearTimeout(timer);
  }, [deepDiveMode, ensureLoaded, loadedEntries]);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    setLocalLens(null);
  }, [lens, activeId]);

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeId) {
        clearTimers();
        setActiveId(null);
        setHistoryIds([]);
        setPinned(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId, clearTimers]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openOnHover = useCallback(
    (id: string, el: HTMLElement) => {
      if (!hasDeepDiveEntry(id)) return;
      ensureLoaded();
      if (pinned && activeId !== id) return;
      cancelClose();
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
      const rect = readAnchorRect(el);
      openTimerRef.current = window.setTimeout(() => {
        setActiveId(id);
        setHistoryIds([]);
        setAnchorRect(rect);
      }, 120);
    },
    [activeId, cancelClose, ensureLoaded, pinned]
  );

  const scheduleClose = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (pinned) return;
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveId(null);
      setHistoryIds([]);
    }, 180);
  }, [cancelClose, pinned]);

  const togglePin = useCallback(
    (id: string, el: HTMLElement) => {
      if (!hasDeepDiveEntry(id)) return;
      ensureLoaded();
      clearTimers();
      if (pinned && activeId === id) {
        setPinned(false);
        setActiveId(null);
        setHistoryIds([]);
        return;
      }
      setActiveId(id);
      setHistoryIds([]);
      setAnchorRect(readAnchorRect(el));
      setPinned(true);
    },
    [activeId, clearTimers, ensureLoaded, pinned]
  );

  const openPinned = useCallback(
    (id: string, el: HTMLElement) => {
      if (!hasDeepDiveEntry(id)) return;
      ensureLoaded();
      clearTimers();
      setActiveId(id);
      setHistoryIds([]);
      setAnchorRect(readAnchorRect(el));
      setPinned(true);
    },
    [clearTimers, ensureLoaded]
  );

  const jumpToRelated = useCallback(
    (nextId: string) => {
      if (!hasDeepDiveEntry(nextId) || nextId === activeId) return;
      ensureLoaded();
      cancelClose();
      if (activeId) {
        setHistoryIds((prev) => [...prev, activeId]);
      }
      setActiveId(nextId);
      setPinned(true);
      dialogRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeId, cancelClose, ensureLoaded]
  );

  const goBack = useCallback(() => {
    setHistoryIds((prev) => {
      if (prev.length === 0) return prev;
      const nextStack = [...prev];
      const previousId = nextStack.pop();
      if (previousId && hasDeepDiveEntry(previousId)) {
        setActiveId(previousId);
      }
      return nextStack;
    });
    dialogRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const close = useCallback(() => {
    clearTimers();
    setPinned(false);
    setActiveId(null);
    setHistoryIds([]);
  }, [clearTimers]);

  const ctxValue = useMemo<DeepDiveContextValue>(
    () => ({
      deepDiveMode,
      lens,
      activeId,
      pinned,
      ensureLoaded,
      openOnHover,
      scheduleClose,
      cancelClose,
      togglePin,
      openPinned,
      close,
    }),
    [activeId, cancelClose, close, deepDiveMode, ensureLoaded, lens, openOnHover, openPinned, pinned, scheduleClose, togglePin]
  );

  const activeEntry = activeId && loadedEntries ? loadedEntries[activeId] ?? null : null;
  const isLoadingActive = Boolean(activeId && !activeEntry && hasDeepDiveEntry(activeId));
  const effectiveLens = localLens ?? lens;
  const isMobile = viewport.w < 768;

  const desktopStyle = useMemo<React.CSSProperties>(() => {
    if (!anchorRect || isMobile) return {};
    const cardWidth = Math.min(540, viewport.w - 24);
    const spaceBelow = viewport.h - anchorRect.bottom;
    const placeAbove = spaceBelow < 420 && anchorRect.top > spaceBelow;
    const clampedLeft = Math.max(
      12,
      Math.min(anchorRect.left, viewport.w - cardWidth - 12)
    );
    if (placeAbove) {
      return {
        position: 'fixed',
        left: clampedLeft,
        bottom: Math.max(12, viewport.h - anchorRect.top + 8),
        width: cardWidth,
      };
    }
    return {
      position: 'fixed',
      left: clampedLeft,
      top: Math.max(12, Math.min(anchorRect.bottom + 8, viewport.h - 480)),
      width: cardWidth,
    };
  }, [anchorRect, isMobile, viewport.h, viewport.w]);

  const activeColor = activeId ? DEEP_DIVE_ENTRY_COLORS[activeId] ?? 'sky' : 'sky';
  const pal = activeEntry ? DOMAIN_PALETTES[activeEntry.color] : DOMAIN_PALETTES[activeColor];
  const resolvedRelated = useMemo(
    () =>
      loadedEntries
        ? (activeEntry?.relatedIds ?? [])
            .map((rid) => loadedEntries[rid])
            .filter((e): e is NonNullable<typeof e> => Boolean(e))
        : [],
    [activeEntry, loadedEntries]
  );

  return (
    <DeepDiveContext.Provider value={ctxValue}>
      {children}

      {isLoadingActive &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            {pinned && isMobile && (
              <div
                className="fixed inset-0 z-[65] bg-black/55 backdrop-blur-[1px]"
                onClick={close}
                aria-hidden="true"
              />
            )}
            <div
              role="status"
              aria-live="polite"
              style={isMobile ? undefined : desktopStyle}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className={`theme-deepdive-popover ${
                isMobile
                  ? 'fixed inset-x-3 bottom-20 z-[70]'
                  : 'z-[70]'
              } rounded-xl border ${pal.border} bg-[var(--bg-elevated)] p-4 text-xs text-slate-300 shadow-2xl shadow-black/60`}
            >
              Loading explanation…
            </div>
          </>,
          document.body
        )}

      {activeEntry &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            {pinned && isMobile && (
              <div
                className="fixed inset-0 z-[65] bg-black/55 backdrop-blur-[1px]"
                onClick={close}
                aria-hidden="true"
              />
            )}
            <div
              ref={dialogRef}
              role="dialog"
              aria-label={`${activeEntry.title} step-by-step explanation`}
              style={isMobile ? undefined : desktopStyle}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              className={`theme-deepdive-popover ${
                isMobile
                  ? 'fixed inset-x-3 bottom-20 z-[70] max-h-[76vh] overflow-y-auto'
                  : 'z-[70] max-h-[84vh] overflow-y-auto'
              } rounded-xl border ${pal.border} bg-[var(--bg-elevated)] p-4 shadow-2xl shadow-black/60 animate-panel-reveal`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {historyIds.length > 0 && (
                      <button
                        type="button"
                        onClick={goBack}
                        className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[11px] font-medium text-sky-300 hover:border-sky-400/60 hover:text-sky-200 whitespace-nowrap"
                      >
                        ← Back
                      </button>
                    )}
                    <span className={`text-[11px] font-semibold tracking-wide ${pal.softText}`}>
                      {activeEntry.emoji} {activeEntry.category}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-[15px] font-semibold text-slate-100 leading-snug mt-1">
                    {activeEntry.title}
                  </h4>
                  {(activeEntry.crewMembers?.length || activeEntry.phases?.length) && (
                    <div className="mt-1 text-[11px] text-slate-400 leading-snug">
                      {activeEntry.crewMembers && activeEntry.crewMembers.length > 0 && (
                        <span>Crew: {activeEntry.crewMembers.join(', ')}</span>
                      )}
                      {activeEntry.crewMembers?.length && activeEntry.phases?.length ? (
                        <span className="mx-1.5 text-slate-600">·</span>
                      ) : null}
                      {activeEntry.phases && activeEntry.phases.length > 0 && (
                        <span>Phases: {activeEntry.phases.join(', ')}</span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setPinned((p) => !p)}
                    title={pinned ? 'Unpin card' : 'Pin card open'}
                    className={`rounded-md border px-2 py-1 text-[11px] font-medium inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                      pinned
                        ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                        : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {pinned ? <PinOff className="h-3 w-3" /> : <Pin className="h-3 w-3" />}
                    <span>{pinned ? 'Pinned' : 'Pin'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close deep-dive card"
                    className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] p-1 text-slate-400 hover:text-slate-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Plain-English Hook (Fool Mode leads with jargon translation first) */}
              {isFoolMode && activeEntry.id in JARGON_PLAIN_MAP && (
                <div className="mt-2.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 p-2.5 text-xs space-y-0.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                    In Plain English First
                  </div>
                  <p className="text-slate-100 leading-relaxed">
                    {JARGON_PLAIN_MAP[activeEntry.id].plain}{' '}
                    <span className="text-slate-400">
                      (Science name: {JARGON_PLAIN_MAP[activeEntry.id].term})
                    </span>
                  </p>
                </div>
              )}
              <p className="mt-2.5 text-xs sm:text-[13px] text-slate-100 font-medium leading-relaxed">
                {activeEntry.tldr}
              </p>

              {/* 1-Glance Visual Brain Shift Flow */}
              {activeEntry.causalChain && (
                <div className="mt-3 rounded-lg border border-slate-800 bg-[var(--bg-canvas)]/95 divide-y sm:divide-y-0 sm:divide-x divide-slate-800 grid sm:grid-cols-3 text-[11px]">
                  <div className="p-2.5 space-y-0.5">
                    <div className="font-semibold uppercase tracking-wider text-rose-300/90 text-[11px]">
                      1 · Old Bottleneck
                    </div>
                    <p className="text-slate-300 leading-relaxed">{activeEntry.causalChain.before}</p>
                  </div>
                  <div className="p-2.5 space-y-0.5">
                    <div className="font-semibold uppercase tracking-wider text-sky-300 text-[11px]">
                      2 · The COS Shift →
                    </div>
                    <p className="text-slate-100 font-medium leading-relaxed">{activeEntry.causalChain.shift}</p>
                  </div>
                  <div className="p-2.5 space-y-0.5">
                    <div className="font-semibold uppercase tracking-wider text-emerald-300 text-[11px]">
                      3 · Upgraded Reflex
                    </div>
                    <p className="text-slate-200 leading-relaxed">{activeEntry.causalChain.after}</p>
                  </div>
                </div>
              )}

              {/* Step-by-Step Detailed Causal Walkthrough */}
              <div className="mt-3 space-y-2.5 text-xs">
                {/* 01 Trigger */}
                <div className="border-t border-slate-800/80 pt-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
                    <span className="font-mono-tabular">01</span>
                    <span>⚡ When &amp; How It Starts (Trigger)</span>
                  </div>
                  <p className="mt-1 text-slate-300 leading-relaxed">{activeEntry.step1Trigger}</p>
                </div>

                {/* Why Ordinary Habits Fail Contrast */}
                {activeEntry.whyNaiveFails && (
                  <div className="border-l-2 border-amber-400/70 bg-amber-950/15 pl-3 pr-2 py-2 rounded-r">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                      Why Ordinary Habits Stall Here
                    </div>
                    <p className="mt-0.5 text-slate-200 leading-relaxed">{activeEntry.whyNaiveFails}</p>
                  </div>
                )}

                {/* 02 Step-by-Step Causal Mechanism */}
                <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)]/90 p-3 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-300">
                      <span className="font-mono-tabular">02</span>
                      <span>🔍 Step-by-Step: Why It Works</span>
                    </div>
                    {!isFoolMode && (
                    <div className="flex items-center rounded border border-slate-700/80 bg-[var(--bg-elevated)] p-0.5 text-[11px]">
                      {(
                        [
                          { id: 'crew', label: '🎭 Intuitive' },
                          { id: 'neuro', label: '🧠 Neuro' },
                          { id: 'both', label: '⚡ Both' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setLocalLens(opt.id)}
                          className={`rounded px-1.5 py-0.5 font-medium whitespace-nowrap transition-colors ${
                            effectiveLens === opt.id
                              ? 'bg-sky-500/25 text-sky-200'
                              : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    )}
                  </div>

                  {isFoolMode ? (
                    <>
                      <ol className="space-y-1.5">
                        {activeEntry.crewSteps.map((stepText, idx) => (
                          <li key={`crew-${idx}`} className="flex items-start gap-2 text-slate-200 leading-relaxed">
                            <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 font-mono-tabular text-[11px] font-semibold text-emerald-300">
                              {idx + 1}
                            </span>
                            <span>{stepText}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="pt-1.5">
                        <ScienceNotesDrawer
                          key={`dd-sci-${activeEntry.id}`}
                          leadIn="Step-by-step brain mechanics behind this idea."
                          defaultOpen={false}
                        >
                          <ol className="space-y-1.5">
                            {activeEntry.neuroSteps.map((stepText, idx) => (
                              <li key={`neuro-${idx}`} className="flex items-start gap-2 text-slate-300 leading-relaxed">
                                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-violet-500/40 bg-violet-500/15 font-mono-tabular text-[11px] font-semibold text-violet-300">
                                  {idx + 1}
                                </span>
                                <span>{stepText}</span>
                              </li>
                            ))}
                          </ol>
                        </ScienceNotesDrawer>
                      </div>
                    </>
                  ) : (
                    <>
                      {(effectiveLens === 'crew' || effectiveLens === 'both') && (
                        <div className="space-y-1.5">
                          {effectiveLens === 'both' && (
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                              🎭 Plain-English Intuition
                            </div>
                          )}
                          <ol className="space-y-1.5">
                            {activeEntry.crewSteps.map((stepText, idx) => (
                              <li key={`crew-${idx}`} className="flex items-start gap-2 text-slate-200 leading-relaxed">
                                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-sky-500/40 bg-sky-500/15 font-mono-tabular text-[11px] font-semibold text-sky-300">
                                  {idx + 1}
                                </span>
                                <span>{stepText}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {(effectiveLens === 'neuro' || effectiveLens === 'both') && (
                        <div className={`space-y-1.5 ${effectiveLens === 'both' ? 'pt-2 border-t border-slate-800/80' : ''}`}>
                          {effectiveLens === 'both' && (
                            <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                              🧠 Neurobiological Chain
                            </div>
                          )}
                          <ol className="space-y-1.5">
                            {activeEntry.neuroSteps.map((stepText, idx) => (
                              <li key={`neuro-${idx}`} className="flex items-start gap-2 text-slate-300 leading-relaxed">
                                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-violet-500/40 bg-violet-500/15 font-mono-tabular text-[11px] font-semibold text-violet-300">
                                  {idx + 1}
                                </span>
                                <span>{stepText}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* 03 Concrete Analogy / Example */}
                <div className="border-l-2 border-sky-400/70 bg-sky-950/20 pl-3 pr-2 py-2 rounded-r">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-300">
                    <span className="font-mono-tabular">03</span>
                    <span>💡 Everyday Picture (How to Imagine It)</span>
                  </div>
                  <p className="mt-1 text-slate-200 leading-relaxed">{activeEntry.intuitiveExample}</p>
                </div>

                {/* 04 Payoff & Trap Avoided */}
                <div className="grid gap-2 sm:grid-cols-2 pt-0.5">
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                      <span className="font-mono-tabular">04</span>
                      <span>🎯 Real-World Payoff</span>
                    </div>
                    <p className="mt-1 text-slate-200 leading-relaxed">{activeEntry.step3Payoff}</p>
                  </div>
                  <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-rose-300">
                      <span>⚠️ Trap This Prevents</span>
                    </div>
                    <p className="mt-1 text-slate-200 leading-relaxed">{activeEntry.trapAvoided}</p>
                  </div>
                </div>

                {/* Connected Mechanics */}
                {resolvedRelated.length > 0 && (
                  <div className="border-t border-slate-800 pt-2.5 space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Connected Mechanics (Tap to Jump)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {resolvedRelated.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => jumpToRelated(rel.id)}
                          className="inline-flex items-center gap-1 rounded border border-slate-700/80 bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-medium text-slate-200 hover:border-sky-400/70 hover:text-sky-200 whitespace-nowrap transition-colors"
                        >
                          <span aria-hidden="true">{rel.emoji}</span>
                          <span>{rel.title}</span>
                          <span className="text-sky-400">→</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>,
          document.body
        )}
    </DeepDiveContext.Provider>
  );
};

export const DeepDiveTrigger: React.FC<{
  id: string;
  children: React.ReactNode;
  alwaysInteractive?: boolean;
}> = ({ id, children, alwaysInteractive = false }) => {
  const ctx = useDeepDive();
  const hasEntry = hasDeepDiveEntry(id);

  if (!ctx || !hasEntry || (!ctx.deepDiveMode && !alwaysInteractive)) {
    return <>{children}</>;
  }

  const isOpen = ctx.activeId === id;

  return (
    <button
      type="button"
      onMouseEnter={(e) => ctx.openOnHover(id, e.currentTarget)}
      onMouseLeave={ctx.scheduleClose}
      onFocus={(e) => ctx.openOnHover(id, e.currentTarget)}
      onBlur={ctx.scheduleClose}
      onClick={(e) => {
        e.stopPropagation();
        ctx.togglePin(id, e.currentTarget);
      }}
      data-open={isOpen ? 'true' : undefined}
      className={`theme-deepdive-link inline text-left underline decoration-dotted underline-offset-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 rounded-sm ${
        isOpen
          ? 'decoration-sky-300 text-sky-200 bg-sky-500/15'
          : 'decoration-sky-400/70 hover:text-sky-200 hover:decoration-sky-300'
      }`}
    >
      {children}
    </button>
  );
};

const HOLD_DURATION_MS = 450;
const DRAG_CANCEL_PX = 10;
const HINT_DURATION_MS = 1400;

export const DeepDiveButton: React.FC<{
  id: string;
  label?: string;
  compact?: boolean;
  className?: string;
}> = ({ id, label = 'Why it works', compact = false, className = '' }) => {
  const ctx = useDeepDive();
  const hasEntry = hasDeepDiveEntry(id);
  const entryColor = DEEP_DIVE_ENTRY_COLORS[id];

  const [holding, setHolding] = useState(false);
  const [hintRect, setHintRect] = useState<AnchorRect | null>(null);

  const btnRef = useRef<HTMLButtonElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; pointerType: string } | null>(null);
  const keyHoldActiveRef = useRef(false);
  const completedHoldRef = useRef(false);
  const canceledByDragRef = useRef(false);

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const clearHint = useCallback(() => {
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
    setHintRect(null);
  }, []);

  const cancelHoldSilently = useCallback(() => {
    clearHoldTimer();
    setHolding(false);
    pointerStartRef.current = null;
    keyHoldActiveRef.current = false;
  }, [clearHoldTimer]);

  const triggerHint = useCallback(() => {
    if (!btnRef.current) return;
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
    }
    setHintRect(readAnchorRect(btnRef.current));
    hintTimerRef.current = window.setTimeout(() => {
      hintTimerRef.current = null;
      setHintRect(null);
    }, HINT_DURATION_MS);
  }, []);

  useEffect(() => {
    return () => {
      clearHoldTimer();
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current);
      }
    };
  }, [clearHoldTimer]);

  const hintPortalStyle: React.CSSProperties | undefined = useMemo(() => {
    if (!hintRect || typeof window === 'undefined') return undefined;
    const vw = window.innerWidth;
    const centerX = Math.max(96, Math.min(hintRect.left + hintRect.width / 2, vw - 96));
    const showBelow = hintRect.top < 46;
    if (showBelow) {
      return {
        position: 'fixed',
        left: centerX,
        top: hintRect.bottom + 6,
        transform: 'translateX(-50%)',
      };
    }
    return {
      position: 'fixed',
      left: centerX,
      top: hintRect.top - 6,
      transform: 'translate(-50%, -100%)',
    };
  }, [hintRect]);

  if (!ctx || !hasEntry) return null;

  const isOpen = ctx.activeId === id;
  const pal = DOMAIN_PALETTES[entryColor ?? 'sky'];

  const beginHold = () => {
    clearHoldTimer();
    clearHint();
    completedHoldRef.current = false;
    canceledByDragRef.current = false;
    setHolding(true);
    holdTimerRef.current = window.setTimeout(() => {
      holdTimerRef.current = null;
      completedHoldRef.current = true;
      setHolding(false);
      pointerStartRef.current = null;
      keyHoldActiveRef.current = false;
      if (btnRef.current) {
        ctx.openPinned(id, btnRef.current);
      }
    }, HOLD_DURATION_MS);
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-label={`${label} — press and hold to open explanation`}
        aria-expanded={isOpen}
        onMouseEnter={() => ctx.ensureLoaded()}
        onPointerDown={(e) => {
          if (e.button !== 0 && e.pointerType === 'mouse') return;
          e.stopPropagation();
          ctx.ensureLoaded();
          pointerStartRef.current = {
            x: e.clientX,
            y: e.clientY,
            pointerType: e.pointerType,
          };
          beginHold();
        }}
        onPointerMove={(e) => {
          if (!holding || !pointerStartRef.current) return;
          const dx = e.clientX - pointerStartRef.current.x;
          const dy = e.clientY - pointerStartRef.current.y;
          if (Math.hypot(dx, dy) > DRAG_CANCEL_PX) {
            canceledByDragRef.current = true;
            cancelHoldSilently();
          }
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          const wasTracking = pointerStartRef.current !== null;
          clearHoldTimer();
          setHolding(false);
          pointerStartRef.current = null;

          if (completedHoldRef.current) {
            completedHoldRef.current = false;
            return;
          }
          if (canceledByDragRef.current || !wasTracking) {
            canceledByDragRef.current = false;
            return;
          }
          if (isOpen) {
            ctx.close();
          } else {
            triggerHint();
          }
        }}
        onPointerCancel={() => {
          cancelHoldSilently();
        }}
        onPointerLeave={() => {
          if (holding && pointerStartRef.current) {
            cancelHoldSilently();
          }
        }}
        onContextMenu={(e) => {
          if (holding || pointerStartRef.current?.pointerType === 'touch') {
            e.preventDefault();
          }
        }}
        onKeyDown={(e) => {
          if (e.key !== ' ' && e.key !== 'Enter') return;
          e.preventDefault();
          e.stopPropagation();
          if (e.repeat || keyHoldActiveRef.current) return;
          keyHoldActiveRef.current = true;
          beginHold();
        }}
        onKeyUp={(e) => {
          if (e.key !== ' ' && e.key !== 'Enter') return;
          e.preventDefault();
          e.stopPropagation();
          if (!keyHoldActiveRef.current) return;
          keyHoldActiveRef.current = false;
          clearHoldTimer();
          setHolding(false);

          if (completedHoldRef.current) {
            completedHoldRef.current = false;
            return;
          }
          if (isOpen) {
            ctx.close();
          } else {
            triggerHint();
          }
        }}
        onBlur={() => {
          cancelHoldSilently();
        }}
        onClick={(e) => {
          e.stopPropagation();
        }}
        data-open={isOpen ? 'true' : undefined}
        title="Press and hold (0.45s) for step-by-step explanation"
        className={`theme-deepdive-btn relative overflow-hidden select-none touch-manipulation inline-flex items-center gap-1 rounded-md border font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 ${
          compact ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
        } ${
          isOpen
            ? pal.activeTab
            : holding
              ? 'border-sky-400/80 bg-[var(--bg-canvas)] text-sky-100'
              : hintRect
                ? 'border-amber-400/75 bg-amber-950/35 text-amber-200'
                : 'border-slate-700/80 bg-[var(--bg-canvas)]/90 text-slate-300 hover:border-sky-400/60 hover:text-sky-200'
        } ${className}`}
      >
        {holding && (
          <>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 origin-left opacity-30 ${pal.barFill} animate-hold-fill`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left opacity-95 ${pal.barFill} animate-hold-fill`}
            />
          </>
        )}
        <Search
          className={`theme-deepdive-icon relative z-10 ${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} ${
            hintRect ? 'text-amber-300' : 'text-sky-400'
          }`}
        />
        <span className="relative z-10">{label}</span>
      </button>

      {hintRect &&
        hintPortalStyle &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            style={hintPortalStyle}
            className="pointer-events-none z-[80] whitespace-nowrap rounded-md border border-amber-400/50 bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-amber-200 shadow-lg shadow-black/50 animate-panel-reveal"
          >
            Hold ~0.5s for Deep-Dive
          </div>,
          document.body
        )}
    </>
  );
};

export const DeepDiveText: React.FC<{ text: string }> = ({ text }) => {
  const ctx = useDeepDive();

  const segments = useMemo(() => {
    if (!ctx?.deepDiveMode || !text) return null;

    // Collect earliest match per unique entryId so prose remains clean & readable
    const usedIds = new Set<string>();
    const matches: { start: number; end: number; entryId: string; raw: string }[] = [];

    for (const rule of DEEP_DIVE_TERM_PATTERNS) {
      if (usedIds.has(rule.entryId)) continue;
      const m = rule.pattern.exec(text);
      if (!m || m.index === undefined) continue;
      const start = m.index;
      const end = start + m[0].length;
      const overlaps = matches.some((ex) => start < ex.end && end > ex.start);
      if (!overlaps) {
        usedIds.add(rule.entryId);
        matches.push({ start, end, entryId: rule.entryId, raw: m[0] });
      }
    }

    if (matches.length === 0) return null;
    matches.sort((a, b) => a.start - b.start);

    const out: ({ kind: 'text'; value: string } | { kind: 'term'; value: string; entryId: string })[] = [];
    let cursor = 0;
    for (const m of matches) {
      if (m.start > cursor) {
        out.push({ kind: 'text', value: text.slice(cursor, m.start) });
      }
      out.push({ kind: 'term', value: m.raw, entryId: m.entryId });
      cursor = m.end;
    }
    if (cursor < text.length) {
      out.push({ kind: 'text', value: text.slice(cursor) });
    }
    return out;
  }, [ctx?.deepDiveMode, text]);

  if (!segments) return <>{text}</>;

  return (
    <>
      {segments.map((seg, idx) =>
        seg.kind === 'text' ? (
          <React.Fragment key={idx}>{seg.value}</React.Fragment>
        ) : (
          <DeepDiveTrigger key={`${seg.entryId}-${idx}`} id={seg.entryId}>
            {seg.value}
          </DeepDiveTrigger>
        )
      )}
    </>
  );
};
