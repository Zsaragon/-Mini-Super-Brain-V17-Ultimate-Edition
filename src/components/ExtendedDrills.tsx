import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getLocalIsoDate, makeId } from '../store/useCosStore';
import {
  CalendarClock,
  Grid3X3,
  Plus,
  RotateCcw,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import type {
  DrillRunEntry,
  StudySessionEntry,
  TrainingModality,
} from '../types/cos';
import { playTone, speakLetter } from '../utils/sound';
import { useWakeLock } from '../hooks/useWakeLock';

interface DrillBaseProps {
  modality: TrainingModality;
  soundEnabled: boolean;
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. H2.2 TRAIL-MAKING WITH DISTRACTOR LOAD                                  */
/* -------------------------------------------------------------------------- */
interface TrailNode {
  id: string;
  label: string;
  isTarget: boolean;
  orderIndex: number; // -1 if distractor
  x: number;
  y: number;
}

const DISTRACTOR_SYMBOLS = ['★', '▲', '◆', '●', '✦', '✖', '✚', '■', '▼', '◈', '❖', '⬟'];

function buildTrailBoard(level: 1 | 2): { nodes: TrailNode[]; totalTargets: number } {
  const pairs = level === 1 ? 8 : 13;
  const distractorCount = level === 1 ? 10 : 24;
  const targets: string[] = [];
  for (let i = 1; i <= pairs; i++) {
    targets.push(String(i));
    targets.push(String.fromCharCode(64 + i));
  }

  const totalCells = targets.length + distractorCount;
  // Place on a jittered grid so nodes never overlap awkwardly
  const cols = level === 1 ? 6 : 8;
  const rows = Math.ceil(totalCells / cols);
  const slots: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      slots.push({
        x: Math.round(((c + 0.5 + (Math.random() * 0.34 - 0.17)) / cols) * 92 + 4),
        y: Math.round(((r + 0.5 + (Math.random() * 0.34 - 0.17)) / rows) * 88 + 6),
      });
    }
  }
  // Shuffle slots
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }

  const nodes: TrailNode[] = [];
  targets.forEach((lbl, idx) => {
    const pos = slots[idx];
    nodes.push({
      id: `t-${idx}`,
      label: lbl,
      isTarget: true,
      orderIndex: idx,
      x: pos.x,
      y: pos.y,
    });
  });

  for (let d = 0; d < distractorCount; d++) {
    const pos = slots[targets.length + d];
    nodes.push({
      id: `d-${d}`,
      label: DISTRACTOR_SYMBOLS[d % DISTRACTOR_SYMBOLS.length],
      isTarget: false,
      orderIndex: -1,
      x: pos.x,
      y: pos.y,
    });
  }

  return { nodes, totalTargets: targets.length };
}

