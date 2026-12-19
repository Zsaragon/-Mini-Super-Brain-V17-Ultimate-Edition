import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Flame,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { DrillRunEntry, TrainingModality } from '../types/cos';
import { playTone } from '../utils/sound';
import { useWakeLock } from '../hooks/useWakeLock';

interface LabProps {
  modality: TrainingModality;
  soundEnabled: boolean;
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. H1.1–H1.5 WRAP, DELAYED FREE RECALL, AID-WEANING & NARRATIVE SCORER     */
/* -------------------------------------------------------------------------- */
const DELAYED_WORD_SETS = [
  ['cobalt', 'funnel', 'anvil', 'jasmine', 'compass', 'lantern', 'gravel', 'whisper', 'prism', 'harbor', 'cedar', 'saddle'],
  ['velvet', 'kettle', 'quarry', 'meridian', 'orchard', 'beaker', 'glacier', 'shutter', 'plumb', 'canyon', 'ribbon', 'beacon'],
];

const NARRATIVE_STORIES = [
  {
    id: 'h14-1',
    title: 'H1.4 · Harbor Dispatch (11 Key Details)',
    text: 'At 6:40 AM on Tuesday, Inspector Elena Ward unlocked Warehouse 4 beside Berth 9. She counted 14 sealed copper drums packed in freezing brine, smelled diesel near the east drain, and telephoned Supervisor Tomas Ortiz before the 7:15 ferry docked.',
    keyFacts: ['6:40', 'Tuesday', 'Elena', 'Ward', 'Warehouse 4', 'Berth 9', '14', 'copper', 'diesel', 'Tomas', '7:15'],
  },
  {
    id: 'h15-1',
    title: 'H1.5 · High-Noise Station Brief (11 Key Details)',
    text: 'On October 19, Courier Priya Nair carried 3 titanium vials across Platform 7 while thunder rattled the glass canopy. Because Track 2 flooded by eight inches, Train 408 rerouted to Oakridge Depot at 9:55 PM without losing a single manifest.',
    keyFacts: ['October 19', 'Priya', 'Nair', '3', 'titanium', 'Platform 7', 'Track 2', 'eight', 'Train 408', 'Oakridge', '9:55'],
  },
];

export const WrapAndNarrativeLab: React.FC<LabProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [subMode, setSubMode] = useState<'wrap' | 'delayed' | 'ladder' | 'narrative'>('wrap');

  // H1.1 WRAP state
  const [wrapConcept, setWrapConcept] = useState('Myelin Saltatory Conduction');
  const [wrapWrite, setWrapWrite] = useState('');
  const [wrapRepeat, setWrapRepeat] = useState('');
  const [wrapAssoc, setWrapAssoc] = useState('');
  const [wrapPic, setWrapPic] = useState('');
  const [wrapDelayPreset, setWrapDelayPreset] = useState<30 | 300 | 1200 | 3600>(300);
  const [wrapDelayLeft, setWrapDelayLeft] = useState(0);
  const [wrapTimerActive, setWrapTimerActive] = useState(false);

  // H1.2 Delayed Recall state
  const [wordSetIdx, setWordSetIdx] = useState(0);
  const [delayedPhase, setDelayedPhase] = useState<'ready' | 'study' | 'filler' | 'recall' | 'done'>('ready');
  const [delayedSec, setDelayedSec] = useState(0);
  const [fillerGuess, setFillerGuess] = useState('');
  const [recallInput, setRecallInput] = useState('');
  const [delayedResult, setDelayedResult] = useState<{ hits: number; intrusions: number } | null>(null);
  useWakeLock(wrapTimerActive || delayedPhase === 'study' || delayedPhase === 'filler');

  // H1.3 Aid-Weaning Ladder state
  const [weanStage, setWeanStage] = useState<1 | 2 | 3>(1);
  const [weanItems, setWeanItems] = useState('Item 1: Synaptic tag\nItem 2: 140Hz ripple\nItem 3: vmPFC gate');
  const [weanRecall, setWeanRecall] = useState('');

  // H1.4 / H1.5 Narrative Recall state
  const [storyIdx, setStoryIdx] = useState(0);
  const [storyStage, setStoryStage] = useState<'read' | 'recall' | 'graded'>('read');
  const [storyInput, setStoryInput] = useState('');
  const [storyScore, setStoryScore] = useState<{ matched: string[]; missed: string[]; pct: number } | null>(null);

