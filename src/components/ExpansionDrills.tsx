import React, { useEffect, useMemo, useRef, useState } from 'react';
import { makeId } from '../store/useCosStore';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Shuffle,
  Snowflake,
  Sparkles,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  ACADEMIC_PLUGIN_SCHEDULE,
  APPENDIX_A_TOOLS,
  FORMULA_SYMBOL_LEXICON,
  MAJOR_SYSTEM_00_99_BANK,
  MAJOR_SYSTEM_PAO_STARTER,
  MAJOR_SYSTEM_TABLE,
  NUMBER_PEGS_1_TO_10,
  type MajorPaoEntry,
} from '../data/referenceData';
import { useWakeLock } from '../hooks/useWakeLock';
import { FOOL_APPENDIX_A_GUIDES } from '../data/foolModeData';
import { FoolWhyAndReuseStrip, ScienceNotesDrawer, useReadingTone } from './FoolModeKit';
import type {
  CornellNoteEntry,
  DrillRunEntry,
  NameFaceEntry,
  SpacedBoxDay,
  SpacedCardEntry,
  TrainingModality,
} from '../types/cos';
import { playTone } from '../utils/sound';
import { DeepDiveButton, DeepDiveText } from './DeepDive';

interface ExpansionDrillBaseProps {
  modality: TrainingModality;
  soundEnabled: boolean;
  onLogDrill: (entry: Omit<DrillRunEntry, 'id' | 'createdAt'>) => void;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/* ========================================================================== */
/* 1. H1.7 — WAKEFUL REST PROTOCOL (POST-ENCODING CONSOLIDATION)              */
/* ========================================================================== */
export const WakefulRestTrainer: React.FC<ExpansionDrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [presetMin, setPresetMin] = useState<5 | 10 | 15>(10);
  const [phase, setPhase] = useState<'idle' | 'resting' | 'seal' | 'complete'>('idle');
  const [remainingSec, setRemainingSec] = useState(600);
  const [sealSec, setSealSec] = useState(60);
  const [targetsNote, setTargetsNote] = useState('');
  const [noIntrusionConfirmed, setNoIntrusionConfirmed] = useState(true);
  const [logged, setLogged] = useState(false);

  useWakeLock(phase === 'resting' || phase === 'seal');