export const TrailMakingTrainer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [level, setLevel] = useState<1 | 2>(2);
  const [board, setBoard] = useState(() => buildTrailBoard(2));
  const [nextIndex, setNextIndex] = useState(0);
  const [errors, setErrors] = useState(0);
  const [flashWrongId, setFlashWrongId] = useState<string | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [finished, setFinished] = useState(false);
  const [logged, setLogged] = useState(false);
  useWakeLock(startedAt !== null && !finished);

  useEffect(() => {
    if (startedAt === null || finished) return;
    const id = window.setInterval(() => {
      setElapsedMs(performance.now() - startedAt);
    }, 80);
    return () => window.clearInterval(id);
  }, [startedAt, finished]);

  const resetBoard = (newLevel: 1 | 2 = level) => {
    setLevel(newLevel);
    setBoard(buildTrailBoard(newLevel));
    setNextIndex(0);
    setErrors(0);
    setFlashWrongId(null);
    setStartedAt(null);
    setElapsedMs(0);
    setFinished(false);
    setLogged(false);
  };

  const handleTap = (node: TrailNode) => {
    if (finished) return;
    if (startedAt === null) {
      setStartedAt(performance.now());
    }
    if (node.isTarget && node.orderIndex === nextIndex) {
      if (soundEnabled) playTone(680 + nextIndex * 10, 35, 0.04);
      const next = nextIndex + 1;
      setNextIndex(next);
      if (next >= board.totalTargets) {
        setFinished(true);
        if (soundEnabled) playTone(880, 120, 0.06);
      }
    } else {
      setErrors((e) => e + 1);
      setFlashWrongId(node.id);
      if (soundEnabled) playTone(210, 110, 0.06);
      setTimeout(() => setFlashWrongId(null), 350);
    }
  };

  const sec = elapsedMs / 1000;
  const expectedLabel =
    nextIndex < board.totalTargets
      ? nextIndex % 2 === 0
        ? String(nextIndex / 2 + 1)
        : String.fromCharCode(65 + Math.floor(nextIndex / 2))
      : 'DONE';

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-3">
        <div>
          <p className="text-xs font-medium text-sky-400">H2.2 · Alternating Switch + Distractor Gate</p>
          <h4 className="text-base font-semibold text-slate-100">
            Trail-Making Board (1 → A → 2 → B ... {level === 1 ? '8 → H' : '13 → M'})
          </h4>
        </div>
        <div className="flex items-center gap-2">
          {([1, 2] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => resetBoard(lvl)}
              className={`rounded px-2.5 py-1 text-xs font-medium ${
                level === lvl
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                  : 'bg-[var(--bg-canvas)] text-slate-400 border border-slate-800'
              }`}
            >
              {lvl === 1 ? 'Level 1 (1–8 / A–H)' : 'Level 2 Gate (1–13 / A–M)'}
            </button>
          ))}
          <button
            type="button"
            onClick={() => resetBoard(level)}
            className="inline-flex items-center gap-1 rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-slate-300 hover:border-slate-500"
          >
            <RotateCcw className="w-3 h-3" /> Shuffle
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-[var(--bg-canvas)] border border-slate-800 px-3.5 py-2 text-xs">
        <div className="flex items-center gap-4 font-mono-tabular">
          <span>
            Next Target:{' '}
            <strong className="text-sky-300 text-sm">{expectedLabel}</strong>
          </span>
          <span>
            Progress: {nextIndex}/{board.totalTargets}
          </span>
          <span className={errors === 0 ? 'text-emerald-400' : 'text-rose-400'}>
            Errors: {errors}
          </span>
        </div>
        <div className="font-mono-tabular text-sm font-semibold text-slate-100">
          {sec.toFixed(1)}s <span className="text-xs font-normal text-slate-400">(Gate &lt;90s · 0 err)</span>
        </div>
      </div>

      <div className="relative h-80 sm:h-96 w-full rounded-lg border border-slate-800 bg-[var(--bg-canvas)] overflow-hidden select-none">
        {board.nodes.map((node) => {
          const cleared = node.isTarget && node.orderIndex < nextIndex;
          const isWrong = flashWrongId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleTap(node)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full text-xs font-bold transition-transform active:scale-95 flex items-center justify-center ${
                cleared
                  ? 'bg-emerald-500/20 border border-emerald-500/60 text-emerald-300'
                  : isWrong
                  ? 'bg-rose-500/30 border border-rose-400 text-rose-200'
                  : node.isTarget
                  ? 'bg-[var(--bg-surface)] border border-slate-600 text-slate-100 hover:border-sky-400'
                  : 'bg-[var(--bg-surface)]/80 border border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {finished && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-emerald-500/40 bg-emerald-950/20 px-4 py-3 text-xs">
          <span className="text-emerald-200 font-semibold">
            Completed Level {level} in {sec.toFixed(1)}s with {errors} error(s)!{' '}
            {level === 2 && sec <= 90 && errors === 0 ? 'GREEN Exit Gate Standard Met.' : 'Keep drilling for <90s zero-error Level 2.'}
          </span>
          <button
            type="button"
            onClick={() => {
              onLogDrill({
                drillId: 'h2-2-trail-making',
                drillName: `H2.2 Trail-Making (L${level})`,
                modality,
                scoreLabel: `${sec.toFixed(1)}s · ${errors} err`,
                numericValue: Number(sec.toFixed(1)),
                passedGate: level === 2 && sec <= 90 && errors === 0,
              });
              setLogged(true);
            }}
            className="rounded bg-emerald-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400"
          >
            {logged ? 'Logged ✓' : 'Log Trail Result'}
          </button>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. H3.1 / H3.2 / H3.3 WORKING MEMORY ARITHMETIC & DIGIT SPAN SUITE         */
/* -------------------------------------------------------------------------- */
export const WorkingMemoryArithmeticSuite: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [mode, setMode] = useState<'h31' | 'h32' | 'h33'>('h31');

  // H3.1 Number-Letter Chain
  const [h31Start] = useState(() => 24 + Math.floor(Math.random() * 35));
  const [h31Ops] = useState<string[]>(() => ['+3', '-7', '+4', '-2', '+6', '-5']);
  const [h31Step, setH31Step] = useState(0);
  const [h31Running, setH31Running] = useState(false);
  const [h31TimeLeft, setH31TimeLeft] = useState(180);
  const [h31Answer, setH31Answer] = useState('');
  const [h31Result, setH31Result] = useState<string | null>(null);
  useWakeLock(h31Running);

  // H3.2 Computational Memory Chain (timed reveal -> hide -> answer)
  const [compOps, setCompOps] = useState<{ label: string; delta: number }[]>([
    { label: '18', delta: 18 },
    { label: '+ 7', delta: 7 },
    { label: '- 4', delta: -4 },
    { label: '+ 9', delta: 9 },
    { label: '- 6', delta: -6 },
    { label: '+ 5', delta: 5 },
  ]);
  const [compPhase, setCompPhase] = useState<'ready' | 'showing' | 'input' | 'graded'>('ready');
  const [compInput, setCompInput] = useState('');
  const [compCorrect, setCompCorrect] = useState(false);

  // H3.3 Forward / Backward Digit Span
  const [spanDirection, setSpanDirection] = useState<'forward' | 'backward'>('backward');
  const [spanLength, setSpanLength] = useState(6);
  const [spanDigits, setSpanDigits] = useState<string[]>([]);
  const [spanIdx, setSpanIdx] = useState(-1);
  const [spanStage, setSpanStage] = useState<'ready' | 'flashing' | 'recall' | 'done'>('ready');
  const [spanTyped, setSpanTyped] = useState('');
  const [spanPassed, setSpanPassed] = useState(false);

  const h31SoundRef = useRef(soundEnabled);
  useEffect(() => {
    h31SoundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!h31Running) return;
    const id = window.setInterval(() => {
      setH31TimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [h31Running]);

  useEffect(() => {
    if (!h31Running || h31TimeLeft !== 0) return;
    setH31Running(false);
    if (h31SoundRef.current) playTone(660, 120, 0.06);
  }, [h31Running, h31TimeLeft]);

  const h31Computed = useMemo(() => {
    let val = h31Start;
    for (let i = 0; i < h31Step; i++) {
      const op = h31Ops[i % h31Ops.length];
      val += Number(op);
    }
    return val;
  }, [h31Start, h31Step, h31Ops]);

  const startH32Chain = () => {
    const count = 6;
    const base = 12 + Math.floor(Math.random() * 20);
    const items: { label: string; delta: number }[] = [{ label: String(base), delta: base }];
    for (let i = 0; i < count - 1; i++) {
      const sign = Math.random() > 0.45 ? 1 : -1;
      const n = 2 + Math.floor(Math.random() * 8);
      items.push({ label: `${sign > 0 ? '+' : '-'} ${n}`, delta: sign * n });
    }
    setCompOps(items);
    setCompInput('');
    setCompPhase('showing');
    setTimeout(() => {
      setCompPhase('input');
    }, 4500);
  };

  const gradeH32 = () => {
    const sum = compOps.reduce((a, b) => a + b.delta, 0);
    const ok = Number(compInput.trim()) === sum;
    setCompCorrect(ok);
    setCompPhase('graded');
    onLogDrill({
      drillId: 'h3-2-computational-chain',
      drillName: `H3.2 Computational Chain (${compOps.length} steps)`,
      modality,
      scoreLabel: ok ? `Correct (${sum})` : `Missed (${compInput || '—'} vs ${sum})`,
      passedGate: ok,
    });
  };

  const startH33Span = () => {
    const digits = Array.from({ length: spanLength }, () => String(Math.floor(Math.random() * 10)));
    setSpanDigits(digits);
    setSpanIdx(0);
    setSpanTyped('');
    setSpanStage('flashing');
  };

  useEffect(() => {
    if (spanStage !== 'flashing') return;
    if (spanIdx >= 0 && spanIdx < spanDigits.length) {
      if (soundEnabled) speakLetter(spanDigits[spanIdx]);
      const id = window.setTimeout(() => setSpanIdx((i) => i + 1), 1000);
      return () => window.clearTimeout(id);
    }
    if (spanIdx >= spanDigits.length && spanDigits.length > 0) {
      setSpanStage('recall');
    }
  }, [spanStage, spanIdx, spanDigits, soundEnabled]);

  const gradeH33Span = () => {
    const expected =
      spanDirection === 'forward' ? spanDigits.join('') : [...spanDigits].reverse().join('');
    const cleaned = spanTyped.replace(/\s+/g, '');
    const ok = cleaned === expected;
    setSpanPassed(ok);
    setSpanStage('done');
    onLogDrill({
      drillId: 'h3-3-digit-span',
      drillName: `H3.3 ${spanDirection === 'forward' ? 'Forward' : 'Backward'} Span (${spanLength}d)`,
      modality,
      scoreLabel: ok ? `${spanLength} digits exact` : `Missed at ${spanLength}d`,
      numericValue: ok ? spanLength : spanLength - 1,
      passedGate: ok && ((spanDirection === 'forward' && spanLength >= 7) || (spanDirection === 'backward' && spanLength >= 6)),
    });
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-3">
        <div>
          <p className="text-xs font-medium text-sky-400">H3.1 · H3.2 · H3.3 Working Memory Suite</p>
          <h4 className="text-base font-semibold text-slate-100">
            Arithmetic Chains & Timed Digit Span Tester
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-800">
          {[
            { id: 'h31' as const, label: 'H3.1 Number-Letter' },
            { id: 'h32' as const, label: 'H3.2 Hidden Chain' },
            { id: 'h33' as const, label: 'H3.3 Digit Span' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded px-2.5 py-1 text-xs font-medium ${
                mode === m.id ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'h31' && (
        <div className="space-y-3 rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              Start at <strong className="text-sky-300">{h31Start}</strong>, apply rule cycling{' '}
              <span className="font-mono-tabular text-amber-300">{h31Ops.join(' → ')}</span> mentally without paper.
            </span>
            <span className="font-mono-tabular text-slate-200">
              {Math.floor(h31TimeLeft / 60)}:{String(h31TimeLeft % 60).padStart(2, '0')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setH31Running((r) => !r)}
              className="rounded bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
            >
              {h31Running ? 'Pause 3m Timer' : 'Start 3m Timer'}
            </button>
            <button
              type="button"
              onClick={() => setH31Step((s) => s + 1)}
              className="rounded border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300"
            >
              Next Mental Op (Done: {h31Step} · {h31Ops[h31Step % h31Ops.length]})
            </button>
            <input
              type="number"
              value={h31Answer}
              onChange={(e) => setH31Answer(e.target.value)}
              placeholder="Enter current value..."
              className="w-36 rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-slate-100 tabular-nums"
            />
            <button
              type="button"
              onClick={() => {
                const ok = Number(h31Answer) === h31Computed;
                setH31Result(ok ? `Exact! (${h31Computed} after ${h31Step} ops)` : `Actual is ${h31Computed}`);
                onLogDrill({
                  drillId: 'h3-1-arithmetic-chain',
                  drillName: 'H3.1 Arithmetic Chain',
                  modality,
                  scoreLabel: `${h31Step} ops · ${ok ? 'Exact' : 'Broken'}`,
                  numericValue: h31Step,
                  passedGate: ok && h31Step >= 10,
                });
              }}
              className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300"
            >
              Verify & Log
            </button>
          </div>
          {h31Result && <p className="text-xs text-amber-300 font-semibold">{h31Result}</p>}
        </div>
      )}

      {mode === 'h32' && (
        <div className="space-y-3 rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4">
          <p className="text-xs text-slate-400">
            Memorize the 6-step sequence during the 4.5s reveal, then compute the final total from working memory once it vanishes.
          </p>
          {compPhase === 'ready' && (
            <button
              type="button"
              onClick={startH32Chain}
              className="rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950"
            >
              Reveal 6-Step Chain (4.5s)
            </button>
          )}
          {compPhase === 'showing' && (
            <div className="rounded bg-[var(--bg-surface)] p-4 text-center font-mono-tabular text-xl font-bold tracking-wider text-sky-300">
              {compOps.map((o) => o.label).join('  ')}
            </div>
          )}
          {compPhase === 'input' && (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={compInput}
                onChange={(e) => setCompInput(e.target.value)}
                placeholder="Final mental sum..."
                className="w-40 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-slate-100"
              />
              <button
                type="button"
                onClick={gradeH32}
                className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950"
              >
                Check Sum
              </button>
            </div>
          )}
          {compPhase === 'graded' && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className={compCorrect ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>
                {compCorrect ? 'Exact Total Nailed & Logged!' : `Target was ${compOps.reduce((a, b) => a + b.delta, 0)}. (${compOps.map((o) => o.label).join(' ')})`}
              </span>
              <button
                type="button"
                onClick={startH32Chain}
                className="rounded border border-slate-700 px-3 py-1 text-slate-200"
              >
                New Chain
              </button>
            </div>
          )}
        </div>
      )}

      {mode === 'h33' && (
        <div className="space-y-3 rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <select
              value={spanDirection}
              onChange={(e) => setSpanDirection(e.target.value as 'forward' | 'backward')}
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1.5 text-slate-100"
            >
              <option value="backward">Backward Span (Target 4→8+ digits)</option>
              <option value="forward">Forward Span (Target 5→9+ digits)</option>
            </select>
            <label className="flex items-center gap-1.5 text-slate-300">
              Length:
              <input
                type="number"
                min={4}
                max={12}
                value={spanLength}
                onChange={(e) => setSpanLength(Math.max(4, Math.min(12, Number(e.target.value))))}
                className="w-16 rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1 text-slate-100 tabular-nums"
              />
            </label>
            <button
              type="button"
              onClick={startH33Span}
              className="rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950"
            >
              Flash 1 Digit/Sec
            </button>
          </div>

          {spanStage === 'flashing' && (
            <div className="rounded bg-[var(--bg-surface)] py-8 text-center">
              <div className="font-mono-tabular text-5xl font-bold text-amber-300">
                {spanDigits[spanIdx] ?? ''}
              </div>
              <div className="mt-2 text-xs text-slate-400">
                Digit {spanIdx + 1} of {spanDigits.length}
              </div>
            </div>
          )}

          {spanStage === 'recall' && (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={spanTyped}
                onChange={(e) => setSpanTyped(e.target.value)}
                placeholder={`Type ${spanDirection === 'backward' ? 'REVERSED' : 'EXACT'} ${spanLength} digits...`}
                className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-sm font-mono-tabular text-slate-100"
              />
              <button
                type="button"
                onClick={gradeH33Span}
                className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950"
              >
                Grade Span
              </button>
            </div>
          )}

          {spanStage === 'done' && (
            <div className="text-xs flex flex-wrap items-center justify-between gap-2">
              <span className={spanPassed ? 'text-emerald-300 font-semibold' : 'text-rose-300'}>
                {spanPassed
                  ? `Exact! (${spanLength} digits ${spanDirection} logged)`
                  : `Original: ${spanDigits.join('')} · Expected ${spanDirection}: ${
                      spanDirection === 'forward' ? spanDigits.join('') : [...spanDigits].reverse().join('')
                    }`}
              </span>
              <button
                type="button"
                onClick={startH33Span}
                className="rounded border border-slate-700 px-3 py-1 text-slate-200"
              >
                Next Sequence
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. H3.4 SPEED READING + INNER SYMPHONY PACER                               */
/* -------------------------------------------------------------------------- */
const SPEED_READ_PASSAGE = {
  title: 'Myelination, Slow-Wave Sleep & Basal Ganglia Transfers',
  words: `Every deliberate mental repetition inside this system leaves a physical trace. When prefrontal networks fire in crisp rhythmic patterns, glial oligodendrocytes wrap additional myelin layers around high-traffic axons so signals leap smoothly across Nodes of Ranvier. Daytime training only tags those circuits for upgrade; overnight Slow-Wave Sleep triggers sharp-wave ripples at up to two hundred cycles per second that replay daytime spatial maps out of the hippocampus into permanent cortical storage. Over months of honest repetition, slow conscious effort migrates downward into dopamine-gated basal ganglia loops, freeing working memory for real-time complex synthesis under pressure.`.split(
    /\s+/
  ),
  question: 'What physiological event physically transfers daytime spatial maps into lasting cortical storage?',
  options: [
    'Passive highlighting during late-night digital sessions',
    'Slow-Wave Sleep sharp-wave ripples replaying daytime traces',
    'Skipping Exit Gates to reach Phase 4 faster',
  ],
  correctIdx: 1,
};

export const SpeedReadingTrainer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [droneOn, setDroneOn] = useState(false);
  const [wpm, setWpm] = useState(300);
  const [chunkSize, setChunkSize] = useState(3);
  const [running, setRunning] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [logged, setLogged] = useState(false);
  useWakeLock(running);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  // Soft Inner Symphony Drone using WebAudio triad when toggled
  useEffect(() => {
    if (!droneOn || !soundEnabled) {
      oscNodesRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      oscNodesRef.current = [];
      return;
    }

    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const gain = ctx.createGain();
      gain.gain.value = 0.025;
      gain.connect(ctx.destination);

      const freqs = [220, 277.18, 329.63]; // Soft A major calming pad
      const created = freqs.map((f) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = f;
        osc.connect(gain);
        osc.start();
        return osc;
      });
      oscNodesRef.current = created;
      return () => {
        created.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore
          }
        });
      };
    } catch {
      // Audio unavailable cleanly ignored
    }
  }, [droneOn, soundEnabled]);

  useEffect(() => {
    if (!running) return;
    const stepMs = Math.max(120, Math.round((chunkSize / wpm) * 60000));
    const id = window.setInterval(() => {
      setWordIdx((idx) => {
        if (idx + chunkSize >= SPEED_READ_PASSAGE.words.length) {
          setRunning(false);
          return 0;
        }
        return idx + chunkSize;
      });
    }, stepMs);
    return () => window.clearInterval(id);
  }, [running, wpm, chunkSize]);

  const chunks = useMemo(() => {
    const out: string[] = [];
    for (let i = 0; i < SPEED_READ_PASSAGE.words.length; i += chunkSize) {
      out.push(SPEED_READ_PASSAGE.words.slice(i, i + chunkSize).join(' '));
    }
    return out;
  }, [chunkSize]);

  const activeChunkIdx = Math.floor(wordIdx / chunkSize);

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-3">
        <div>
          <p className="text-xs font-medium text-emerald-400">H3.4 · Skill 16 Trainer</p>
          <h4 className="text-base font-semibold text-slate-100">
            Phrase-Chunking Speed Reader + Inner Symphony Tone
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setDroneOn((d) => !d)}
          className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-medium ${
            droneOn
              ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
              : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300'
          }`}
        >
          {droneOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          {droneOn ? 'Inner Symphony Drone ON' : 'Inner Symphony Audio Tone'}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
          <div className="flex justify-between text-slate-300 mb-1">
            <span>Target Pace</span>
            <span className="font-mono-tabular font-bold text-sky-300">{wpm} WPM</span>
          </div>
          <input
            type="range"
            min={180}
            max={480}
            step={20}
            value={wpm}
            onChange={(e) => setWpm(Number(e.target.value))}
            className="w-full accent-sky-400"
          />
        </div>
        <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3">
          <div className="flex justify-between text-slate-300 mb-1">
            <span>Phrase Fixation Width</span>
            <span className="font-mono-tabular font-bold text-amber-300">{chunkSize} words/eye-stop</span>
          </div>
          <input
            type="range"
            min={2}
            max={4}
            step={1}
            value={chunkSize}
            onChange={(e) => setChunkSize(Number(e.target.value))}
            className="w-full accent-amber-400"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="flex-1 rounded bg-sky-500 py-2.5 text-xs font-semibold text-slate-950"
          >
            {running ? 'Pause Glide' : 'Start Guided Glide'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setWordIdx(0);
            }}
            className="rounded border border-slate-700 px-3 py-2.5 text-xs text-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-4 leading-loose text-sm">
        {chunks.map((chunk, i) => (
          <span
            key={i}
            className={`mr-1.5 rounded px-1 py-0.5 transition-colors ${
              running && i === activeChunkIdx
                ? 'bg-sky-500/25 text-sky-200 font-semibold'
                : 'text-slate-300'
            }`}
          >
            {chunk}
          </span>
        ))}
      </div>

      <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3.5 space-y-2 text-xs">
        <div className="font-semibold text-slate-200">
          Comprehension Gate: {SPEED_READ_PASSAGE.question}
        </div>
        <div className="grid gap-1.5">
          {SPEED_READ_PASSAGE.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setQuizChoice(idx)}
              className={`rounded border px-3 py-1.5 text-left ${
                quizChoice === idx
                  ? idx === SPEED_READ_PASSAGE.correctIdx
                    ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                    : 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                  : 'border-slate-800 bg-[var(--bg-surface)] text-slate-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="text-slate-400">
            Target Gate: 300+ WPM with clean comprehension.
          </span>
          <button
            type="button"
            onClick={() => {
              const ok = wpm >= 300 && quizChoice === SPEED_READ_PASSAGE.correctIdx;
              onLogDrill({
                drillId: 'h3-4-speed-read',
                drillName: 'H3.4 Speed Read + Inner Symphony',
                modality,
                scoreLabel: `${wpm} WPM · ${quizChoice === SPEED_READ_PASSAGE.correctIdx ? 'Comprehended' : 'Review'}`,
                numericValue: wpm,
                passedGate: ok,
              });
              setLogged(true);
            }}
            className="rounded border border-emerald-500/40 bg-emerald-500/15 px-3 py-1 font-semibold text-emerald-300"
          >
            {logged ? 'Logged ✓' : 'Log Speed-Read Run'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. H3.1 ACTIVE RECALL + H3.2 FEYNMAN <3M LOOP + H1.4 WRAP STUDY RUNNER     */
/* -------------------------------------------------------------------------- */
interface RecallCard {
  id: string;
  question: string;
  grade: 'pending' | 'nailed' | 'partial' | 'missed';
  wrapDone: boolean;
}

export const StudyLoopRunner: React.FC<
  DrillBaseProps & {
    onSaveStudySession?: (s: Omit<StudySessionEntry, 'id'>) => void;
  }
> = ({ modality, soundEnabled, onLogDrill, onSaveStudySession }) => {
  const [topic, setTopic] = useState('Phase 3 · Slow-Wave Consolidation');
  const [newQ, setNewQ] = useState('');
  const [cards, setCards] = useState<RecallCard[]>([
    { id: 'c1', question: 'Trace the Trisynaptic Loop path (EC → ? → ? → CA1)', grade: 'pending', wrapDone: false },
    { id: 'c2', question: 'Why must Feynman explanations exclude technical jargon?', grade: 'pending', wrapDone: false },
    { id: 'c3', question: 'What happens if passive highlighting replaces closed-book recall?', grade: 'pending', wrapDone: false },
  ]);

  // Feynman <3m timer
  const [feynmanRunning, setFeynmanRunning] = useState(false);
  const [feynmanSec, setFeynmanSec] = useState(0);
  const [stumbles, setStumbles] = useState(0);
  const [cycles, setCycles] = useState(1);
  const [notes, setNotes] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);
  const feynmanSoundRef = useRef(soundEnabled);
  useEffect(() => {
    feynmanSoundRef.current = soundEnabled;
  }, [soundEnabled]);
  useWakeLock(feynmanRunning);

  useEffect(() => {
    if (!feynmanRunning) return;
    const id = window.setInterval(() => {
      setFeynmanSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [feynmanRunning]);

  useEffect(() => {
    if (feynmanRunning && feynmanSec === 180 && feynmanSoundRef.current) {
      playTone(520, 150, 0.06);
    }
  }, [feynmanRunning, feynmanSec]);

  const nailedCount = cards.filter((c) => c.grade === 'nailed').length;
  const pct = cards.length > 0 ? Math.round((nailedCount / cards.length) * 100) : 0;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="border-b border-slate-700/50 pb-3">
        <p className="text-xs font-medium text-emerald-400">H3.1 · H3.2 · H1.4 Compound Learning Container</p>
        <h4 className="text-base font-semibold text-slate-100">
          Active Recall Grader (✓ / ~ / ✗) + WRAP Repair + Feynman &lt;3m Loop
        </h4>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Study topic..."
          className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-slate-100"
        />
        <input
          type="text"
          value={newQ}
          onChange={(e) => setNewQ(e.target.value)}
          placeholder="Add closed-book recall question..."
          className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-slate-100"
        />
        <button
          type="button"
          onClick={() => {
            if (!newQ.trim()) return;
            setCards((c) => [...c, { id: makeId('q'), question: newQ.trim(), grade: 'pending', wrapDone: false }]);
            setNewQ('');
          }}
          className="inline-flex items-center justify-center gap-1 rounded bg-sky-500/15 border border-sky-500/40 px-3 py-1.5 text-xs font-semibold text-sky-300"
        >
          <Plus className="w-3.5 h-3.5" /> Add Question ({cards.length})
        </button>
      </div>

      <div className="space-y-2">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
          >
            <div className="flex-1 min-w-[200px] text-slate-200">
              <span className="font-mono-tabular text-slate-500 mr-2">{i + 1}.</span>
              {card.question}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'nailed', label: '✓', cls: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300' },
                  { id: 'partial', label: '~', cls: 'border-amber-500/50 bg-amber-500/15 text-amber-300' },
                  { id: 'missed', label: '✗', cls: 'border-rose-500/50 bg-rose-500/15 text-rose-300' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() =>
                    setCards((list) => list.map((it) => (it.id === card.id ? { ...it, grade: g.id } : it)))
                  }
                  className={`rounded border px-2 py-1 font-bold ${
                    card.grade === g.id ? g.cls : 'border-slate-800 text-slate-500'
                  }`}
                >
                  {g.label}
                </button>
              ))}
              {(card.grade === 'partial' || card.grade === 'missed') && (
                <button
                  type="button"
                  onClick={() =>
                    setCards((list) => list.map((it) => (it.id === card.id ? { ...it, wrapDone: !it.wrapDone } : it)))
                  }
                  className={`rounded border px-2 py-1 text-[11px] ${
                    card.wrapDone
                      ? 'border-sky-500/50 bg-sky-500/20 text-sky-200'
                      : 'border-amber-500/40 text-amber-300'
                  }`}
                >
                  {card.wrapDone ? 'WRAP Repaired ✓' : 'Run WRAP Repair'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Feynman <3 Min Timer */}
      <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          <div className="font-semibold text-amber-300">
            H3.2 Feynman Loop Timer (&lt;3:00 Plain Language Aloud)
          </div>
          <div className="font-mono-tabular text-slate-300 mt-0.5">
            Elapsed: {Math.floor(feynmanSec / 60)}:{String(feynmanSec % 60).padStart(2, '0')} / 03:00 · Stumbles ("uh..."): {stumbles} · Recall: {pct}%
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFeynmanRunning((r) => !r)}
            className="rounded bg-sky-500 px-3 py-1.5 font-semibold text-slate-950"
          >
            {feynmanRunning ? 'Pause' : 'Start Feynman'}
          </button>
          <button
            type="button"
            onClick={() => setStumbles((s) => s + 1)}
            className="rounded border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-amber-300"
          >
            +1 "Uh..." Stumble
          </button>
          <select
            value={cycles}
            onChange={(e) => setCycles(Number(e.target.value))}
            className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1.5 text-slate-200"
          >
            <option value={1}>Cycle 1</option>
            <option value={2}>Cycle 2</option>
            <option value={3}>Cycle 3</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Weak link spotted or Knowledge Map (?) node to repair..."
          className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-slate-100"
        />
        <button
          type="button"
          onClick={() => {
            const passed = pct >= 70 && feynmanSec <= 180;
            onLogDrill({
              drillId: 'h3-study-loop',
              drillName: 'H3.1/H3.2 Active Recall + Feynman',
              modality,
              scoreLabel: `${pct}% Recall · ${feynmanSec}s Feynman (${stumbles} stumbles)`,
              numericValue: pct,
              accuracyPct: pct,
              passedGate: passed,
              notes: topic,
            });
            if (onSaveStudySession) {
              onSaveStudySession({
                date: getLocalIsoDate(),
                topic,
                recallTotal: cards.length,
                recallCorrect: nailedCount,
                feynmanSeconds: feynmanSec,
                feynmanCycles: cycles,
                notes: notes.trim(),
              });
            }
            setSavedMsg(true);
            setTimeout(() => setSavedMsg(false), 2000);
          }}
          className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950"
        >
          {savedMsg ? 'Study Loop Saved ✓' : 'Log Study Session'}
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. H5.3 MOCK SCHEDULE CONFLICT SOLVER & H5.5 CAUSAL SEQUENCING PUZZLE      */
/* -------------------------------------------------------------------------- */
const SCHEDULE_TASKS = [
  { id: 't1', label: 'Client Review Call (Hard Fixed: 10:00 AM · 1h)', allowedSlots: ['10:00 AM'] },
  { id: 't2', label: 'Prep Brief for Client (MUST finish BEFORE 10 AM · 1h)', allowedSlots: ['08:00 AM', '09:00 AM'] },
  { id: 't3', label: 'Dentist Visit (Only open 1:00 PM or 3:00 PM · 1h)', allowedSlots: ['01:00 PM', '03:00 PM'] },
  { id: 't4', label: 'Deep Code / Writing Sprint (Morning priority: 8 or 9 AM · 1h)', allowedSlots: ['08:00 AM', '09:00 AM'] },
  { id: 't5', label: 'Team Sync (Open 11:00 AM or 2:00 PM · 1h)', allowedSlots: ['11:00 AM', '02:00 PM'] },
  { id: 't6', label: 'Aerobic Movement + H6.1 Walk (Afternoon 1, 2, 3, or 4 PM · 1h)', allowedSlots: ['01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'] },
];

const SLOTS = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

const SEQ_STEPS = [
  '1. Trigger Heat Check outside Gate (rate 1–10)',
  '2. Cool arousal in Station 1 Closet down to ≤5/10',
  '3. Isolate single Main Root Need verbally at Station 2',
  '4. Split distinct paths onto ACT / STOP / WAIT walls',
  '5. Pause 3 silent seconds after Double Fear 1 & 2',
  '6. Feel +3m / +1y / +3y along Temporal Corridor',
  '7. Weigh White–Blue angles at Hexagonal Table',
  '8. Carve H4.4 Lock Wall trace (<24h + <5m action)',
];

export const MockScheduleAndSequenceTrainer: React.FC<DrillBaseProps> = ({
  modality,
  onLogDrill,
}) => {
  const [subMode, setSubMode] = useState<'h53' | 'h55'>('h53');

  // H5.3 state
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [schedResult, setSchedResult] = useState<string | null>(null);
  const [schedSec, setSchedSec] = useState(0);
  const [schedRunning, setSchedRunning] = useState(false);

  // H5.5 state
  const [seqPhase, setSeqPhase] = useState<'study' | 'solve' | 'checked'>('study');
  const [scrambled, setScrambled] = useState<string[]>([]);
  const [userSeq, setUserSeq] = useState<string[]>([]);
  useWakeLock(schedRunning);

  useEffect(() => {
    if (!schedRunning) return;
    const id = window.setInterval(() => setSchedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [schedRunning]);

  const validateSchedule = () => {
    const used = Object.values(assignments);
    if (Object.keys(assignments).length < SCHEDULE_TASKS.length) {
      setSchedResult('Assign a slot to all 6 tasks first.');
      return;
    }
    const uniqueCount = new Set(used).size;
    if (uniqueCount < SCHEDULE_TASKS.length) {
      setSchedResult('Collision detected! Two tasks share the same hour.');
      return;
    }
    const violations = SCHEDULE_TASKS.filter((t) => !t.allowedSlots.includes(assignments[t.id]));
    if (violations.length > 0) {
      setSchedResult(`Constraint violated on: ${violations[0].label}`);
      return;
    }
    setSchedRunning(false);
    setSchedResult(`ZERO COLLISIONS in ${schedSec}s! H5.3 Gate Cleared (<12m target).`);
    onLogDrill({
      drillId: 'h5-3-mock-schedule',
      drillName: 'H5.3 Mock Schedule Conflict Solver',
      modality,
      scoreLabel: `Zero conflicts · ${schedSec}s`,
      numericValue: schedSec,
      passedGate: schedSec <= 720,
    });
  };

  const startSeqScramble = () => {
    const copy = [...SEQ_STEPS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setScrambled(copy.map((s) => s.replace(/^\d+\.\s/, '')));
    setUserSeq([]);
    setSeqPhase('solve');
  };

  const checkSeq = () => {
    setSeqPhase('checked');
    const cleanTargets = SEQ_STEPS.map((s) => s.replace(/^\d+\.\s/, ''));
    const exact = userSeq.filter((val, idx) => val === cleanTargets[idx]).length;
    onLogDrill({
      drillId: 'h5-5-procedural-sequencing',
      drillName: 'H5.5 8-Step Causal Sequencing',
      modality,
      scoreLabel: `${exact}/8 steps ordered`,
      numericValue: exact,
      passedGate: exact === 8,
    });
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-3">
        <div>
          <p className="text-xs font-medium text-sky-400">H5.3 & H5.5 · Phase 2–4 Executive Planning</p>
          <h4 className="text-base font-semibold text-slate-100">
            Mock Schedule Conflict Solver & 8-Step Causal Sequencer
          </h4>
        </div>
        <div className="flex gap-1 rounded bg-[var(--bg-canvas)] p-1 border border-slate-800">
          <button
            type="button"
            onClick={() => setSubMode('h53')}
            className={`rounded px-2.5 py-1 text-xs font-medium ${
              subMode === 'h53' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400'
            }`}
          >
            H5.3 Schedule Puzzle
          </button>
          <button
            type="button"
            onClick={() => setSubMode('h55')}
            className={`rounded px-2.5 py-1 text-xs font-medium ${
              subMode === 'h55' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400'
            }`}
          >
            H5.5 8-Step Sequencer
          </button>
        </div>
      </div>

      {subMode === 'h53' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <span>Resolve all 6 constraints with zero overlapping hours in under 12 minutes.</span>
            <button
              type="button"
              onClick={() => setSchedRunning((r) => !r)}
              className="inline-flex items-center gap-1 rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 font-mono-tabular"
            >
              <CalendarClock className="w-3.5 h-3.5 text-sky-400" />
              {Math.floor(schedSec / 60)}:{String(schedSec % 60).padStart(2, '0')}
            </button>
          </div>

          <div className="grid gap-2">
            {SCHEDULE_TASKS.map((t) => (
              <div
                key={t.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5 text-xs"
              >
                <span className="text-slate-200">{t.label}</span>
                <select
                  value={assignments[t.id] || ''}
                  onChange={(e) => {
                    if (!schedRunning) setSchedRunning(true);
                    setAssignments((a) => ({ ...a, [t.id]: e.target.value }));
                  }}
                  className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1 text-slate-100"
                >
                  <option value="">Select hour...</option>
                  {SLOTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={validateSchedule}
              className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950"
            >
              Validate Zero-Conflict Schedule
            </button>
            {schedResult && <span className="text-xs font-semibold text-amber-300">{schedResult}</span>}
          </div>
        </div>
      )}

      {subMode === 'h55' && (
        <div className="space-y-3 text-xs">
          {seqPhase === 'study' && (
            <div className="space-y-3 rounded border border-slate-800 bg-[var(--bg-canvas)] p-4">
              <div className="font-semibold text-sky-300">Study this 8-Step Causal Workflow (60s target):</div>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {SEQ_STEPS.map((st) => (
                  <div key={st} className="rounded bg-[var(--bg-surface)] px-3 py-1.5 text-slate-200">
                    {st}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={startSeqScramble}
                className="rounded bg-sky-500 px-4 py-2 font-semibold text-slate-950"
              >
                Hide &amp; Scramble Workflow
              </button>
            </div>
          )}

          {seqPhase === 'solve' && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <div className="text-slate-400 font-semibold">Click steps in exact 1→8 causal order:</div>
                {scrambled.map((txt) => {
                  const chosen = userSeq.includes(txt);
                  return (
                    <button
                      key={txt}
                      type="button"
                      disabled={chosen}
                      onClick={() => setUserSeq((u) => [...u, txt])}
                      className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-left text-slate-200 hover:border-sky-400 disabled:opacity-35"
                    >
                      {txt}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-1.5">
                <div className="text-emerald-300 font-semibold">Your Sequence ({userSeq.length}/8):</div>
                {userSeq.map((u, idx) => (
                  <div key={idx} className="rounded bg-[var(--bg-canvas)] border border-slate-800 px-3 py-1.5 text-slate-100">
                    {idx + 1}. {u}
                  </div>
                ))}
                {userSeq.length === 8 && (
                  <button
                    type="button"
                    onClick={checkSeq}
                    className="w-full rounded bg-emerald-500 py-2 font-semibold text-slate-950 mt-2"
                  >
                    Grade 8-Step Order
                  </button>
                )}
              </div>
            </div>
          )}

          {seqPhase === 'checked' && (
            <div className="flex items-center justify-between rounded border border-emerald-500/40 bg-emerald-950/20 p-3">
              <span className="font-semibold text-emerald-200">
                Scored {userSeq.filter((v, i) => v === SEQ_STEPS[i].replace(/^\d+\.\s/, '')).length}/8 steps &amp; logged!
              </span>
              <button
                type="button"
                onClick={() => setSeqPhase('study')}
                className="rounded border border-slate-700 px-3 py-1 text-slate-200"
              >
                Study Again
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. H7.2 TIMED DEDUCTIVE SUDOKU (ZERO AUTO-FILL HINTS)                      */
/* -------------------------------------------------------------------------- */
const BASE_SUDOKU_6X6 = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 1, 6, 4, 5],
  [5, 6, 4, 3, 1, 2],
  [3, 1, 2, 5, 6, 4],
  [6, 4, 5, 2, 3, 1],
];

function createSudokuPuzzle(): { solution: number[][]; puzzle: (number | null)[][] } {
  // Relabel digits randomly for fresh deductive puzzle each reset
  const perm = [1, 2, 3, 4, 5, 6];
  for (let i = perm.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const solution = BASE_SUDOKU_6X6.map((row) => row.map((v) => perm[v - 1]));
  const puzzle = solution.map((row) =>
    row.map((v) => (Math.random() > 0.48 ? v : null))
  );
  return { solution, puzzle };
}

export const TimedSudokuTrainer: React.FC<DrillBaseProps> = ({ modality, onLogDrill }) => {
  const [game, setGame] = useState(() => createSudokuPuzzle());
  const [entries, setEntries] = useState<(number | null)[][]>(() =>
    game.puzzle.map((r) => [...r])
  );
  const [running, setRunning] = useState(false);
  const [sec, setSec] = useState(0);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  useWakeLock(running);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const handleReset = () => {
    const next = createSudokuPuzzle();
    setGame(next);
    setEntries(next.puzzle.map((r) => [...r]));
    setRunning(false);
    setSec(0);
    setStatusMsg(null);
  };

  const handleVerify = () => {
    let errors = 0;
    let empty = 0;
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < 6; c++) {
        if (entries[r][c] === null) empty++;
        else if (entries[r][c] !== game.solution[r][c]) errors++;
      }
    }
    if (empty > 0) {
      setStatusMsg(`${empty} cell(s) still empty — strictly zero hints!`);
      return;
    }
    setRunning(false);
    if (errors === 0) {
      setStatusMsg(`Solved with ZERO errors in ${sec}s! Logged to COS.`);
      onLogDrill({
        drillId: 'h7-2-timed-sudoku',
        drillName: 'H7.2 Zero-Hint Deductive Grid (6×6)',
        modality,
        scoreLabel: `${sec}s · 0 errors`,
        numericValue: sec,
        passedGate: sec <= 720,
      });
    } else {
      setStatusMsg(`${errors} mismatch cell(s). Re-check rows, columns & 2×3 boxes.`);
    }
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-3">
        <div>
          <p className="text-xs font-medium text-rose-400">H7.2 · Phase 7 Pure Constraint Deduction</p>
          <h4 className="text-base font-semibold text-slate-100">
            Timed Sudoku Grid (Digits 1–6 · Zero Auto-Fill Hints)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono-tabular text-xs text-slate-200 rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1">
            {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')} / 12:00
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-slate-300"
          >
            <Grid3X3 className="w-3.5 h-3.5 text-sky-400" /> New Grid
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        <div className="grid grid-cols-6 border-2 border-slate-500 bg-[var(--bg-canvas)]">
          {entries.map((row, r) =>
            row.map((val, c) => {
              const locked = game.puzzle[r][c] !== null;
              const borderClasses = `${c === 2 ? 'border-r-2 border-r-slate-500' : 'border-r border-r-slate-800'} ${
                r === 1 || r === 3 ? 'border-b-2 border-b-slate-500' : 'border-b border-b-slate-800'
              }`;
              return (
                <input
                  key={`${r}-${c}`}
                  type="text"
                  maxLength={1}
                  readOnly={locked}
                  value={val ?? ''}
                  onChange={(e) => {
                    if (!running) setRunning(true);
                    const digit = Number(e.target.value);
                    setEntries((prev) =>
                      prev.map((rw, ri) =>
                        rw.map((cell, ci) =>
                          ri === r && ci === c ? (digit >= 1 && digit <= 6 ? digit : null) : cell
                        )
                      )
                    );
                  }}
                  className={`h-10 w-10 text-center font-mono-tabular text-sm focus:bg-sky-500/20 focus:outline-none ${borderClasses} ${
                    locked ? 'bg-[var(--bg-elevated)] font-bold text-slate-300' : 'bg-transparent text-sky-300'
                  }`}
                />
              );
            })
          )}
        </div>

        <div className="space-y-3 text-xs flex-1">
          <p className="text-slate-400 leading-relaxed">
            Rules: Fill digits 1–6 cleanly so every row, column, and 2×3 sub-box contains 1–6 once. Zero auto-hints are allowed (per Manual p. 71).
          </p>
          <button
            type="button"
            onClick={handleVerify}
            className="rounded bg-emerald-500 px-4 py-2 font-semibold text-slate-950"
          >
            Submit Grid &amp; Verify Zero Errors
          </button>
          {statusMsg && <div className="font-semibold text-amber-300">{statusMsg}</div>}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. SUPPORT LABS + PHASE 5–8 GUIDED RITUAL RUNNERS                          */
/* -------------------------------------------------------------------------- */
export const PhaseRitualAndSupportRunner: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [tab, setTab] = useState<'carousel' | 'bilateral' | 'h61' | 'shower' | 'anchor'>('carousel');

  // Perspective Carousel
  const [dilemma, setDilemma] = useState('');
  const [seats, setSeats] = useState({ you: '', them: '', camera: '', future: '' });
  const [carouselLogged, setCarouselLogged] = useState(false);

  // Bilateral Timer (2 min)
  const [biRunning, setBiRunning] = useState(false);
  const [biSec, setBiSec] = useState(120);
  const [biPairIdx, setBiPairIdx] = useState(0);

  // H6.1 Dual-Task Walk
  const [walkStartNum] = useState(() => 240 + Math.floor(Math.random() * 50));
  const [walkRunning, setWalkRunning] = useState(false);
  const [walkSec, setWalkSec] = useState(300);
  useWakeLock(biRunning || walkRunning);

  // H7.3 Sunday Brain Shower 5 stages
  const [showerChecked, setShowerChecked] = useState<boolean[]>([false, false, false, false, false]);

  // H8.3 Daily 4x5m Anchor
  const [anchorChecked, setAnchorChecked] = useState<boolean[]>([false, false, false, false]);
  const [anchorDay, setAnchorDay] = useState<'Mon · P1' | 'Tue · P2' | 'Wed · P3' | 'Thu · P4' | 'Fri · P5'>('Mon · P1');

  const labSoundRef = useRef(soundEnabled);
  useEffect(() => {
    labSoundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!biRunning) return;
    const id = window.setInterval(() => {
      setBiSec((s) => (s <= 1 ? 0 : s - 1));
      setBiPairIdx((i) => (i + 1) % 20);
    }, 1000);
    return () => window.clearInterval(id);
  }, [biRunning]);

  useEffect(() => {
    if (!biRunning || biSec !== 0) return;
    setBiRunning(false);
    if (labSoundRef.current) playTone(700, 120, 0.05);
  }, [biRunning, biSec]);

  useEffect(() => {
    if (!walkRunning) return;
    const id = window.setInterval(() => {
      setWalkSec((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [walkRunning]);

  useEffect(() => {
    if (!walkRunning || walkSec !== 0) return;
    setWalkRunning(false);
    if (labSoundRef.current) playTone(740, 140, 0.06);
  }, [walkRunning, walkSec]);

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-3">
        <div>
          <p className="text-xs font-medium text-amber-400">Support Labs &amp; Guided Phase Rituals</p>
          <h4 className="text-base font-semibold text-slate-100">
            Perspective Carousel · Bilateral Writing · H6.1 Walk · Sunday Shower · Daily Anchor
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 rounded bg-[var(--bg-canvas)] p-1 border border-slate-800">
          {[
            { id: 'carousel' as const, label: '4-Seat Carousel' },
            { id: 'bilateral' as const, label: 'Bilateral 1–20/A–T' },
            { id: 'h61' as const, label: 'H6.1 Walk + Backward 7s' },
            { id: 'shower' as const, label: 'H7.3 Brain Shower' },
            { id: 'anchor' as const, label: 'H8.3 20m Anchor' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded px-2.5 py-1 text-xs font-medium ${
                tab === t.id ? 'bg-amber-500 text-slate-950 font-semibold' : 'text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'carousel' && (
        <div className="space-y-3 text-xs">
          <input
            type="text"
            value={dilemma}
            onChange={(e) => setDilemma(e.target.value)}
            placeholder="Interpersonal tension or dilemma..."
            className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-slate-100"
          />
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(
              [
                { k: 'you', label: 'Chair 1 · YOU (Hot First-Person Fear/Want)' },
                { k: 'them', label: 'Chair 2 · THEM (Charitable Steelman of Their View)' },
                { k: 'camera', label: 'Chair 3 · NEUTRAL CAMERA (Observable Objective Facts)' },
                { k: 'future', label: 'Chair 4 · FUTURE YOU (+3 Years Calm Perspective)' },
              ] as const
            ).map((chair) => (
              <div key={chair.k} className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-2.5">
                <div className="font-semibold text-sky-300 mb-1">{chair.label}</div>
                <textarea
                  rows={2}
                  value={seats[chair.k]}
                  onChange={(e) => setSeats((s) => ({ ...s, [chair.k]: e.target.value }))}
                  placeholder="Write 1–2 clear sentences..."
                  className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1 text-slate-100"
                />
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              onLogDrill({
                drillId: 'perspective-carousel',
                drillName: 'Perspective Carousel (4 Seats)',
                modality,
                scoreLabel: '4 Seats Cleared',
                passedGate: Boolean(seats.camera && seats.future),
                notes: dilemma || 'Perspective rotation',
              });
              setCarouselLogged(true);
              setTimeout(() => setCarouselLogged(false), 2000);
            }}
            className="rounded bg-amber-500 px-4 py-1.5 font-semibold text-slate-950"
          >
            {carouselLogged ? 'Carousel Logged ✓' : 'Log Perspective Shift'}
          </button>
        </div>
      )}

      {tab === 'bilateral' && (
        <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-300">
              Write simultaneously with Left Hand (1→20) and Right Hand (A→T) to harden Corpus Callosum gating.
            </span>
            <span className="font-mono-tabular text-lg font-bold text-sky-300">
              L: {biPairIdx + 1} · R: {String.fromCharCode(65 + biPairIdx)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setBiRunning((r) => !r)}
              className="rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950"
            >
              {biRunning ? `Pause (${biSec}s)` : `Start 2m Bilateral (${biSec}s)`}
            </button>
            <button
              type="button"
              onClick={() => {
                setBiRunning(false);
                setBiSec(120);
                setBiPairIdx(0);
              }}
              className="rounded border border-slate-700 px-3 py-1.5 text-slate-300"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() =>
                onLogDrill({
                  drillId: 'bilateral-writing',
                  drillName: 'Bilateral Writing (1–20 / A–T)',
                  modality,
                  scoreLabel: '2m corpus callosum rep',
                  passedGate: true,
                })
              }
              className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-semibold text-emerald-300"
            >
              Log Rep
            </button>
          </div>
        </div>
      )}

      {tab === 'h61' && (
        <div className="rounded border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-3 text-xs">
          <div className="font-semibold text-amber-300">
            H6.1 Walk + Backward 7s: Walk at brisk un-slowed pace subtracting 7 from {walkStartNum} ({walkStartNum} → {walkStartNum - 7} → {walkStartNum - 14}...)
          </div>
          <p className="text-slate-400">
            Zero stride freezes allowed. Level 3 walks Bathroom Palace Spot 15→1 while physically walking; Level 4 interleaves street landmarks with 20–30s Glyphs.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setWalkRunning((r) => !r)}
              className="inline-flex items-center gap-1 rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950"
            >
              <Wind className="w-3.5 h-3.5" />
              {walkRunning ? `Pause (${Math.floor(walkSec / 60)}:${String(walkSec % 60).padStart(2, '0')})` : 'Start 5m Dual-Task Walk'}
            </button>
            <button
              type="button"
              onClick={() =>
                onLogDrill({
                  drillId: 'h6-1-walk-arithmetic',
                  drillName: 'H6.1 Walk + Backward 7s',
                  modality,
                  scoreLabel: '5m Clean Un-Slowed Stride',
                  passedGate: true,
                })
              }
              className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-semibold text-emerald-300"
            >
              Log Clean 5m Walk
            </button>
          </div>
        </div>
      )}

      {tab === 'shower' && (
        <div className="space-y-2.5 text-xs">
          <div className="text-slate-300">
            H7.3 Weekly Sunday Brain Shower (35–45m · Gate: 8 Consecutive Weeks):
          </div>
          {[
            'Stage 1 (5m): Speed Thinking 1–250 sprint + H3.4 Reverse-Inhibition',
            'Stage 2 (8m): Dual N-Back / H7.2 Timed Sudoku / H7.1 No-Last-Letter Fluency',
            'Stage 3 (8m): Full 5-Palace Cross-Sweep (P1→P5 in <5m) + Direct Jump Quiz',
            'Stage 4 (7m): 3 High-Pressure Timed Glyph Pipelines (20–30s each)',
            'Stage 5 (10m): Log New Palace 5 Patterns + Weekly H7.1 Blindspot Hunt',
          ].map((label, idx) => (
            <label
              key={idx}
              className="flex items-center gap-2.5 rounded border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2 cursor-pointer text-slate-200"
            >
              <input
                type="checkbox"
                checked={showerChecked[idx]}
                onChange={() =>
                  setShowerChecked((arr) => arr.map((v, i) => (i === idx ? !v : v)))
                }
                className="accent-rose-400"
              />
              <span>{label}</span>
            </label>
          ))}
          <button
            type="button"
            onClick={() =>
              onLogDrill({
                drillId: 'h7-3-brain-shower',
                drillName: 'H7.3 Sunday Brain Shower',
                modality,
                scoreLabel: `${showerChecked.filter(Boolean).length}/5 stages`,
                passedGate: showerChecked.every(Boolean),
              })
            }
            className="rounded bg-rose-500 px-4 py-1.5 font-semibold text-white"
          >
            Log Sunday Brain Shower ({showerChecked.filter(Boolean).length}/5)
          </button>
        </div>
      )}

      {tab === 'anchor' && (
        <div className="space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-emerald-300 font-semibold">
              H8.3 Lifelong 15–20 Min Daily Anchor (Anti-Pruning Shield)
            </span>
            <select
              value={anchorDay}
              onChange={(e) => setAnchorDay(e.target.value as typeof anchorDay)}
              className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 text-slate-100"
            >
              <option value="Mon · P1">Monday · Palace 1</option>
              <option value="Tue · P2">Tuesday · Palace 2</option>
              <option value="Wed · P3">Wednesday · Palace 3</option>
              <option value="Thu · P4">Thursday · Palace 4</option>
              <option value="Fri · P5">Friday · Palace 5</option>
            </select>
          </div>
          {[
            `Block 1 (5m): Speed Thinking 1–250 + ${anchorDay} Palace Walk`,
            'Block 2 (5m): 1–3 Timed 20–30s SPARK→WEB→PRISM→BLOOM Glyph Runs',
            'Block 3 (5m): Learning Loop Pulse (Active Recall / <3m Feynman / Map)',
            'Block 4 (5m): Flame Seed / Reverse-Inhibition / Fluency + 10m H6.1 Walk (3×/wk)',
          ].map((blk, idx) => (
            <label
              key={idx}
              className="flex items-center gap-2.5 rounded border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2 cursor-pointer text-slate-200"
            >
              <input
                type="checkbox"
                checked={anchorChecked[idx]}
                onChange={() =>
                  setAnchorChecked((arr) => arr.map((v, i) => (i === idx ? !v : v)))
                }
                className="accent-emerald-400"
              />
              <span>{blk}</span>
            </label>
          ))}
          <button
            type="button"
            onClick={() =>
              onLogDrill({
                drillId: 'h8-3-daily-anchor',
                drillName: `H8.3 Daily Anchor (${anchorDay})`,
                modality,
                scoreLabel: `${anchorChecked.filter(Boolean).length}/4 blocks`,
                passedGate: anchorChecked.every(Boolean),
              })
            }
            className="rounded bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950"
          >
            Log Daily Anchor ({anchorChecked.filter(Boolean).length}/4)
          </button>
        </div>
      )}
    </div>
  );
};
