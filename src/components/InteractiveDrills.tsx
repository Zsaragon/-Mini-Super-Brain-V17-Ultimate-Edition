import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getLocalIsoDate } from '../store/useCosStore';
import {
  CheckCircle2,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Dices,
  AlertTriangle,
  Sparkles,
  Layers,
  Eye,
  Compass,
  Search,
  Star,
  X,
} from 'lucide-react';
import { RECORDING_PASSAGES } from '../data/referenceData';
import {
  DOMAIN_PALETTES,
  DRILL_DOMAIN_VISUALS,
  DRILL_EMOJIS,
  GLYPH_VISUALS,
  ROOT_NEED_VISUALS,
  type GlyphKey,
} from '../data/visualSemantics';
import { FOOL_DRILL_GUIDES, FOOL_MODE_CORE } from '../data/foolModeData';
import {
  FoolWhyAndReuseStrip,
  OneRuleAnchor,
  ThompsonReassuranceBanner,
  useReadingTone,
} from './FoolModeKit';
import type {
  CornellNoteEntry,
  DecisionQuickLogEntry,
  DrillRunEntry,
  NameFaceEntry,
  RootNeed,
  SpacedBoxDay,
  SpacedCardEntry,
  StudySessionEntry,
  TrainingModality,
} from '../types/cos';
import { playTone, speakLetter } from '../utils/sound';
import { useWakeLock, useWakeLockStatus } from '../hooks/useWakeLock';
import {
  MockScheduleAndSequenceTrainer,
  PhaseRitualAndSupportRunner,
  SpeedReadingTrainer,
  StudyLoopRunner,
  TimedSudokuTrainer,
  TrailMakingTrainer,
  WorkingMemoryArithmeticSuite,
} from './ExtendedDrills';
import { DeepDiveButton, DeepDiveText } from './DeepDive';
import {
  AppliedDualTaskLab,
  AuditoryAndListeningLab,
  CardExposureTrainer,
  SpatialDrawAndScribeLab,
  VisualDiffAndSequenceLab,
  WrapAndNarrativeLab,
} from './MasteryLabs';
import {
  AcademicToolkitPanel,
  InterleavedPracticeLab,
  MajorSystemTrainer,
  NamesFacesTrainer,
  SpacedFlashcardLab,
  WakefulRestTrainer,
} from './ExpansionDrills';

interface DrillBaseProps {
  modality: TrainingModality;
  soundEnabled: boolean;
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. SPEED THINKING TRAINER                                                  */
/* -------------------------------------------------------------------------- */
export const SpeedThinkingTrainer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [targetRange, setTargetRange] = useState<'1-50' | '1-100' | '1-250'>('1-250');
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [split100Ms, setSplit100Ms] = useState<number | null>(null);
  const [metronomeOn, setMetronomeOn] = useState(true);
  const [bpm, setBpm] = useState(210);
  const [beatCount, setBeatCount] = useState(0);
  const [accuracy, setAccuracy] = useState(95);
  const [savedNotice, setSavedNotice] = useState(false);
  useWakeLock(running);