  useEffect(() => {
    if (!wrapTimerActive) return;
    if (wrapDelayLeft <= 0) {
      setWrapTimerActive(false);
      if (soundEnabled) playTone(720, 140, 0.06);
      return;
    }
    const id = window.setTimeout(() => setWrapDelayLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [wrapTimerActive, wrapDelayLeft, soundEnabled]);

  useEffect(() => {
    if (delayedPhase !== 'study' && delayedPhase !== 'filler') return;
    if (delayedSec <= 0) {
      if (delayedPhase === 'study') {
        setDelayedPhase('filler');
        setDelayedSec(25);
      } else {
        setDelayedPhase('recall');
      }
      if (soundEnabled) playTone(600, 90, 0.05);
      return;
    }
    const id = window.setTimeout(() => setDelayedSec((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [delayedPhase, delayedSec, soundEnabled]);

  const currentStory = NARRATIVE_STORIES[storyIdx];
  const currentWords = DELAYED_WORD_SETS[wordSetIdx];

  const gradeDelayed = () => {
    const typed = recallInput
      .toLowerCase()
      .split(/[\s,;\n]+/)
      .map((w) => w.trim())
      .filter(Boolean);
    const uniqueTyped = Array.from(new Set(typed));
    const hits = currentWords.filter((w) => uniqueTyped.includes(w)).length;
    const intrusions = uniqueTyped.filter((w) => !currentWords.includes(w)).length;
    setDelayedResult({ hits, intrusions });
    setDelayedPhase('done');
    onLogDrill({
      drillId: 'h12-delayed-recall',
      drillName: 'H1.2 Delayed Free Recall (12 Words)',
      modality,
      scoreLabel: `${hits}/12 exact · ${intrusions} intrusions`,
      numericValue: hits,
      passedGate: hits >= 9 && intrusions <= 1,
    });
  };

  const gradeStory = () => {
    const lower = storyInput.toLowerCase();
    const matched = currentStory.keyFacts.filter((f) => lower.includes(f.toLowerCase()));
    const missed = currentStory.keyFacts.filter((f) => !lower.includes(f.toLowerCase()));
    const pct = Math.round((matched.length / currentStory.keyFacts.length) * 100);
    setStoryScore({ matched, missed, pct });
    setStoryStage('graded');
    onLogDrill({
      drillId: 'h14-narrative-recall',
      drillName: currentStory.title,
      modality,
      scoreLabel: `${pct}% exact details (${matched.length}/${currentStory.keyFacts.length})`,
      numericValue: pct,
      passedGate: pct >= 80,
    });
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H1.1–H1.5 · Encoding &amp; Verbatim Recall Lab</p>
          <h4 className="text-base font-semibold text-slate-100">
            WRAP Builder · Delayed Free Recall · Aid-Weaning · Narrative Detail Scorer
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'wrap', label: 'H1.1 WRAP' },
            { id: 'delayed', label: 'H1.2 12-Word Delay' },
            { id: 'ladder', label: 'H1.3 Aid-Weaning' },
            { id: 'narrative', label: 'H1.4–1.5 Story' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubMode(t.id as typeof subMode)}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
                subMode === t.id ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subMode === 'wrap' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <input
              type="text"
              value={wrapConcept}
              onChange={(e) => setWrapConcept(e.target.value)}
              placeholder="Fact / concept to encode..."
              className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            />
            <div className="flex items-center gap-1.5">
              {[
                { sec: 30 as const, label: '30s Quick' },
                { sec: 300 as const, label: '5m Check' },
                { sec: 1200 as const, label: '20m Delay' },
                { sec: 3600 as const, label: '1h Gate' },
              ].map((p) => (
                <button
                  key={p.sec}
                  type="button"
                  onClick={() => setWrapDelayPreset(p.sec)}
                  className={`rounded px-2 py-1 text-[11px] font-mono-tabular border ${
                    wrapDelayPreset === p.sec
                      ? 'border-sky-400 bg-sky-500/15 text-sky-200'
                      : 'border-slate-700 text-slate-400'
                  }`}
                >
                  {p.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setWrapDelayLeft(wrapDelayPreset);
                  setWrapTimerActive(true);
                }}
                className="rounded bg-sky-500 px-3 py-1 text-xs font-semibold text-slate-950 whitespace-nowrap"
              >
                {wrapTimerActive
                  ? `${Math.floor(wrapDelayLeft / 60)}:${String(wrapDelayLeft % 60).padStart(2, '0')}`
                  : 'Start Recall Timer'}
              </button>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
            <input
              type="text"
              value={wrapWrite}
              onChange={(e) => setWrapWrite(e.target.value)}
              placeholder="W · Write in crisp condensed words..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
            />
            <input
              type="text"
              value={wrapRepeat}
              onChange={(e) => setWrapRepeat(e.target.value)}
              placeholder="R · Repeat aloud/silent 2–3× from closed eyes..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
            />
            <input
              type="text"
              value={wrapAssoc}
              onChange={(e) => setWrapAssoc(e.target.value)}
              placeholder="A · Associate with existing Palace / Knowledge hook..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
            />
            <input
              type="text"
              value={wrapPic}
              onChange={(e) => setWrapPic(e.target.value)}
              placeholder="P · Picture vivid SASEB action..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
            />
          </div>

          <button
            type="button"
            disabled={!wrapWrite.trim() || !wrapPic.trim()}
            onClick={() => {
              onLogDrill({
                drillId: 'h11-wrap',
                drillName: `H1.1 WRAP (${wrapConcept})`,
                modality,
                scoreLabel: '4/4 steps encoded + delay armed',
                passedGate: true,
              });
              setWrapWrite('');
              setWrapRepeat('');
              setWrapAssoc('');
              setWrapPic('');
            }}
            className="rounded border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 disabled:opacity-40"
          >
            Log Completed H1.1 WRAP Encoding
          </button>
        </div>
      )}

      {subMode === 'delayed' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-300">
              Study 12 unrelated words for 30s → survive 25s arithmetic interference → recall ≥9/12 cleanly.
            </span>
            <button
              type="button"
              onClick={() => {
                setWordSetIdx((i) => (i + 1) % DELAYED_WORD_SETS.length);
                setDelayedPhase('study');
                setDelayedSec(30);
                setRecallInput('');
                setDelayedResult(null);
                setFillerGuess('');
              }}
              className="rounded bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
            >
              Start 12-Word Delayed Test
            </button>
          </div>

          {delayedPhase === 'study' && (
            <div className="space-y-2">
              <div className="font-mono-tabular text-xs text-amber-300">Study Window: {delayedSec}s</div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {currentWords.map((w) => (
                  <div
                    key={w}
                    className="rounded border border-sky-500/30 bg-[var(--bg-surface)] px-2.5 py-2 text-center text-xs font-medium text-slate-100"
                  >
                    {w}
                  </div>
                ))}
              </div>
            </div>
          )}

          {delayedPhase === 'filler' && (
            <div className="space-y-2">
              <div className="font-mono-tabular text-xs text-rose-300">
                Anti-Rehearsal Filler Block ({delayedSec}s): Count down 93 → 86 → 79 → 72 → 65...
              </div>
              <input
                type="text"
                value={fillerGuess}
                onChange={(e) => setFillerGuess(e.target.value)}
                placeholder="Type backward-7 subtraction answers to occupy phonological loop..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
              />
            </div>
          )}

          {(delayedPhase === 'recall' || delayedPhase === 'done') && (
            <div className="space-y-2.5">
              <textarea
                rows={2}
                value={recallInput}
                onChange={(e) => setRecallInput(e.target.value)}
                disabled={delayedPhase === 'done'}
                placeholder="Type every word you remember (spaces or commas)..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
              />
              {delayedPhase === 'recall' ? (
                <button
                  type="button"
                  onClick={gradeDelayed}
                  className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950"
                >
                  Score Free Recall
                </button>
              ) : (
                delayedResult && (
                  <div className={`text-xs font-mono-tabular animate-result-lock ${delayedResult.hits >= 9 ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {delayedResult.hits >= 9 ? '🟢' : '🟡'} Hits: {delayedResult.hits}/12 · Intrusions: {delayedResult.intrusions} ·{' '}
                    {delayedResult.hits >= 9 ? 'GREEN Gate (≥9/12)' : 'Keep drilling WRAP spacing'}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}

      {subMode === 'ladder' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap gap-2">
            {[
              { s: 1 as const, label: 'Stage 1 · Full First-Letter / Keyword Prompts' },
              { s: 2 as const, label: 'Stage 2 · Minimal 1-Word Anchor Only' },
              { s: 3 as const, label: 'Stage 3 · Zero External Prompts (Free Recall)' },
            ].map((st) => (
              <button
                key={st.s}
                type="button"
                onClick={() => setWeanStage(st.s)}
                className={`rounded px-2.5 py-1.5 border ${
                  weanStage === st.s
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200 font-semibold'
                    : 'border-slate-800 text-slate-400'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={weanItems}
            onChange={(e) => setWeanItems(e.target.value)}
            className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-200"
          />
          <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 text-slate-300">
            <div className="font-semibold text-amber-300 mb-1">Active Stage {weanStage} Cue View:</div>
            {weanItems
              .split('\n')
              .filter(Boolean)
              .map((line, i) => {
                if (weanStage === 1) return <div key={i}>{line.slice(0, 12)}...</div>;
                if (weanStage === 2) return <div key={i}>Anchor #{i + 1}: {line.split(' ')[0]}...</div>;
                return <div key={i}>Spot #{i + 1}: [Pure internal retrieval — zero cues]</div>;
              })}
          </div>
          <input
            type="text"
            value={weanRecall}
            onChange={(e) => setWeanRecall(e.target.value)}
            placeholder="Write recalled output without peeking above..."
            className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
          />
          <button
            type="button"
            disabled={!weanRecall.trim()}
            onClick={() => {
              onLogDrill({
                drillId: 'h13-aid-weaning',
                drillName: `H1.3 Aid-Weaning Stage ${weanStage}`,
                modality,
                scoreLabel: `Completed Stage ${weanStage} recall`,
                passedGate: weanStage === 3,
              });
              setWeanRecall('');
            }}
            className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-semibold text-emerald-300 disabled:opacity-40"
          >
            Log Stage {weanStage} Attempt
          </button>
        </div>
      )}

      {subMode === 'narrative' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <select
              value={storyIdx}
              onChange={(e) => {
                setStoryIdx(Number(e.target.value));
                setStoryStage('read');
                setStoryInput('');
                setStoryScore(null);
              }}
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1.5 text-slate-100"
            >
              {NARRATIVE_STORIES.map((s, idx) => (
                <option key={s.id} value={idx}>
                  {s.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setStoryStage(storyStage === 'read' ? 'recall' : 'read')}
              className="rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950"
            >
              {storyStage === 'read' ? 'Hide Story & Recall' : 'Reset / Show Story'}
            </button>
          </div>

          {storyStage === 'read' ? (
            <p className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3.5 text-sm leading-relaxed text-slate-200">
              {currentStory.text}
            </p>
          ) : (
            <div className="space-y-2.5">
              <textarea
                rows={3}
                value={storyInput}
                onChange={(e) => setStoryInput(e.target.value)}
                placeholder="Reconstruct the dispatch including exact times, names, numbers, and sensory details..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
              />
              {storyStage === 'recall' && (
                <button
                  type="button"
                  onClick={gradeStory}
                  className="rounded bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950"
                >
                  Score Verbatim Detail % (Target 80%+)
                </button>
              )}
              {storyScore && (
                <div className="space-y-1 animate-result-lock">
                  <div
                    className={`font-mono-tabular font-semibold ${
                      storyScore.pct >= 80 ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {storyScore.pct >= 80 ? '🟢' : '🟡'} Score: {storyScore.pct}% ({storyScore.matched.length}/{currentStory.keyFacts.length} key details)
                  </div>
                  {storyScore.missed.length > 0 && (
                    <div className="text-rose-300">Missed facts: {storyScore.missed.join(', ')}</div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. H1.6 RAPID CARD EXPOSURE-RECALL SIMULATOR                               */
/* -------------------------------------------------------------------------- */
const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '7', '5', '3', '2'];
const SUITS = [
  { sym: '♠', name: 'spades', color: 'text-slate-100' },
  { sym: '♥', name: 'hearts', color: 'text-rose-400' },
  { sym: '♦', name: 'diamonds', color: 'text-rose-400' },
  { sym: '♣', name: 'clubs', color: 'text-slate-100' },
];

interface PlayingCard {
  id: string;
  rank: string;
  sym: string;
  color: string;
}

function buildShuffledDeck(): PlayingCard[] {
  const deck: PlayingCard[] = [];
  for (const s of SUITS) {
    for (const r of RANKS) {
      deck.push({ id: `${r}${s.sym}`, rank: r, sym: s.sym, color: s.color });
    }
  }
  return deck.sort(() => Math.random() - 0.5);
}

export const CardExposureTrainer: React.FC<LabProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [tier, setTier] = useState<'p1' | 'p6'>('p1');
  const [phase, setPhase] = useState<'idle' | 'flash' | 'pick' | 'result'>('idle');
  const [targets, setTargets] = useState<PlayingCard[]>([]);
  const [pool, setPool] = useState<PlayingCard[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [flashLeft, setFlashLeft] = useState(0);
  const [pickElapsed, setPickElapsed] = useState(0);
  useWakeLock(phase === 'flash' || phase === 'pick');

  const targetCount = tier === 'p1' ? 5 : 8;
  const flashSec = tier === 'p1' ? 5 : 3;
  const poolSize = tier === 'p1' ? 15 : 20;

  useEffect(() => {
    if (phase !== 'flash') return;
    if (flashLeft <= 0) {
      setPhase('pick');
      setPickElapsed(0);
      if (soundEnabled) playTone(620, 80, 0.05);
      return;
    }
    const id = window.setTimeout(() => setFlashLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, flashLeft, soundEnabled]);

  useEffect(() => {
    if (phase !== 'pick') return;
    const id = window.setInterval(() => setPickElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const startRound = () => {
    const shuffled = buildShuffledDeck();
    const chosen = shuffled.slice(0, targetCount);
    const distractors = shuffled.slice(targetCount, poolSize);
    setTargets(chosen);
    setPool([...chosen, ...distractors].sort(() => Math.random() - 0.5));
    setSelectedIds([]);
    setFlashLeft(flashSec);
    setPhase('flash');
  };

  const togglePick = (id: string) => {
    if (phase !== 'pick') return;
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < targetCount
        ? [...prev, id]
        : prev
    );
  };

  const submitPicks = () => {
    setPhase('result');
    const targetSet = new Set(targets.map((t) => t.id));
    const hits = selectedIds.filter((id) => targetSet.has(id)).length;
    onLogDrill({
      drillId: 'h16-card-exposure',
      drillName: `H1.6 Card Exposure (${targetCount} cards / ${flashSec}s)`,
      modality,
      scoreLabel: `${hits}/${targetCount} exact in ${pickElapsed}s`,
      numericValue: hits,
      passedGate: hits === targetCount && pickElapsed <= 15,
    });
  };

  const targetIds = useMemo(() => new Set(targets.map((t) => t.id)), [targets]);
  const hits = selectedIds.filter((id) => targetIds.has(id)).length;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H1.6 · Ultra-Fast Visual Encoding</p>
          <h4 className="text-base font-semibold text-slate-100">
            Rapid Card Exposure–Recall Simulator ({targetCount} Cards in {flashSec}s)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
            {[
              { id: 'p1', label: 'Phase 1 (5 cards / 5s)' },
              { id: 'p6', label: 'Phase 6 (8 cards / 3s)' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setTier(t.id as 'p1' | 'p6');
                  setPhase('idle');
                }}
                className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 ${
                  tier === t.id ? 'bg-sky-500/20 text-sky-300 font-semibold' : 'text-slate-400'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
          >
            <Play className="w-3.5 h-3.5" />
            Flash Cards
          </button>
        </div>
      </div>

      {phase === 'idle' && (
        <p className="text-xs text-slate-400 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          {modality === 'embodied'
            ? 'Snap a crisp mental photograph without whispering card names aloud, then identify all target cards from the shuffled spread under 15s.'
            : 'Project the whole card spread simultaneously into glowing Mental Workspaces, freeze the flash, and click back every card inside 15s.'}
        </p>
      )}

      {phase === 'flash' && (
        <div className="rounded-md bg-[var(--bg-canvas)] p-5 border border-sky-500/40 space-y-3 text-center">
          <div className="font-mono-tabular text-sm font-semibold text-amber-300">
            EXPOSURE WINDOW: {flashLeft}s
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {targets.map((c) => (
              <div
                key={c.id}
                className={`flex flex-col items-center justify-center w-16 h-24 rounded-md border border-slate-600 bg-[var(--bg-surface)] shadow-md ${c.color}`}
              >
                <span className="font-mono-tabular text-lg font-bold">{c.rank}</span>
                <span className="text-xl">{c.sym}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {(phase === 'pick' || phase === 'result') && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular">
            <span className="text-slate-300">
              Selected: {selectedIds.length}/{targetCount} · Timer: {pickElapsed}s
            </span>
            {phase === 'result' && (
              <span
                className={`animate-result-lock ${
                  hits === targetCount ? 'text-emerald-400 font-semibold' : 'text-amber-300 font-semibold'
                }`}
              >
                {hits === targetCount ? '🟢' : '🟡'} Score: {hits}/{targetCount} exact ({pickElapsed}s)
              </span>
            )}
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {pool.map((c) => {
              const picked = selectedIds.includes(c.id);
              const isTarget = targetIds.has(c.id);
              let border = 'border-slate-700 bg-[var(--bg-surface)]';
              if (phase === 'pick' && picked) border = 'border-sky-400 bg-sky-500/20';
              if (phase === 'result') {
                if (isTarget && picked) border = 'border-emerald-400 bg-emerald-500/20';
                else if (isTarget && !picked) border = 'border-amber-400 bg-amber-500/15';
                else if (!isTarget && picked) border = 'border-rose-400 bg-rose-500/20';
              }
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => togglePick(c.id)}
                  className={`flex flex-col items-center justify-center py-2.5 rounded border transition-colors ${border} ${c.color}`}
                >
                  <span className="font-mono-tabular text-sm font-bold">{c.rank}</span>
                  <span className="text-base leading-none">{c.sym}</span>
                </button>
              );
            })}
          </div>
          {phase === 'pick' && (
            <button
              type="button"
              disabled={selectedIds.length !== targetCount}
              onClick={submitPicks}
              className="rounded bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-slate-950 disabled:opacity-40"
            >
              Verify Cards ({selectedIds.length}/{targetCount})
            </button>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. H2.1 AUDITORY SELECTIVE ATTENTION & H6.3 LISTENING COMPREHENSION LAB    */
/* -------------------------------------------------------------------------- */
const AUDITORY_STREAM = [
  'harbor', 'SIGNAL', 'cobalt', 'lantern', 'SIGNAL', 'gravel', 'whisper', 'SIGNAL', 'anvil',
  'compass', 'cedar', 'SIGNAL', 'beacon', 'prism', 'SIGNAL', 'velvet', 'kettle', 'SIGNAL',
];

const H63_LECTURE =
  'Deep cortical consolidation never happens during frantic cramming. Instead, every daytime drill places a temporary synaptic tag onto active hippocampal synapses. Hours later, slow-wave sleep triggers high-frequency sharp-wave ripples that transfer structured knowledge maps to neocortical circuits. Protecting an eight-and-a-half-hour sleep window alongside a ninety-minute screen curfew doubles durable long-term recall.';

export const AuditoryAndListeningLab: React.FC<LabProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [mode, setMode] = useState<'h21' | 'h63'>('h21');

  // H2.1 state
  const [h21Speed, setH21Speed] = useState<1 | 1.25>(1);
  const [h21Running, setH21Running] = useState(false);
  const [h21Idx, setH21Idx] = useState(-1);
  const [h21Taps, setH21Taps] = useState(0);
  const [h21Transcript, setH21Transcript] = useState('');

  // H6.3 state
  const [h63Speed, setH63Speed] = useState<1 | 1.25>(1);
  const [h63Stage, setH63Stage] = useState<'listen' | 'summarize' | 'done'>('listen');
  const [h63Notes, setH63Notes] = useState('');
  const [h63Summary, setH63Summary] = useState('');
  const [h63Playing, setH63Playing] = useState(false);
  useWakeLock(h21Running || h63Playing);

  const expectedSignals = AUDITORY_STREAM.filter((w) => w === 'SIGNAL').length; // 6

  useEffect(() => {
    if (!h21Running) return;
    if (h21Idx + 1 >= AUDITORY_STREAM.length) {
      setH21Running(false);
      return;
    }
    const ms = Math.round(950 / h21Speed);
    const id = window.setTimeout(() => {
      const next = h21Idx + 1;
      setH21Idx(next);
      const word = AUDITORY_STREAM[next];
      if (soundEnabled && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance(word.toLowerCase());
          u.rate = h21Speed * 1.15;
          window.speechSynthesis.speak(u);
        } catch {
          playTone(word === 'SIGNAL' ? 760 : 480, 60, 0.05);
        }
      } else if (soundEnabled) {
        playTone(word === 'SIGNAL' ? 760 : 480, 60, 0.05);
      }
    }, ms);
    return () => window.clearTimeout(id);
  }, [h21Running, h21Idx, h21Speed, soundEnabled]);

  const speakLecture = () => {
    setH63Playing(true);
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(H63_LECTURE);
        u.rate = h63Speed;
        u.onend = () => setH63Playing(false);
        window.speechSynthesis.speak(u);
        return;
      } catch {
        // Fallback below
      }
    }
    setTimeout(() => setH63Playing(false), 4000);
  };

  const scoreH21 = () => {
    const cleanInput = h21Transcript.toLowerCase().split(/[\s,]+/).filter(Boolean);
    const hits = AUDITORY_STREAM.filter((w) => cleanInput.includes(w.toLowerCase())).length;
    const pct = Math.round((hits / AUDITORY_STREAM.length) * 100);
    onLogDrill({
      drillId: 'h21-auditory-attention',
      drillName: `H2.1 Auditory Attention (${h21Speed}×)`,
      modality,
      scoreLabel: `Targets ${h21Taps}/${expectedSignals} · ${pct}% words`,
      numericValue: pct,
      passedGate: Math.abs(h21Taps - expectedSignals) <= 1 && pct >= 70,
    });
  };

  const scoreH63 = () => {
    const keyIdeas = ['tag', 'slow-wave', 'ripples', 'curfew', 'sleep'];
    const lower = h63Summary.toLowerCase();
    const hits = keyIdeas.filter((k) => lower.includes(k)).length;
    setH63Stage('done');
    onLogDrill({
      drillId: 'h63-listening-comprehension',
      drillName: `H6.3 Unpaused Listening (${h63Speed}×)`,
      modality,
      scoreLabel: `${hits}/5 thesis ideas recalled`,
      numericValue: hits,
      passedGate: hits >= 4,
    });
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H2.1 &amp; H6.3 · Auditory Vigilance &amp; Unpaused Listening</p>
          <h4 className="text-base font-semibold text-slate-100">
            Auditory Selective Attention &amp; Thesis Note-Taking Lab
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'h21', label: 'H2.1 Selective Target' },
            { id: 'h63', label: 'H6.3 Unpaused Audio' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as 'h21' | 'h63')}
              className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 ${
                mode === t.id ? 'bg-sky-500/20 text-sky-300 font-semibold' : 'text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'h21' ? (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-300">
              Tap <strong>Mark "SIGNAL"</strong> every time you hear/see the target cue <em>SIGNAL</em> while tracking words.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setH21Speed((s) => (s === 1 ? 1.25 : 1))}
                className="rounded border border-slate-700 px-2.5 py-1 font-mono-tabular text-slate-200"
              >
                Speed: {h21Speed}×
              </button>
              <button
                type="button"
                onClick={() => {
                  setH21Idx(-1);
                  setH21Taps(0);
                  setH21Running(true);
                }}
                className="rounded bg-sky-500 px-3 py-1.5 font-semibold text-slate-950"
              >
                {h21Running ? 'Running...' : 'Start Stream'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded border border-slate-800 bg-[var(--bg-surface)] p-4">
            <div className="font-mono-tabular text-xl font-bold text-amber-300">
              {h21Idx >= 0 ? AUDITORY_STREAM[h21Idx] : 'READY'}
            </div>
            <button
              type="button"
              onClick={() => setH21Taps((t) => t + 1)}
              className="rounded bg-emerald-500/20 border border-emerald-500/40 px-4 py-2 font-semibold text-emerald-200 hover:bg-emerald-500/30"
            >
              Mark "SIGNAL" ({h21Taps} tapped)
            </button>
          </div>

          <textarea
            rows={2}
            value={h21Transcript}
            onChange={(e) => setH21Transcript(e.target.value)}
            placeholder="Reconstruct key stream words heard alongside SIGNAL..."
            className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
          />
          <button
            type="button"
            onClick={scoreH21}
            className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-semibold text-emerald-300"
          >
            Grade &amp; Log H2.1 Run
          </button>
        </div>
      ) : (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setH63Speed((s) => (s === 1 ? 1.25 : 1))}
                className="rounded border border-slate-700 px-2.5 py-1 font-mono-tabular text-slate-200"
              >
                Playback: {h63Speed}×
              </button>
              <button
                type="button"
                onClick={speakLecture}
                className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-3 py-1.5 font-semibold text-slate-950"
              >
                <Volume2 className="w-3.5 h-3.5" />
                {h63Playing ? 'Speaking Brief...' : 'Play Unpaused Brief'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setH63Stage(h63Stage === 'listen' ? 'summarize' : 'listen')}
              className="rounded border border-amber-500/40 px-3 py-1 text-amber-200"
            >
              {h63Stage === 'listen' ? 'Hide Notes & Write 5-Sentence Summary' : 'Reset'}
            </button>
          </div>

          {h63Stage === 'listen' && (
            <>
              <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 text-slate-300 leading-relaxed">
                {H63_LECTURE}
              </div>
              <textarea
                rows={2}
                value={h63Notes}
                onChange={(e) => setH63Notes(e.target.value)}
                placeholder="Live unpaused shorthand notes while listening..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
              />
            </>
          )}

          {h63Stage !== 'listen' && (
            <div className="space-y-2.5">
              <p className="text-amber-300">
                Notes locked &amp; hidden. Synthesize the central thesis cleanly in ≤5 sentences:
              </p>
              <textarea
                rows={3}
                value={h63Summary}
                onChange={(e) => setH63Summary(e.target.value)}
                placeholder="Write thesis summary from memory..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
              />
              <button
                type="button"
                disabled={!h63Summary.trim()}
                onClick={scoreH63}
                className="rounded bg-emerald-500 px-3.5 py-1.5 font-semibold text-slate-950 disabled:opacity-40"
              >
                Verify &amp; Log H6.3 Listening Score
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. H2.3 SPOT-THE-DIFFERENCE & H4.3 VISUAL SEQUENCE DESK GRID               */
/* -------------------------------------------------------------------------- */
const DIFF_TARGETS = [
  { id: 'clock', label: 'Clock Hand Shift', x: 52, y: 42 },
  { id: 'lamp', label: 'Desk Lamp Tilt', x: 165, y: 46 },
  { id: 'mug', label: 'Coffee Mug Swap', x: 224, y: 98 },
  { id: 'book', label: 'Open Book Bookmark', x: 112, y: 114 },
  { id: 'key', label: 'Brass Key Missing', x: 60, y: 122 },
  { id: 'plant', label: 'Plant Leaf Count', x: 248, y: 48 },
];

const DESK_OBJECTS = ['Compass', 'Brass Key', 'Blue Notebook', 'Timer', 'Silver Pen', 'Glass Prism', 'Stone Cup', 'Red Dice'];

export const VisualDiffAndSequenceLab: React.FC<LabProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [mode, setMode] = useState<'h23' | 'h43'>('h23');

  // H2.3 state
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [diffRunning, setDiffRunning] = useState(false);
  const [diffSec, setDiffSec] = useState(90);
  const [holdDigits, setHoldDigits] = useState('48291');
  const [digitHoldEnabled, setDigitHoldEnabled] = useState(false);

  // H4.3 state
  const [h43Stage, setH43Stage] = useState<'idle' | 'study' | 'rebuild' | 'done'>('idle');
  const [h43Layout, setH43Layout] = useState<string[]>([]);
  const [h43UserGrid, setH43UserGrid] = useState<(string | null)[]>(Array(8).fill(null));
  const [h43StudyLeft, setH43StudyLeft] = useState(20);
  const [activeObj, setActiveObj] = useState<string>(DESK_OBJECTS[0]);
  useWakeLock(diffRunning || h43Stage === 'study');

  useEffect(() => {
    if (!diffRunning) return;
    if (diffSec <= 0 || foundIds.length === DIFF_TARGETS.length) {
      setDiffRunning(false);
      return;
    }
    const id = window.setTimeout(() => setDiffSec((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [diffRunning, diffSec, foundIds.length]);

  useEffect(() => {
    if (h43Stage !== 'study') return;
    if (h43StudyLeft <= 0) {
      setH43Stage('rebuild');
      if (soundEnabled) playTone(600, 90, 0.05);
      return;
    }
    const id = window.setTimeout(() => setH43StudyLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [h43Stage, h43StudyLeft, soundEnabled]);

  const startDiff = () => {
    setFoundIds([]);
    setDiffSec(90);
    setHoldDigits(String(Math.floor(10000 + Math.random() * 90000)));
    setDiffRunning(true);
  };

  const markDiff = (id: string) => {
    if (!diffRunning) return;
    if (!foundIds.includes(id)) {
      const next = [...foundIds, id];
      setFoundIds(next);
      if (soundEnabled) playTone(680, 70, 0.05);
      if (next.length === DIFF_TARGETS.length) {
        onLogDrill({
          drillId: 'h23-spot-difference',
          drillName: `H2.3 Spot-the-Difference${digitHoldEnabled ? ' (Lvl 3 5-Digit Hold)' : ''}`,
          modality,
          scoreLabel: `6/6 diffs in ${90 - diffSec}s`,
          numericValue: 90 - diffSec,
          passedGate: 90 - diffSec <= 90,
        });
      }
    }
  };

  const startH43 = () => {
    const shuffled = [...DESK_OBJECTS].sort(() => Math.random() - 0.5);
    setH43Layout(shuffled);
    setH43UserGrid(Array(8).fill(null));
    setH43StudyLeft(20);
    setH43Stage('study');
  };

  const scoreH43 = () => {
    const exact = h43Layout.filter((item, idx) => h43UserGrid[idx] === item).length;
    setH43Stage('done');
    onLogDrill({
      drillId: 'h43-visual-sequence',
      drillName: 'H4.3 Visual Sequence Desk Recall (8 Objects)',
      modality,
      scoreLabel: `${exact}/8 exact positions`,
      numericValue: exact,
      passedGate: exact >= 7,
    });
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H2.3 &amp; H4.3 · Systematic Scanning &amp; Desk Topology</p>
          <h4 className="text-base font-semibold text-slate-100">
            Spot-the-Difference Desk Scan &amp; 8-Object Spatial Sequence
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'h23', label: 'H2.3 Spot-the-Diff (<90s)' },
            { id: 'h43', label: 'H4.3 Desk Sequence (8)' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as 'h23' | 'h43')}
              className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 ${
                mode === t.id ? 'bg-sky-500/20 text-sky-300 font-semibold' : 'text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'h23' ? (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={digitHoldEnabled}
                onChange={(e) => setDigitHoldEnabled(e.target.checked)}
                className="accent-sky-400"
              />
              Level 3: Hold 5-Digit Code (<strong className="font-mono-tabular text-amber-300">{holdDigits}</strong>)
            </label>
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-sky-300 font-semibold">
                {foundIds.length}/6 found · {diffSec}s
              </span>
              <button
                type="button"
                onClick={startDiff}
                className="rounded bg-sky-500 px-3 py-1 font-semibold text-slate-950"
              >
                {diffRunning ? 'Restart Scan' : 'Start 90s Scan'}
              </button>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[0, 1].map((variant) => (
              <div key={variant} className="rounded border border-slate-800 bg-[var(--bg-surface)] p-2">
                <div className="text-[11px] text-slate-400 mb-1">
                  {variant === 0 ? 'Scene A · Baseline Workspace' : 'Scene B · Click 6 Differences'}
                </div>
                <svg viewBox="0 0 290 150" className="w-full h-auto rounded bg-[var(--bg-canvas)]">
                  <rect x="20" y="95" width="250" height="45" rx="4" fill="var(--bg-elevated)" />
                  {/* Clock */}
                  <circle cx="52" cy="42" r="18" fill="var(--bg-canvas)" stroke="#38BDF8" strokeWidth="2" />
                  <line
                    x1="52"
                    y1="42"
                    x2={variant === 0 ? '52' : '64'}
                    y2={variant === 0 ? '28' : '42'}
                    stroke="#F8FAFC"
                    strokeWidth="2"
                  />
                  {/* Lamp */}
                  <line x1="165" y1="95" x2="165" y2="55" stroke="#94A3B8" strokeWidth="3" />
                  <polygon
                    points={variant === 0 ? '150,55 180,55 174,36 156,36' : '152,50 184,60 178,38 158,34'}
                    fill="#F59E0B"
                  />
                  {/* Mug */}
                  <rect
                    x="216"
                    y="78"
                    width="18"
                    height="22"
                    rx="2"
                    fill={variant === 0 ? '#38BDF8' : '#F43F5E'}
                  />
                  {/* Book */}
                  <rect x="92" y="102" width="44" height="22" fill="#334155" stroke="#94A3B8" />
                  {variant === 1 && <rect x="111" y="102" width="4" height="28" fill="#10B981" />}
                  {/* Key */}
                  {variant === 0 && (
                    <circle cx="60" cy="122" r="5" fill="#FBBF24" />
                  )}
                  {/* Plant */}
                  <rect x="242" y="75" width="16" height="20" fill="#64748B" />
                  <circle cx="246" cy="58" r="8" fill="#10B981" />
                  {variant === 0 && <circle cx="256" cy="48" r="7" fill="#34D399" />}

                  {variant === 1 &&
                    DIFF_TARGETS.map((t) => {
                      const found = foundIds.includes(t.id);
                      return (
                        <circle
                          key={t.id}
                          cx={t.x}
                          cy={t.y}
                          r={16}
                          fill={found ? 'rgba(16,185,129,0.22)' : 'transparent'}
                          stroke={found ? '#10B981' : 'transparent'}
                          strokeWidth="2"
                          className="cursor-pointer"
                          onClick={() => markDiff(t.id)}
                        />
                      );
                    })}
                </svg>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-300">
              Study the 8 desk slots for 20s → cover → click a palette item, then click its remembered slot.
            </span>
            <button
              type="button"
              onClick={startH43}
              className="rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950"
            >
              Start 20s Layout Study
            </button>
          </div>

          {h43Stage === 'study' && (
            <div className="space-y-2">
              <div className="font-mono-tabular text-amber-300 font-semibold">
                Memorize Relative Positions: {h43StudyLeft}s remaining
              </div>
              <div className="grid grid-cols-4 gap-2">
                {h43Layout.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded border border-sky-500/40 bg-[var(--bg-surface)] p-3 text-center text-slate-100 font-medium"
                  >
                    <div className="text-[11px] text-slate-400 font-mono-tabular mb-1">Slot {idx + 1}</div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {(h43Stage === 'rebuild' || h43Stage === 'done') && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {DESK_OBJECTS.map((obj) => (
                  <button
                    key={obj}
                    type="button"
                    onClick={() => setActiveObj(obj)}
                    className={`rounded px-2.5 py-1 border ${
                      activeObj === obj
                        ? 'border-amber-400 bg-amber-500/20 text-amber-200 font-semibold'
                        : 'border-slate-700 bg-[var(--bg-surface)] text-slate-300'
                    }`}
                  >
                    {obj}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {h43UserGrid.map((placed, idx) => {
                  const correct = h43Stage === 'done' && placed === h43Layout[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={h43Stage === 'done'}
                      onClick={() =>
                        setH43UserGrid((prev) => {
                          const next = prev.map((x) => (x === activeObj ? null : x));
                          next[idx] = activeObj;
                          return next;
                        })
                      }
                      className={`rounded border p-3 text-center min-h-[60px] ${
                        h43Stage === 'done'
                          ? correct
                            ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200'
                            : 'border-rose-400 bg-rose-500/15 text-rose-200'
                          : 'border-slate-700 bg-[var(--bg-surface)] text-slate-200 hover:border-sky-400'
                      }`}
                    >
                      <div className="text-[11px] text-slate-400 font-mono-tabular">Slot {idx + 1}</div>
                      <div className="font-semibold mt-0.5">{placed || '—'}</div>
                      {h43Stage === 'done' && !correct && (
                        <div className="text-[11px] text-amber-300 mt-0.5">({h43Layout[idx]})</div>
                      )}
                    </button>
                  );
                })}
              </div>
              {h43Stage === 'rebuild' && (
                <button
                  type="button"
                  onClick={scoreH43}
                  className="rounded bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950"
                >
                  Score Placement (Target ≥7/8)
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. H4.2 DRAW-FROM-MEMORY & H4.4 INNER SCRIBE DIGITAL CHALKBOARD            */
/* -------------------------------------------------------------------------- */
export const SpatialDrawAndScribeLab: React.FC<LabProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [mode, setMode] = useState<'h42' | 'h44'>('h44');

  // H4.2 floor plan
  const [h42Exposure, setH42Exposure] = useState<15 | 8>(15);
  const [h42Stage, setH42Stage] = useState<'view' | 'draw' | 'compare'>('view');
  const [h42Timer, setH42Timer] = useState(0);
  const [h42SelfScore, setH42SelfScore] = useState(8);
  const h42CanvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  // H4.4 chalkboard
  const [scribeStage, setScribeStage] = useState<1 | 2 | 3 | 4>(2);
  const [sprintLeft, setSprintLeft] = useState(0);
  const [sprintRunning, setSprintRunning] = useState(false);
  const [scribePhrase, setScribePhrase] = useState('FREEDOM');
  const [scribeScore, setScribeScore] = useState(10);
  const h44CanvasRef = useRef<HTMLCanvasElement | null>(null);
  useWakeLock((h42Stage === 'view' && h42Timer > 0) || sprintRunning);

  useEffect(() => {
    if (h42Stage !== 'view' || h42Timer <= 0) return;
    const id = window.setTimeout(() => {
      if (h42Timer === 1) {
        setH42Timer(0);
        setH42Stage('draw');
        if (soundEnabled) playTone(600, 80, 0.05);
      } else {
        setH42Timer((t) => t - 1);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [h42Stage, h42Timer, soundEnabled]);

  useEffect(() => {
    if (!sprintRunning) return;
    if (sprintLeft <= 0) {
      setSprintRunning(false);
      if (soundEnabled) playTone(740, 140, 0.06);
      return;
    }
    const id = window.setTimeout(() => setSprintLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [sprintRunning, sprintLeft, soundEnabled]);

  const startPointerDraw = (canvas: HTMLCanvasElement | null, e: React.PointerEvent<HTMLCanvasElement>, strokeStyle: string) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    drawingRef.current = true;
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const movePointerDraw = (canvas: HTMLCanvasElement | null, e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const clearCanvas = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H4.2 &amp; H4.4 · Architectural Sketchpad &amp; Inner Scribe Slate</p>
          <h4 className="text-base font-semibold text-slate-100">
            Draw-from-Memory Blueprints &amp; H4.4 White-Chalk Blackboard
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'h44', label: 'H4.4 Inner Scribe Chalkboard' },
            { id: 'h42', label: 'H4.2 Draw-from-Memory' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as 'h42' | 'h44')}
              className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 ${
                mode === t.id ? 'bg-sky-500/20 text-sky-300 font-semibold' : 'text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'h44' ? (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { s: 1 as const, label: 'Stage 1 · Letters', sample: 'A / R / M' },
                { s: 2 as const, label: 'Stage 2 · 3-Letter Words', sample: 'SUN' },
                { s: 3 as const, label: 'Stage 3 · Palace Labels', sample: 'I CHOOSE FREEDOM' },
                { s: 4 as const, label: 'Stage 4 · Stress Arousal', sample: '10-SYMBOL SPRINT' },
              ].map((st) => (
                <button
                  key={st.s}
                  type="button"
                  onClick={() => {
                    setScribeStage(st.s);
                    setScribePhrase(st.sample);
                  }}
                  className={`rounded px-2.5 py-1 border ${
                    scribeStage === st.s
                      ? 'border-sky-400 bg-sky-500/20 text-sky-200 font-semibold'
                      : 'border-slate-700 text-slate-400'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
            {scribeStage === 4 && (
              <button
                type="button"
                onClick={() => {
                  setSprintLeft(60);
                  setSprintRunning(true);
                }}
                className="inline-flex items-center gap-1 rounded bg-rose-500/20 border border-rose-500/40 px-2.5 py-1 text-rose-200 font-mono-tabular"
              >
                <Flame className="w-3.5 h-3.5" />
                {sprintRunning ? `Sprint Arousal: ${sprintLeft}s` : 'Start 60s Arousal Timer'}
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <input
              type="text"
              value={scribePhrase}
              onChange={(e) => setScribePhrase(e.target.value)}
              placeholder="Word or Lock Wall phrase to carve stroke-by-stroke..."
              className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-slate-100"
            />
            <button
              type="button"
              onClick={() => clearCanvas(h44CanvasRef.current)}
              className="inline-flex items-center gap-1 rounded border border-slate-700 px-3 py-1.5 text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Wipe Chalkboard
            </button>
          </div>

          <div className="rounded-md border border-slate-700 bg-black p-2">
            <div className="text-[11px] text-slate-500 mb-1">
              Black Chalkboard · Trace "{scribePhrase}" stroke-by-stroke in bright white chalk, then close eyes for 5s and hold it on your palace surface.
            </div>
            <canvas
              ref={h44CanvasRef}
              width={640}
              height={200}
              onPointerDown={(e) => startPointerDraw(h44CanvasRef.current, e, '#F8FAFC')}
              onPointerMove={(e) => movePointerDraw(h44CanvasRef.current, e)}
              onPointerUp={() => {
                drawingRef.current = false;
              }}
              onPointerLeave={() => {
                drawingRef.current = false;
              }}
              className="w-full h-44 rounded bg-black cursor-crosshair touch-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-slate-300">
              Clean Recall Score (/10):
              <input
                type="number"
                min={0}
                max={10}
                value={scribeScore}
                onChange={(e) => setScribeScore(Number(e.target.value))}
                className="w-16 rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1 font-mono-tabular text-slate-100"
              />
            </label>
            <button
              type="button"
              onClick={() =>
                onLogDrill({
                  drillId: 'h44-inner-scribe',
                  drillName: `H4.4 Inner Scribe Stage ${scribeStage}`,
                  modality,
                  scoreLabel: `${scribeScore}/10 stroke fidelity`,
                  numericValue: scribeScore,
                  passedGate: scribeScore >= 9,
                })
              }
              className="rounded border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 font-semibold text-emerald-300"
            >
              Log Inner Scribe Session
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setH42Exposure(15)}
                className={`rounded px-2.5 py-1 border ${
                  h42Exposure === 15 ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 text-slate-400'
                }`}
              >
                Phase 2–3 (15s Study)
              </button>
              <button
                type="button"
                onClick={() => setH42Exposure(8)}
                className={`rounded px-2.5 py-1 border ${
                  h42Exposure === 8 ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 text-slate-400'
                }`}
              >
                Phase 6 Floor Plan (8s)
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                clearCanvas(h42CanvasRef.current);
                setH42Stage('view');
                setH42Timer(h42Exposure);
              }}
              className="rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950"
            >
              Start {h42Exposure}s Blueprint Flash
            </button>
          </div>

          {h42Stage === 'view' && (
            <div className="space-y-2 rounded border border-sky-500/40 bg-[var(--bg-surface)] p-3">
              <div className="font-mono-tabular text-amber-300 font-semibold">
                {h42Timer > 0 ? `Snapshot Window: ${h42Timer}s` : 'Architectural Reference Diagram'}
              </div>
              <svg viewBox="0 0 420 170" className="w-full max-w-lg h-auto rounded bg-[var(--bg-canvas)] border border-slate-800">
                <rect x="20" y="20" width="380" height="130" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
                <line x1="150" y1="20" x2="150" y2="110" stroke="#38BDF8" strokeWidth="2" />
                <line x1="270" y1="60" x2="270" y2="150" stroke="#38BDF8" strokeWidth="2" />
                <line x1="150" y1="85" x2="270" y2="85" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="85" cy="70" r="18" fill="none" stroke="#F59E0B" strokeWidth="2" />
                <rect x="300" y="34" width="76" height="40" fill="none" stroke="#10B981" strokeWidth="2" />
                <polygon points="180,136 220,104 245,136" fill="none" stroke="#F43F5E" strokeWidth="2" />
              </svg>
            </div>
          )}

          {(h42Stage === 'draw' || h42Stage === 'compare') && (
            <div className="space-y-2">
              <div className="relative rounded border border-slate-700 bg-[var(--bg-surface)] overflow-hidden">
                {h42Stage === 'compare' && (
                  <svg
                    viewBox="0 0 420 170"
                    className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
                  >
                    <rect x="20" y="20" width="380" height="130" fill="none" stroke="#38BDF8" strokeWidth="2.5" />
                    <line x1="150" y1="20" x2="150" y2="110" stroke="#38BDF8" strokeWidth="2" />
                    <line x1="270" y1="60" x2="270" y2="150" stroke="#38BDF8" strokeWidth="2" />
                    <circle cx="85" cy="70" r="18" fill="none" stroke="#F59E0B" strokeWidth="2" />
                    <rect x="300" y="34" width="76" height="40" fill="none" stroke="#10B981" strokeWidth="2" />
                    <polygon points="180,136 220,104 245,136" fill="none" stroke="#F43F5E" strokeWidth="2" />
                  </svg>
                )}
                <canvas
                  ref={h42CanvasRef}
                  width={630}
                  height={255}
                  onPointerDown={(e) => startPointerDraw(h42CanvasRef.current, e, '#38BDF8')}
                  onPointerMove={(e) => movePointerDraw(h42CanvasRef.current, e)}
                  onPointerUp={() => {
                    drawingRef.current = false;
                  }}
                  onPointerLeave={() => {
                    drawingRef.current = false;
                  }}
                  className="w-full h-52 cursor-crosshair touch-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setH42Stage(h42Stage === 'compare' ? 'draw' : 'compare')}
                  className="inline-flex items-center gap-1 rounded border border-sky-500/40 px-3 py-1.5 text-sky-300"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {h42Stage === 'compare' ? 'Hide Reference Overlay' : 'Overlay Blueprint to Grade'}
                </button>
                <div className="flex items-center gap-2">
                  <span>Accuracy (/10):</span>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={h42SelfScore}
                    onChange={(e) => setH42SelfScore(Number(e.target.value))}
                    className="w-14 rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1 font-mono-tabular text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onLogDrill({
                        drillId: 'h42-draw-memory',
                        drillName: `H4.2 Draw-from-Memory (${h42Exposure}s)`,
                        modality,
                        scoreLabel: `${h42SelfScore}/10 layout fidelity`,
                        numericValue: h42SelfScore,
                        passedGate: h42Exposure === 8 ? h42SelfScore >= 8 : h42SelfScore >= 7,
                      })
                    }
                    className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-semibold text-emerald-300"
                  >
                    Log Score
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. H5.2 CHESS LOG + H5.4 COOKING QUESTIONS + H6.2 PHYSICAL RHYTHM FLUENCY  */
/* -------------------------------------------------------------------------- */
const COOKING_PROMPTS = [
  'Name 3 STOP options on your current career or study bottleneck.',
  'Recall 12 backwards from 100 by 7s out loud without burning the pan.',
  'Deliver a 60-second Feynman explanation of hippocampal SWS consolidation.',
  'Run a 20-second SPARK → WEB → PRISM → BLOOM on a tough upcoming talk.',
  'List 5 items anchored in Palace 1 spots 1–5 from memory right now.',
];

export const AppliedDualTaskLab: React.FC<LabProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [subTab, setSubTab] = useState<'h52' | 'h54' | 'h62'>('h54');

  // H5.2 Chess Reflection Log
  const [chessOp, setChessOp] = useState('Rapid 10+0');
  const [chessTurn1, setChessTurn1] = useState('');
  const [chessTurn2, setChessTurn2] = useState('');
  const [chessTurn3, setChessTurn3] = useState('');

  // H5.4 Cooking Questions dual-task timer
  const [cookInterval, setCookInterval] = useState<20 | 180>(180);
  const [cookLeft, setCookLeft] = useState(180);
  const [cookRunning, setCookRunning] = useState(false);
  const [cookPromptIdx, setCookPromptIdx] = useState(0);
  const [cookCorrect, setCookCorrect] = useState(5);
  const [cookErrors, setCookErrors] = useState(0);

  // H6.2 Rhythm Fluency Metronome
  const [metroOn, setMetroOn] = useState(false);
  const [beat, setBeat] = useState<1 | 2>(1);
  const [h62Sec, setH62Sec] = useState(60);
  const [h62Words, setH62Words] = useState<string[]>([]);
  const [h62Input, setH62Input] = useState('');
  useWakeLock(cookRunning || metroOn);

  useEffect(() => {
    if (!cookRunning) return;
    if (cookLeft <= 0) {
      setCookPromptIdx((i) => (i + 1) % COOKING_PROMPTS.length);
      setCookLeft(cookInterval);
      if (soundEnabled) playTone(660, 120, 0.06);
      return;
    }
    const id = window.setTimeout(() => setCookLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [cookRunning, cookLeft, cookInterval, soundEnabled]);

  const beatRef = useRef<1 | 2>(1);
  const metroSoundRef = useRef(soundEnabled);
  useEffect(() => {
    metroSoundRef.current = soundEnabled;
  }, [soundEnabled]);
  useEffect(() => {
    beatRef.current = beat;
  }, [beat]);

  useEffect(() => {
    if (!metroOn) return;
    if (h62Sec <= 0) {
      setMetroOn(false);
      return;
    }
    const id = window.setTimeout(() => {
      const nb: 1 | 2 = beatRef.current === 1 ? 2 : 1;
      beatRef.current = nb;
      setH62Sec((s) => s - 1);
      setBeat(nb);
      if (metroSoundRef.current) playTone(nb === 1 ? 520 : 400, 45, 0.04);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [metroOn, h62Sec]);

  const submitRhythmWord = (e: React.FormEvent) => {
    e.preventDefault();
    const w = h62Input.trim();
    if (!w) return;
    if (!h62Words.some((x) => x.toLowerCase() === w.toLowerCase())) {
      setH62Words((prev) => [...prev, w]);
    }
    setH62Input('');
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H5.2 · H5.4 · H6.2 Applied Dual-Task Suite</p>
          <h4 className="text-base font-semibold text-slate-100">
            Chess Decision Log · Cooking Questions · Physical Rhythm Metronome
          </h4>
        </div>
        <div className="flex flex-wrap gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'h54', label: 'H5.4 Cooking Dual-Task' },
            { id: 'h62', label: 'H6.2 Rhythm Fluency' },
            { id: 'h52', label: 'H5.2 Chess Reflection' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as typeof subTab)}
              className={`px-2.5 py-1 text-xs rounded whitespace-nowrap shrink-0 ${
                subTab === t.id ? 'bg-sky-500/20 text-sky-300 font-semibold' : 'text-slate-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'h54' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCookInterval(180);
                  setCookLeft(180);
                }}
                className={`rounded px-2.5 py-1 border ${
                  cookInterval === 180 ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 text-slate-400'
                }`}
              >
                Live 3m Kitchen Interval
              </button>
              <button
                type="button"
                onClick={() => {
                  setCookInterval(20);
                  setCookLeft(20);
                }}
                className={`rounded px-2.5 py-1 border ${
                  cookInterval === 20 ? 'border-sky-400 bg-sky-500/20 text-sky-200' : 'border-slate-700 text-slate-400'
                }`}
              >
                20s Practice Cycle
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-tabular text-sky-300 font-semibold">
                Next Prompt: {Math.floor(cookLeft / 60)}:{String(cookLeft % 60).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setCookRunning((r) => !r)}
                className="rounded bg-sky-500 px-3 py-1 font-semibold text-slate-950"
              >
                {cookRunning ? 'Pause' : 'Start Recipe Loop'}
              </button>
            </div>
          </div>

          <div className="rounded border border-amber-500/30 bg-[var(--bg-surface)] p-3.5 text-sm text-amber-200">
            Prompt #{cookPromptIdx + 1}: {COOKING_PROMPTS[cookPromptIdx]}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-1.5 text-slate-300">
              Prompts Nailed (/5):
              <input
                type="number"
                min={0}
                max={5}
                value={cookCorrect}
                onChange={(e) => setCookCorrect(Number(e.target.value))}
                className="w-14 rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1 font-mono-tabular text-slate-100"
              />
            </label>
            <label className="inline-flex items-center gap-1.5 text-slate-300">
              Food / Safety Errors:
              <input
                type="number"
                min={0}
                max={5}
                value={cookErrors}
                onChange={(e) => setCookErrors(Number(e.target.value))}
                className="w-14 rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1 font-mono-tabular text-slate-100"
              />
            </label>
            <button
              type="button"
              onClick={() =>
                onLogDrill({
                  drillId: 'h54-cooking-questions',
                  drillName: 'H5.4 Cooking Questions Dual-Task',
                  modality,
                  scoreLabel: `${cookCorrect}/5 prompts · ${cookErrors} food errors`,
                  numericValue: cookCorrect,
                  passedGate: cookCorrect >= 4 && cookErrors === 0,
                })
              }
              className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-semibold text-emerald-300"
            >
              Log Cooking Dual-Task
            </button>
          </div>
        </div>
      )}

      {subTab === 'h62' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded flex items-center justify-center font-mono-tabular font-bold border ${
                  beat === 1
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-amber-400 bg-amber-500/20 text-amber-200'
                }`}
              >
                {beat === 1 ? 'L' : 'R'}
              </div>
              <span className="text-slate-300">
                Hold a steady physical foot-tap or clap on L/R 1Hz beats while generating 12+ category words/min.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono-tabular text-sky-300 font-semibold">
                {h62Sec}s · {h62Words.length} words
              </span>
              <button
                type="button"
                onClick={() => {
                  if (!metroOn) {
                    setH62Sec(60);
                    setH62Words([]);
                  }
                  setMetroOn((m) => !m);
                }}
                className="rounded bg-sky-500 px-3 py-1.5 font-semibold text-slate-950"
              >
                {metroOn ? 'Stop Beat' : 'Start 60s Metronome'}
              </button>
            </div>
          </div>

          <form onSubmit={submitRhythmWord} className="flex gap-2">
            <input
              type="text"
              value={h62Input}
              onChange={(e) => setH62Input(e.target.value)}
              placeholder="Type or record spoken word per beat..."
              className="flex-1 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-slate-100"
            />
            <button
              type="button"
              onClick={() =>
                onLogDrill({
                  drillId: 'h62-physical-rhythm-fluency',
                  drillName: 'H6.2 Physical Rhythm + Fluency',
                  modality,
                  scoreLabel: `${h62Words.length} words/min on cadence`,
                  numericValue: h62Words.length,
                  passedGate: h62Words.length >= 12,
                })
              }
              disabled={h62Words.length === 0}
              className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-semibold text-emerald-300 disabled:opacity-40"
            >
              Log ({h62Words.length}/12)
            </button>
          </form>
        </div>
      )}

      {subTab === 'h52' && (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-xs">
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={chessOp}
              onChange={(e) => setChessOp(e.target.value)}
              placeholder="Format / Time Control (e.g., 10+0 Rapid)"
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-slate-100"
            />
            <input
              type="text"
              value={chessTurn1}
              onChange={(e) => setChessTurn1(e.target.value)}
              placeholder="Turning Point 1 · Mistake & Root Cause (Rushed impulse / Tunnel vision)..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-slate-100"
            />
            <input
              type="text"
              value={chessTurn2}
              onChange={(e) => setChessTurn2(e.target.value)}
              placeholder="Turning Point 2 · Candidate Move Missed & Countermeasure..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-slate-100"
            />
            <input
              type="text"
              value={chessTurn3}
              onChange={(e) => setChessTurn3(e.target.value)}
              placeholder="Turning Point 3 · Time Pressure Drift / Pattern Extracted..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-slate-100"
            />
          </div>
          <button
            type="button"
            disabled={!chessTurn1.trim()}
            onClick={() => {
              onLogDrill({
                drillId: 'h52-chess-reflection',
                drillName: `H5.2 Strategy Post-Mortem (${chessOp})`,
                modality,
                scoreLabel: '3 turning points diagnosed',
                notes: [chessTurn1, chessTurn2, chessTurn3].filter(Boolean).join(' | '),
                passedGate: Boolean(chessTurn1.trim() && chessTurn2.trim() && chessTurn3.trim()),
              });
              setChessTurn1('');
              setChessTurn2('');
              setChessTurn3('');
            }}
            className="rounded border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 font-semibold text-emerald-300 disabled:opacity-40"
          >
            Save 3-Move Strategic Post-Mortem
          </button>
        </div>
      )}
    </div>
  );
};

// Re-export icon tuple cleanly if needed by importers
export const MasteryLabIcons = { CheckCircle2, Layers, Sparkles };
