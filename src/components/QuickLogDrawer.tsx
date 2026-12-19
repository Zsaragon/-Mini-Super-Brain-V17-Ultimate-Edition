import React, { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Flame, Moon, Trash2, X } from 'lucide-react';
import { PHASES } from '../data/manualData';
import type { DailyLogEntry, DailySymbol, TrainingModality } from '../types/cos';
import { OrnateCornerHardware } from './OrnateFrame';
import { useReadingTone } from './FoolModeKit';

interface QuickLogDrawerProps {
  open: boolean;
  onClose: () => void;
  activePhaseId: string;
  modality: TrainingModality;
  dailyLogs: DailyLogEntry[];
  streakMetrics: {
    todayIso: string;
    todayLogged: boolean;
    todaySymbol: DailySymbol | null;
    currentStreak: number;
    trainingDaysLast7: number;
  };
  onAddDailyLog: (entry: Omit<DailyLogEntry, 'id' | 'createdAt'>) => void;
  onDeleteDailyLog: (id: string) => void;
}

export const QuickLogDrawer: React.FC<QuickLogDrawerProps> = ({
  open,
  onClose,
  activePhaseId,
  modality,
  dailyLogs,
  streakMetrics,
  onAddDailyLog,
  onDeleteDailyLog,
}) => {
  const { isFoolMode } = useReadingTone();
  const [symbol, setSymbol] = useState<DailySymbol>('full');
  const [durationMinutes, setDurationMinutes] = useState(30);
  const [sleepHours, setSleepHours] = useState(8.5);
  const [curfewKept, setCurfewKept] = useState(true);
  const [bdnfMovement, setBdnfMovement] = useState(true);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
    if (symbol === 'mini') setDurationMinutes(15);
    else if (symbol === 'rest') setDurationMinutes(0);
    else if (durationMinutes === 0 || durationMinutes === 15) setDurationMinutes(30);
  }, [symbol]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const activePhase = PHASES.find((p) => p.id === activePhaseId) || PHASES[0];
  const todayLogs = dailyLogs.filter((d) => d.date === streakMetrics.todayIso);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddDailyLog({
      date: streakMetrics.todayIso,
      symbol,
      phaseId: activePhaseId,
      modality,
      durationMinutes: symbol === 'rest' ? 0 : durationMinutes,
      sleepHours,
      curfewKept,
      bdnfMovement,
      notes: notes.trim(),
    });
    setNotes('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Daily Quick-Log Drawer"
      className="fixed inset-0 z-50 flex items-end sm:items-stretch sm:justify-end"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <aside className="relative z-10 flex w-full max-h-[88vh] sm:max-h-none sm:max-w-md flex-col rounded-t-3xl sm:rounded-none border-t sm:border-t-0 sm:border-l border-[var(--border-frame-strong)] bg-[var(--bg-surface)] shadow-2xl animate-panel-reveal theme-corner-bevels">
        <OrnateCornerHardware variant="card" showDiamonds={false} />
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden">
          <div className="h-1.5 w-10 rounded-full bg-slate-700" />
        </div>

        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <div>
            <p className="text-xs font-medium text-emerald-400">Daily Training Check-In</p>
            <h2 className="font-editorial text-lg font-semibold text-slate-100">
              Quick Session Logger
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick-log drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Streak & Weekly Momentum Strip */}
          <div className="grid grid-cols-3 gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <div>
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <Flame className="h-3.5 w-3.5 text-amber-400" />
                <span>Streak</span>
              </div>
              <div className="mt-0.5 font-mono-tabular text-base font-semibold text-slate-100">
                {streakMetrics.currentStreak}d
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <CalendarCheck className="h-3.5 w-3.5 text-sky-400" />
                <span>7-Day Reps</span>
              </div>
              <div className="mt-0.5 font-mono-tabular text-base font-semibold text-slate-100">
                {streakMetrics.trainingDaysLast7}/5
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Today</span>
              </div>
              <div className="mt-0.5 text-xs font-semibold text-slate-100">
                {streakMetrics.todayLogged
                  ? streakMetrics.todaySymbol === 'full'
                    ? '⭐ Full Done'
                    : streakMetrics.todaySymbol === 'mini'
                    ? '🔸 Mini Done'
                    : '⭕ Rest Logged'
                  : 'Pending'}
              </div>
            </div>
          </div>

          <form id="quick-log-form" onSubmit={handleSubmit} className="space-y-4">
            {isFoolMode && (
              <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-100 leading-relaxed">
                <strong>Why all three count:</strong> Full builds the path, a 10–15 min Mini keeps it swept clear on busy days, and an honest Rest day gives sleep time to lock practice in—no guilt, no catch-up binge.
              </div>
            )}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-300">Session Type</span>
                <span className="text-[11px] text-slate-400">
                  {activePhase.numberLabel} · {modality === 'embodied' ? 'Embodied' : 'Silent'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'full' as DailySymbol, label: '⭐ Full', sub: '25–45m' },
                  { id: 'mini' as DailySymbol, label: '🔸 Mini', sub: '10–15m' },
                  { id: 'rest' as DailySymbol, label: '⭕ Rest', sub: 'Planned' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSymbol(opt.id)}
                    className={`min-h-[48px] rounded-lg border px-2.5 py-2 text-center transition-colors ${
                      symbol === opt.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-active-bg)] text-[var(--accent-active-text)]'
                        : 'border-slate-700/80 bg-[var(--bg-canvas)] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs font-semibold">{opt.label}</div>
                    <div className="text-[11px] text-slate-400">{opt.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {symbol !== 'rest' && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">Duration</span>
                  <span className="font-mono-tabular text-sky-300">{durationMinutes} min</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[15, 25, 30, 45].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDurationMinutes(mins)}
                      className={`min-h-[40px] rounded-md border font-mono-tabular text-xs font-medium transition-colors ${
                        durationMinutes === mins
                          ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200'
                          : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Rule 3 Lifestyle Pillars */}
            <div className="space-y-2.5 rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-3.5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <Moon className="h-3.5 w-3.5 text-violet-400" />
                  Sleep Target (8.5h)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSleepHours((h) => Math.max(4, Number((h - 0.5).toFixed(1))))}
                    className="h-8 w-8 rounded border border-slate-700 bg-[var(--bg-surface)] text-xs font-semibold text-slate-200 hover:border-slate-500"
                  >
                    −
                  </button>
                  <span className="w-12 text-center font-mono-tabular text-xs font-semibold text-slate-100">
                    {sleepHours.toFixed(1)}h
                  </span>
                  <button
                    type="button"
                    onClick={() => setSleepHours((h) => Math.min(12, Number((h + 0.5).toFixed(1))))}
                    className="h-8 w-8 rounded border border-slate-700 bg-[var(--bg-surface)] text-xs font-semibold text-slate-200 hover:border-slate-500"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCurfewKept((v) => !v)}
                  className={`min-h-[42px] rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    curfewKept
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-700 bg-[var(--bg-surface)] text-slate-400'
                  }`}
                >
                  {curfewKept ? '✓ 90m Curfew Kept' : '90m Curfew Missed'}
                </button>
                <button
                  type="button"
                  onClick={() => setBdnfMovement((v) => !v)}
                  className={`min-h-[42px] rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    bdnfMovement
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                      : 'border-slate-700 bg-[var(--bg-surface)] text-slate-400'
                  }`}
                >
                  {bdnfMovement ? '✓ 20m Movement' : 'Movement Skipped'}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quick-log-note" className="block text-xs font-medium text-slate-300">
                Session Note (optional)
              </label>
              <input
                id="quick-log-note"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., 1-250 speed PR 39s, Palace 2 smooth..."
                className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>
          </form>

          {todayLogs.length > 0 && (
            <div className="space-y-2 border-t border-slate-800 pt-3">
              <div className="text-xs font-medium text-slate-400">
                Logged Today ({streakMetrics.todayIso})
              </div>
              {todayLogs.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-slate-200">
                      {entry.symbol === 'full' ? '⭐ Full' : entry.symbol === 'mini' ? '🔸 Mini' : '⭕ Rest'}
                      {entry.durationMinutes > 0 ? ` · ${entry.durationMinutes}m` : ''}
                      {entry.sleepHours ? ` · ${entry.sleepHours}h sleep` : ''}
                    </div>
                    {entry.notes && <div className="truncate text-[11px] text-slate-400">{entry.notes}</div>}
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteDailyLog(entry.id)}
                    aria-label="Delete today's log entry"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-slate-800 bg-[var(--bg-canvas)]/90 px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]">
          <button
            type="submit"
            form="quick-log-form"
            className="w-full min-h-[46px] rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            Log Today&apos;s Session
          </button>
        </div>
      </aside>
    </div>
  );
};