  const startRef = useRef<number | null>(null);
  const beatRef = useRef(0);
  const soundEnabledRef = useRef(soundEnabled);
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsedMs;
    const id = window.setInterval(() => {
      if (startRef.current !== null) {
        setElapsedMs(performance.now() - startRef.current);
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || !metronomeOn) return;
    const intervalMs = Math.max(150, Math.round(60000 / bpm));
    const id = window.setInterval(() => {
      const next = beatRef.current + 1;
      beatRef.current = next;
      setBeatCount(next);
      if (soundEnabledRef.current) {
        playTone(next % 2 === 1 ? 620 : 460, 40, 0.05);
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [running, metronomeOn, bpm]);

  const seconds = elapsedMs / 1000;
  const targetThreshold =
    targetRange === '1-50'
      ? modality === 'embodied'
        ? 20
        : 25
      : targetRange === '1-100'
      ? modality === 'embodied'
        ? 45
        : 55
      : modality === 'embodied'
      ? 42
      : 58;

  const colorCycle = ['Bright Red', 'Brilliant Blue', 'Glowing Green'];
  const currentColor = colorCycle[beatCount % 3];

  const handleLog = () => {
    const passed = seconds > 0 && seconds <= targetThreshold && accuracy >= 90;
    onLogDrill({
      drillId: 'speed-thinking',
      drillName: `Speed Thinking (${targetRange})`,
      modality,
      scoreLabel: `${seconds.toFixed(1)}s · ${accuracy}%`,
      numericValue: Number(seconds.toFixed(1)),
      accuracyPct: accuracy,
      passedGate: passed,
      notes: split100Ms ? `100-split: ${(split100Ms / 1000).toFixed(1)}s` : undefined,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">Core Skill 1 · Live Trainer</p>
          <h4 className="text-base font-semibold text-slate-100">
            Speed Thinking ("Turbo Counting")
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {(['1-50', '1-100', '1-250'] as const).map((r) => (
            <button
              key={r}
              onClick={() => {
                setRunning(false);
                setElapsedMs(0);
                setSplit100Ms(null);
                setTargetRange(r);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                targetRange === r
                  ? 'bg-sky-500/20 text-sky-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-slate-400">
              {modality === 'embodied' ? 'Embodied Target' : 'Silent Target'}: ~{targetThreshold}s
            </span>
            <span className="text-xs text-slate-400">90%+ accuracy</span>
          </div>
          <div className="my-4 text-center">
            <div className="font-mono-tabular text-4xl font-semibold tracking-tight text-slate-50">
              {seconds.toFixed(1)}s
            </div>
            {split100Ms !== null && (
              <div className="mt-1 font-mono-tabular text-xs text-amber-400">
                100-Mark Split: {(split100Ms / 1000).toFixed(1)}s
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-md bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? 'Pause' : elapsedMs > 0 ? 'Resume' : 'Start Sprint'}
            </button>
            {targetRange === '1-250' && running && split100Ms === null && (
              <button
                onClick={() => setSplit100Ms(elapsedMs)}
                className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-300 hover:bg-amber-500/20 whitespace-nowrap shrink-0"
              >
                Mark 100
              </button>
            )}
            <button
              onClick={() => {
                setRunning(false);
                setElapsedMs(0);
                setSplit100Ms(null);
                setBeatCount(0);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">
              {modality === 'embodied' ? 'Breath & Thigh-Tap Cadence' : 'Inner Color & Beat Pacer'}
            </span>
            <button
              onClick={() => setMetronomeOn((m) => !m)}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200"
            >
              {metronomeOn ? <Volume2 className="w-3.5 h-3.5 text-sky-400" /> : <VolumeX className="w-3.5 h-3.5" />}
              {metronomeOn ? 'Beat On' : 'Beat Off'}
            </button>
          </div>

          <div className="rounded bg-[var(--bg-surface)] px-3 py-2.5 text-center border border-slate-800">
            {modality === 'embodied' ? (
              <p className="text-sm font-medium text-slate-200">
                {beatCount % 2 === 1 ? 'IN Nose (Odd: 1, 3, 5...)' : 'OUT Mouth (Even: 2, 4, 6...)'}
              </p>
            ) : (
              <p className="text-sm font-medium text-slate-200">
                Flash: <span className="text-sky-300">{currentColor}</span> · Internal Drumbeat
              </p>
            )}
            <p className="mt-1 text-xs text-slate-400">
              100-Wall Fix: drop "and" ("one-hundred-one", never "and-one").
            </p>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Cadence Tempo: {bpm} BPM</span>
              <span>Self-Accuracy: {accuracy}%</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="range"
                min={120}
                max={300}
                step={10}
                value={bpm}
                onChange={(e) => setBpm(Number(e.target.value))}
                className="accent-sky-400"
              />
              <input
                type="range"
                min={60}
                max={100}
                step={5}
                value={accuracy}
                onChange={(e) => setAccuracy(Number(e.target.value))}
                className="accent-emerald-400"
              />
            </div>
          </div>

          <button
            onClick={handleLog}
            disabled={seconds === 0}
            className="w-full rounded-md border border-emerald-500/40 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 disabled:opacity-40 transition-colors"
          >
            {savedNotice ? 'Logged to Scorecard History ✓' : 'Log Sprint to History'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. CHUNKING FLASH TRAINER (7, 9, 12 DIGITS)                                */
/* -------------------------------------------------------------------------- */
export const ChunkingTrainer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [digitMode, setDigitMode] = useState<7 | 9 | 12>(7);
  const [stage, setStage] = useState<'idle' | 'study' | 'recall' | 'result'>('idle');
  const [targetDigits, setTargetDigits] = useState('');
  const [userInput, setUserInput] = useState('');
  const [studyLeft, setStudyLeft] = useState(3);
  const [trialsDone, setTrialsDone] = useState(0);
  const [trialsCorrect, setTrialsCorrect] = useState(0);

  const generateDigits = (len: number) => {
    let str = '';
    for (let i = 0; i < len; i++) {
      str += Math.floor(Math.random() * 10).toString();
    }
    return str;
  };

  const splitChunks = (s: string) => {
    if (s.length === 7) return [s.slice(0, 3), s.slice(3, 7)];
    if (s.length === 9) return [s.slice(0, 3), s.slice(3, 6), s.slice(6, 9)];
    return [s.slice(0, 4), s.slice(4, 8), s.slice(8, 12)];
  };

  useEffect(() => {
    if (stage !== 'study') return;
    if (studyLeft <= 0) {
      setStage('recall');
      if (soundEnabled) playTone(520, 60, 0.05);
      return;
    }
    const id = window.setTimeout(() => setStudyLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [stage, studyLeft, soundEnabled]);

  const startTrial = () => {
    const next = generateDigits(digitMode);
    setTargetDigits(next);
    setUserInput('');
    setStudyLeft(digitMode === 7 ? 3 : 5);
    setStage('study');
  };

  const submitRecall = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = userInput.replace(/\D/g, '');
    const isRight = cleaned === targetDigits;
    setTrialsDone((d) => d + 1);
    if (isRight) setTrialsCorrect((c) => c + 1);
    setStage('result');
  };

  const chunks = splitChunks(targetDigits);
  const pct = trialsDone > 0 ? Math.round((trialsCorrect / trialsDone) * 100) : 0;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">Core Skill 2 · H-Lab 2.1</p>
          <h4 className="text-base font-semibold text-slate-100">
            Chunking Flash Trainer ({digitMode}-Digit)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono-tabular text-xs text-slate-300">
            Session: {trialsCorrect}/{trialsDone} ({pct}%)
          </span>
          <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
            {([7, 9, 12] as const).map((len) => (
              <button
                key={len}
                onClick={() => {
                  setDigitMode(len);
                  setStage('idle');
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
                  digitMode === len
                    ? 'bg-sky-500/20 text-sky-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {len}d
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 text-center">
        {stage === 'idle' && (
          <div className="space-y-3">
            <p className="text-sm text-slate-300 max-w-lg mx-auto">
              {modality === 'embodied'
                ? 'Embodied: Extend 3 left fingers for Chunk 1 and 4 right fingers for Chunk 2. Speak each chunk as a unified phrase ("four-seventy-two").'
                : 'Silent: Place Chunk 1 into a glowing Red Box on the left and Chunk 2 into a Brilliant Blue Box on the right.'}
            </p>
            <button
              onClick={startTrial}
              className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition-colors"
            >
              Flash {digitMode}-Digit Number ({digitMode === 7 ? '3s' : '5s'})
            </button>
          </div>
        )}

        {stage === 'study' && (
          <div className="space-y-3">
            <div className="font-mono-tabular text-xs text-amber-400">
              Lock eyes · Recall in {studyLeft}s
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {chunks.map((chunk, i) => (
                <div
                  key={i}
                  className={`rounded-md px-5 py-3 font-mono-tabular text-3xl font-semibold tracking-wider border ${
                    i === 0
                      ? 'border-rose-500/50 bg-rose-500/10 text-rose-200'
                      : i === 1
                      ? 'border-sky-500/50 bg-sky-500/10 text-sky-200'
                      : 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  {chunk}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400">
              Tip: Snap gaze to Chunk 2 at 1.5s so the second block never decays.
            </p>
          </div>
        )}

        {stage === 'recall' && (
          <form onSubmit={submitRecall} className="space-y-3 max-w-xs mx-auto">
            <p className="text-xs text-slate-400">Enter the complete {digitMode}-digit string:</p>
            <input
              type="text"
              autoFocus
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder={`Type ${digitMode} digits...`}
              className="w-full rounded-md border border-slate-700 bg-[var(--bg-surface)] px-4 py-2.5 text-center font-mono-tabular text-xl text-slate-100 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-md bg-sky-500 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Verify Recall
            </button>
          </form>
        )}

        {stage === 'result' && (
          <div className="space-y-3 animate-result-lock">
            {userInput.replace(/\D/g, '') === targetDigits ? (
              <p className="text-sm font-semibold text-emerald-400">
                Exact Match ✓ ({chunks.join(' · ')})
              </p>
            ) : (
              <div className="text-sm text-rose-400">
                Target was <span className="font-mono-tabular font-semibold">{chunks.join(' · ')}</span> · You entered{' '}
                <span className="font-mono-tabular">{userInput || '(blank)'}</span>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={startTrial}
                className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Next Number
              </button>
              {trialsDone > 0 && (
                <button
                  onClick={() => {
                    onLogDrill({
                      drillId: 'chunking',
                      drillName: `${digitMode}-Digit Chunking`,
                      modality,
                      scoreLabel: `${trialsCorrect}/${trialsDone} (${pct}%)`,
                      numericValue: trialsCorrect,
                      accuracyPct: pct,
                      passedGate: digitMode === 7 ? trialsDone >= 10 && pct >= 90 : pct >= 80,
                    });
                    setTrialsDone(0);
                    setTrialsCorrect(0);
                    setStage('idle');
                  }}
                  className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
                >
                  Save {trialsDone}-Trial Set
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. RECORDING EXACT-WORD VERBATIM STUDIO                                    */
/* -------------------------------------------------------------------------- */
export const RecordingTrainer: React.FC<DrillBaseProps> = ({ modality, onLogDrill }) => {
  const [selectedId, setSelectedId] = useState(RECORDING_PASSAGES[0].id);
  const [customText, setCustomText] = useState('');
  const [phase, setPhase] = useState<'read' | 'recall' | 'grade'>('read');
  const [recallText, setRecallText] = useState('');
  const [logged, setLogged] = useState(false);

  const activeSource =
    selectedId === 'custom'
      ? customText.trim() || 'Paste any 50 to 100 word passage here to drill exact verbatim recall.'
      : RECORDING_PASSAGES.find((p) => p.id === selectedId)?.text || RECORDING_PASSAGES[0].text;

  const normalize = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, '');
  const sourceWords = useMemo(() => activeSource.split(/\s+/).filter(Boolean), [activeSource]);
  const recallWords = useMemo(() => recallText.split(/\s+/).filter(Boolean), [recallText]);

  const diffResult = useMemo(() => {
    let matches = 0;
    const tokens = sourceWords.map((word, idx) => {
      const expected = normalize(word);
      const got = normalize(recallWords[idx] || '');
      const ok = expected.length > 0 && expected === got;
      if (ok) matches++;
      return { word, got: recallWords[idx] || '', ok };
    });
    const pct = sourceWords.length > 0 ? Math.round((matches / sourceWords.length) * 100) : 0;
    return { tokens, matches, total: sourceWords.length, pct };
  }, [sourceWords, recallWords]);

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">Core Skill 4 · Exact-Word Microphone</p>
          <h4 className="text-base font-semibold text-slate-100">
            Recording Studio (90%+ Verbatim Target)
          </h4>
        </div>
        <select
          value={selectedId}
          onChange={(e) => {
            setSelectedId(e.target.value);
            setPhase('read');
            setRecallText('');
          }}
          className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
        >
          {RECORDING_PASSAGES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.rung}
            </option>
          ))}
          <option value="custom">Custom Passage</option>
        </select>
      </div>

      <div className="mt-4 space-y-4">
        {selectedId === 'custom' && phase === 'read' && (
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            rows={3}
            placeholder="Paste a 50–100 word passage..."
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] p-3 text-sm text-slate-200 focus:border-sky-400 focus:outline-none"
          />
        )}

        {phase === 'read' && (
          <div className="rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Read once deliberately · Visualize 1 crisp snapshot per sentence</span>
              <span className="font-mono-tabular">{sourceWords.length} words</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-100">{activeSource}</p>
            <button
              onClick={() => setPhase('recall')}
              className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Hide Passage & Replay Verbatim
            </button>
          </div>
        )}

        {phase === 'recall' && (
          <div className="space-y-3">
            <textarea
              value={recallText}
              onChange={(e) => setRecallText(e.target.value)}
              rows={5}
              autoFocus
              placeholder="Type the exact passage word-for-word (no synonym swapping)..."
              className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] p-3 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setPhase('grade')}
                className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Grade Exact-Word Match
              </button>
              <button
                onClick={() => setPhase('read')}
                className="rounded-md border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800"
              >
                Back to Passage
              </button>
            </div>
          </div>
        )}

        {phase === 'grade' && (
          <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 animate-result-lock">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono-tabular text-sm font-semibold">
                Exact-Word Accuracy:{' '}
                <span className={diffResult.pct >= 90 ? 'text-emerald-400' : 'text-amber-400'}>
                  {diffResult.matches}/{diffResult.total} ({diffResult.pct}%)
                </span>
              </div>
              <span className={`text-xs font-semibold ${diffResult.pct >= 90 ? 'text-emerald-300' : 'text-amber-300'}`}>
                {diffResult.pct >= 90 ? '🟢 GREEN Gate Met' : '🟡 Target: 90%+ verbatim'}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 text-sm leading-relaxed">
              {diffResult.tokens.map((t, i) => (
                <span
                  key={i}
                  title={t.ok ? 'Exact match' : `Typed: ${t.got || '(missing)'}`}
                  className={`rounded px-1.5 py-0.5 ${
                    t.ok
                      ? 'bg-emerald-500/15 text-emerald-200'
                      : 'bg-rose-500/15 text-rose-300 underline decoration-rose-400/50'
                  }`}
                >
                  {t.word}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => {
                  onLogDrill({
                    drillId: 'recording',
                    drillName: `Recording (${diffResult.total}w)`,
                    modality,
                    scoreLabel: `${diffResult.matches}/${diffResult.total} (${diffResult.pct}%)`,
                    numericValue: diffResult.pct,
                    accuracyPct: diffResult.pct,
                    passedGate: diffResult.pct >= 90,
                  });
                  setLogged(true);
                  setTimeout(() => setLogged(false), 2000);
                }}
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
              >
                {logged ? 'Saved ✓' : 'Log Recording Score'}
              </button>
              <button
                onClick={() => {
                  setPhase('read');
                  setRecallText('');
                }}
                className="rounded-md border border-slate-700 px-3.5 py-2 text-xs text-slate-300 hover:bg-slate-800"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. CORSI GRID TRAINER (H4.1)                                               */
/* -------------------------------------------------------------------------- */
export const CorsiGridTrainer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [gridSize, setGridSize] = useState<4 | 5 | 6>(5);
  const [seqLength, setSeqLength] = useState(6);
  const [phase, setPhase] = useState<'idle' | 'showing' | 'input' | 'result'>('idle');
  const [sequence, setSequence] = useState<number[]>([]);
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [userSeq, setUserSeq] = useState<number[]>([]);

  const startRound = () => {
    const total = gridSize * gridSize;
    const picked: number[] = [];
    while (picked.length < seqLength) {
      const idx = Math.floor(Math.random() * total);
      if (!picked.includes(idx)) picked.push(idx);
    }
    setSequence(picked);
    setUserSeq([]);
    setPhase('showing');

    picked.forEach((cell, step) => {
      setTimeout(() => {
        setActiveCell(cell);
        if (soundEnabled) playTone(440 + step * 35, 70, 0.04);
      }, step * 750);
      setTimeout(() => {
        setActiveCell(null);
      }, step * 750 + 480);
    });
    setTimeout(() => {
      setPhase('input');
    }, picked.length * 750 + 150);
  };

  const handleCellClick = (idx: number) => {
    if (phase !== 'input') return;
    if (soundEnabled) playTone(560, 45, 0.04);
    const next = [...userSeq, idx];
    setUserSeq(next);
    if (next.length === sequence.length) {
      setPhase('result');
      const ok = next.every((v, i) => v === sequence[i]);
      onLogDrill({
        drillId: 'corsi-grid',
        drillName: `H4.1 Corsi (${gridSize}×${gridSize} · ${seqLength} cells)`,
        modality,
        scoreLabel: ok ? `${seqLength}/${seqLength} Pass` : `Missed sequence`,
        numericValue: seqLength,
        accuracyPct: ok ? 100 : 0,
        passedGate: ok && ((gridSize === 5 && seqLength >= 6) || (gridSize === 6 && seqLength >= 7)),
      });
    }
  };

  const passed = userSeq.length === sequence.length && userSeq.every((v, i) => v === sequence[i]);

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H4.1 · Visuospatial Priming</p>
          <h4 className="text-base font-semibold text-slate-100">Corsi Block Grid Trainer</h4>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <select
            value={gridSize}
            onChange={(e) => setGridSize(Number(e.target.value) as 4 | 5 | 6)}
            className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1 text-slate-200"
          >
            <option value={4}>4×4 Grid</option>
            <option value={5}>5×5 (P1–P2)</option>
            <option value={6}>6×6 (Phase 6)</option>
          </select>
          <select
            value={seqLength}
            onChange={(e) => setSeqLength(Number(e.target.value))}
            className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1 text-slate-200"
          >
            {[4, 5, 6, 7, 8, 9].map((n) => (
              <option key={n} value={n}>
                {n} Cells
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div
          className="grid gap-1.5 p-3 rounded-md bg-[var(--bg-canvas)] border border-slate-800"
          style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: gridSize * gridSize }).map((_, idx) => {
            const isLit = activeCell === idx;
            const clickOrder = userSeq.indexOf(idx);
            return (
              <button
                key={idx}
                disabled={phase !== 'input'}
                onClick={() => handleCellClick(idx)}
                className={`h-10 w-10 sm:h-11 sm:w-11 rounded border font-mono-tabular text-xs font-semibold transition-all ${
                  isLit
                    ? 'border-sky-300 bg-sky-400 text-slate-950 scale-95'
                    : clickOrder >= 0
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-700/70 bg-[var(--bg-elevated)] text-slate-500 hover:border-slate-500'
                }`}
              >
                {clickOrder >= 0 ? clickOrder + 1 : ''}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {phase === 'idle' && (
            <button
              onClick={startRound}
              className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Start {seqLength}-Cell Sequence
            </button>
          )}
          {phase === 'showing' && (
            <span className="text-xs font-medium text-sky-300">Watch sequence carefully...</span>
          )}
          {phase === 'input' && (
            <span className="text-xs font-medium text-amber-300">
              Tap {seqLength - userSeq.length} remaining cells in exact order
            </span>
          )}
          {phase === 'result' && (
            <div className="flex items-center gap-3 animate-result-lock">
              <span className={`text-xs font-semibold ${passed ? 'text-emerald-300' : 'text-amber-300'}`}>
                {passed ? '🟢 Perfect Sequence ✓ (Logged)' : '🟡 Sequence Mismatch (Logged)'}
              </span>
              <button
                onClick={startRound}
                className="rounded-md bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Run Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. DUAL N-BACK TRAINER (H2.2)                                              */
/* -------------------------------------------------------------------------- */
const NBACK_LETTERS = ['C', 'H', 'K', 'L', 'Q', 'R', 'S', 'T'];

export const DualNBackTrainer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [nLevel, setNLevel] = useState<2 | 3>(3);
  const [running, setRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState(-1);
  const [stimuli, setStimuli] = useState<{ pos: number; letter: string }[]>([]);
  const [respondedPos, setRespondedPos] = useState(false);
  const [respondedAudio, setRespondedAudio] = useState(false);
  const [stats, setStats] = useState({ hits: 0, totalTargets: 0, falseAlarms: 0 });
  const [finished, setFinished] = useState(false);
  useWakeLock(running);

  const totalTrials = 16;

  const startSession = () => {
    const seq: { pos: number; letter: string }[] = [];
    for (let i = 0; i < totalTrials; i++) {
      let pos = Math.floor(Math.random() * 9);
      let letter = NBACK_LETTERS[Math.floor(Math.random() * NBACK_LETTERS.length)];
      if (i >= nLevel && Math.random() < 0.3) pos = seq[i - nLevel].pos;
      if (i >= nLevel && Math.random() < 0.3) letter = seq[i - nLevel].letter;
      seq.push({ pos, letter });
    }
    setStimuli(seq);
    setStepIndex(0);
    setStats({ hits: 0, totalTargets: 0, falseAlarms: 0 });
    setFinished(false);
    setRespondedPos(false);
    setRespondedAudio(false);
    setRunning(true);
  };

  const soundEnabledRef = useRef(soundEnabled);
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (!running || stepIndex < 0) return;
    const current = stimuli[stepIndex];
    if (soundEnabledRef.current && current) {
      speakLetter(current.letter);
    }
    const timer = window.setTimeout(() => {
      // Score missed targets for this step
      if (stepIndex >= nLevel) {
        const prev = stimuli[stepIndex - nLevel];
        const posMatch = current.pos === prev.pos;
        const letMatch = current.letter === prev.letter;
        setStats((st) => ({
          ...st,
          totalTargets: st.totalTargets + (posMatch ? 1 : 0) + (letMatch ? 1 : 0),
        }));
      }
      if (stepIndex + 1 >= totalTrials) {
        setRunning(false);
        setFinished(true);
      } else {
        setRespondedPos(false);
        setRespondedAudio(false);
        setStepIndex((i) => i + 1);
      }
    }, 2400);

    return () => window.clearTimeout(timer);
  }, [running, stepIndex, stimuli, nLevel]);

  const handleMatch = (kind: 'pos' | 'audio') => {
    if (!running || stepIndex < nLevel) return;
    const cur = stimuli[stepIndex];
    const prev = stimuli[stepIndex - nLevel];
    if (kind === 'pos' && !respondedPos) {
      setRespondedPos(true);
      if (cur.pos === prev.pos) {
        setStats((s) => ({ ...s, hits: s.hits + 1 }));
      } else {
        setStats((s) => ({ ...s, falseAlarms: s.falseAlarms + 1 }));
      }
    }
    if (kind === 'audio' && !respondedAudio) {
      setRespondedAudio(true);
      if (cur.letter === prev.letter) {
        setStats((s) => ({ ...s, hits: s.hits + 1 }));
      } else {
        setStats((s) => ({ ...s, falseAlarms: s.falseAlarms + 1 }));
      }
    }
  };

  const totalScored = stats.totalTargets + stats.falseAlarms;
  const accuracyPct: number | null =
    totalScored > 0 ? Math.max(0, Math.round((stats.hits / totalScored) * 100)) : null;

  const activeStim = running && stepIndex >= 0 ? stimuli[stepIndex] : null;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H2.2 · Working Memory Forge</p>
          <h4 className="text-base font-semibold text-slate-100">
            Dual N-Back ({nLevel}-Back · &gt;75% Exit Gate)
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {([2, 3] as const).map((n) => (
            <button
              key={n}
              disabled={running}
              onClick={() => setNLevel(n)}
              className={`px-2.5 py-1 text-xs font-medium rounded ${
                nLevel === n ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
              }`}
            >
              {n}-Back
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div className="grid grid-cols-3 gap-2 p-3 rounded-md bg-[var(--bg-canvas)] border border-slate-800">
          {Array.from({ length: 9 }).map((_, idx) => (
            <div
              key={idx}
              className={`flex h-14 w-14 items-center justify-center rounded border font-mono-tabular text-lg font-bold transition-colors ${
                activeStim?.pos === idx
                  ? 'border-sky-300 bg-sky-400 text-slate-950'
                  : 'border-slate-800 bg-[var(--bg-elevated)] text-slate-600'
              }`}
            >
              {activeStim?.pos === idx ? activeStim.letter : ''}
            </div>
          ))}
        </div>

        {running && (
          <div className="flex flex-col items-center gap-2 w-full max-w-sm">
            <div className="font-mono-tabular text-xs text-slate-400">
              Trial {stepIndex + 1}/{totalTrials} · Current Letter:{' '}
              <span className="text-sky-300 font-semibold">{activeStim?.letter}</span>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full">
              <button
                onClick={() => handleMatch('pos')}
                disabled={stepIndex < nLevel || respondedPos}
                className={`rounded-md py-2.5 text-xs font-semibold border transition-colors ${
                  respondedPos
                    ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-600 bg-[var(--bg-elevated)] text-slate-100 hover:border-sky-400'
                }`}
              >
                Position Match ({nLevel}-Back)
              </button>
              <button
                onClick={() => handleMatch('audio')}
                disabled={stepIndex < nLevel || respondedAudio}
                className={`rounded-md py-2.5 text-xs font-semibold border transition-colors ${
                  respondedAudio
                    ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                    : 'border-slate-600 bg-[var(--bg-elevated)] text-slate-100 hover:border-sky-400'
                }`}
              >
                Letter Match ({nLevel}-Back)
              </button>
            </div>
          </div>
        )}

        {!running && !finished && (
          <button
            onClick={startSession}
            className="rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
          >
            Start {nLevel}-Back Round (16 Trials)
          </button>
        )}

        {finished && (
          <div className="w-full max-w-sm rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 text-center space-y-2 animate-result-lock">
            <div className="font-mono-tabular text-lg font-semibold text-slate-100">
              {accuracyPct === null ? (
                <span>No targets</span>
              ) : (
                <>
                  {accuracyPct >= 75 ? '🟢 ' : '🟡 '}
                  Accuracy:{' '}
                  <span className={accuracyPct >= 75 ? 'text-emerald-400' : 'text-amber-400'}>
                    {accuracyPct}%
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-slate-400">
              Hits: {stats.hits}/{stats.totalTargets} · False Alarms: {stats.falseAlarms}
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <button
                onClick={() => {
                  onLogDrill({
                    drillId: 'dual-nback',
                    drillName: `H2.2 Dual ${nLevel}-Back`,
                    modality,
                    scoreLabel:
                      accuracyPct === null
                        ? `No targets (${stats.hits}/${stats.totalTargets})`
                        : `${accuracyPct}% (${stats.hits}/${stats.totalTargets})`,
                    numericValue: accuracyPct ?? 0,
                    accuracyPct: accuracyPct ?? undefined,
                    passedGate: accuracyPct !== null && nLevel === 3 && accuracyPct >= 75,
                  });
                  setFinished(false);
                }}
                className="rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300"
              >
                Log Round
              </button>
              <button
                onClick={startSession}
                className="rounded-md bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
              >
                Run Again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. REVERSE-INHIBITION & ARITHMETIC CHAINS (H3.4, H3.1, H3.2)               */
/* -------------------------------------------------------------------------- */
export const ReverseInhibitionTrainer: React.FC<DrillBaseProps> = ({ modality, onLogDrill }) => {
  const [drill, setDrill] = useState<'sevens' | 'z-a'>('sevens');
  const [phase5Speed, setPhase5Speed] = useState(false);
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [errors, setErrors] = useState(0);
  const [logged, setLogged] = useState(false);
  useWakeLock(running);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsedMs;
    const id = window.setInterval(() => {
      if (startRef.current !== null) setElapsedMs(performance.now() - startRef.current);
    }, 50);
    return () => window.clearInterval(id);
  }, [running]);

  const sec = elapsedMs / 1000;
  const gateSec = drill === 'sevens' ? (phase5Speed ? 60 : 90) : phase5Speed ? 30 : 45;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H3.4 · Daily 2-Min Pre-Session Primer</p>
          <h4 className="text-base font-semibold text-slate-100">Reverse-Inhibition Drills</h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setRunning(false);
              setElapsedMs(0);
              setDrill('sevens');
            }}
            className={`px-2.5 py-1 text-xs rounded ${
              drill === 'sevens' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
            }`}
          >
            100 → 2 by 7s
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setElapsedMs(0);
              setDrill('z-a');
            }}
            className={`px-2.5 py-1 text-xs rounded ${
              drill === 'z-a' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
            }`}
          >
            Alphabet Z → A
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>
            {drill === 'sevens' ? '100 → 93 → 86 → 79 ... → 2' : 'Z → Y → X → W ... → A'}
          </span>
          <label className="inline-flex items-center gap-1.5 cursor-pointer text-slate-300">
            <input
              type="checkbox"
              checked={phase5Speed}
              onChange={(e) => setPhase5Speed(e.target.checked)}
              className="accent-amber-400"
            />
            Phase 5 Upgrade (1.5× / 1-Leg Balance)
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 py-2">
          <div className="font-mono-tabular text-3xl font-semibold text-slate-100">
            {sec.toFixed(1)}s{' '}
            <span className="text-xs font-normal text-slate-400">/ Gate &lt;{gateSec}s</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              className="rounded-md bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              {running ? 'Stop' : 'Start Timer'}
            </button>
            <button
              onClick={() => setErrors((e) => e + 1)}
              className="rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
            >
              +1 Error ({errors})
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setElapsedMs(0);
                setErrors(0);
              }}
              className="rounded-md border border-slate-700 px-3 py-2 text-xs text-slate-300"
            >
              Reset
            </button>
          </div>
        </div>

        <button
          disabled={sec === 0}
          onClick={() => {
            onLogDrill({
              drillId: 'reverse-inhibition',
              drillName: `H3.4 ${drill === 'sevens' ? '100→2 by 7s' : 'Z→A'}${phase5Speed ? ' (1.5×)' : ''}`,
              modality,
              scoreLabel: `${sec.toFixed(1)}s · ${errors} errors`,
              numericValue: Number(sec.toFixed(1)),
              passedGate: sec > 0 && sec < gateSec && errors === 0,
            });
            setLogged(true);
            setTimeout(() => setLogged(false), 2000);
          }}
          className="w-full rounded-md border border-emerald-500/40 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300 disabled:opacity-40"
        >
          {logged ? 'Logged ✓' : 'Log Reverse-Inhibition Run'}
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. VISUALIZATION & CLOSET TIMERS (Flame Seed, Spirit Zone, Closet)         */
/* -------------------------------------------------------------------------- */
export const VisualizationTimer: React.FC<DrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [mode, setMode] = useState<'flame' | 'bubble' | 'closet'>('flame');
  const [durationSec, setDurationSec] = useState(60);
  const [leftSec, setLeftSec] = useState(60);
  const [running, setRunning] = useState(false);
  const [clarity, setClarity] = useState(8);
  const [closetStep, setClosetStep] = useState(0);
  const [heatBefore, setHeatBefore] = useState(7);
  const [heatAfter, setHeatAfter] = useState(4);
  const [logged, setLogged] = useState(false);
  useWakeLock(running);

  const closetSteps = [
    '1. Isolate: Visualize a heavy, lead-lined iron closet door.',
    '2. Load: Name the exact triggering emotion in 1 word and place it inside as a burning object.',
    '3. Ignite: Slam the door shut and ignite an intense white-hot fire inside.',
    '4. Burn to Ash: Watch the emotional charge burn completely into harmless gray ash.',
    '5. Vent & Clear: Open the flue, sweep the ash away, and take 3 deep slow breaths.',
    '6. Reclaim Energy: Verify emotional heat has dropped ≤5/10 before making any decision.',
  ];

  useEffect(() => {
    if (!running) return;
    if (leftSec <= 0) {
      setRunning(false);
      if (soundEnabled) playTone(680, 120, 0.06);
      return;
    }
    const id = window.setTimeout(() => setLeftSec((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [running, leftSec, soundEnabled]);

  const selectMode = (m: 'flame' | 'bubble' | 'closet') => {
    setRunning(false);
    setMode(m);
    const d = m === 'flame' ? 60 : m === 'bubble' ? 90 : 180;
    setDurationSec(d);
    setLeftSec(d);
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">Substrate & Regulation Timers</p>
          <h4 className="text-base font-semibold text-slate-100">
            Flame Seed · Spirit Zone · Incineration Closet
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'flame', label: 'Flame Seed' },
            { id: 'bubble', label: 'Spirit Zone' },
            { id: 'closet', label: 'Closet Clear' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => selectMode(t.id as 'flame' | 'bubble' | 'closet')}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
                mode === t.id ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 space-y-4">
        {mode === 'flame' && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
                <Flame className="w-4 h-4 text-sky-400" />
                Target: 3 Blue Flames in a Triangle (60s at ≥7/10 Clarity)
              </div>
              <p className="text-xs text-slate-400">
                Week 1: 1 yellow flame (30s) → Orange flame (45s) → 3 blue flames (60s).
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs text-slate-300">
                <span>Clarity Rating: {clarity}/10</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={clarity}
                  onChange={(e) => setClarity(Number(e.target.value))}
                  className="accent-sky-400"
                />
              </div>
            </div>
            <div className="text-center shrink-0">
              <div className="font-mono-tabular text-3xl font-semibold text-slate-100">{leftSec}s</div>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => setRunning((r) => !r)}
                  className="rounded bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                >
                  {running ? 'Pause' : 'Start 60s'}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setLeftSec(durationSec);
                  }}
                  className="rounded border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {mode === 'bubble' && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold">
                <Eye className="w-4 h-4" />
                Spirit Zone Bubble (Dual-Task Background Stability)
              </div>
              <p className="text-xs text-slate-400">
                Level 3: Breathe with your arm’s-length protective bubble (
                {leftSec % 8 < 4 ? 'Inhale · Expand/Brighten' : 'Exhale · Gently Contract'}) while
                silently counting 1–100.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs text-slate-300">
                <span>Bubble Stability: {clarity}/10</span>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={clarity}
                  onChange={(e) => setClarity(Number(e.target.value))}
                  className="accent-sky-400"
                />
              </div>
            </div>
            <div className="text-center shrink-0">
              <div className="font-mono-tabular text-3xl font-semibold text-slate-100">{leftSec}s</div>
              <div className="mt-2 flex gap-2">
                <button
                  onClick={() => setRunning((r) => !r)}
                  className="rounded bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                >
                  {running ? 'Pause' : 'Start 90s'}
                </button>
                <button
                  onClick={() => {
                    setRunning(false);
                    setLeftSec(90);
                  }}
                  className="rounded border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        )}

        {mode === 'closet' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-amber-300">
                Mental Incineration Closet · Target Heat ≤5/10
              </span>
              <span className="font-mono-tabular text-xs text-slate-400">{leftSec}s</span>
            </div>
            <div className="rounded bg-[var(--bg-surface)] p-3 border border-slate-700/60 text-sm text-slate-100">
              {closetSteps[closetStep]}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {closetSteps.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setClosetStep(idx)}
                    className={`h-7 w-7 rounded text-xs font-mono-tabular ${
                      closetStep === idx
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'bg-[var(--bg-elevated)] text-slate-400'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-300">
                <label className="flex items-center gap-1">
                  Before:
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={heatBefore}
                    onChange={(e) => setHeatBefore(Number(e.target.value))}
                    className="w-12 rounded border border-slate-700 bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-tabular"
                  />
                </label>
                <label className="flex items-center gap-1">
                  After:
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={heatAfter}
                    onChange={(e) => setHeatAfter(Number(e.target.value))}
                    className="w-12 rounded border border-slate-700 bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono-tabular"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => {
            onLogDrill({
              drillId: mode === 'closet' ? 'closet' : mode,
              drillName:
                mode === 'flame'
                  ? 'Flame Seed Visualization'
                  : mode === 'bubble'
                  ? 'Spirit Zone Bubble'
                  : 'Mental Incineration Closet',
              modality,
              scoreLabel:
                mode === 'closet' ? `Heat ${heatBefore}/10 → ${heatAfter}/10` : `${clarity}/10 clarity`,
              numericValue: mode === 'closet' ? heatAfter : clarity,
              passedGate: mode === 'closet' ? heatAfter <= 5 : clarity >= 7,
            });
            setLogged(true);
            setTimeout(() => setLogged(false), 2000);
          }}
          className="w-full rounded-md border border-emerald-500/40 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300"
        >
          {logged ? 'Logged ✓' : 'Log Visualization / Regulation Session'}
        </button>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 8. H5.1 TOWER OF HANOI DUAL-LOAD SIMULATOR                                 */
/* -------------------------------------------------------------------------- */
const WRAP_WORD_POOL = [
  'Myelin', 'Spindle', 'Compass', 'Prism', 'Chalkboard',
  'Anchor', 'Cascade', 'Lattice', 'Threshold', 'Scribe',
  'Corridor', 'Beacon', 'Vector', 'Fulcrum', 'Horizon',
];

export const TowerOfHanoiTrainer: React.FC<DrillBaseProps> = ({ modality, onLogDrill }) => {
  const [disks, setDisks] = useState<4 | 5>(4);
  const [pegs, setPegs] = useState<number[][]>([[4, 3, 2, 1], [], []]);
  const [selectedPeg, setSelectedPeg] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [dualWords, setDualWords] = useState<string[]>([]);
  const [hideWords, setHideWords] = useState(false);
  const [recallInput, setRecallInput] = useState('');
  const [logged, setLogged] = useState(false);

  const resetPuzzle = (count: 4 | 5, withWords = false) => {
    setDisks(count);
    const initial = Array.from({ length: count }, (_, i) => count - i);
    setPegs([initial, [], []]);
    setSelectedPeg(null);
    setMoves(0);
    setLogged(false);
    if (withWords) {
      const shuffled = [...WRAP_WORD_POOL].sort(() => Math.random() - 0.5).slice(0, 5);
      setDualWords(shuffled);
      setHideWords(false);
      setRecallInput('');
    } else {
      setDualWords([]);
    }
  };

  const handlePegClick = (pegIdx: number) => {
    if (selectedPeg === null) {
      if (pegs[pegIdx].length > 0) setSelectedPeg(pegIdx);
      return;
    }
    if (selectedPeg === pegIdx) {
      setSelectedPeg(null);
      return;
    }
    const fromPeg = pegs[selectedPeg];
    const toPeg = pegs[pegIdx];
    const disk = fromPeg[fromPeg.length - 1];
    const topDest = toPeg[toPeg.length - 1];
    if (topDest === undefined || disk < topDest) {
      const next = pegs.map((p, idx) => {
        if (idx === selectedPeg) return p.slice(0, -1);
        if (idx === pegIdx) return [...p, disk];
        return p;
      });
      setPegs(next);
      setMoves((m) => m + 1);
    }
    setSelectedPeg(null);
  };

  const minMoves = Math.pow(2, disks) - 1;
  const solved = pegs[2].length === disks;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H5.1 · Lookahead & Dual-Load</p>
          <h4 className="text-base font-semibold text-slate-100">
            Tower of Hanoi ({disks} Disks · Min {minMoves} Moves)
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => resetPuzzle(4, false)}
            className={`px-2.5 py-1 text-xs rounded ${
              disks === 4 && dualWords.length === 0 ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
            }`}
          >
            4 Disks (P2)
          </button>
          <button
            onClick={() => resetPuzzle(5, true)}
            className={`px-2.5 py-1 text-xs rounded ${
              disks === 5 ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
            }`}
          >
            5 Disks + 5 Words (P4)
          </button>
        </div>
      </div>

      {dualWords.length > 0 && (
        <div className="mt-3 rounded bg-[var(--bg-canvas)] p-3 border border-amber-500/30 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-amber-200">
            <span className="font-semibold">5-Item WRAP Load: </span>
            {hideWords ? '••••• (Hold in working memory until solved)' : dualWords.join(' · ')}
          </div>
          <button
            onClick={() => setHideWords((h) => !h)}
            className="rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-300"
          >
            {hideWords ? 'Reveal Words' : 'Hide Words'}
          </button>
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
        {pegs.map((peg, idx) => (
          <button
            key={idx}
            onClick={() => handlePegClick(idx)}
            className={`flex h-40 flex-col-reverse items-center justify-start gap-1.5 rounded border p-3 transition-colors ${
              selectedPeg === idx
                ? 'border-sky-400 bg-sky-500/10'
                : 'border-slate-800 bg-[var(--bg-surface)] hover:border-slate-600'
            }`}
          >
            <div className="w-full h-1 rounded bg-slate-700 mt-1" />
            {peg.map((disk) => (
              <div
                key={disk}
                style={{ width: `${30 + disk * 13}%` }}
                className="h-4 rounded bg-sky-400/80 text-[11px] font-mono-tabular font-bold text-slate-950 flex items-center justify-center"
              >
                {disk}
              </div>
            ))}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono-tabular text-slate-300">
          Moves: {moves} / Theoretical Min: {minMoves}
        </span>
        {solved && (
          <span className="font-semibold text-emerald-400">
            Solved in {moves} moves {moves === minMoves ? '(Optimal!)' : ''}
          </span>
        )}
        <button
          onClick={() => resetPuzzle(disks, dualWords.length > 0)}
          className="rounded border border-slate-700 px-3 py-1 text-slate-300 hover:bg-slate-800"
        >
          Reset
        </button>
      </div>

      {solved && (
        <div className="mt-3 space-y-2 rounded bg-[var(--bg-canvas)] p-3 border border-emerald-500/30">
          {dualWords.length > 0 && (
            <input
              type="text"
              value={recallInput}
              onChange={(e) => setRecallInput(e.target.value)}
              placeholder="Recall your 5 WRAP words separated by spaces..."
              className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            />
          )}
          <button
            onClick={() => {
              onLogDrill({
                drillId: 'tower-of-hanoi',
                drillName: `H5.1 Tower of Hanoi (${disks} Disks)`,
                modality,
                scoreLabel: `${moves} moves (min ${minMoves})`,
                numericValue: moves,
                passedGate: moves === minMoves,
                notes: recallInput ? `WRAP recall: ${recallInput}` : undefined,
              });
              setLogged(true);
            }}
            className="w-full rounded bg-emerald-500/15 border border-emerald-500/40 py-1.5 text-xs font-semibold text-emerald-300"
          >
            {logged ? 'Logged ✓' : 'Log Hanoi Run'}
          </button>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 9. H7.1 CATEGORY FLUENCY + NO-LAST-LETTER VALIDATOR                        */
/* -------------------------------------------------------------------------- */
const FLUENCY_CATEGORIES = [
  '1. Animals',
  '2. Tools',
  '3. World Capitals',
  '4. Foods',
  '5. Sports',
  '6. Jobs / Professions',
  '7. Things in a Hospital',
];

export const CategoryFluencyTrainer: React.FC<DrillBaseProps> = ({ modality, onLogDrill }) => {
  const [cat, setCat] = useState(FLUENCY_CATEGORIES[0]);
  const [noLastLetter, setNoLastLetter] = useState(false);
  const [running, setRunning] = useState(false);
  const [secLeft, setSecLeft] = useState(60);
  const [draft, setDraft] = useState('');
  const [items, setItems] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [logged, setLogged] = useState(false);
  useWakeLock(running);

  useEffect(() => {
    if (!running) return;
    if (secLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setTimeout(() => setSecLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [running, secLeft]);

  const submitItem = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    if (items.some((x) => x.toLowerCase() === clean.toLowerCase())) {
      setErrorMsg('Duplicate item.');
      return;
    }
    if (noLastLetter && items.length > 0) {
      const prev = items[items.length - 1].toLowerCase().replace(/[^a-z]/g, '');
      const lastChar = prev.slice(-1);
      const firstChar = clean.toLowerCase().replace(/[^a-z]/g, '').charAt(0);
      if (lastChar && firstChar === lastChar) {
        setErrorMsg(`No-Last-Letter violation: cannot start with "${lastChar.toUpperCase()}"!`);
        return;
      }
    }
    setErrorMsg('');
    setItems((prev) => [...prev, clean]);
    setDraft('');
    if (!running && secLeft === 60) setRunning(true);
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H7.1 · Retrieval Speed & Inhibition</p>
          <h4 className="text-base font-semibold text-slate-100">
            Category Fluency (60s · 15+ Items/Min Target)
          </h4>
        </div>
        <select
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-200"
        >
          {FLUENCY_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <label className="inline-flex items-center gap-2 text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={noLastLetter}
              onChange={(e) => setNoLastLetter(e.target.checked)}
              className="accent-sky-400"
            />
            Level 4 "No-Last-Letter" Rule (word cannot start with previous word’s last letter)
          </label>
          <div className="font-mono-tabular text-sm font-semibold text-sky-300">
            {secLeft}s · {items.length} valid
          </div>
        </div>

        <form onSubmit={submitItem} className="flex gap-2">
          <input
            type="text"
            value={draft}
            disabled={secLeft === 0}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Type ${cat.split('. ')[1]} item & press Enter...`}
            className="flex-1 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-sm text-slate-100 focus:border-sky-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="rounded border border-slate-700 px-3 py-2 text-xs text-slate-200"
          >
            {running ? 'Pause' : 'Start 60s'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecLeft(60);
              setItems([]);
              setErrorMsg('');
              setLogged(false);
            }}
            className="rounded border border-slate-700 px-3 py-2 text-xs text-slate-400"
          >
            Reset
          </button>
        </form>

        {errorMsg && <p className="text-xs text-rose-400">{errorMsg}</p>}

        {items.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1 text-xs text-slate-300">
            {items.map((it, idx) => (
              <span key={idx} className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 border border-slate-800">
                {idx + 1}. {it}
              </span>
            ))}
          </div>
        )}

        {items.length > 0 && (
          <button
            onClick={() => {
              onLogDrill({
                drillId: 'category-fluency',
                drillName: `H7.1 Fluency (${cat.split('. ')[1]}${noLastLetter ? ' · No-Last-Letter' : ''})`,
                modality,
                scoreLabel: `${items.length} items/min`,
                numericValue: items.length,
                passedGate: items.length >= 15,
              });
              setLogged(true);
            }}
            className="w-full rounded border border-emerald-500/40 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300"
          >
            {logged ? 'Logged ✓' : `Save Fluency Score (${items.length} items)`}
          </button>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 10. 8-STEP CHAIN, 4-GLYPH RUNNER & DICE ORACLE                             */
/* -------------------------------------------------------------------------- */
const CHAIN_STEPS = [
  { step: '1. Peak Anchor', sec: 10, prompt: 'Stand tall, 3 deep breaths: "I decide with a clear mind."' },
  { step: '2. Human Needs', sec: 15, prompt: 'Rate Safety, Connection, Growth, Freedom, Meaning 1–5. Lock main need.' },
  { step: '3. Idea Web', sec: 25, prompt: 'Dump 10+ distinct options (include hybrids, delays, wild exits).' },
  { step: '4. SWOT Analysis', sec: 20, prompt: 'Scan top 2–3 contenders across Strengths, Weaknesses, Opportunities, Threats.' },
  { step: '5. Lateral Leap', sec: 20, prompt: 'Project 3 mo / 1 yr / 3 yr across COMMIT, HOLD, EXIT. Feel expansion vs heaviness.' },
  { step: '6. Critical Cut', sec: 15, prompt: 'Cut options starving Main Need. Run 5-Year Regret Test.' },
  { step: '7. Six Hats Audit', sec: 30, prompt: '5s per hat: White (Facts), Red (Gut), Black (Risks), Yellow (Upside), Green (Upgrade), Blue (Meta).' },
  { step: '8. Bloom Reality', sec: 10, prompt: 'Lock choice + exact clock time + <5-min external action.' },
];

const GLYPH_STEPS = [
  {
    name: 'SPARK',
    sec: 8,
    anchor: 'State + Needs + Options',
    visual: 'Glowing lightning bolt bursting from chest · 5 colored Need-Dots · 5–10 green option lines.',
  },
  {
    name: 'WEB',
    sec: 8,
    anchor: 'Pros/Cons Grid + Future Paths',
    visual: 'Illuminated 2×2 SWOT matrix with 3 diverging timelines (3 Mo, 1 Yr, 3 Yr).',
  },
  {
    name: 'PRISM',
    sec: 5,
    anchor: 'Cut to One Winner',
    visual: 'Crystal triangular prism blocking weak beams & refracting 1 intense winning beam.',
  },
  {
    name: 'BLOOM',
    sec: 5,
    anchor: '6-Angle Check + Lock & Act',
    visual: '6-petaled Six Hats flower opening into 1 golden petal landing on your exact clock.',
  },
];

export const DecisionChainAndGlyphRunner: React.FC<{
  modality: TrainingModality;
  soundEnabled: boolean;
  onSaveQuickDecision: (entry: Omit<DecisionQuickLogEntry, 'id'>) => void;
}> = ({ soundEnabled, onSaveQuickDecision }) => {
  const [mode, setMode] = useState<'chain' | 'glyphs' | 'oracle'>('glyphs');
  const [activeIdx, setActiveIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [secLeft, setSecLeft] = useState(8);
  const [slowMo, setSlowMo] = useState(false);

  // Quick decision log fields
  const [decisionPrompt, setDecisionPrompt] = useState('');
  const [mainNeed, setMainNeed] = useState<RootNeed>('Growth');
  const [choice, setChoice] = useState('');
  const [firstAction, setFirstAction] = useState('');
  const [savedMsg, setSavedMsg] = useState(false);

  // Dice Oracle
  const [oracleOptions, setOracleOptions] = useState('Option A, Option B, Option C');
  const [rolledOption, setRolledOption] = useState<string | null>(null);
  const [oracleTimer, setOracleTimer] = useState(60);
  const [oracleRunning, setOracleRunning] = useState(false);
  useWakeLock(running || oracleRunning);

  const steps = mode === 'chain' ? CHAIN_STEPS : GLYPH_STEPS;

  useEffect(() => {
    if (!running || mode === 'oracle') return;
    if (secLeft <= 0) {
      if (soundEnabled) playTone(600, 70, 0.05);
      if (activeIdx + 1 < steps.length) {
        const nextIdx = activeIdx + 1;
        setActiveIdx(nextIdx);
        const base = steps[nextIdx].sec;
        setSecLeft(mode === 'glyphs' && slowMo ? base * 3 : base);
      } else {
        setRunning(false);
      }
      return;
    }
    const id = window.setTimeout(() => setSecLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [running, secLeft, activeIdx, mode, slowMo, soundEnabled, steps]);

  useEffect(() => {
    if (!oracleRunning) return;
    if (oracleTimer <= 0) {
      setOracleRunning(false);
      return;
    }
    const id = window.setTimeout(() => setOracleTimer((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [oracleRunning, oracleTimer]);

  const startTimedSequence = (targetMode: 'chain' | 'glyphs') => {
    setMode(targetMode);
    setActiveIdx(0);
    const base = (targetMode === 'chain' ? CHAIN_STEPS : GLYPH_STEPS)[0].sec;
    setSecLeft(targetMode === 'glyphs' && slowMo ? base * 3 : base);
    setRunning(true);
  };

  const rollDice = () => {
    const opts = oracleOptions
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (opts.length < 2) return;
    const picked = opts[Math.floor(Math.random() * opts.length)];
    setRolledOption(picked);
    setOracleTimer(60);
    setOracleRunning(true);
    if (soundEnabled) playTone(540, 80, 0.06);
  };

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">Executive Software · Timed Runner & Logger</p>
          <h4 className="text-base font-semibold text-slate-100">
            8-Step Decision Chain · 4 Glyphs · Dice Oracle
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[
            { id: 'glyphs', label: '4 Glyphs (26s)' },
            { id: 'chain', label: '8-Step (145s)' },
            { id: 'oracle', label: 'Dice Oracle' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setRunning(false);
                setMode(t.id as 'chain' | 'glyphs' | 'oracle');
                setActiveIdx(0);
                setSecLeft(t.id === 'chain' ? CHAIN_STEPS[0].sec : GLYPH_STEPS[0].sec);
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
                mode === t.id ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mode !== 'oracle' ? (
        <div
          className={`space-y-3 rounded-md p-4 border ${
            mode === 'glyphs'
              ? `${DOMAIN_PALETTES[GLYPH_VISUALS[GLYPH_STEPS[activeIdx].name as GlyphKey].color].border} ${DOMAIN_PALETTES[GLYPH_VISUALS[GLYPH_STEPS[activeIdx].name as GlyphKey].color].surface}`
              : 'bg-[var(--bg-canvas)] border-slate-800'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular text-2xl font-semibold text-sky-300">{secLeft}s</span>
              <span className="text-sm font-semibold text-slate-100">
                {mode === 'chain'
                  ? `🪜 ${CHAIN_STEPS[activeIdx].step}`
                  : `${GLYPH_VISUALS[GLYPH_STEPS[activeIdx].name as GlyphKey].emoji} ${GLYPH_STEPS[activeIdx].name} — "${GLYPH_STEPS[activeIdx].anchor}"`}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {mode === 'glyphs' && (
                <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={slowMo}
                    onChange={(e) => setSlowMo(e.target.checked)}
                    className="accent-sky-400"
                  />
                  Slow-Mo (Month 19 / Remediation)
                </label>
              )}
              <button
                onClick={() => (running ? setRunning(false) : startTimedSequence(mode))}
                className="rounded bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                {running ? 'Pause' : 'Start Sequence'}
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-200">
            {mode === 'chain' ? CHAIN_STEPS[activeIdx].prompt : GLYPH_STEPS[activeIdx].visual}
          </p>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 pt-1">
            {steps.map((st, idx) => {
              const glyphVis =
                mode === 'glyphs' && 'name' in st ? GLYPH_VISUALS[st.name as GlyphKey] : null;
              const glyphPal = glyphVis ? DOMAIN_PALETTES[glyphVis.color] : null;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setRunning(false);
                    setActiveIdx(idx);
                    setSecLeft(mode === 'glyphs' && slowMo ? st.sec * 3 : st.sec);
                  }}
                  className={`rounded px-2 py-1.5 text-[11px] font-medium truncate border ${
                    idx === activeIdx
                      ? glyphPal
                        ? glyphPal.activeTab
                        : 'border-sky-400 bg-sky-500/20 text-sky-200'
                      : idx < activeIdx
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-800 bg-[var(--bg-surface)] text-slate-400'
                  }`}
                >
                  {'step' in st
                    ? st.step.split('.')[0]
                    : `${glyphVis?.emoji || ''} ${st.name}`}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800">
          <p className="text-xs text-slate-400">
            Break analytical paralysis: separate 2–6 options with commas, roll, and spend 60s arguing
            in favor while observing chest/stomach relief vs. dread.
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={oracleOptions}
              onChange={(e) => setOracleOptions(e.target.value)}
              className="flex-1 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
            />
            <button
              onClick={rollDice}
              className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950"
            >
              <Dices className="w-4 h-4" />
              Roll Oracle
            </button>
          </div>
          {rolledOption && (
            <div className="rounded bg-[var(--bg-surface)] p-3 border border-amber-500/40 flex items-center justify-between">
              <div className="text-sm text-amber-200">
                Defend for 60s: <span className="font-semibold text-white">{rolledOption}</span>
              </div>
              <span className="font-mono-tabular text-sm font-semibold text-amber-300">
                {oracleTimer}s
              </span>
            </div>
          )}
        </div>
      )}

      {/* Quick Real-World Decision Logger */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!decisionPrompt.trim() || !choice.trim()) return;
          onSaveQuickDecision({
            date: getLocalIsoDate(),
            mode: mode === 'chain' ? '8-Step Chain' : mode === 'glyphs' ? '4-Glyph' : 'Dice Oracle',
            decision: decisionPrompt.trim(),
            mainNeed,
            choice: choice.trim(),
            firstAction: firstAction.trim(),
            outcome: 'Pending 30-day review',
          });
          setDecisionPrompt('');
          setChoice('');
          setFirstAction('');
          setSavedMsg(true);
          setTimeout(() => setSavedMsg(false), 2000);
        }}
        className="rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 space-y-2.5"
      >
        <div className="text-xs font-semibold text-slate-300">
          Log Decision Entry (Phase 2 Gate requires 10+ real-life entries)
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <input
            type="text"
            value={decisionPrompt}
            onChange={(e) => setDecisionPrompt(e.target.value)}
            placeholder="Dilemma / Decision..."
            className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
          />
          <select
            value={mainNeed}
            onChange={(e) => setMainNeed(e.target.value as RootNeed)}
            className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
          >
            {(['Safety', 'Connection', 'Growth', 'Freedom', 'Meaning'] as RootNeed[]).map((n) => (
              <option key={n} value={n}>
                {ROOT_NEED_VISUALS[n].emoji} Main Need: {n}
              </option>
            ))}
          </select>
          <input
            type="text"
            value={choice}
            onChange={(e) => setChoice(e.target.value)}
            placeholder="Chosen option..."
            className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
          />
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={firstAction}
            onChange={(e) => setFirstAction(e.target.value)}
            placeholder="Exact clock time + <5-min external first action..."
            className="flex-1 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
          />
          <button
            type="submit"
            className="rounded bg-emerald-500/15 border border-emerald-500/40 px-4 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 whitespace-nowrap shrink-0"
          >
            {savedMsg ? 'Logged ✓' : 'Save Decision'}
          </button>
        </div>
      </form>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 11. H2.4 SUSTAINED FOCUS & DRIFT TRACKER                                   */
/* -------------------------------------------------------------------------- */
export const FocusBlockTimer: React.FC<DrillBaseProps> = ({ modality, soundEnabled, onLogDrill }) => {
  const [targetMins, setTargetMins] = useState(15);
  const [running, setRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [drifts, setDrifts] = useState<number[]>([]);
  const [logged, setLogged] = useState(false);
  const soundEnabledRef = useRef(soundEnabled);
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);
  useWakeLock(running);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || elapsedSec < targetMins * 60) return;
    setRunning(false);
    if (soundEnabledRef.current) playTone(700, 140, 0.06);
  }, [running, elapsedSec, targetMins]);

  const timeToFirstDrift = drifts.length > 0 ? drifts[0] : elapsedSec;
  const remaining = Math.max(0, targetMins * 60 - elapsedSec);
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  return (
    <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
        <div>
          <p className="text-xs font-medium text-sky-400">H2.4 · Phase 3–4 Session Container</p>
          <h4 className="text-base font-semibold text-slate-100">
            Sustained Single-Task Focus Block (Time-to-First-Drift)
          </h4>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {[15, 25, 45, 60].map((m) => (
            <button
              key={m}
              disabled={running}
              onClick={() => {
                setTargetMins(m);
                setElapsedSec(0);
                setDrifts([]);
              }}
              className={`px-2.5 py-1 text-xs rounded ${
                targetMins === m ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'
              }`}
            >
              {m}m
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-md bg-[var(--bg-canvas)] p-4 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-mono-tabular text-3xl font-semibold text-slate-100">
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
          <div className="mt-1 font-mono-tabular text-xs text-slate-400">
            Drifts logged: {drifts.length} · Time-to-first-drift:{' '}
            {Math.floor(timeToFirstDrift / 60)}m {timeToFirstDrift % 60}s
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setRunning((r) => !r)}
            className="rounded bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950"
          >
            {running ? 'Pause' : 'Start Block'}
          </button>
          <button
            disabled={!running}
            onClick={() => setDrifts((d) => [...d, elapsedSec])}
            className="rounded border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-300 disabled:opacity-40"
          >
            Mark Attention Drift
          </button>
          <button
            disabled={elapsedSec === 0}
            onClick={() => {
              onLogDrill({
                drillId: 'focus-block',
                drillName: `H2.4 Focus Block (${targetMins}m)`,
                modality,
                scoreLabel: `${Math.floor(elapsedSec / 60)}m · ${drifts.length} drifts`,
                numericValue: Math.floor(timeToFirstDrift / 60),
                passedGate: drifts.length === 0 && elapsedSec >= targetMins * 60,
              });
              setLogged(true);
              setTimeout(() => setLogged(false), 2000);
            }}
            className="rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-300 disabled:opacity-40"
          >
            {logged ? 'Saved ✓' : 'Log Block'}
          </button>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 12. GENERIC INLINE H-LAB LOGGER + UNIFIED DRILL BENCH VIEW                 */
/* -------------------------------------------------------------------------- */
export const QuickHLabLogger: React.FC<{
  protocolCode: string;
  protocolTitle: string;
  modality: TrainingModality;
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
}> = ({ protocolCode, protocolTitle, modality, onLogDrill }) => {
  const [scoreLabel, setScoreLabel] = useState('');
  const [passedGate, setPassedGate] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!scoreLabel.trim()) return;
        onLogDrill({
          drillId: protocolCode.toLowerCase(),
          drillName: `${protocolCode} · ${protocolTitle}`,
          modality,
          scoreLabel: scoreLabel.trim(),
          passedGate,
        });
        setScoreLabel('');
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      }}
      className="mt-3 flex flex-wrap items-center gap-2 rounded bg-[var(--bg-canvas)] p-2.5 border border-slate-800"
    >
      <input
        type="text"
        value={scoreLabel}
        onChange={(e) => setScoreLabel(e.target.value)}
        placeholder={`Log ${protocolCode} result (e.g., 8/10 at 30m, <90s zero errors)...`}
        className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
      />
      <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 cursor-pointer px-1">
        <input
          type="checkbox"
          checked={passedGate}
          onChange={(e) => setPassedGate(e.target.checked)}
          className="accent-emerald-400"
        />
        Met Gate
      </label>
      <button
        type="submit"
        className="rounded bg-sky-500/15 border border-sky-500/40 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
      >
        {saved ? 'Logged ✓' : 'Log Run'}
      </button>
    </form>
  );
};

export const DrillWorkbench: React.FC<{
  modality: TrainingModality;
  soundEnabled: boolean;
  activePhaseId?: string;
  activePhaseLabel?: string;
  drillHistory: DrillRunEntry[];
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
  onSaveQuickDecision: (entry: Omit<DecisionQuickLogEntry, 'id'>) => void;
  onSaveStudySession?: (entry: Omit<StudySessionEntry, 'id'>) => void;
  academicMode?: boolean;
  onToggleAcademicMode?: () => void;
  flashcards?: SpacedCardEntry[];
  onAddFlashcard?: (card: { frontQuestion: string; backAnswer: string; visualCue?: string; boxDay?: SpacedBoxDay }) => void;
  onReviewFlashcard?: (id: string, rating: 'easy' | 'good' | 'fair' | 'hard', handwrittenChecked: boolean) => void;
  onDeleteFlashcard?: (id: string) => void;
  namesFacesLogs?: NameFaceEntry[];
  onAddNameFaceEntry?: (entry: Omit<NameFaceEntry, 'id' | 'createdAt'>) => void;
  onMarkNameFaceRecall?: (id: string, recalled24h: boolean | null) => void;
  onDeleteNameFaceEntry?: (id: string) => void;
  cornellNotes?: CornellNoteEntry[];
  onAddCornellNote?: (entry: Omit<CornellNoteEntry, 'id' | 'createdAt'>) => void;
  onDeleteCornellNote?: (id: string) => void;
  drillFocusRequest?: { domainId: string; drillId: string; nonce: number } | null;
}> = ({
  modality,
  soundEnabled,
  activePhaseId = 'phase-1',
  activePhaseLabel = 'Phase 1',
  drillHistory,
  onLogDrill,
  onSaveQuickDecision,
  onSaveStudySession,
  academicMode = false,
  onToggleAcademicMode,
  flashcards,
  onAddFlashcard,
  onReviewFlashcard,
  onDeleteFlashcard,
  namesFacesLogs,
  onAddNameFaceEntry,
  onMarkNameFaceRecall,
  onDeleteNameFaceEntry,
  cornellNotes,
  onAddCornellNote,
  onDeleteCornellNote,
  drillFocusRequest,
}) => {
  const phaseRecommendedMap: Record<string, string[]> = {
    'phase-1': ['speed', 'chunking', 'recording', 'viz', 'wrap', 'cards', 'wakefulrest', 'namesfaces'],
    'phase-2': ['decision', 'viz', 'auditory', 'trail', 'nback', 'speed', 'chunking'],
    'buffer-12': ['speed', 'chunking', 'recording', 'viz', 'decision', 'rituals'],
    'phase-3': ['study', 'speedread', 'focus', 'wm', 'spacedcards', 'interleaved', 'visualdiff'],
    'phase-4': ['decision', 'corsi', 'drawscribe', 'majorsystem', 'hanoi', 'schedule'],
    'phase-5': ['dualtask', 'hanoi', 'schedule', 'decision', 'viz', 'nback'],
    'phase-6': ['corsi', 'drawscribe', 'majorsystem', 'visualdiff', 'spacedcards', 'interleaved'],
    'phase-7': ['fluency', 'sudoku', 'rituals', 'decision', 'dualtask'],
    'phase-8': ['rituals', 'fluency', 'sudoku', 'decision', 'speed', 'majorsystem'],
  };
  const myPhaseDrillIds = phaseRecommendedMap[activePhaseId] || phaseRecommendedMap['phase-1'];

  const [domainId, setDomainId] = useState<string>('myphase');
  const [selected, setSelected] = useState<string>(myPhaseDrillIds[0] || 'speed');
  const [drillSearch, setDrillSearch] = useState<string>('');
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem('msb_v17_pinned_drills');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  const togglePin = (id: string) => {
    const next = pinnedIds.includes(id)
      ? pinnedIds.filter((x) => x !== id)
      : [id, ...pinnedIds].slice(0, 8);
    setPinnedIds(next);
    try {
      window.localStorage.setItem('msb_v17_pinned_drills', JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    if (!drillFocusRequest) return;
    setDrillSearch('');
    setDomainId(drillFocusRequest.domainId);
    setSelected(drillFocusRequest.drillId);
  }, [drillFocusRequest]);

  useEffect(() => {
    if (domainId === 'myphase' && !myPhaseDrillIds.includes(selected)) {
      setSelected(myPhaseDrillIds[0] || 'speed');
    }
  }, [activePhaseId]);

  const baseDomains = [
    {
      id: 'core',
      label: 'Core Foundations (Ph 1)',
      drillIds: ['speed', 'chunking', 'recording', 'viz'],
    },
    {
      id: 'h1',
      label: 'H1 · Encoding, Rest & Names',
      drillIds: ['wrap', 'cards', 'wakefulrest', 'namesfaces'],
    },
    {
      id: 'h2h3',
      label: 'H2–H3 · Focus, Chains, Flashcards & Interleaving',
      drillIds: [
        'auditory',
        'trail',
        'nback',
        'focus',
        'wm',
        'study',
        'speedread',
        'reverse',
        'spacedcards',
        'interleaved',
      ],
    },
    {
      id: 'h4',
      label: 'H4 · Spatial, Inner Scribe & Major System',
      drillIds: ['corsi', 'visualdiff', 'drawscribe', 'majorsystem'],
    },
    {
      id: 'h5h6',
      label: 'H5–H6 · Strategy & Dual-Task',
      drillIds: ['hanoi', 'schedule', 'dualtask'],
    },
    {
      id: 'h7h8',
      label: 'H7–H8 · Fluency, Rituals & Oracle',
      drillIds: ['sudoku', 'fluency', 'rituals', 'decision'],
    },
    ...(academicMode
      ? [
          {
            id: 'academic',
            label: 'Appendix A · Academic Toolkit',
            drillIds: ['academic'],
          },
        ]
      : []),
  ];

  const tabs = [
    { id: 'speed', label: 'Speed Thinking', icon: Sparkles },
    { id: 'chunking', label: 'Chunking (7–12d)', icon: Layers },
    { id: 'recording', label: 'Recording (90%+)', icon: Volume2 },
    { id: 'wrap', label: 'H1.1–1.5 WRAP & Story', icon: Layers },
    { id: 'cards', label: 'H1.6 Card Flash', icon: Eye },
    { id: 'wakefulrest', label: 'H1.7 Wakeful Rest', icon: Flame },
    { id: 'namesfaces', label: 'H1.8 Names & Faces', icon: Eye },
    { id: 'auditory', label: 'H2.1/6.3 Auditory', icon: Volume2 },
    { id: 'trail', label: 'H2.2 Trail-Making', icon: Compass },
    { id: 'visualdiff', label: 'H2.3/4.3 Diff & Desk', icon: Eye },
    { id: 'wm', label: 'H3.1–3.3 Chains & Span', icon: Layers },
    { id: 'spacedcards', label: 'H3.5 Handwritten Cards', icon: Layers },
    { id: 'interleaved', label: 'H3.6 Interleaved Practice', icon: RotateCcw },
    { id: 'corsi', label: 'H4.1 Corsi Grid', icon: Compass },
    { id: 'drawscribe', label: 'H4.2/4.4 Draw & Scribe', icon: Sparkles },
    { id: 'majorsystem', label: 'H4.5 Major System (0–9 / PAO)', icon: Sparkles },
    { id: 'nback', label: 'H2.2 Dual N-Back', icon: AlertTriangle },
    { id: 'reverse', label: 'H3.4 Reverse-Inhibition', icon: RotateCcw },
    { id: 'viz', label: 'Flame / Bubble / Closet', icon: Flame },
    { id: 'study', label: 'H3.1–3.2 Recall & Feynman', icon: Eye },
    { id: 'speedread', label: 'H3.4 Speed Read + Tone', icon: Volume2 },
    { id: 'focus', label: 'H2.4 Focus Block', icon: Eye },
    { id: 'hanoi', label: 'H5.1 Tower of Hanoi', icon: Layers },
    { id: 'schedule', label: 'H5.3/5.5 Schedule & Seq', icon: Compass },
    { id: 'dualtask', label: 'H5.2/5.4/6.2 Dual-Task', icon: Flame },
    { id: 'sudoku', label: 'H7.2 Timed Sudoku', icon: Layers },
    { id: 'fluency', label: 'H7.1 Category Fluency', icon: CheckCircle2 },
    { id: 'rituals', label: 'Carousel · Walk · Shower · Anchor', icon: Sparkles },
    { id: 'decision', label: '8-Step / Glyphs / Oracle', icon: Dices },
    ...(academicMode ? [{ id: 'academic', label: 'Appendix A · 9 Tools & Schedule', icon: Layers }] : []),
  ];

  const allTabIds = tabs.map((t) => t.id);

  const domains = [
    {
      id: 'myphase',
      label: `★ My Phase (${activePhaseLabel})`,
      drillIds: myPhaseDrillIds,
    },
    {
      id: 'all',
      label: `All Drills (${tabs.length})`,
      drillIds: allTabIds,
    },
    ...baseDomains,
  ];

  const historyToTabId = (rawId: string): string | null => {
    const key = rawId.toLowerCase();
    const map: Record<string, string> = {
      'speed-thinking': 'speed',
      'corsi-grid': 'corsi',
      'dual-nback': 'nback',
      'reverse-inhibition': 'reverse',
      'tower-of-hanoi': 'hanoi',
      'category-fluency': 'fluency',
      'focus-block': 'focus',
      flame: 'viz',
      bubble: 'viz',
      closet: 'viz',
      'h1.7': 'wakefulrest',
      'h1.8': 'namesfaces',
      'h2.1': 'auditory',
      'h2.2': 'trail',
      'h2.3': 'visualdiff',
      'h3.1': 'wm',
      'h3.2': 'study',
      'h3.4': 'speedread',
      'h3.5': 'spacedcards',
      'h3.6': 'interleaved',
      'h4.2': 'drawscribe',
      'h4.3': 'visualdiff',
      'h4.4': 'drawscribe',
      'h4.5': 'majorsystem',
      'h5.2': 'dualtask',
      'h5.3': 'schedule',
      'h5.4': 'dualtask',
      'h5.5': 'schedule',
      'h6.2': 'dualtask',
      'h6.3': 'auditory',
      'h7.1': 'fluency',
      'h7.2': 'sudoku',
    };
    if (tabs.some((t) => t.id === key)) return key;
    return map[key] || null;
  };

  const recentDrillIds = useMemo(() => {
    const seen: string[] = [];
    for (const run of drillHistory.slice(0, 20)) {
      const mapped = historyToTabId(run.drillId);
      if (mapped && !pinnedIds.includes(mapped) && !seen.includes(mapped)) {
        seen.push(mapped);
      }
      if (seen.length >= 4) break;
    }
    return seen;
  }, [drillHistory, pinnedIds, academicMode]);

  const activeDomain = domains.find((d) => d.id === domainId) || domains[0];
  const activeDomainVisual =
    DRILL_DOMAIN_VISUALS[activeDomain.id] || DRILL_DOMAIN_VISUALS.core;
  const activeDomainPalette = DOMAIN_PALETTES[activeDomainVisual.color];
  const normalizedDrillQuery = drillSearch.trim().toLowerCase();
  const visibleTabs = normalizedDrillQuery
    ? tabs.filter(
        (t) =>
          t.label.toLowerCase().includes(normalizedDrillQuery) ||
          t.id.toLowerCase().includes(normalizedDrillQuery)
      )
    : tabs.filter((t) => activeDomain.drillIds.includes(t.id));
  const { held: wakeHeld, activeCount: wakeCount } = useWakeLockStatus();
  const { isFoolMode } = useReadingTone();
  const isSelectedPinned = pinnedIds.includes(selected);

  return (
    <div className="space-y-6">
      {isFoolMode && (
        <div className="space-y-2.5">
          <ThompsonReassuranceBanner
            headline="Every drill is just the same small trick in a different outfit."
            body={FOOL_MODE_CORE.drillsIntro}
            compact
          />
          <OneRuleAnchor compact />
        </div>
      )}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-emerald-400">
            ⚡ Live H-Lab &amp; Core Skill Bench · {tabs.length} Interactive Drills
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-50">
            Interactive Training Simulators &amp; Timers
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Every drill automatically adapts cues to your active{' '}
            <span className="text-slate-200 font-medium">
              {modality === 'embodied' ? '🗣️ Embodied (Voice/Tap/Breath)' : '🤫 Silent (Inner Voice/Color)'}
            </span>{' '}
            modality and records results straight into your Cognitive Logbook.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {onToggleAcademicMode && (
            <button
              type="button"
              onClick={() => {
                const next = !academicMode;
                onToggleAcademicMode();
                if (!next && domainId === 'academic') {
                  setDomainId('core');
                  setSelected('speed');
                }
              }}
              className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                academicMode
                  ? 'border-violet-400 bg-violet-500/20 text-violet-200 font-semibold'
                  : 'border-slate-700 bg-[var(--bg-surface)] text-slate-300 hover:border-violet-400'
              }`}
            >
              🎓 Academic Mode: {academicMode ? 'On' : 'Off'}
            </button>
          )}
          {wakeCount > 0 && (
            <div className="text-xs font-medium text-emerald-300 font-mono-tabular">
              {wakeHeld ? 'Screen Awake Active' : 'Timer Running'}
            </div>
          )}
        </div>
      </div>

      <div className={`space-y-2.5 rounded-lg bg-[var(--bg-surface)] p-3.5 border ${activeDomainPalette.border}`}>
        {/* Pinned Favorites + Recent Quick-Jump Bar & Instant Drill Search */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
            {pinnedIds.length === 0 && recentDrillIds.length === 0 ? (
              <span className="text-[11px] text-slate-400">
                Tip: star any drill to pin it here for one-tap access.
              </span>
            ) : (
              <>
                {pinnedIds
                  .map((id) => tabs.find((t) => t.id === id))
                  .filter((t): t is NonNullable<typeof t> => Boolean(t))
                  .map((t) => (
                    <button
                      key={`pin-${t.id}`}
                      type="button"
                      onClick={() => {
                        setDrillSearch('');
                        setSelected(t.id);
                      }}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                        selected === t.id
                          ? 'border-amber-400/70 bg-amber-500/20 text-amber-100'
                          : 'border-amber-500/35 bg-amber-500/10 text-amber-200 hover:border-amber-400/60'
                      }`}
                    >
                      <Star className="h-3 w-3 fill-amber-300 text-amber-300" />
                      <span>{t.label}</span>
                    </button>
                  ))}
                {recentDrillIds
                  .map((id) => tabs.find((t) => t.id === id))
                  .filter((t): t is NonNullable<typeof t> => Boolean(t))
                  .map((t) => (
                    <button
                      key={`rec-${t.id}`}
                      type="button"
                      onClick={() => {
                        setDrillSearch('');
                        setSelected(t.id);
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700/70 bg-[var(--bg-canvas)] px-2 py-1 text-[11px] text-slate-300 hover:border-slate-500 whitespace-nowrap"
                    >
                      <span aria-hidden="true">↺</span>
                      <span>{t.label}</span>
                    </button>
                  ))}
              </>
            )}
          </div>
          <div className="relative w-full sm:w-56 shrink-0">
            <Search className="h-3.5 w-3.5 absolute left-2.5 top-2 text-slate-500" />
            <input
              type="text"
              value={drillSearch}
              onChange={(e) => setDrillSearch(e.target.value)}
              placeholder="Search drills (e.g. Major, Sleep)…"
              aria-label="Search drills"
              className="w-full rounded-md border border-slate-700/80 bg-[var(--bg-canvas)] pl-8 pr-7 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {drillSearch && (
              <button
                type="button"
                onClick={() => setDrillSearch('')}
                aria-label="Clear drill search"
                className="absolute right-2 top-2 text-slate-500 hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 border-b border-slate-800 pb-2.5">
          {domains.map((dom) => {
            const dVis = DRILL_DOMAIN_VISUALS[dom.id] || DRILL_DOMAIN_VISUALS.core;
            const dPal = DOMAIN_PALETTES[dVis.color];
            const isSel = !normalizedDrillQuery && domainId === dom.id;
            return (
              <button
                key={dom.id}
                type="button"
                onClick={() => {
                  setDrillSearch('');
                  setDomainId(dom.id);
                  if (!dom.drillIds.includes(selected)) {
                    setSelected(dom.drillIds[0]);
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-2 sm:py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                  isSel
                    ? `${dPal.activeTab} font-semibold`
                    : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/50'
                }`}
              >
                <span aria-hidden="true">{dom.id === 'myphase' ? '🎯' : dom.id === 'all' ? '📋' : dVis.emoji}</span>
                <span>{dom.label}</span>
              </button>
            );
          })}
        </div>

        {/* Plain-English Domain Summary + Pin Favorite + Active Drill Step-by-Step Deep-Dive */}
        <div className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2 text-xs ${activeDomainPalette.border} ${activeDomainPalette.surface}`}>
          <div className="min-w-0 flex-1">
            {domainId === 'myphase' && !normalizedDrillQuery ? (
              <span className="text-slate-200">
                <span className="font-semibold text-amber-300">🎯 {activePhaseLabel} Focus: </span>
                Showing the {myPhaseDrillIds.length} drills matched to your active phase. Switch to{' '}
                <strong>All Drills</strong> or search above anytime.
              </span>
            ) : domainId === 'all' && !normalizedDrillQuery ? (
              <span className="text-slate-200">
                <span className="font-semibold text-sky-300">📋 All {tabs.length} Drills: </span>
                Browse every core &amp; H-Lab simulator, or tap <strong>My Phase</strong> to focus.
              </span>
            ) : normalizedDrillQuery ? (
              <span className="text-slate-200">
                Showing <strong>{visibleTabs.length}</strong> match{visibleTabs.length === 1 ? '' : 'es'} for &ldquo;{drillSearch.trim()}&rdquo;.
              </span>
            ) : (
              <>
                <span className={`font-semibold ${activeDomainPalette.text}`}>
                  {activeDomainVisual.emoji} {activeDomainVisual.shortName}:{' '}
                </span>
                <span className="text-slate-200">
                  <DeepDiveText text={activeDomainVisual.plainSummary} />
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => togglePin(selected)}
              aria-pressed={isSelectedPinned}
              title={isSelectedPinned ? 'Unpin this drill from quick bar' : 'Pin this drill to quick bar'}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                isSelectedPinned
                  ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300 hover:border-amber-400/60 hover:text-amber-200'
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${isSelectedPinned ? 'fill-amber-300 text-amber-300' : ''}`} />
              <span>{isSelectedPinned ? 'Pinned' : 'Pin'}</span>
            </button>
            <DeepDiveButton
              id={`drill-${selected}`}
              label="Why this drill works"
              compact
            />
          </div>
        </div>

        <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 pt-0.5">
          {visibleTabs.length === 0 ? (
            <div className="text-xs text-slate-400 py-2">
              No drills match &ldquo;{drillSearch.trim()}&rdquo;. Clear search to view {activeDomain.label}.
            </div>
          ) : (
            visibleTabs.map((t) => {
              const emoji = DRILL_EMOJIS[t.id] || '⚡';
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelected(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 sm:py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                    selected === t.id
                      ? `${activeDomainPalette.activeTab} font-semibold`
                      : 'bg-[var(--bg-canvas)] text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  <span aria-hidden="true">{emoji}</span>
                  <span>{t.label}</span>
                  {pinnedIds.includes(t.id) && (
                    <Star className="h-3 w-3 fill-amber-300 text-amber-300" aria-label="Pinned" />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      <div key={selected} className="animate-cockpit-enter space-y-4">
        {isFoolMode && FOOL_DRILL_GUIDES[selected] && (
          <FoolWhyAndReuseStrip
            whyHeadache={FOOL_DRILL_GUIDES[selected].whyHeadache}
            reusesWin={FOOL_DRILL_GUIDES[selected].reusesWin}
            compact
          />
        )}
        {selected === 'speed' && (
          <SpeedThinkingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'chunking' && (
          <ChunkingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'recording' && (
          <RecordingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'wrap' && (
          <WrapAndNarrativeLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'cards' && (
          <CardExposureTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'wakefulrest' && (
          <WakefulRestTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'namesfaces' && (
          <NamesFacesTrainer
            modality={modality}
            soundEnabled={soundEnabled}
            onLogDrill={onLogDrill}
            entries={namesFacesLogs}
            onAddEntry={onAddNameFaceEntry}
            onMarkRecall={onMarkNameFaceRecall}
            onDeleteEntry={onDeleteNameFaceEntry}
          />
        )}
        {selected === 'auditory' && (
          <AuditoryAndListeningLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'trail' && (
          <TrailMakingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'visualdiff' && (
          <VisualDiffAndSequenceLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'wm' && (
          <WorkingMemoryArithmeticSuite modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'spacedcards' && (
          <SpacedFlashcardLab
            modality={modality}
            soundEnabled={soundEnabled}
            onLogDrill={onLogDrill}
            cards={flashcards}
            onAddCard={onAddFlashcard}
            onReviewCard={onReviewFlashcard}
            onDeleteCard={onDeleteFlashcard}
          />
        )}
        {selected === 'interleaved' && (
          <InterleavedPracticeLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'corsi' && (
          <CorsiGridTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'drawscribe' && (
          <SpatialDrawAndScribeLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'majorsystem' && (
          <MajorSystemTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'nback' && (
          <DualNBackTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'reverse' && (
          <ReverseInhibitionTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'viz' && (
          <VisualizationTimer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'study' && (
          <StudyLoopRunner
            modality={modality}
            soundEnabled={soundEnabled}
            onLogDrill={onLogDrill}
            onSaveStudySession={onSaveStudySession}
          />
        )}
        {selected === 'speedread' && (
          <SpeedReadingTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'focus' && (
          <FocusBlockTimer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'hanoi' && (
          <TowerOfHanoiTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'schedule' && (
          <MockScheduleAndSequenceTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'dualtask' && (
          <AppliedDualTaskLab modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'sudoku' && (
          <TimedSudokuTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'fluency' && (
          <CategoryFluencyTrainer modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'rituals' && (
          <PhaseRitualAndSupportRunner modality={modality} soundEnabled={soundEnabled} onLogDrill={onLogDrill} />
        )}
        {selected === 'decision' && (
          <DecisionChainAndGlyphRunner
            modality={modality}
            soundEnabled={soundEnabled}
            onSaveQuickDecision={onSaveQuickDecision}
          />
        )}
        {selected === 'academic' && onToggleAcademicMode && (
          <AcademicToolkitPanel
            academicMode={academicMode}
            onToggleAcademicMode={onToggleAcademicMode}
            cornellNotes={cornellNotes}
            onAddCornellNote={onAddCornellNote}
            onDeleteCornellNote={onDeleteCornellNote}
            onAddFlashcard={onAddFlashcard}
          />
        )}
      </div>

      {/* Recent Drill Runs */}
      <div className="rounded-lg border border-slate-700/50 bg-[var(--bg-surface)] p-5">
        <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
          <h4 className="text-sm font-semibold text-slate-100">Recent Drill Log</h4>
          <span className="font-mono-tabular text-xs text-slate-400">
            {drillHistory.length} total runs
          </span>
        </div>
        {drillHistory.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-400">
            No drill runs logged yet. Complete any trainer above and click Log to start building your baseline.
          </p>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {drillHistory.slice(0, 8).map((run) => (
              <div
                key={run.id}
                className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs animate-panel-reveal"
              >
                <div>
                  <span className="font-medium text-slate-200">{run.drillName}</span>
                  <span className="mx-2 text-slate-600">·</span>
                  <span className="text-slate-400 capitalize">{run.modality}</span>
                </div>
                <div className="flex items-center gap-3 font-mono-tabular">
                  <span className="text-slate-200">{run.scoreLabel}</span>
                  <span className={run.passedGate ? 'text-emerald-400' : 'text-amber-400'}>
                    {run.passedGate ? '🟢 GREEN Gate' : '🟡 Consolidating'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