  const soundEnabledRef = useRef(soundEnabled);
  const chimeTimerRef = useRef<number | null>(null);
  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);
  useEffect(() => {
    return () => {
      if (chimeTimerRef.current !== null) {
        window.clearTimeout(chimeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (phase !== 'resting') return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'seal') return;
    const id = window.setInterval(() => {
      setSealSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase === 'resting' && remainingSec === 0) {
      if (soundEnabledRef.current) {
        playTone(528, 220, 0.08);
        if (chimeTimerRef.current !== null) {
          window.clearTimeout(chimeTimerRef.current);
        }
        chimeTimerRef.current = window.setTimeout(() => {
          chimeTimerRef.current = null;
          playTone(660, 260, 0.08);
        }, 240);
      }
      setSealSec(60);
      setPhase('seal');
      return;
    }
    if (phase === 'seal' && sealSec === 0) {
      if (soundEnabledRef.current) playTone(740, 220, 0.07);
      setPhase('complete');
    }
  }, [phase, remainingSec, sealSec]);

  const startRest = (mins: number, customSec?: number) => {
    setRemainingSec(customSec ?? mins * 60);
    setSealSec(60);
    setPhase('resting');
    setLogged(false);
    if (soundEnabled) playTone(440, 140, 0.05);
  };

  const resetTimer = () => {
    setPhase('idle');
    setRemainingSec(presetMin * 60);
    setSealSec(60);
  };

  const handleLog = () => {
    onLogDrill({
      drillId: 'wakefulrest',
      drillName: 'H1.7 · Wakeful Rest Protocol',
      modality,
      scoreLabel: `${presetMin}m quiet rest · ${noIntrusionConfirmed ? 'Zero screens' : 'Interrupted'}`,
      numericValue: presetMin,
      passedGate: noIntrusionConfirmed,
      notes: targetsNote.trim() || undefined,
    });
    setLogged(true);
  };

  const { isFoolMode } = useReadingTone();

  return (
    <div className="rounded-lg border border-emerald-500/35 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-emerald-300">
            <Snowflake className="h-3.5 w-3.5" />
            <span className="font-mono-tabular font-semibold">H1.7</span>
            <span className="text-slate-600">·</span>
            <span>Essential</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">P1, P2, P3, P6, P8</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            Wakeful Rest Protocol (Post-Encoding Consolidation)
          </h3>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            <DeepDiveText text="Close eyes for 5–15 minutes with zero phone, zero music, and passive drift immediately after heavy encoding so hippocampal sharp-wave ripples seal the trace." />
          </p>
        </div>
        <DeepDiveButton id="drill-wakefulrest" compact label="Why it works" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {([5, 10, 15] as const).map((m) => (
          <button
            key={m}
            type="button"
            disabled={phase === 'resting' || phase === 'seal'}
            onClick={() => {
              setPresetMin(m);
              setRemainingSec(m * 60);
            }}
            className={`min-h-[44px] sm:min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium font-mono-tabular transition-colors ${
              presetMin === m
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-semibold'
                : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300 hover:border-slate-500 disabled:opacity-50'
            }`}
          >
            {m} min {m === 5 ? '· Light' : m === 10 ? '· Standard' : '· Heavy P3/P6'}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-6 text-center space-y-3">
        {phase === 'idle' && (
          <>
            <div className="font-mono-tabular text-4xl sm:text-5xl font-semibold text-slate-100">
              {formatSeconds(presetMin * 60)}
            </div>
            <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
              {isFoolMode
                ? 'Gentle Stop: close your books, mute alerts, lean back calmly, and press Start. Just rest quietly—no quizzing or rehearsing while the concrete sets.'
                : 'Hard Stop: close books, mute notifications, lean back, and press Start. Do not actively quiz or rehearse during rest.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => startRest(presetMin)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-emerald-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <Play className="h-3.5 w-3.5" />
                Begin {presetMin}-Min Eyes-Closed Rest
              </button>
              <button
                type="button"
                onClick={() => startRest(presetMin, 15)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-300 hover:border-slate-500"
              >
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                15s Quick Seal Preview
              </button>
            </div>
          </>
        )}

        {phase === 'resting' && (
          <div className="space-y-3 py-2">
            <div className="text-xs font-medium text-emerald-300">
              Offline Consolidation Active · Screen Kept Awake
            </div>
            <div className="font-mono-tabular text-5xl font-semibold text-emerald-200">
              {formatSeconds(remainingSec)}
            </div>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Close your eyes and let your mind drift naturally. Passive drift lets hippocampal ripples replay your session undisturbed.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setPhase('seal');
                  setSealSec(60);
                }}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-sky-500/40 bg-sky-500/15 px-3.5 py-2 text-xs font-medium text-sky-200"
              >
                Skip to 60s Seal Check
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-700 bg-[var(--bg-surface)] px-3.5 py-2 text-xs text-slate-300"
              >
                <Pause className="h-3.5 w-3.5" />
                Cancel
              </button>
            </div>
          </div>
        )}

        {(phase === 'seal' || phase === 'complete') && (
          <div className="space-y-3 text-left max-w-xl mx-auto">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-sky-300">
                {phase === 'seal' ? '60-Second Seal Check' : 'Consolidation Complete'}
              </span>
              <span className="font-mono-tabular text-sm font-semibold text-amber-300">
                {phase === 'seal' ? `${sealSec}s` : 'Done ✓'}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Before touching feeds or switching tasks, silently recall the 3–5 core targets you just encoded.
            </p>
            <input
              type="text"
              value={targetsNote}
              onChange={(e) => setTargetsNote(e.target.value)}
              placeholder="Optional: type 3–5 sealed targets from this session..."
              className="w-full rounded-md border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100 focus:border-emerald-400 focus:outline-none"
            />
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={noIntrusionConfirmed}
                onChange={(e) => setNoIntrusionConfirmed(e.target.checked)}
                className="h-4 w-4 accent-emerald-400"
              />
              Zero phone, text, or screen intrusions during wakeful rest
            </label>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleLog}
                disabled={logged}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {logged ? 'H1.7 Consolidation Logged ✓' : 'Log H1.7 Consolidation'}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ========================================================================== */
/* 2. H1.8 — NAMES & FACES RAPID LOCK + 24H RECALL TRACKER                    */
/* ========================================================================== */
const FEATURE_PRESETS = [
  'Sharp eyebrows',
  'Dimple',
  'Wide smile',
  'Strong jawline',
  'Tall forehead',
  'Deep voice',
];

const PRACTICE_FACES = [
  { name: 'Alan', feature: 'Arched sharp eyebrows', hint: 'Allen wrench tapping his eyebrow' },
  { name: 'Clara', feature: 'Deep left-cheek dimple', hint: 'Silver clarinet resting in her dimple' },
  { name: 'Mark', feature: 'Thick dark jawline', hint: 'Giant black marker drawing along his jaw' },
  { name: 'Hannah', feature: 'Wide warm smile', hint: 'Banana balancing across her smile' },
];

export const NamesFacesTrainer: React.FC<
  ExpansionDrillBaseProps & {
    entries?: NameFaceEntry[];
    onAddEntry?: (entry: Omit<NameFaceEntry, 'id' | 'createdAt'>) => void;
    onMarkRecall?: (id: string, recalled24h: boolean | null) => void;
    onDeleteEntry?: (id: string) => void;
  }
> = ({
  modality,
  onLogDrill,
  entries,
  onAddEntry,
  onMarkRecall,
  onDeleteEntry,
}) => {
  const [localEntries, setLocalEntries] = useState<NameFaceEntry[]>([]);
  const list = entries ?? localEntries;

  const [personName, setPersonName] = useState('');
  const [facialFeature, setFacialFeature] = useState('');
  const [soundAlikeObject, setSoundAlikeObject] = useState('');
  const [sasebBind, setSasebBind] = useState('');
  const [echoedAloud, setEchoedAloud] = useState(false);
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [logged, setLogged] = useState(false);

  const recallStats = useMemo(() => {
    const tested = list.filter((e) => e.recalled24h !== null && e.recalled24h !== undefined);
    const hits = tested.filter((e) => e.recalled24h === true).length;
    return {
      total: list.length,
      tested: tested.length,
      hits,
      pct: tested.length > 0 ? Math.round((hits / tested.length) * 100) : 0,
    };
  }, [list]);

  const handleSavePerson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personName.trim() || !facialFeature.trim() || !soundAlikeObject.trim()) return;
    const bindText =
      sasebBind.trim() ||
      `${soundAlikeObject.trim()} interacting vividly with ${facialFeature.trim()}`;
    const payload: Omit<NameFaceEntry, 'id' | 'createdAt'> = {
      personName: personName.trim(),
      facialFeature: facialFeature.trim(),
      soundAlikeObject: soundAlikeObject.trim(),
      sasebBind: bindText,
      recalled24h: null,
    };
    if (onAddEntry) {
      onAddEntry(payload);
    } else {
      setLocalEntries((prev) => [
        { ...payload, id: makeId('nf'), createdAt: new Date().toISOString() },
        ...prev,
      ]);
    }
    setPersonName('');
    setFacialFeature('');
    setSoundAlikeObject('');
    setSasebBind('');
    setEchoedAloud(false);
  };

  const handleMark = (id: string, val: boolean | null) => {
    if (onMarkRecall) {
      onMarkRecall(id, val);
    } else {
      setLocalEntries((prev) => prev.map((x) => (x.id === id ? { ...x, recalled24h: val } : x)));
    }
  };

  const handleRemove = (id: string) => {
    if (onDeleteEntry) {
      onDeleteEntry(id);
    } else {
      setLocalEntries((prev) => prev.filter((x) => x.id !== id));
    }
  };

  const sample = PRACTICE_FACES[practiceIdx % PRACTICE_FACES.length];

  return (
    <div className="rounded-lg border border-emerald-500/35 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-emerald-300">
            <UserPlus className="h-3.5 w-3.5" />
            <span className="font-mono-tabular font-semibold">H1.8</span>
            <span className="text-slate-600">·</span>
            <span>Supporting / Social Transfer</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">Target 8/10 at 24h</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            Names &amp; Faces Rapid Lock (5-Step Bridge)
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            <DeepDiveText text="Echo within 3s → Spot one permanent facial feature → Convert name into a concrete object → SASEB 2s bind → Exit seal." />
          </p>
        </div>
        <DeepDiveButton id="drill-namesfaces" compact label="Why it works" />
      </div>

      {/* Quick guided prompt card */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs">
        <div className="space-y-0.5">
          <span className="text-slate-400">Sample Hook Drill: </span>
          <span className="font-semibold text-slate-100">{sample.name}</span>
          <span className="text-slate-600 mx-1.5">·</span>
          <span className="text-sky-300">{sample.feature}</span>
          <span className="text-slate-600 mx-1.5">→</span>
          <span className="text-emerald-300">{sample.hint}</span>
        </div>
        <button
          type="button"
          onClick={() => setPracticeIdx((i) => i + 1)}
          className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] text-slate-300 hover:border-sky-400"
        >
          Next Example
        </button>
      </div>

      <form onSubmit={handleSavePerson} className="grid gap-3 sm:grid-cols-2 text-xs">
        <label className="space-y-1">
          <span className="text-slate-300 font-medium">1. Person&apos;s Name (Echo in 3s)</span>
          <input
            type="text"
            value={personName}
            onChange={(e) => setPersonName(e.target.value)}
            placeholder="e.g., Clara"
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-slate-100 focus:border-emerald-400 focus:outline-none"
          />
        </label>

        <label className="space-y-1">
          <span className="text-slate-300 font-medium">2. Permanent Facial Landmark</span>
          <input
            type="text"
            value={facialFeature}
            onChange={(e) => setFacialFeature(e.target.value)}
            placeholder="e.g., Deep left dimple (never clothes/glasses)"
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-slate-100 focus:border-emerald-400 focus:outline-none"
          />
        </label>

        <div className="sm:col-span-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-slate-500 mr-1">Quick features:</span>
          {FEATURE_PRESETS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFacialFeature(f)}
              className="rounded border border-slate-800 bg-[var(--bg-canvas)] px-2 py-1 text-[11px] text-slate-300 hover:border-emerald-500/50"
            >
              {f}
            </button>
          ))}
        </div>

        <label className="space-y-1">
          <span className="text-slate-300 font-medium">3. Sound-Alike Physical Object</span>
          <input
            type="text"
            value={soundAlikeObject}
            onChange={(e) => setSoundAlikeObject(e.target.value)}
            placeholder="e.g., Silver clarinet"
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-slate-100 focus:border-emerald-400 focus:outline-none"
          />
        </label>

        <label className="space-y-1">
          <span className="text-slate-300 font-medium">4. 2-Second SASEB Action Bind</span>
          <input
            type="text"
            value={sasebBind}
            onChange={(e) => setSasebBind(e.target.value)}
            placeholder="e.g., Clarinet playing loud jazz right inside her dimple"
            className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-slate-100 focus:border-emerald-400 focus:outline-none"
          />
        </label>

        <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-1">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={echoedAloud}
              onChange={(e) => setEchoedAloud(e.target.checked)}
              className="h-4 w-4 accent-emerald-400"
            />
            5. Echoed name within 3s &amp; Exit Seal used at goodbye
          </label>
          <button
            type="submit"
            className="inline-flex min-h-[44px] sm:min-h-[38px] items-center gap-1.5 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <Plus className="h-3.5 w-3.5" />
            Save Name Lock
          </button>
        </div>
      </form>

      <div className="border-t border-slate-800 pt-3 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-semibold text-slate-200">
            24-Hour Social Recall Audit ({recallStats.hits}/{recallStats.tested || 0} tested
            {recallStats.tested > 0 ? ` · ${recallStats.pct}%` : ''})
          </div>
          {recallStats.tested > 0 && (
            <button
              type="button"
              onClick={() => {
                onLogDrill({
                  drillId: 'namesfaces',
                  drillName: 'H1.8 · Names & Faces 24h Recall',
                  modality,
                  scoreLabel: `${recallStats.hits}/${recallStats.tested} recalled (${recallStats.pct}%)`,
                  accuracyPct: recallStats.pct,
                  passedGate: recallStats.hits >= 8 || (recallStats.tested >= 4 && recallStats.pct >= 80),
                });
                setLogged(true);
              }}
              className="rounded border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25"
            >
              {logged ? 'Logged to Logbook ✓' : 'Log H1.8 Recall Score'}
            </button>
          )}
        </div>

        {list.length === 0 ? (
          <p className="rounded border border-slate-800 bg-[var(--bg-canvas)] py-5 text-center text-xs text-slate-400">
            No people locked yet. Add each real introduction above and mark ✓ / ✗ after 24 hours.
          </p>
        ) : (
          <div className="divide-y divide-slate-800 rounded-md border border-slate-800 bg-[var(--bg-canvas)]">
            {list.slice(0, 10).map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="font-semibold text-slate-100">
                    {item.personName}{' '}
                    <span className="font-normal text-slate-400">
                      · {item.facialFeature} · {item.soundAlikeObject}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">{item.sasebBind}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMark(item.id, true)}
                    className={`min-h-[36px] rounded border px-2.5 py-1 text-[11px] font-medium ${
                      item.recalled24h === true
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-slate-700 text-slate-400 hover:text-emerald-300'
                    }`}
                  >
                    ✓ 24h Hit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleMark(item.id, false)}
                    className={`min-h-[36px] rounded border px-2.5 py-1 text-[11px] font-medium ${
                      item.recalled24h === false
                        ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                        : 'border-slate-700 text-slate-400 hover:text-rose-300'
                    }`}
                  >
                    ✗ Missed
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    aria-label="Delete name lock"
                    className="inline-flex h-9 w-9 items-center justify-center rounded text-slate-500 hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ========================================================================== */
/* 3. H3.5 — SPACED REPETITION & HANDWRITTEN FLASHCARD LOOP                   */
/* ========================================================================== */
const BOX_DAYS: SpacedBoxDay[] = [1, 2, 4, 7, 14];

export const SpacedFlashcardLab: React.FC<
  ExpansionDrillBaseProps & {
    cards?: SpacedCardEntry[];
    onAddCard?: (card: { frontQuestion: string; backAnswer: string; visualCue?: string; boxDay?: SpacedBoxDay }) => void;
    onReviewCard?: (id: string, rating: 'easy' | 'good' | 'fair' | 'hard', handwrittenChecked: boolean) => void;
    onDeleteCard?: (id: string) => void;
  }
> = ({
  modality,
  soundEnabled,
  onLogDrill,
  cards,
  onAddCard,
  onReviewCard,
  onDeleteCard,
}) => {
  const [localCards, setLocalCards] = useState<SpacedCardEntry[]>([
    {
      id: 'local-fc-1',
      frontQuestion: 'What is the H3.5 No-Peek rule before flipping any flashcard?',
      backAnswer: 'Read the front, write the recalled answer by hand on scrap paper (or speak aloud precisely) BEFORE flipping.',
      visualCue: 'Handwriting ink lock',
      boxDay: 1,
      handwrittenChecked: false,
      correctCount: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    },
  ]);

  const deck = cards ?? localCards;
  const [boxFilter, setBoxFilter] = useState<'ALL' | SpacedBoxDay>('ALL');
  const [frontQ, setFrontQ] = useState('');
  const [backA, setBackA] = useState('');
  const [visualCue, setVisualCue] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [handwrittenDone, setHandwrittenDone] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [scratchText, setScratchText] = useState('');
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sweepLogged, setSweepLogged] = useState(false);

  const filteredDeck = useMemo(
    () => (boxFilter === 'ALL' ? deck : deck.filter((c) => c.boxDay === boxFilter)),
    [boxFilter, deck]
  );

  const currentCard = filteredDeck.length > 0 ? filteredDeck[activeIndex % filteredDeck.length] : null;

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!frontQ.trim() || !backA.trim()) return;
    const payload = {
      frontQuestion: frontQ.trim(),
      backAnswer: backA.trim(),
      visualCue: visualCue.trim() || undefined,
      boxDay: 1 as SpacedBoxDay,
    };
    if (onAddCard) {
      onAddCard(payload);
    } else {
      setLocalCards((prev) => [
        {
          ...payload,
          id: makeId('local-fc'),
          handwrittenChecked: false,
          correctCount: 0,
          reviewCount: 0,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    }
    setFrontQ('');
    setBackA('');
    setVisualCue('');
    setShowAddForm(false);
  };

  const handleRate = (rating: 'easy' | 'good' | 'fair' | 'hard') => {
    if (!currentCard) return;
    if (onReviewCard) {
      onReviewCard(currentCard.id, rating, handwrittenDone);
    } else {
      setLocalCards((prev) =>
        prev.map((c) => {
          if (c.id !== currentCard.id) return c;
          const idx = BOX_DAYS.indexOf(c.boxDay);
          const nextBox =
            rating === 'easy'
              ? BOX_DAYS[Math.min(4, idx + 2)]
              : rating === 'good'
              ? BOX_DAYS[Math.min(4, idx + 1)]
              : rating === 'fair'
              ? c.boxDay
              : 1;
          return {
            ...c,
            boxDay: nextBox,
            handwrittenChecked: handwrittenDone,
            reviewCount: c.reviewCount + 1,
            correctCount: rating === 'hard' ? c.correctCount : c.correctCount + 1,
            lastReviewedAt: new Date().toISOString(),
          };
        })
      );
    }
    if (soundEnabled) playTone(rating === 'hard' ? 320 : 580, 120, 0.05);
    setSessionReviewed((r) => r + 1);
    if (rating !== 'hard') setSessionCorrect((c) => c + 1);
    setFlipped(false);
    setHandwrittenDone(false);
    setScratchText('');
    setActiveIndex((i) => i + 1);
  };

  const handleDelete = (id: string) => {
    if (onDeleteCard) {
      onDeleteCard(id);
    } else {
      setLocalCards((prev) => prev.filter((c) => c.id !== id));
    }
    setFlipped(false);
  };

  const sessionPct = sessionReviewed > 0 ? Math.round((sessionCorrect / sessionReviewed) * 100) : 0;

  return (
    <div className="rounded-lg border border-sky-500/35 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-sky-300">
            <BookOpen className="h-3.5 w-3.5" />
            <span className="font-mono-tabular font-semibold">H3.5</span>
            <span className="text-slate-600">·</span>
            <span>Essential</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">Target ≥70% Day 7 / 14 Sweep</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            Spaced Repetition &amp; Handwritten Flashcard Loop
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            <DeepDiveText text="Day 1 / 2 / 4 / 7 / 14 review queue with mandatory physical handwriting blind recall before flipping—and immediate 1× rewrite on errors." />
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DeepDiveButton id="drill-spacedcards" compact label="Why it works" />
          <button
            type="button"
            onClick={() => setShowAddForm((o) => !o)}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-200 hover:bg-sky-500/25"
          >
            <Plus className="h-3.5 w-3.5" />
            New Card
          </button>
        </div>
      </div>

      {/* Day 1 / 2 / 4 / 7 / 14 Box Filter Tabs */}
      <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 pb-1">
        <button
          type="button"
          onClick={() => {
            setBoxFilter('ALL');
            setActiveIndex(0);
            setFlipped(false);
          }}
          className={`min-h-[40px] sm:min-h-[34px] rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap font-mono-tabular ${
            boxFilter === 'ALL'
              ? 'border-sky-400 bg-sky-500/20 text-sky-200 font-semibold'
              : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300'
          }`}
        >
          All Cards ({deck.length})
        </button>
        {BOX_DAYS.map((day) => {
          const count = deck.filter((c) => c.boxDay === day).length;
          return (
            <button
              key={day}
              type="button"
              onClick={() => {
                setBoxFilter(day);
                setActiveIndex(0);
                setFlipped(false);
              }}
              className={`min-h-[40px] sm:min-h-[34px] rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap font-mono-tabular ${
                boxFilter === day
                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 font-semibold'
                  : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300'
              }`}
            >
              Day {day} ({count})
            </button>
          );
        })}
      </div>

      {showAddForm && (
        <form
          onSubmit={handleCreateCard}
          className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] p-4 space-y-2.5 text-xs"
        >
          <div className="font-semibold text-sky-300">
            Create Atomic Flashcard (1 Question Front · 1–2 Sentence Answer Back)
          </div>
          <input
            type="text"
            value={frontQ}
            onChange={(e) => setFrontQ(e.target.value)}
            placeholder="Front Question (crisp, mechanism-specific)..."
            className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-sky-400 focus:outline-none"
          />
          <textarea
            rows={2}
            value={backA}
            onChange={(e) => setBackA(e.target.value)}
            placeholder="Back Answer (1–2 concise sentences for handwritten repair)..."
            className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-sky-400 focus:outline-none"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={visualCue}
              onChange={(e) => setVisualCue(e.target.value)}
              placeholder="Optional dual-coding sketch/glyph cue..."
              className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[40px] rounded bg-sky-500 px-4 py-2 font-semibold text-slate-950 hover:bg-sky-400"
            >
              Add to Day 1 Box
            </button>
          </div>
        </form>
      )}

      {!currentCard ? (
        <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] py-8 text-center text-xs text-slate-400 space-y-2">
          <p>No cards in Day {boxFilter} right now.</p>
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="rounded border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 font-semibold text-sky-200"
          >
            Create Card in Day 1
          </button>
        </div>
      ) : (
        <div className="rounded-lg border border-slate-700/80 bg-[var(--bg-canvas)] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
            <span className="font-mono-tabular text-sky-300 font-semibold">
              Box: Day {currentCard.boxDay} · Card {(activeIndex % filteredDeck.length) + 1}/{filteredDeck.length}
            </span>
            <button
              type="button"
              onClick={() => handleDelete(currentCard.id)}
              className="inline-flex items-center gap-1 text-slate-500 hover:text-rose-400"
              aria-label="Delete flashcard"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="text-base font-medium text-slate-100 leading-relaxed">
            {currentCard.frontQuestion}
          </div>

          {!flipped ? (
            <div className="space-y-3 border-t border-slate-800 pt-3">
              <div className="text-xs font-medium text-amber-300">
                No-Peek Blind Recall Step: Write your answer by hand on paper (or below) before flipping.
              </div>
              <textarea
                rows={2}
                value={scratchText}
                onChange={(e) => setScratchText(e.target.value)}
                placeholder="Optional blind recall notes before flipping..."
                className="w-full rounded border border-slate-800 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-200 focus:border-sky-400 focus:outline-none"
              />
              <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={handwrittenDone}
                  onChange={(e) => setHandwrittenDone(e.target.checked)}
                  className="h-4 w-4 accent-emerald-400"
                />
                I wrote or spoke my blind recall answer without peeking
              </label>
              <button
                type="button"
                disabled={!handwrittenDone}
                onClick={() => setFlipped(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-40"
              >
                <Eye className="h-3.5 w-3.5" />
                Flip &amp; Check Answer
              </button>
            </div>
          ) : (
            <div className="space-y-3 border-t border-slate-800 pt-3">
              <div className="rounded-md border border-emerald-500/30 bg-emerald-950/20 p-3.5 space-y-1.5">
                <div className="text-[11px] font-semibold text-emerald-300">Official Answer</div>
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{currentCard.backAnswer}</p>
                {currentCard.visualCue && (
                  <p className="text-[11px] text-amber-300">Visual Cue: {currentCard.visualCue}</p>
                )}
              </div>
              <p className="text-[11px] text-slate-400">
                Error Repair Rule: If wrong, vague, or hesitant, rewrite the correct answer once by hand while saying it aloud, then pick your spacing rating:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleRate('hard')}
                  className="min-h-[44px] rounded-md border border-rose-500/40 bg-rose-500/15 px-3 py-2 font-medium text-rose-200 hover:bg-rose-500/25"
                >
                  Hard · Reset Day 1
                </button>
                <button
                  type="button"
                  onClick={() => handleRate('fair')}
                  className="min-h-[44px] rounded-md border border-amber-500/40 bg-amber-500/15 px-3 py-2 font-medium text-amber-200 hover:bg-amber-500/25"
                >
                  Fair · Hold (+3d)
                </button>
                <button
                  type="button"
                  onClick={() => handleRate('good')}
                  className="min-h-[44px] rounded-md border border-sky-500/40 bg-sky-500/15 px-3 py-2 font-medium text-sky-200 hover:bg-sky-500/25"
                >
                  Good · Next Box
                </button>
                <button
                  type="button"
                  onClick={() => handleRate('easy')}
                  className="min-h-[44px] rounded-md border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 font-medium text-emerald-200 hover:bg-emerald-500/25"
                >
                  Easy · Skip +2 Boxes
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {sessionReviewed > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs">
          <span className="font-mono-tabular text-slate-200">
            Session Sweep: {sessionCorrect}/{sessionReviewed} clean ({sessionPct}% · Target ≥70%)
          </span>
          <button
            type="button"
            onClick={() => {
              onLogDrill({
                drillId: 'spacedcards',
                drillName: 'H3.5 · Handwritten Flashcard Sweep',
                modality,
                scoreLabel: `${sessionCorrect}/${sessionReviewed} (${sessionPct}%)`,
                accuracyPct: sessionPct,
                passedGate: sessionPct >= 70,
              });
              setSweepLogged(true);
            }}
            className="rounded border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-semibold text-emerald-200"
          >
            {sweepLogged ? 'Sweep Logged ✓' : 'Log H3.5 Sweep'}
          </button>
        </div>
      )}
    </div>
  );
};

/* ========================================================================== */
/* 4. H3.6 — INTERLEAVED PRACTICE PROTOCOL (2-ITEM CAP + 3s STRATEGY CALL)    */
/* ========================================================================== */
interface InterleavedPrompt {
  id: string;
  category: 'A · Encoding / Spatial' | 'B · Quantitative / Logic' | 'C · Executive / Decision';
  question: string;
  options: string[];
  correctStrategyIdx: number;
  executionHint: string;
}

const INTERLEAVED_BANK: InterleavedPrompt[] = [
  {
    id: 'il-1',
    category: 'A · Encoding / Spatial',
    question: 'Unlabeled scenario: Memorize a 6-digit vault code (394182) inside Kitchen Palace Spot 3 in <15s.',
    options: ['Major System 0–9 + SASEB', 'Reverse-Inhibition 7s', 'Mental Incineration Closet'],
    correctStrategyIdx: 0,
    executionHint: '39=MaP · 41=RaT · 82=FaN fused violently onto Kitchen Spot 3.',
  },
  {
    id: 'il-2',
    category: 'B · Quantitative / Logic',
    question: 'Unlabeled scenario: Mental arithmetic chain 48 → +17 → ×2 → −19 without scratch paper.',
    options: ['Major System SASEB', 'H3.1–3.2 Working Memory Hold-and-Update', 'Keyword Method'],
    correctStrategyIdx: 1,
    executionHint: 'Step through cleanly: 48 → 65 → 130 → 111.',
  },
  {
    id: 'il-3',
    category: 'C · Executive / Decision',
    question: 'Unlabeled scenario: Heat is 7/10 after tense feedback; tempted to fire off an angry resignation email.',
    options: ['Binary Entry Gate / Closet First (≤5/10)', 'Speed Reading Inner Symphony', 'Number Pegs 1–10'],
    correctStrategyIdx: 0,
    executionHint: 'Never make or type irreversible choices above 5/10 arousal. Burn the exact word first.',
  },
  {
    id: 'il-4',
    category: 'A · Encoding / Spatial',
    question: 'Unlabeled scenario: Just finished a dense 25-minute Active Recall chapter and feel tempted to check phone alerts.',
    options: ['Interleaved Math Rotator', 'H1.7 Wakeful Rest (5–15m quiet)', 'Tower of Hanoi Look-Ahead'],
    correctStrategyIdx: 1,
    executionHint: 'Hard Stop immediately; 5–15m eyes-closed rest protects sharp-wave ripples before 60s seal check.',
  },
  {
    id: 'il-5',
    category: 'B · Quantitative / Logic',
    question: 'Unlabeled scenario: Two good options tie 50/50 after 15 minutes of pro/con loops.',
    options: ['Dice Oracle Somatic Gut Reveal', 'H1.6 Card Exposure Flash', 'Cornell 2.5-in Cue Margin'],
    correctStrategyIdx: 0,
    executionHint: 'Roll/flip for the tie; watch immediate chest relief or disappointment the instant it lands.',
  },
  {
    id: 'il-6',
    category: 'C · Executive / Decision',
    question: 'Unlabeled scenario: Only brainstorming "more things to DO" while ignoring bad habits causing the leak.',
    options: ['Palace 2 Keyword Hook', 'Forge Station 4 Three-Wall Flood (ACT/STOP/WAIT)', '300+ WPM Glide'],
    correctStrategyIdx: 1,
    executionHint: 'Explicitly populate 3 STOP and 3 WAIT options before judging.',
  },
];

export const InterleavedPracticeLab: React.FC<ExpansionDrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const { isFoolMode } = useReadingTone();
  // Enforce strict 2-item cap across categories: order A -> B -> C -> A -> B -> C
  const [deckIndex, setDeckIndex] = useState(0);
  const [consecutiveSameCat, setConsecutiveSameCat] = useState(1);
  const [callSecLeft, setCallSecLeft] = useState<number>(3);
  const [timerActive, setTimerActive] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [correctCalls, setCorrectCalls] = useState(0);
  const [logged, setLogged] = useState(false);

  const prompt = INTERLEAVED_BANK[deckIndex % INTERLEAVED_BANK.length];
  const callSoundRef = useRef(soundEnabled);
  useEffect(() => {
    callSoundRef.current = soundEnabled;
  }, [soundEnabled]);
  useWakeLock(timerActive);

  useEffect(() => {
    if (!timerActive) return;
    const id = window.setInterval(() => {
      setCallSecLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerActive]);

  useEffect(() => {
    if (!timerActive || callSecLeft !== 0) return;
    setTimerActive(false);
    if (callSoundRef.current) playTone(620, 120, 0.05);
  }, [timerActive, callSecLeft]);

  const start3sStrategyCall = () => {
    setCallSecLeft(3);
    setSelectedStrategy(null);
    setTimerActive(true);
  };

  const handleChooseStrategy = (idx: number) => {
    if (selectedStrategy !== null) return;
    setSelectedStrategy(idx);
    setTimerActive(false);
    setAttempts((a) => a + 1);
    const hit = idx === prompt.correctStrategyIdx;
    if (hit) setCorrectCalls((c) => c + 1);
    if (soundEnabled) playTone(hit ? 640 : 280, 130, 0.06);
  };

  const nextMixedCard = () => {
    const prevCat = prompt.category;
    let nextIdx = (deckIndex + 1) % INTERLEAVED_BANK.length;
    // Guarantee strict <= 2-item cap on same category
    const nextCat = INTERLEAVED_BANK[nextIdx].category;
    if (nextCat === prevCat && consecutiveSameCat >= 2) {
      nextIdx = INTERLEAVED_BANK.findIndex((p) => p.category !== prevCat);
    }
    setConsecutiveSameCat(INTERLEAVED_BANK[nextIdx].category === prevCat ? consecutiveSameCat + 1 : 1);
    setDeckIndex(nextIdx);
    setSelectedStrategy(null);
    setCallSecLeft(3);
    setTimerActive(false);
  };

  const accuracyPct = attempts > 0 ? Math.round((correctCalls / attempts) * 100) : 0;

  return (
    <div className="rounded-lg border border-amber-500/35 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-amber-300">
            <Shuffle className="h-3.5 w-3.5" />
            <span className="font-mono-tabular font-semibold">H3.6</span>
            <span className="text-slate-600">·</span>
            <span>High Value</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">Strict 2-Item Cap · ≥80% First-Pass Gate</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            Interleaved Practice Protocol (Mixed-Category Strategy Rotator)
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            <DeepDiveText text="Category headers are hidden. Pause 3 seconds to diagnose which COS rule, formula, or glyph applies before answering." />
          </p>
        </div>
        <DeepDiveButton id="drill-interleaved" compact label="Why it works" />
      </div>

      <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono-tabular text-amber-300">
            Unlabeled Trial #{deckIndex + 1} · Strict A→B→C Rotation (Cap: max 2/type)
          </span>
          <span className="font-mono-tabular text-slate-400">
            Score: {correctCalls}/{attempts} ({accuracyPct}%)
          </span>
        </div>

        <p className="text-sm font-medium text-slate-100 leading-relaxed">{prompt.question}</p>

        <div className="flex flex-wrap items-center gap-3 rounded border border-slate-800 bg-[var(--bg-surface)] px-3 py-2 text-xs">
          <button
            type="button"
            onClick={start3sStrategyCall}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded bg-amber-500 px-3 py-1.5 font-semibold text-slate-950 hover:bg-amber-400"
          >
            <Clock className="h-3.5 w-3.5" />
            {timerActive ? `Diagnosing (${callSecLeft}s)...` : 'Start 3s Strategy Call'}
          </button>
          <span className="text-slate-400">
            {callSecLeft === 0 || !timerActive
              ? 'Name the matching rule/glyph below.'
              : 'Hold! Diagnose pattern & rule aloud before clicking...'}
          </span>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          {prompt.options.map((opt, idx) => {
            const picked = selectedStrategy === idx;
            const isCorrect = idx === prompt.correctStrategyIdx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChooseStrategy(idx)}
                className={`min-h-[48px] rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  selectedStrategy === null
                    ? 'border-slate-700 bg-[var(--bg-surface)] text-slate-200 hover:border-amber-400'
                    : isCorrect
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100 font-semibold'
                    : picked
                    ? 'border-rose-400 bg-rose-500/20 text-rose-100'
                    : 'border-slate-800 bg-[var(--bg-surface)] text-slate-500'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedStrategy !== null && (
          <div className="rounded-md border border-slate-700 bg-[var(--bg-surface)] p-3 text-xs space-y-2">
            <div className="text-slate-300">
              <strong className="text-amber-300">Revealed Category ({prompt.category}): </strong>
              {isFoolMode
                ? prompt.executionHint.replace(/^Hard Stop immediately/i, 'Gentle Pause immediately')
                : prompt.executionHint}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={nextMixedCard}
                className="min-h-[40px] rounded bg-sky-500 px-3.5 py-1.5 font-semibold text-slate-950 hover:bg-sky-400"
              >
                Next Mixed Trial →
              </button>
              {attempts >= 3 && (
                <button
                  type="button"
                  onClick={() => {
                    onLogDrill({
                      drillId: 'interleaved',
                      drillName: 'H3.6 · Interleaved Strategy Calls',
                      modality,
                      scoreLabel: `${correctCalls}/${attempts} first-pass (${accuracyPct}%)`,
                      accuracyPct,
                      passedGate: accuracyPct >= 80,
                    });
                    setLogged(true);
                  }}
                  className="min-h-[40px] rounded border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 font-semibold text-emerald-200"
                >
                  {logged ? 'H3.6 Logged ✓' : 'Log H3.6 Session'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ========================================================================== */
/* 5. H4.5 — THE MAJOR SYSTEM (0–9 NUMBER-TO-IMAGE CONVERTER + <15S SPRINT)   */
/* ========================================================================== */
const DIGIT_CONSONANTS: Record<string, string> = {
  '0': 's/z/c',
  '1': 't/d',
  '2': 'n',
  '3': 'm',
  '4': 'r',
  '5': 'l',
  '6': 'sh/ch/j/g',
  '7': 'k/c/q',
  '8': 'f/v',
  '9': 'p/b',
};

function random6Digits(): string {
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += String(Math.floor(Math.random() * 10));
  }
  return out;
}

const MAJOR_BANK_STORAGE_KEY = 'msb_v17_major_00_99_v1';
const MAJOR_PAO_STORAGE_KEY = 'msb_v17_major_pao_v1';

const ALL_TWO_DIGIT_CODES = Array.from({ length: 100 }, (_, i) => String(i).padStart(2, '0'));

export const MajorSystemTrainer: React.FC<ExpansionDrillBaseProps> = ({
  modality,
  soundEnabled,
  onLogDrill,
}) => {
  const [majorTab, setMajorTab] = useState<'stage1' | 'stage2' | 'pao'>('stage1');
  const [showCodeTable, setShowCodeTable] = useState(true);
  const [targetNum, setTargetNum] = useState<string>(() => random6Digits());
  const [stage, setStage] = useState<'ready' | 'encoding' | 'reverse' | 'result'>('ready');
  const [elapsedMs, setElapsedMs] = useState(0);
  const startTimeRef = useRef<number>(0);

  const [img1, setImg1] = useState('');
  const [img2, setImg2] = useState('');
  const [img3, setImg3] = useState('');
  const [sasebScene, setSasebScene] = useState('');
  const [reverseInput, setReverseInput] = useState('');
  const [customPairInput, setCustomPairInput] = useState('1492');
  const [logged, setLogged] = useState(false);

  // Stage 2: Pre-locked 00-99 image bank + <1s recognition drill
  const [bank0099, setBank0099] = useState<Record<string, string>>(() => {
    try {
      const raw = window.localStorage.getItem(MAJOR_BANK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, string>;
        return { ...MAJOR_SYSTEM_00_99_BANK, ...parsed };
      }
    } catch {
      // ignore malformed storage
    }
    return { ...MAJOR_SYSTEM_00_99_BANK };
  });
  const [bankFilter, setBankFilter] = useState('');
  const [decadeFilter, setDecadeFilter] = useState<string>('ALL');
  const [flashPair, setFlashPair] = useState<string>('42');
  const [flashPhase, setFlashPhase] = useState<'idle' | 'timing' | 'revealed'>('idle');
  const [flashMs, setFlashMs] = useState(0);
  const flashStartRef = useRef<number>(0);
  const [flashLogged, setFlashLogged] = useState(false);

  // Stage 2 Optional PAO Turbo Mode (6 digits / 1 spot)
  const [paoBank, setPaoBank] = useState<Record<string, MajorPaoEntry>>(() => {
    try {
      const raw = window.localStorage.getItem(MAJOR_PAO_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, MajorPaoEntry>;
        return { ...MAJOR_SYSTEM_PAO_STARTER, ...parsed };
      }
    } catch {
      // ignore malformed storage
    }
    return { ...MAJOR_SYSTEM_PAO_STARTER };
  });
  const [pao6Input, setPao6Input] = useState('194288');
  const [paoEditCode, setPaoEditCode] = useState('19');

  useEffect(() => {
    try {
      window.localStorage.setItem(MAJOR_BANK_STORAGE_KEY, JSON.stringify(bank0099));
    } catch {
      // ignore quota errors
    }
  }, [bank0099]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MAJOR_PAO_STORAGE_KEY, JSON.stringify(paoBank));
    } catch {
      // ignore quota errors
    }
  }, [paoBank]);

  useWakeLock(stage === 'encoding' || flashPhase === 'timing');

  useEffect(() => {
    if (stage !== 'encoding') return;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - startTimeRef.current);
    }, 100);
    return () => window.clearInterval(id);
  }, [stage]);

  useEffect(() => {
    if (flashPhase !== 'timing') return;
    const id = window.setInterval(() => {
      setFlashMs(Date.now() - flashStartRef.current);
    }, 50);
    return () => window.clearInterval(id);
  }, [flashPhase]);

  const pairs = [targetNum.slice(0, 2), targetNum.slice(2, 4), targetNum.slice(4, 6)];

  const start6DigitSprint = () => {
    setTargetNum(random6Digits());
    setImg1('');
    setImg2('');
    setImg3('');
    setSasebScene('');
    setReverseInput('');
    setElapsedMs(0);
    setLogged(false);
    startTimeRef.current = Date.now();
    setStage('encoding');
    if (soundEnabled) playTone(520, 100, 0.05);
  };

  const lockImages = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Date.now() - startTimeRef.current;
    setElapsedMs(total);
    setStage('reverse');
    if (soundEnabled) playTone(640, 110, 0.05);
  };

  const checkReverse = (e: React.FormEvent) => {
    e.preventDefault();
    setStage('result');
    const clean = reverseInput.replace(/\D/g, '');
    const exactMatch = clean === targetNum;
    const under15 = elapsedMs < 15000;
    onLogDrill({
      drillId: 'majorsystem',
      drillName: 'H4.5 · Major System 6-Digit Sprint',
      modality,
      scoreLabel: `${(elapsedMs / 1000).toFixed(1)}s · ${exactMatch ? '100% Reverse Match' : `Got ${clean}`}`,
      numericValue: Number((elapsedMs / 1000).toFixed(1)),
      accuracyPct: exactMatch ? 100 : 0,
      passedGate: exactMatch && under15,
    });
    setLogged(true);
    if (soundEnabled) playTone(exactMatch && under15 ? 740 : 300, 150, 0.06);
  };

  const startFlashPair = () => {
    const nextCode = ALL_TWO_DIGIT_CODES[Math.floor(Math.random() * 100)];
    setFlashPair(nextCode);
    setFlashMs(0);
    setFlashLogged(false);
    flashStartRef.current = Date.now();
    setFlashPhase('timing');
    if (soundEnabled) playTone(560, 80, 0.04);
  };

  const stopFlashPair = () => {
    const ms = Date.now() - flashStartRef.current;
    setFlashMs(ms);
    setFlashPhase('revealed');
    const passedSubSec = ms < 1000;
    onLogDrill({
      drillId: 'majorsystem-stage2',
      drillName: 'H4.5 Stage 2 · 00–99 Instant Pair (<1s)',
      modality,
      scoreLabel: `${flashPair} (${bank0099[flashPair]}) · ${(ms / 1000).toFixed(2)}s`,
      numericValue: Number((ms / 1000).toFixed(2)),
      accuracyPct: passedSubSec ? 100 : 75,
      passedGate: passedSubSec,
    });
    setFlashLogged(true);
    if (soundEnabled) playTone(passedSubSec ? 760 : 420, 120, 0.05);
  };

  const cleanReverse = reverseInput.replace(/\D/g, '');
  const reverseMatched = cleanReverse === targetNum;
  const elapsedSec = (elapsedMs / 1000).toFixed(1);

  const filteredBankCodes = useMemo(() => {
    const q = bankFilter.trim().toLowerCase();
    return ALL_TWO_DIGIT_CODES.filter((code) => {
      if (decadeFilter !== 'ALL' && !code.startsWith(decadeFilter)) return false;
      if (!q) return true;
      const noun = (bank0099[code] || '').toLowerCase();
      return code.includes(q) || noun.includes(q);
    });
  }, [bank0099, bankFilter, decadeFilter]);

  const paoClean = pao6Input.replace(/\D/g, '').padEnd(6, '0').slice(0, 6);
  const paoTriplet = [paoClean.slice(0, 2), paoClean.slice(2, 4), paoClean.slice(4, 6)];
  const getPaoSlot = (code: string): MajorPaoEntry =>
    paoBank[code] || {
      person: `Person #${code} (${bank0099[code] || 'Noun'} Keeper)`,
      action: `Smashing / Launching #${code}`,
      object: bank0099[code] || `Object #${code}`,
    };

  const p1 = getPaoSlot(paoTriplet[0]);
  const p2 = getPaoSlot(paoTriplet[1]);
  const p3 = getPaoSlot(paoTriplet[2]);
  const editPaoCurrent = paoBank[paoEditCode] || { person: '', action: '', object: bank0099[paoEditCode] || '' };

  return (
    <div className="rounded-lg border border-violet-500/35 bg-[var(--bg-surface)] p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2 text-xs text-violet-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-mono-tabular font-semibold">H4.5</span>
            <span className="text-slate-600">·</span>
            <span>High Value</span>
            <span className="text-slate-600">·</span>
            <span className="text-slate-400">Stage 1 (&lt;15s) · Stage 2 (&lt;1s 00–99 + PAO)</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-slate-50">
            The Major System (0–9 · Stage 2 00–99 Bank &amp; Optional PAO)
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            <DeepDiveText text="Stage 1 converts digits into nouns (<15s). Stage 2 locks a permanent 00–99 image bank (<1s recognition) plus optional PAO Turbo Mode (6 digits per 1 palace spot)." />
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DeepDiveButton id="drill-majorsystem" compact label="Why it works" />
          {majorTab === 'stage1' && (
            <button
              type="button"
              onClick={() => setShowCodeTable((o) => !o)}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-slate-300 hover:border-violet-400"
            >
              {showCodeTable ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showCodeTable ? 'Hide 0–9 Code' : 'Show 0–9 Code'}
            </button>
          )}
        </div>
      </div>

      {/* Stage 1 vs Stage 2 00-99 Bank vs Optional PAO Turbo Mode */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setMajorTab('stage1')}
          className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            majorTab === 'stage1'
              ? 'border-violet-400 bg-violet-500/20 text-violet-100'
              : 'border-slate-800 bg-[var(--bg-canvas)] text-slate-400 hover:text-slate-200'
          }`}
        >
          Stage 1 · 0–9 Converter (&lt;15s)
        </button>
        <button
          type="button"
          onClick={() => setMajorTab('stage2')}
          className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            majorTab === 'stage2'
              ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
              : 'border-slate-800 bg-[var(--bg-canvas)] text-slate-400 hover:text-slate-200'
          }`}
        >
          Stage 2 · Pre-Locked 00–99 Bank (&lt;1s)
        </button>
        <button
          type="button"
          onClick={() => setMajorTab('pao')}
          className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
            majorTab === 'pao'
              ? 'border-amber-400 bg-amber-500/20 text-amber-100'
              : 'border-slate-800 bg-[var(--bg-canvas)] text-slate-400 hover:text-slate-200'
          }`}
        >
          Optional PAO Turbo (6 Digits / 1 Spot)
        </button>
      </div>

      {majorTab === 'stage1' && (
        <>
          {showCodeTable && (
            <div className="space-y-2">
              <div className="overflow-x-auto rounded-md border border-slate-800 bg-[var(--bg-canvas)]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-3 py-2">Digit</th>
                      <th className="px-3 py-2">Consonant Sound(s)</th>
                      <th className="px-3 py-2">Memory Hook</th>
                      <th className="px-3 py-2">Sample Nouns</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {MAJOR_SYSTEM_TABLE.map((row) => (
                      <tr key={row.digit}>
                        <td className="px-3 py-1.5 font-mono-tabular font-bold text-violet-300">{row.digit}</td>
                        <td className="px-3 py-1.5 font-mono-tabular text-slate-100">{row.consonants}</td>
                        <td className="px-3 py-1.5 text-slate-300">{row.memoryHook}</td>
                        <td className="px-3 py-1.5 text-slate-400">{row.sampleWords}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-400">
                Free fillers with zero numeric value: vowels <span className="font-mono-tabular text-slate-200">a, e, i, o, u</span> and <span className="font-mono-tabular text-slate-200">w, h, y</span>.
              </p>
            </div>
          )}

          {/* Custom Quick Number -> Consonant Decoder */}
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2.5 text-xs">
            <span className="text-slate-400 font-medium">Instant Pair Helper:</span>
            <input
              type="text"
              value={customPairInput}
              onChange={(e) => setCustomPairInput(e.target.value.replace(/\D/g, '').slice(0, 8))}
              placeholder="Type digits (e.g., 1492)"
              className="w-28 rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tabular text-slate-100 focus:border-violet-400 focus:outline-none"
            />
            <span className="text-violet-200 font-mono-tabular">
              {(customPairInput.match(/.{1,2}/g) || []).map((pair) => {
                const c = pair
                  .split('')
                  .map((d) => DIGIT_CONSONANTS[d] || d)
                  .join(' + ');
                return `${pair} → (${c})`;
              }).join('   ·   ') || 'Enter digits'}
            </span>
          </div>

          {/* Timed 6-Digit Sprint */}
          <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-3">
            {stage === 'ready' && (
              <div className="text-center space-y-3 py-2">
                <p className="text-xs text-slate-300">
                  Goal: Convert 6 random digits into 3 concrete nouns + 1 SASEB scene in <span className="text-emerald-300 font-semibold">&lt;15 seconds</span>, then pass blind reverse-decoding.
                </p>
                <button
                  type="button"
                  onClick={start6DigitSprint}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-violet-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-violet-400"
                >
                  <Play className="h-3.5 w-3.5" />
                  Start Timed 6-Digit Sprint
                </button>
              </div>
            )}

            {stage === 'encoding' && (
              <form onSubmit={lockImages} className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-mono-tabular text-2xl sm:text-3xl font-bold tracking-widest text-violet-200">
                    {pairs.join(' · ')}
                  </div>
                  <div className={`font-mono-tabular text-lg font-semibold ${elapsedMs < 15000 ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {elapsedSec}s
                  </div>
                </div>
                <div className="grid gap-2 sm:grid-cols-3 text-xs">
                  <input
                    type="text"
                    value={img1}
                    onChange={(e) => setImg1(e.target.value)}
                    placeholder={`Noun for ${pairs[0]} (e.g. TiRe)`}
                    className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={img2}
                    onChange={(e) => setImg2(e.target.value)}
                    placeholder={`Noun for ${pairs[1]}`}
                    className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={img3}
                    onChange={(e) => setImg3(e.target.value)}
                    placeholder={`Noun for ${pairs[2]}`}
                    className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  value={sasebScene}
                  onChange={(e) => setSasebScene(e.target.value)}
                  placeholder="Optional SASEB fusion smashing all 3 onto Palace 3..."
                  className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100 focus:border-violet-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  Stop Clock &amp; Run Reverse Check
                </button>
              </form>
            )}

            {stage === 'reverse' && (
              <form onSubmit={checkReverse} className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sky-300">Step 4 · Blind Reverse Check</span>
                  <span className="font-mono-tabular text-slate-300">Encode Time: {elapsedSec}s</span>
                </div>
                <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 text-slate-200">
                  Walk your image: <strong className="text-violet-300">{img1 || '(Pair 1)'}</strong> → <strong className="text-violet-300">{img2 || '(Pair 2)'}</strong> → <strong className="text-violet-300">{img3 || '(Pair 3)'}</strong>
                  {sasebScene ? ` (${sasebScene})` : ''}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={reverseInput}
                    onChange={(e) => setReverseInput(e.target.value)}
                    placeholder="Decode back to exact 6 digits..."
                    className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 font-mono-tabular text-sm text-slate-100 focus:border-violet-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-md bg-violet-500 px-4 py-2 font-semibold text-slate-950 hover:bg-violet-400"
                  >
                    Verify Digits
                  </button>
                </div>
              </form>
            )}

            {stage === 'result' && (
              <div className="space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`font-semibold ${reverseMatched && elapsedMs < 15000 ? 'text-emerald-300' : 'text-amber-300'}`}>
                    {reverseMatched && elapsedMs < 15000
                      ? `🟢 GREEN Gate Passed in ${elapsedSec}s!`
                      : reverseMatched
                      ? `🟡 100% Reverse Match in ${elapsedSec}s (Push under 15.0s)`
                      : `🔴 Target was ${targetNum} · Decoded ${cleanReverse || '(blank)'}`}
                  </span>
                  {logged && <span className="text-emerald-400">Logged ✓</span>}
                </div>
                <button
                  type="button"
                  onClick={start6DigitSprint}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-violet-500/40 bg-violet-500/15 px-3.5 py-1.5 font-semibold text-violet-200 hover:bg-violet-500/25"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Next 6-Digit Number
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {majorTab === 'stage2' && (
        <div className="space-y-4 text-xs">
          <div className="rounded-lg border border-emerald-500/35 bg-[var(--bg-canvas)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-emerald-300">
                  Stage 2 Speed Upgrade · Pre-Locked 00–99 Bank (&lt;1 Second Gate)
                </div>
                <p className="text-slate-300 mt-0.5 leading-relaxed">
                  Instead of translating consonants live (14 → T/R → tire), lock ONE permanent, unchangeable concrete noun per 2-digit pair (<span className="font-mono-tabular text-slate-100">00=Sauce, 01=Suit, 42=Rain</span>). Drill until recognition fires in <strong className="text-emerald-300">&lt;1 second per pair</strong>.
                </p>
              </div>
              <button
                type="button"
                onClick={startFlashPair}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-emerald-500 px-4 py-1.5 font-semibold text-slate-950 hover:bg-emerald-400 whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" />
                {flashPhase === 'idle' ? 'Start <1s Flash Pair' : 'Next Random Pair'}
              </button>
            </div>

            {flashPhase !== 'idle' && (
              <div className="rounded-md border border-slate-800 bg-[var(--bg-surface)] p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="font-mono-tabular text-4xl font-bold text-emerald-300 tracking-wider">
                    {flashPair}
                  </div>
                  {flashPhase === 'timing' ? (
                    <span className={`font-mono-tabular text-lg font-semibold ${flashMs < 1000 ? 'text-emerald-300' : 'text-amber-300'}`}>
                      {(flashMs / 1000).toFixed(2)}s
                    </span>
                  ) : (
                    <div>
                      <div className="text-base font-semibold text-slate-100">
                        {bank0099[flashPair]}
                      </div>
                      <div className={`text-[11px] font-mono-tabular ${flashMs < 1000 ? 'text-emerald-300' : 'text-amber-300'}`}>
                        {flashMs < 1000
                          ? `🟢 Instant Gate Passed (${(flashMs / 1000).toFixed(2)}s < 1.00s)`
                          : `🟡 ${(flashMs / 1000).toFixed(2)}s — Drill until <1.00s instant flash`}
                        {flashLogged ? ' · Logged ✓' : ''}
                      </div>
                    </div>
                  )}
                </div>
                {flashPhase === 'timing' && (
                  <button
                    type="button"
                    onClick={stopFlashPair}
                    className="min-h-[42px] rounded-md bg-violet-500 px-4 py-2 font-semibold text-slate-950 hover:bg-violet-400"
                  >
                    Image Locked! Reveal Noun
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Search & Customize 00-99 Bank */}
          <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-slate-200">
                Your Permanent 00–99 Noun Dictionary (Click Any Box to Customize)
              </div>
              <button
                type="button"
                onClick={() => setBank0099({ ...MAJOR_SYSTEM_00_99_BANK })}
                className="text-[11px] text-slate-400 hover:text-slate-200 underline"
              >
                Reset 00–99 Defaults
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={bankFilter}
                onChange={(e) => setBankFilter(e.target.value)}
                placeholder="Search number or noun (e.g., 42 or Rain)..."
                className="flex-1 min-w-[180px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
              />
              <select
                value={decadeFilter}
                onChange={(e) => setDecadeFilter(e.target.value)}
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="ALL">All 00–99</option>
                {['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                  <option key={d} value={d}>
                    {d}0–{d}9
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-1.5 grid-cols-2 sm:grid-cols-5 max-h-64 overflow-y-auto pr-1">
              {filteredBankCodes.map((code) => (
                <div
                  key={code}
                  className="flex items-center gap-1.5 rounded border border-slate-800 bg-[var(--bg-surface)] px-2 py-1"
                >
                  <span className="font-mono-tabular font-bold text-violet-300 shrink-0">{code}</span>
                  <input
                    type="text"
                    value={bank0099[code] || ''}
                    onChange={(e) =>
                      setBank0099((prev) => ({
                        ...prev,
                        [code]: e.target.value,
                      }))
                    }
                    aria-label={`Major system noun for ${code}`}
                    className="w-full min-w-0 bg-transparent text-xs text-slate-100 focus:outline-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {majorTab === 'pao' && (
        <div className="space-y-4 text-xs">
          <div className="rounded-lg border border-amber-500/35 bg-[var(--bg-canvas)] p-4 space-y-2.5">
            <div className="font-semibold text-amber-300">
              Optional PAO Turbo Mode (6 Digits Compressed Into 1 Palace Spot)
            </div>
            <p className="text-slate-300 leading-relaxed">
              Strictly optional for extreme numeric density (phone numbers, historical timelines, IDs, formula constants, card decks). Assign each <span className="font-mono-tabular text-slate-100">00–99</span> pair a fixed <strong className="text-slate-100">Person (P)</strong>, <strong className="text-slate-100">Action (A)</strong>, and <strong className="text-slate-100">Object (O)</strong>, then fuse <span className="text-amber-200 font-semibold">Person (#1) + Action (#2) + Object (#3)</span> into one vivid SASEB scene at a single locus.
            </p>
          </div>

          {/* 6-Digit PAO Scene Generator */}
          <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-200">6-Digit PAO Scene Fusion:</span>
                <input
                  type="text"
                  value={pao6Input}
                  onChange={(e) => setPao6Input(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="194288"
                  className="w-28 rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tabular text-sm font-bold text-amber-200 focus:border-amber-400 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setPao6Input(random6Digits())}
                className="inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/15 px-3 py-1 font-semibold text-amber-200 hover:bg-amber-500/25"
              >
                <Shuffle className="h-3.5 w-3.5" />
                Random 6 Digits
              </button>
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3">
                <div className="text-[11px] font-mono-tabular text-violet-300">
                  Pair #1 ({paoTriplet[0]}) · PERSON
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-0.5">{p1.person}</div>
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3">
                <div className="text-[11px] font-mono-tabular text-sky-300">
                  Pair #2 ({paoTriplet[1]}) · ACTION
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-0.5">{p2.action}</div>
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3">
                <div className="text-[11px] font-mono-tabular text-emerald-300">
                  Pair #3 ({paoTriplet[2]}) · OBJECT
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-0.5">{p3.object}</div>
              </div>
            </div>

            <div className="rounded border border-amber-500/30 bg-amber-950/20 p-3 text-slate-200 leading-relaxed">
              <span className="font-semibold text-amber-300">1-Spot SASEB Fusion ({paoTriplet.join('-')}): </span>
              Picture <strong className="text-slate-50">{p1.person}</strong> vividly{' '}
              <strong className="text-sky-200">{p2.action.toLowerCase()}</strong> a giant{' '}
              <strong className="text-emerald-200">{p3.object}</strong> right onto one palace spot (6 digits in 1 locus).
            </div>
          </div>

          {/* Lock / Edit Custom P-A-O for Any 00-99 Pair */}
          <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-slate-200">
                Customize Your P-A-O Triplet (Persisted Locally)
              </span>
              <select
                value={paoEditCode}
                onChange={(e) => setPaoEditCode(e.target.value)}
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1 font-mono-tabular text-xs text-amber-200"
              >
                {ALL_TWO_DIGIT_CODES.map((c) => (
                  <option key={c} value={c}>
                    {c} ({bank0099[c]}) {paoBank[c] ? '★' : ''}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <input
                type="text"
                value={editPaoCurrent.person}
                onChange={(e) =>
                  setPaoBank((prev) => ({
                    ...prev,
                    [paoEditCode]: { ...editPaoCurrent, person: e.target.value },
                  }))
                }
                placeholder={`Person for ${paoEditCode}...`}
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
              />
              <input
                type="text"
                value={editPaoCurrent.action}
                onChange={(e) =>
                  setPaoBank((prev) => ({
                    ...prev,
                    [paoEditCode]: { ...editPaoCurrent, action: e.target.value },
                  }))
                }
                placeholder={`Action for ${paoEditCode}...`}
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
              />
              <input
                type="text"
                value={editPaoCurrent.object}
                onChange={(e) =>
                  setPaoBank((prev) => ({
                    ...prev,
                    [paoEditCode]: { ...editPaoCurrent, object: e.target.value },
                  }))
                }
                placeholder={`Object for ${paoEditCode}...`}
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ========================================================================== */
/* 6. APPENDIX A — SPECIALIZED & ACADEMIC TOOLKIT + PLUG-IN SCHEDULE          */
/* ========================================================================== */
export const AcademicToolkitPanel: React.FC<{
  academicMode: boolean;
  onToggleAcademicMode: () => void;
  cornellNotes?: CornellNoteEntry[];
  onAddCornellNote?: (entry: Omit<CornellNoteEntry, 'id' | 'createdAt'>) => void;
  onDeleteCornellNote?: (id: string) => void;
  onAddFlashcard?: (card: { frontQuestion: string; backAnswer: string; visualCue?: string; boxDay?: SpacedBoxDay }) => void;
}> = ({
  academicMode,
  onToggleAcademicMode,
  cornellNotes = [],
  onAddCornellNote,
  onDeleteCornellNote,
  onAddFlashcard,
}) => {
  const [selectedToolId, setSelectedToolId] = useState<string>('cornell');
  // Cornell state
  const [cTopic, setCTopic] = useState('');
  const [cCues, setCCues] = useState('');
  const [cNotes, setCNotes] = useState('');
  const [cSummary, setCSummary] = useState('');
  const [sentCardToast, setSentCardToast] = useState(false);

  // Story Link state
  const [chainItems, setChainItems] = useState('apple, banana, carrot, dog');
  // Keyword Method state
  const [kwForeign, setKwForeign] = useState('gato (Spanish = cat)');
  const [kwSound, setKwSound] = useState('gateau cake');
  const [kwBind, setKwBind] = useState('Giant striped cat devouring an exploding chocolate gateau cake on Bedroom Dresser.');
  // Binary state
  const [binaryInput, setBinaryInput] = useState('010 101 111');
  // Pegs state
  const [pegSlots, setPegSlots] = useState<Record<number, string>>({});
  // Formula & Equation Symbol Lexicon custom images
  const [symbolImages, setSymbolImages] = useState<Record<string, string>>(() => {
    const defaults: Record<string, string> = {};
    FORMULA_SYMBOL_LEXICON.forEach((s) => {
      defaults[s.symbol] = s.defaultImage;
    });
    try {
      const raw = window.localStorage.getItem('msb_v17_symbol_lexicon_v1');
      if (raw) {
        return { ...defaults, ...(JSON.parse(raw) as Record<string, string>) };
      }
    } catch {
      // ignore malformed storage
    }
    return defaults;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('msb_v17_symbol_lexicon_v1', JSON.stringify(symbolImages));
    } catch {
      // ignore quota errors
    }
  }, [symbolImages]);

  const decodedBinary = useMemo(() => {
    const groups = binaryInput
      .trim()
      .split(/\s+/)
      .filter((g) => /^[01]{1,4}$/.test(g));
    return groups.map((g) => ({
      bits: g,
      dec: parseInt(g, 2),
    }));
  }, [binaryInput]);

  const handleSaveCornell = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cTopic.trim() || !cNotes.trim()) return;
    onAddCornellNote?.({
      topic: cTopic.trim(),
      cueQuestions: cCues.trim(),
      notesBody: cNotes.trim(),
      summarySentence: cSummary.trim(),
    });
    setCTopic('');
    setCCues('');
    setCNotes('');
    setCSummary('');
  };

  const handlePushCueToFlashcard = () => {
    if (!cCues.trim() || !cSummary.trim() || !onAddFlashcard) return;
    onAddFlashcard({
      frontQuestion: cCues.split('\n')[0].trim() || cTopic.trim(),
      backAnswer: cSummary.trim(),
      visualCue: `Cornell · ${cTopic.trim()}`,
      boxDay: 1,
    });
    setSentCardToast(true);
    window.setTimeout(() => setSentCardToast(false), 2000);
  };

  const { isFoolMode } = useReadingTone();

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-violet-500/40 bg-[var(--bg-surface)] p-5 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-violet-300">
              <GraduationCap className="h-4 w-4" />
              <span className="font-semibold">Appendix A · System Rule 2 Optional Plug-In</span>
              <span className="text-slate-600">·</span>
              <span className="text-slate-400">Academic Mode: {academicMode ? 'On' : 'Off'}</span>
            </div>
            <h3 className="mt-1 text-xl font-semibold text-slate-50">
              Specialized &amp; Academic Encoding Toolkit (9 Plug-In Tools)
            </h3>
            <p className="mt-1 text-xs text-slate-300 leading-relaxed max-w-3xl">
              These tools live in Appendix A so the 42-month Core COS remains lean and universal. Plug them in only when a specific academic, technical, STEM, or language goal demands them.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <DeepDiveButton id="drill-academic" compact label="Why Rule 2 keeps Core lean" />
            <button
              type="button"
              onClick={onToggleAcademicMode}
              className={`min-h-[40px] rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                academicMode
                  ? 'border-violet-400 bg-violet-500/20 text-violet-100'
                  : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-300 hover:border-violet-400'
              }`}
            >
              {academicMode ? '🎓 Academic Mode: ON' : 'Enable Academic Mode'}
            </button>
          </div>
        </div>

        {/* Interactive Selector across 9 Appendix A tools */}
        <div className="flex overflow-x-auto sm:flex-wrap gap-1.5 pt-2 border-t border-slate-800">
          {APPENDIX_A_TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => setSelectedToolId(tool.id)}
              className={`min-h-[40px] sm:min-h-[34px] rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedToolId === tool.id
                  ? 'border-violet-400 bg-violet-500/20 text-violet-100 font-semibold'
                  : 'border-slate-800 bg-[var(--bg-canvas)] text-slate-300 hover:border-slate-600'
              }`}
            >
              {tool.number}. {tool.title}
            </button>
          ))}
        </div>

        {/* Active Tool Workspace */}
        <div className="rounded-lg border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-3 text-xs">
          {(() => {
            const tool = APPENDIX_A_TOOLS.find((t) => t.id === selectedToolId) || APPENDIX_A_TOOLS[0];
            const whyItWorksByToolId: Record<string, string> = {
              cornell:
                'Splitting a page separates passive capture (right) from active recall triggers (left cue questions) and gist compression (bottom)—forcing hippocampal pattern completion every time you cover the right column.',
              elaborative:
                'Asking "why is this true?" and linking to owned anchors turns flat isolated facts into causal, multi-branch associative circuits inside semantic neocortex.',
              'story-link':
                'Chaining items through absurd kinetic collisions turns arbitrary order into cause-and-effect motion so each image automatically cues the next without using up palace loci.',
              keyword:
                'Foreign words sound like meaningless static; a native sound-alike keyword bridges auditory cortex straight to Fusiform + SASEB visual scenes in Palace 2.',
              'number-pegs':
                'Permanent 1–10 rhyme hooks give short throwaway lists instant spatial-phonetic handles so they never pollute your permanent 15-Spot Bathroom Palace.',
              'binary-systems':
                'Grouping raw 0/1 bits into 3-bit octal digits (0–7) compresses unreadable strings by 3× so Major System consonants and Palace 3 locations hold exact code blocks.',
              'memory-town':
                'Separating nouns, verbs, adjectives, and theorems into distinct city neighborhoods prevents semantic interference when storing 500–1,000+ interconnected facts.',
              'auditory-musical':
                'Steady musical rhythm locks temporal lobe timing and syllable stress, catching dropped words whenever abstract formulas resist pure visual SASEB scenes.',
              'symbol-lexicon':
                'Math and physics notation looks nearly identical on paper, causing sign flips and operator swaps. Locking one permanent physical prop per operator/Greek letter plus ceiling-vs-floor vertical placement turns dense equations into unambiguous 3D sculptures inside Palace 3.',
            };
            const whyLine = whyItWorksByToolId[tool.id];
            return (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                  <div>
                    <div className="text-sm font-semibold text-violet-200">
                      {tool.number}. {tool.title} {tool.subtitle ? `(${tool.subtitle})` : ''}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Best For: <span className="text-slate-200">{tool.bestFor}</span>
                      {tool.palaceLink && (
                        <>
                          <span className="mx-1.5 text-slate-600">·</span>
                          <span className="text-emerald-300">{tool.palaceLink}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                {isFoolMode && FOOL_APPENDIX_A_GUIDES[tool.id] ? (
                  <div className="space-y-2">
                    <FoolWhyAndReuseStrip
                      whyHeadache={FOOL_APPENDIX_A_GUIDES[tool.id].whyHeadache}
                      reusesWin={FOOL_APPENDIX_A_GUIDES[tool.id].reusesWin}
                      compact
                    />
                    <p className="text-slate-300 leading-relaxed">{tool.cosIntegration}</p>
                    {whyLine && (
                      <ScienceNotesDrawer
                        key={`appA-sci-${tool.id}`}
                        leadIn="The brain wiring behind this academic tool."
                        defaultOpen={false}
                      >
                        <p className="text-slate-300 leading-relaxed">{whyLine}</p>
                      </ScienceNotesDrawer>
                    )}
                  </div>
                ) : (
                  <>
                    <p className="text-slate-300 leading-relaxed">{tool.cosIntegration}</p>
                    {whyLine && (
                      <p className="border-l-2 border-violet-400/60 bg-violet-950/15 pl-3 pr-2 py-1.5 rounded-r text-slate-200 leading-relaxed">
                        <span className="font-semibold text-violet-300">Why it works: </span>
                        {whyLine}
                      </p>
                    )}
                  </>
                )}
              </>
            );
          })()}

          {selectedToolId === 'cornell' && (
            <form onSubmit={handleSaveCornell} className="space-y-2.5 pt-2 border-t border-slate-800">
              <input
                type="text"
                value={cTopic}
                onChange={(e) => setCTopic(e.target.value)}
                placeholder="Lecture / Chapter Topic..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
              />
              <div className="grid gap-2.5 md:grid-cols-12">
                <textarea
                  rows={4}
                  value={cCues}
                  onChange={(e) => setCCues(e.target.value)}
                  placeholder="Left Margin (2.5 in): Cues & H3.1 Recall Questions..."
                  className="md:col-span-4 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
                />
                <textarea
                  rows={4}
                  value={cNotes}
                  onChange={(e) => setCNotes(e.target.value)}
                  placeholder="Right Area: Concise lecture / H6.3 listening notes..."
                  className="md:col-span-8 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
                />
              </div>
              <input
                type="text"
                value={cSummary}
                onChange={(e) => setCSummary(e.target.value)}
                placeholder="Bottom Zone: 1-sentence core takeaway summary..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100 focus:border-violet-400 focus:outline-none"
              />
              <div className="flex flex-wrap items-center gap-2">
                {onAddCornellNote && (
                  <button
                    type="submit"
                    className="min-h-[40px] rounded bg-violet-500 px-4 py-1.5 font-semibold text-slate-950 hover:bg-violet-400"
                  >
                    Save Cornell Sheet
                  </button>
                )}
                {onAddFlashcard && (
                  <button
                    type="button"
                    onClick={handlePushCueToFlashcard}
                    className="min-h-[40px] rounded border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 font-semibold text-sky-200 hover:bg-sky-500/25"
                  >
                    {sentCardToast ? 'Sent to H3.5 Deck ✓' : 'Convert Cue → H3.5 Flashcard'}
                  </button>
                )}
              </div>

              {cornellNotes.length > 0 && (
                <div className="divide-y divide-slate-800 rounded border border-slate-800 bg-[var(--bg-surface)] mt-2">
                  {cornellNotes.slice(0, 5).map((cn) => (
                    <div key={cn.id} className="flex items-start justify-between gap-2 p-2.5">
                      <div className="space-y-0.5">
                        <div className="font-semibold text-violet-200">{cn.topic}</div>
                        <div className="text-[11px] text-slate-400">
                          Summary: {cn.summarySentence || cn.notesBody.slice(0, 90)}
                        </div>
                      </div>
                      {onDeleteCornellNote && (
                        <button
                          type="button"
                          onClick={() => onDeleteCornellNote(cn.id)}
                          aria-label="Delete Cornell note"
                          className="text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </form>
          )}

          {selectedToolId === 'elaborative' && (
            <div className="grid gap-2.5 sm:grid-cols-2 pt-2 border-t border-slate-800">
              <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 space-y-1">
                <div className="font-semibold text-sky-300">Mandatory Question 1</div>
                <p className="text-slate-200">&ldquo;Why is this mechanism true (instead of working some other way)?&rdquo;</p>
              </div>
              <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 space-y-1">
                <div className="font-semibold text-emerald-300">Mandatory Question 2</div>
                <p className="text-slate-200">&ldquo;How does this link directly to an anchor or mental model I already own?&rdquo;</p>
              </div>
            </div>
          )}

          {selectedToolId === 'story-link' && (
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="block space-y-1">
                <span className="text-slate-400">Comma-separated sequential list to chain:</span>
                <input
                  type="text"
                  value={chainItems}
                  onChange={(e) => setChainItems(e.target.value)}
                  className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
                />
              </label>
              <div className="flex flex-wrap items-center gap-1.5 text-emerald-300 font-medium">
                {chainItems
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
                  .map((word, idx, arr) => (
                    <React.Fragment key={`${word}-${idx}`}>
                      <span className="rounded border border-slate-700 bg-[var(--bg-surface)] px-2 py-1 text-slate-100">
                        {word}
                      </span>
                      {idx < arr.length - 1 && <span className="text-amber-300">💥 →</span>}
                    </React.Fragment>
                  ))}
              </div>
            </div>
          )}

          {selectedToolId === 'keyword' && (
            <div className="grid gap-2.5 sm:grid-cols-3 pt-2 border-t border-slate-800">
              <input
                type="text"
                value={kwForeign}
                onChange={(e) => setKwForeign(e.target.value)}
                placeholder="Foreign word + meaning"
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
              />
              <input
                type="text"
                value={kwSound}
                onChange={(e) => setKwSound(e.target.value)}
                placeholder="Native sound-alike hook"
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
              />
              <input
                type="text"
                value={kwBind}
                onChange={(e) => setKwBind(e.target.value)}
                placeholder="Palace 2 Bedroom SASEB scene"
                className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-slate-100"
              />
            </div>
          )}

          {selectedToolId === 'number-pegs' && (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5 pt-2 border-t border-slate-800">
              {NUMBER_PEGS_1_TO_10.map((p) => (
                <div key={p.num} className="rounded border border-slate-800 bg-[var(--bg-surface)] p-2 space-y-1">
                  <div className="font-mono-tabular font-semibold text-violet-300">
                    {p.num} = {p.peg}
                  </div>
                  <div className="text-[11px] text-slate-400">{p.cue}</div>
                  <input
                    type="text"
                    value={pegSlots[p.num] || ''}
                    onChange={(e) => setPegSlots((s) => ({ ...s, [p.num]: e.target.value }))}
                    placeholder={`Item #${p.num}...`}
                    className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1 text-[11px] text-slate-100"
                  />
                </div>
              ))}
            </div>
          )}

          {selectedToolId === 'binary-systems' && (
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={binaryInput}
                  onChange={(e) => setBinaryInput(e.target.value)}
                  placeholder="Enter 3-bit groups (e.g., 010 101 111)"
                  className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 font-mono-tabular text-slate-100"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {decodedBinary.map((item, idx) => (
                  <div key={idx} className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 font-mono-tabular">
                    <span className="text-slate-400">{item.bits}</span> →{' '}
                    <span className="font-bold text-emerald-300">
                      {item.dec} ({DIGIT_CONSONANTS[String(item.dec)] || 'pair'})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedToolId === 'memory-town' && (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 pt-2 border-t border-slate-800">
              {[
                { loc: 'Supermarket', role: 'Nouns & Concrete Objects' },
                { loc: 'Park / Stadium', role: 'Verbs & Kinetic Actions' },
                { loc: 'Shopping Mall', role: 'Adjectives & Modifiers' },
                { loc: 'School / Lab', role: 'Theorems, Proofs & Rules' },
              ].map((d) => (
                <div key={d.loc} className="rounded border border-slate-800 bg-[var(--bg-surface)] p-2.5">
                  <div className="font-semibold text-emerald-300">{d.loc}</div>
                  <div className="text-[11px] text-slate-400">{d.role}</div>
                </div>
              ))}
            </div>
          )}

          {selectedToolId === 'auditory-musical' && (
            <div className="rounded border border-slate-800 bg-[var(--bg-surface)] p-3 text-slate-300 leading-relaxed">
              Pair stubborn verbatim equations, constitutional clauses, or multi-part lists onto a steady 4-beat cadence or familiar nursery melody alongside your <span className="text-sky-300 font-semibold">Inner Symphony</span> channel so rhythm prevents dropped syllables.
            </div>
          )}

          {selectedToolId === 'symbol-lexicon' && (
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="rounded border border-sky-500/35 bg-sky-950/20 p-3 space-y-1">
                <div className="font-semibold text-sky-300">
                  Spatial Formatting Rule · Fractions &amp; Vertical Placement
                </div>
                <p className="text-slate-200 leading-relaxed">
                  Use vertical positioning (<strong className="text-slate-50">Ceiling vs. Floor</strong>) inside Palace 3 loci to separate fraction numerators (high on the ceiling / top shelf) from denominators (low on the floor / bottom mat) so complex formulas never flip upside down.
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-300 font-semibold">
                  Permanent Visual Dictionary (Edit Any Prop to Lock Your Personal Image)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const reset: Record<string, string> = {};
                    FORMULA_SYMBOL_LEXICON.forEach((s) => {
                      reset[s.symbol] = s.defaultImage;
                    });
                    setSymbolImages(reset);
                  }}
                  className="text-[11px] text-slate-400 hover:text-slate-200 underline"
                >
                  Reset Defaults
                </button>
              </div>

              {(['operator', 'constant'] as const).map((groupKind) => (
                <div key={groupKind} className="space-y-1.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                    {groupKind === 'operator' ? 'Standard Operators (+, −, ×, ÷, =, ≠, √, ∫, ∑)' : 'Constants & Greek Letters (π, e, α, β, θ, λ, Δ)'}
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {FORMULA_SYMBOL_LEXICON.filter((entry) => entry.group === groupKind).map((entry) => (
                      <div
                        key={entry.symbol}
                        className="rounded border border-slate-800 bg-[var(--bg-surface)] p-2.5 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-tabular text-base font-bold text-amber-300">
                            {entry.symbol}
                          </span>
                          <span className="text-[11px] text-slate-400">{entry.name}</span>
                        </div>
                        <input
                          type="text"
                          value={symbolImages[entry.symbol] ?? entry.defaultImage}
                          onChange={(e) =>
                            setSymbolImages((prev) => ({
                              ...prev,
                              [entry.symbol]: e.target.value,
                            }))
                          }
                          aria-label={`Visual image for ${entry.name}`}
                          className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1 text-[11px] text-slate-100 focus:border-violet-400 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Complete 9-Tool Reference Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[var(--bg-canvas)]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-3.5 py-2.5">Tool</th>
                <th className="px-3.5 py-2.5">Best For</th>
                <th className="px-3.5 py-2.5">How It Plugs Straight Into MSB V17</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {APPENDIX_A_TOOLS.map((t) => (
                <tr key={t.id}>
                  <td className="px-3.5 py-2.5 font-semibold text-violet-300 whitespace-nowrap">
                    {t.number}. {t.title}
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-200">{t.bestFor}</td>
                  <td className="px-3.5 py-2.5 text-slate-300 leading-relaxed">{t.cosIntegration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Part 3: Student / Academic Plug-In Schedule */}
      <div className="rounded-lg border border-emerald-500/35 bg-[var(--bg-surface)] p-5 space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Weekly Overlay · Monday–Friday + All Week
          </p>
          <h3 className="font-editorial text-lg font-semibold text-slate-50 mt-0.5">
            Student / Academic Plug-In Schedule
          </h3>
        </div>
        <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[var(--bg-canvas)]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-3.5 py-2.5">Day</th>
                <th className="px-3.5 py-2.5">Core MSB V17 Slot</th>
                <th className="px-3.5 py-2.5">New H-Lab / Academic Plug-In</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {ACADEMIC_PLUGIN_SCHEDULE.map((row) => (
                <tr key={row.day}>
                  <td className="px-3.5 py-2.5 font-semibold text-emerald-300 whitespace-nowrap">
                    {row.day}
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-200">{row.coreSlot}</td>
                  <td className="px-3.5 py-2.5 text-slate-300 leading-relaxed">{row.pluginAddition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
