import React, { createContext, useContext, useState } from 'react';
import { ChevronDown, ChevronRight, Feather, FlaskConical, Repeat2, Sparkles } from 'lucide-react';
import { FOOL_MODE_CORE } from '../data/foolModeData';
import type { ReadingTone } from '../types/cos';

interface ReadingToneContextValue {
  readingTone: ReadingTone;
  isFoolMode: boolean;
  setReadingTone: (tone: ReadingTone) => void;
}

const ReadingToneContext = createContext<ReadingToneContextValue>({
  readingTone: 'standard',
  isFoolMode: false,
  setReadingTone: () => {},
});

export const ReadingToneProvider: React.FC<{
  readingTone: ReadingTone;
  onChangeTone: (tone: ReadingTone) => void;
  children: React.ReactNode;
}> = ({ readingTone, onChangeTone, children }) => (
  <ReadingToneContext.Provider
    value={{
      readingTone,
      isFoolMode: readingTone === 'fool',
      setReadingTone: onChangeTone,
    }}
  >
    {children}
  </ReadingToneContext.Provider>
);

export function useReadingTone() {
  return useContext(ReadingToneContext);
}

/**
 * Rule 1: Remove fear first.
 * Warm, calm reassurance card inspired by Silvanus P. Thompson's Calculus Made Easy.
 * Only renders when Fool Mode is active.
 */
export const ThompsonReassuranceBanner: React.FC<{
  headline?: string;
  body?: string;
  showQuote?: boolean;
  compact?: boolean;
}> = ({ headline, body, showQuote = true, compact = false }) => {
  const { isFoolMode } = useReadingTone();
  if (!isFoolMode) return null;

  return (
    <div
      className={`rounded-lg border border-[var(--border-frame)] bg-[var(--bg-elevated)] ${
        compact ? 'p-3.5 space-y-1.5' : 'p-4 sm:p-5 space-y-2'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
          <Feather className="h-3.5 w-3.5 shrink-0" />
          <span>Plain-English Coaching · Calm First</span>
        </div>
        {showQuote && (
          <span className="font-editorial italic text-xs text-slate-300">
            “{FOOL_MODE_CORE.quote}”
          </span>
        )}
      </div>
      {headline && (
        <h4 className="font-editorial text-base sm:text-lg font-semibold text-slate-100 leading-snug">
          {headline}
        </h4>
      )}
      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{body}</p>
    </div>
  );
};

/**
 * Rule 3: Anchor everything to ONE repeating rule.
 */
export const OneRuleAnchor: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isFoolMode } = useReadingTone();
  if (!isFoolMode) return null;

  return (
    <div
      className={`rounded-md border border-emerald-500/35 bg-emerald-500/10 ${
        compact ? 'px-3 py-2' : 'px-4 py-3'
      } flex items-start gap-2.5 text-xs`}
    >
      <Repeat2 className="h-4 w-4 shrink-0 text-emerald-300 mt-0.5" />
      <div className="space-y-0.5">
        <span className="font-semibold text-emerald-200">{FOOL_MODE_CORE.oneRuleTitle}: </span>
        <span className="text-slate-200 leading-relaxed">{FOOL_MODE_CORE.oneRuleBody}</span>
      </div>
    </div>
  );
};

/**
 * Rules 4 & 5: Explain WHY (everyday headache solved) before HOW,
 * and remind the user which earlier win is being reused or run backward.
 */
export const FoolWhyAndReuseStrip: React.FC<{
  whyHeadache: string;
  reusesWin?: string;
  plainSummary?: string;
  compact?: boolean;
}> = ({ whyHeadache, reusesWin, plainSummary, compact = false }) => {
  const { isFoolMode } = useReadingTone();
  if (!isFoolMode) return null;

  return (
    <div
      className={`rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${
        compact ? 'p-2.5 space-y-1.5 text-[11px]' : 'p-3.5 space-y-2 text-xs'
      }`}
    >
      {plainSummary && (
        <p className="text-slate-100 leading-relaxed font-medium">
          <Sparkles className="inline h-3.5 w-3.5 mr-1 text-amber-300 -mt-0.5" />
          {plainSummary}
        </p>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-0.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
            Why this helps (Everyday Headache)
          </div>
          <p className="text-slate-300 leading-relaxed">{whyHeadache}</p>
        </div>
        {reusesWin && (
          <div className="space-y-0.5 sm:border-l sm:border-[var(--border-subtle)] sm:pl-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              Same Old Trick (Reused Win)
            </div>
            <p className="text-slate-300 leading-relaxed">{reusesWin}</p>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Rule 7: The Thompson Split — Compact "Science note" toggle button.
 * Starts COLLAPSED by default on every card when Fool Mode is ON.
 */
export const ScienceNotesDrawer: React.FC<{
  title?: string;
  leadIn?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({
  title = FOOL_MODE_CORE.scienceNotesLabel,
  leadIn = FOOL_MODE_CORE.scienceNotesHint,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400/70 ${
          open
            ? 'border-amber-400/50 bg-amber-500/10 text-amber-200'
            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-amber-400/45 hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
        }`}
      >
        <FlaskConical className="h-3 w-3 shrink-0 text-amber-300" />
        <span>{title}</span>
        {open ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-75" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-75" />
        )}
      </button>
      {open && (
        <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-3 space-y-2.5 text-xs">
          {leadIn && <p className="text-[11px] italic text-slate-400">{leadIn}</p>}
          {children}
        </div>
      )}
    </div>
  );
};
