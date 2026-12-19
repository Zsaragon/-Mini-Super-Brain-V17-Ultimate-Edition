import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Download,
  FileText,
  Lock,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import { EXIT_GATES, MANUAL_CHAPTERS, PHASES } from '../data/manualData';
import { DOMAIN_PALETTES, PHASE_VISUALS, TRAFFIC_BAND_VISUALS } from '../data/visualSemantics';
import type { PacingDirective } from '../store/useCosStore';
import type {
  BossTestEntry,
  CosUserState,
  DailyLogEntry,
  DailySymbol,
  TrafficBand,
  TrainingModality,
  ViewLens,
} from '../types/cos';
import { DeepDiveButton, DeepDiveText } from './DeepDive';
import { OrnateCornerHardware } from './OrnateFrame';
import { FOOL_MODE_CORE, FOOL_SCORECARD_TAB_GUIDES } from '../data/foolModeData';
import {
  FoolWhyAndReuseStrip,
  ThompsonReassuranceBanner,
  useReadingTone,
} from './FoolModeKit';

interface ScorecardAndGatesProps {
  state: CosUserState;
  pacingDirective: PacingDirective;
  lens: ViewLens;
  onAddDailyLog: (entry: Omit<DailyLogEntry, 'id' | 'createdAt'>) => void;
  onDeleteDailyLog: (id: string) => void;
  onAddBossTest: (entry: Omit<BossTestEntry, 'id' | 'createdAt'>) => void;
  onToggleGate: (gateId: string) => void;
  onToggleExplorerMode: () => void;
  onSetActivePhase: (phaseId: string) => void;
  onSetModality: (modality: TrainingModality) => void;
  onDeleteFieldNote: (id: string) => void;
  onExportBackup: () => void;
  onCopyBackup?: () => Promise<{ ok: boolean; message: string }>;
  onImportBackup: (raw: string) => { ok: boolean; message: string };
  onResetAll: () => void;
  defaultTab?: 'scorecard' | 'logbook';
}

export const ScorecardAndGates: React.FC<ScorecardAndGatesProps> = ({
  state,
  pacingDirective,
  lens,
  onAddDailyLog,
  onDeleteDailyLog,
  onAddBossTest,
  onToggleGate,
  onToggleExplorerMode,
  onSetActivePhase,
  onSetModality,
  onDeleteFieldNote,
  onExportBackup,
  onCopyBackup,
  onImportBackup,
  onResetAll,
  defaultTab = 'scorecard',
}) => {
  const [subTab, setSubTab] = useState<'scorecard' | 'gates' | 'logbook'>(
    defaultTab === 'logbook' ? 'logbook' : 'scorecard'
  );

  useEffect(() => {
    setSubTab(defaultTab === 'logbook' ? 'logbook' : 'scorecard');
  }, [defaultTab]);

  // Daily Check form state (includes Rule 3 lifestyle pillars)
  const todayStr = new Date().toISOString().slice(0, 10);
  const [dailyDate, setDailyDate] = useState(todayStr);
  const [dailySymbol, setDailySymbol] = useState<DailySymbol>('full');
  const [dailyPhase, setDailyPhase] = useState(state.profile.activePhaseId);
  const [dailyModality, setDailyModality] = useState<TrainingModality>(state.profile.modality);
  const [dailyMinutes, setDailyMinutes] = useState(30);
  const [sleepHours, setSleepHours] = useState(8.5);
  const [curfewKept, setCurfewKept] = useState(true);
  const [bdnfMovement, setBdnfMovement] = useState(true);
  const [dailyNotes, setDailyNotes] = useState('');

  // Sunday Boss Test form state
  const [bossDate, setBossDate] = useState(todayStr);
  const [bossPhase, setBossPhase] = useState(state.profile.activePhaseId);
  const [bossBand, setBossBand] = useState<TrafficBand>('green');
  const [speedSec, setSpeedSec] = useState('');
  const [speedAcc, setSpeedAcc] = useState('');
  const [chunkScore, setChunkScore] = useState('');
  const [palacePct, setPalacePct] = useState('');
  const [recordingPct, setRecordingPct] = useState('');
  const [chainSec, setChainSec] = useState('');
  const [recallPct, setRecallPct] = useState('');
  const [bossNotes, setBossNotes] = useState('');

  // Gates phase filter
  const [gatePhaseFilter, setGatePhaseFilter] = useState<string>(state.profile.activePhaseId);

  useEffect(() => {
    setDailyPhase(state.profile.activePhaseId);
    setBossPhase(state.profile.activePhaseId);
    setGatePhaseFilter(state.profile.activePhaseId);
  }, [state.profile.activePhaseId]);

  useEffect(() => {
    setDailyModality(state.profile.modality);
  }, [state.profile.modality]);

  // Logbook search + category filter
  const [logSearch, setLogSearch] = useState('');
  const [logKind, setLogKind] = useState<
    | 'all'
    | 'daily'
    | 'boss'
    | 'drills'
    | 'forge'
    | 'decisions'
    | 'study'
    | 'patterns'
    | 'audits'
    | 'notes'
  >('all');

  // Backup / Reset controls
  const [importPaste, setImportPaste] = useState('');
  const [backupNotice, setBackupNotice] = useState<{ ok: boolean; msg: string } | null>(null);
  const [confirmResetStep, setConfirmResetStep] = useState(false);

  // Weekly adherence calculation (last 7 days from dailyLogs)
  const weeklyStats = useMemo(() => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 6);
    const cutoffIso = cutoff.toISOString().slice(0, 10);
    const recent = state.dailyLogs.filter((d) => d.date >= cutoffIso);
    const completed = recent.filter((d) => d.symbol === 'full' || d.symbol === 'mini').length;
    const fullCount = recent.filter((d) => d.symbol === 'full').length;
    const miniCount = recent.filter((d) => d.symbol === 'mini').length;
    const restCount = recent.filter((d) => d.symbol === 'rest').length;
    const avgSleep =
      recent.filter((d) => d.sleepHours !== undefined).length > 0
        ? (
            recent.reduce((sum, d) => sum + (d.sleepHours || 0), 0) /
            recent.filter((d) => d.sleepHours !== undefined).length
          ).toFixed(1)
        : null;

    // 28-day rolling consistency strip (oldest -> today)
    const days28 = Array.from({ length: 28 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (27 - i));
      const iso = d.toISOString().slice(0, 10);
      const log = state.dailyLogs.find((x) => x.date === iso);
      return { iso, log };
    });

    const curfewRate =
      recent.length > 0
        ? Math.round((recent.filter((d) => d.curfewKept).length / recent.length) * 100)
        : null;
    const bdnfRate =
      recent.length > 0
        ? Math.round((recent.filter((d) => d.bdnfMovement).length / recent.length) * 100)
        : null;

    return { completed, fullCount, miniCount, restCount, avgSleep, days28, curfewRate, bdnfRate };
  }, [state.dailyLogs]);

  const totalGatesVerified = Object.keys(state.verifiedGates).length;

  const isPhaseLocked = (phaseId: string) => {
    if (state.profile.explorerMode) return false;
    const orderedIds = PHASES.map((p) => p.id);
    const idx = orderedIds.indexOf(phaseId);
    if (idx <= 0) return false;
    const prevId = orderedIds[idx - 1];
    const prevGates = EXIT_GATES.filter((g) => g.phaseId === prevId);
    return prevGates.some((g) => !state.verifiedGates[g.id]);
  };

  const handleSaveDaily = (e: React.FormEvent) => {
    e.preventDefault();
    onAddDailyLog({
      date: dailyDate,
      symbol: dailySymbol,
      phaseId: dailyPhase,
      modality: dailyModality,
      durationMinutes: dailySymbol === 'rest' ? 0 : Math.max(1, dailyMinutes),
      sleepHours,
      curfewKept,
      bdnfMovement,
      notes: dailyNotes.trim(),
    });
    setDailyNotes('');
  };

  const handleSaveBoss = (e: React.FormEvent) => {
    e.preventDefault();
    onAddBossTest({
      date: bossDate,
      phaseId: bossPhase,
      band: bossBand,
      metrics: {
        speedSeconds: speedSec ? Number(speedSec) : undefined,
        speedAccuracy: speedAcc ? Number(speedAcc) : undefined,
        chunkingScore: chunkScore ? Number(chunkScore) : undefined,
        palaceRecallPct: palacePct ? Number(palacePct) : undefined,
        recordingRecallPct: recordingPct ? Number(recordingPct) : undefined,
        decisionChainSeconds: chainSec ? Number(chainSec) : undefined,
        activeRecallPct: recallPct ? Number(recallPct) : undefined,
        notes: bossNotes.trim() || undefined,
      },
    });
    setSpeedSec('');
    setSpeedAcc('');
    setChunkScore('');
    setPalacePct('');
    setRecordingPct('');
    setChainSec('');
    setRecallPct('');
    setBossNotes('');
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = onImportBackup(text);
      setBackupNotice({ ok: res.ok, msg: res.message });
    };
    reader.readAsText(file);
  };

  const handlePasteImport = () => {
    if (!importPaste.trim()) return;
    const res = onImportBackup(importPaste.trim());
    setBackupNotice({ ok: res.ok, msg: res.message });
    if (res.ok) setImportPaste('');
  };

  const handleCopyBackup = async () => {
    if (!onCopyBackup) return;
    const res = await onCopyBackup();
    setBackupNotice({ ok: res.ok, msg: res.message });
  };

  const handleReadClipboardPaste = async () => {
    try {
      if (navigator.clipboard?.readText) {
        const txt = await navigator.clipboard.readText();
        if (txt) {
          setImportPaste(txt);
          setBackupNotice({ ok: true, msg: 'Pasted JSON from clipboard. Click Restore to apply.' });
          return;
        }
      }
      setBackupNotice({ ok: false, msg: 'Clipboard empty or blocked — long-press the box and tap Paste.' });
    } catch {
      setBackupNotice({ ok: false, msg: 'Clipboard read blocked — paste manually into the text box.' });
    }
  };

  const symbolDisplay = (sym: DailySymbol) => {
    if (sym === 'full') return '⭐ Full Session';
    if (sym === 'mini') return '🔸 Mini Session';
    return '⭕ Rest Day';
  };

  const bandStyle = (band: TrafficBand) => TRAFFIC_BAND_VISUALS[band].boxClass;

  const bandLabel = (band: TrafficBand) => TRAFFIC_BAND_VISUALS[band].label;

  const pacingEmoji =
    pacingDirective.status === 'stretch'
      ? '🟢'
      : pacingDirective.status === 'consolidate'
      ? '🟡'
      : pacingDirective.status === 'recalibrate'
      ? '🔴'
      : '🧭';

  const directiveTone =
    pacingDirective.status === 'stretch'
      ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-200'
      : pacingDirective.status === 'consolidate'
      ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
      : pacingDirective.status === 'recalibrate'
      ? 'border-rose-500/40 bg-rose-950/30 text-rose-200'
      : 'border-slate-700/60 bg-[var(--bg-surface)] text-slate-200';

  const gatesForFilter = EXIT_GATES.filter((g) => g.phaseId === gatePhaseFilter);
  const gatesDoneCount = gatesForFilter.filter((g) => Boolean(state.verifiedGates[g.id])).length;
  const filterPhaseMeta = PHASES.find((p) => p.id === gatePhaseFilter);

  const { isFoolMode } = useReadingTone();
  const normalizedQuery = logSearch.trim().toLowerCase();

  return (
    <div className="space-y-6">
      {isFoolMode && (
        <ThompsonReassuranceBanner
          headline="Just a simple kitchen scale—no scolding, no drama."
          body={FOOL_MODE_CORE.scorecardIntro}
          compact
        />
      )}
      {/* Header + Sub-Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
            Tiny Brain Scorecard · Ch. 2
          </p>
          <h2 className="font-editorial text-2xl font-semibold text-slate-100">
            {isFoolMode
              ? 'Scorecard, Friendly Check-Ins & Field Logbook'
              : 'Scorecard, Exit Gates & Field Logbook'}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Log daily ⭐/🔸/⭕ check-ins, run weekly Sunday Boss Tests, verify all {EXIT_GATES.length}{' '}
            {isFoolMode ? 'check-ins' : 'Exit Gates'}, and back up your COS history.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[var(--border-frame)] bg-[var(--bg-canvas)] p-1">
          {[
            { id: 'scorecard' as const, label: '📊 Scorecard & Boss Test' },
            {
              id: 'gates' as const,
              label: `${isFoolMode ? '🤝 Check-Ins' : '⛩️ Exit Gates'} (${totalGatesVerified}/${EXIT_GATES.length})`,
            },
            { id: 'logbook' as const, label: '📓 Logbook & Backup' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                subTab === tab.id
                  ? 'bg-[var(--accent-active-bg)] text-[var(--accent-active-text)] border border-[var(--border-frame-strong)]'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {isFoolMode && FOOL_SCORECARD_TAB_GUIDES[subTab] && (
        <FoolWhyAndReuseStrip
          whyHeadache={FOOL_SCORECARD_TAB_GUIDES[subTab].whyHeadache}
          reusesWin={FOOL_SCORECARD_TAB_GUIDES[subTab].reusesWin}
          compact
        />
      )}

      {/* Live Automated Pacing Directive Banner */}
      <div className={`relative theme-corner-bevels rounded-lg border p-4 ${directiveTone}`}>
        <OrnateCornerHardware variant="card" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <span aria-hidden="true">{pacingEmoji}</span>
              <span>Automated Pacing Engine</span>
              <span className="text-slate-400">·</span>
              <span>Active Phase: {PHASES.find((p) => p.id === state.profile.activePhaseId)?.numberLabel}</span>
            </div>
            <h3 className="text-base font-semibold text-slate-100">{pacingDirective.headline}</h3>
            <p className="text-sm leading-relaxed opacity-90">
              <DeepDiveText text={pacingDirective.detail} />
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DeepDiveButton id="boss-test" compact label="Why Auto-Pacing works" />
            {pacingDirective.suggestModalitySwitch && (
              <button
                type="button"
                onClick={() =>
                  onSetModality(state.profile.modality === 'embodied' ? 'silent' : 'embodied')
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-600 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400"
              >
                <ArrowRightLeft className="h-3.5 w-3.5 text-sky-400" />
                Switch to {state.profile.modality === 'embodied' ? 'Silent' : 'Embodied'} Modality
              </button>
            )}
            <div className="rounded-md border border-slate-700/70 bg-[var(--bg-canvas)]/70 px-3 py-1.5 text-xs text-slate-300 tabular-nums">
              7-Day Adherence: <span className="font-semibold text-slate-100">{weeklyStats.completed}/5</span>{' '}
              target ({weeklyStats.fullCount} ⭐ · {weeklyStats.miniCount} 🔸 · {weeklyStats.restCount} ⭕
              {weeklyStats.avgSleep ? ` · Avg ${weeklyStats.avgSleep}h sleep` : ''})
            </div>
          </div>
        </div>
      </div>

      {/* SUBTAB 1: SCORECARD & SUNDAY BOSS TEST */}
      {subTab === 'scorecard' && (
        <div key="tab-scorecard" className="space-y-6 animate-cockpit-enter">
          {/* 28-Day Daily Consistency Heat-Grid & Sunday Boss Test SVG Trend */}
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7 theme-framed-card theme-corner-bevels rounded-lg p-4 space-y-3">
              <OrnateCornerHardware variant="card" />
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-sky-300">28-Day Rule 1 Consistency Heat-Grid</span>
                  <span className="text-slate-400 ml-2">· ⭐ Full · 🔸 Mini · ⭕ Rest</span>
                </div>
                <div className="font-mono-tabular text-[11px] text-slate-300">
                  {weeklyStats.curfewRate !== null && `Curfew ${weeklyStats.curfewRate}%`}
                  {weeklyStats.bdnfRate !== null && ` · Move ${weeklyStats.bdnfRate}%`}
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {weeklyStats.days28.map(({ iso, log }) => {
                  const sym = log?.symbol;
                  const cls =
                    sym === 'full'
                      ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200'
                      : sym === 'mini'
                      ? 'border-amber-500/50 bg-amber-500/20 text-amber-200'
                      : sym === 'rest'
                      ? 'border-sky-500/40 bg-sky-500/15 text-sky-200'
                      : 'border-slate-800 bg-[var(--bg-canvas)] text-slate-600';
                  return (
                    <div
                      key={iso}
                      title={log ? `${iso}: ${symbolDisplay(log.symbol)} (${log.durationMinutes}m)` : `${iso}: No log`}
                      className={`rounded border px-1.5 py-1.5 text-center font-mono-tabular text-[11px] ${cls}`}
                    >
                      <div className="text-[11px] opacity-75">{iso.slice(8)}</div>
                      <div className="leading-tight">
                        {sym === 'full' ? '⭐' : sym === 'mini' ? '🔸' : sym === 'rest' ? '⭕' : '·'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 theme-framed-card theme-corner-bevels rounded-lg p-4 space-y-3">
              <OrnateCornerHardware variant="card" />
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-300">Sunday Boss Test Trend (Last 8 Weeks)</span>
                <span className="font-mono-tabular text-[11px] text-slate-400">
                  {state.bossTests.length} logged
                </span>
              </div>
              {state.bossTests.length === 0 ? (
                <div className="flex h-28 items-center justify-center rounded border border-dashed border-slate-800 bg-[var(--bg-canvas)] text-xs text-slate-500">
                  Log Sunday Boss Tests below to plot traffic-light &amp; recall progression.
                </div>
              ) : (
                <svg viewBox="0 0 340 120" className="w-full h-28 rounded border border-slate-800 bg-[var(--bg-canvas)]">
                  <line x1="16" y1="30" x2="324" y2="30" stroke="#1E293B" strokeDasharray="3 3" />
                  <line x1="16" y1="62" x2="324" y2="62" stroke="#1E293B" strokeDasharray="3 3" />
                  <line x1="16" y1="94" x2="324" y2="94" stroke="#1E293B" strokeDasharray="3 3" />
                  {(() => {
                    const recent = [...state.bossTests].slice(0, 8).reverse();
                    const pts = recent.map((b, idx) => {
                      const x = recent.length === 1 ? 170 : 32 + (idx * 276) / (recent.length - 1);
                      const y = b.band === 'green' ? 30 : b.band === 'yellow' ? 62 : 94;
                      return { x, y, b };
                    });
                    return (
                      <>
                        {pts.length > 1 && (
                          <polyline
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="2"
                            points={pts.map((p) => `${p.x},${p.y}`).join(' ')}
                          />
                        )}
                        {pts.map((p, idx) => {
                          const fill =
                            p.b.band === 'green' ? '#10B981' : p.b.band === 'yellow' ? '#F59E0B' : '#F43F5E';
                          return (
                            <g key={p.b.id || idx}>
                              <circle cx={p.x} cy={p.y} r="5.5" fill={fill} stroke="var(--bg-canvas)" strokeWidth="1.5" />
                              <text x={p.x} y={112} textAnchor="middle" fill="#94A3B8" fontSize="8">
                                {p.b.date.slice(5)}
                              </text>
                            </g>
                          );
                        })}
                      </>
                    );
                  })()}
                </svg>
              )}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
          {/* Daily Session Check-In */}
          <form
            onSubmit={handleSaveDaily}
            className="theme-framed-card theme-corner-bevels rounded-lg p-5 space-y-4"
          >
            <OrnateCornerHardware variant="card" />
            <div className="border-b border-slate-700/50 pb-3">
              <p className="text-xs font-medium text-sky-400">Daily Check · Rule 1 Consistency</p>
              <h3 className="text-lg font-semibold text-slate-100">Log Daily Training Symbol</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Target: 4–5 completed sessions (⭐ or 🔸) per week; use 🔸 Mini (10m) on hectic days.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'full', label: '⭐ Full', sub: '25–50m core' },
                  { id: 'mini', label: '🔸 Mini', sub: '10m anchor' },
                  { id: 'rest', label: '⭕ Rest', sub: 'Planned recovery' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setDailySymbol(opt.id);
                    if (opt.id === 'mini') setDailyMinutes(10);
                    if (opt.id === 'full') setDailyMinutes(30);
                  }}
                  className={`rounded-md border p-3 text-left transition-colors ${
                    dailySymbol === opt.id
                      ? 'border-sky-400 bg-sky-500/15 text-slate-100'
                      : 'border-slate-700/60 bg-[var(--bg-canvas)] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-sm font-semibold">{opt.label}</div>
                  <div className="text-[11px] opacity-80">{opt.sub}</div>
                </button>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Date</label>
                <input
                  type="date"
                  value={dailyDate}
                  onChange={(e) => setDailyDate(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Phase</label>
                <select
                  value={dailyPhase}
                  onChange={(e) => setDailyPhase(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100"
                >
                  {PHASES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.numberLabel}: {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Modality</label>
                <select
                  value={dailyModality}
                  onChange={(e) => setDailyModality(e.target.value as TrainingModality)}
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100"
                >
                  <option value="embodied">Embodied (Aloud / Movement)</option>
                  <option value="silent">Silent (Internal / Portable)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Duration (min)
                </label>
                <input
                  type="number"
                  min={0}
                  max={180}
                  disabled={dailySymbol === 'rest'}
                  value={dailySymbol === 'rest' ? 0 : dailyMinutes}
                  onChange={(e) => setDailyMinutes(Number(e.target.value))}
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100 tabular-nums disabled:opacity-50"
                />
              </div>
            </div>

            {/* Rule 3 Environmental Pillars */}
            <div className="flex flex-wrap items-center gap-3 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2.5 text-xs">
              <label className="inline-flex items-center gap-1.5 text-slate-300">
                <span>Sleep (hrs):</span>
                <input
                  type="number"
                  step="0.5"
                  min={3}
                  max={12}
                  value={sleepHours}
                  onChange={(e) => setSleepHours(Number(e.target.value))}
                  className="w-14 rounded border border-slate-700 bg-[var(--bg-surface)] px-1.5 py-0.5 text-slate-100 tabular-nums"
                />
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={curfewKept}
                  onChange={(e) => setCurfewKept(e.target.checked)}
                  className="accent-emerald-400"
                />
                <span>90m Screen Curfew</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bdnfMovement}
                  onChange={(e) => setBdnfMovement(e.target.checked)}
                  className="accent-sky-400"
                />
                <span>20m+ BDNF Move</span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Session Notes (drills hit, sleep quality, obstacles)
              </label>
              <textarea
                rows={2}
                value={dailyNotes}
                onChange={(e) => setDailyNotes(e.target.value)}
                placeholder="e.g., Passed 100-wall on rep 2; Bathroom palace spot 9 rebuilt; 8.5h sleep..."
                className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
            >
              <Plus className="h-4 w-4" />
              Save Daily Check-In
            </button>

            {state.dailyLogs.length > 0 && (
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <p className="text-xs font-medium text-slate-400">
                  Recent Check-Ins ({state.dailyLogs.length} total)
                </p>
                <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                  {state.dailyLogs.slice(0, 8).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-mono-tabular text-slate-400">{log.date}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className="font-medium text-slate-200">{symbolDisplay(log.symbol)}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className="text-slate-400">
                          {log.durationMinutes}m ({log.modality})
                          {log.sleepHours !== undefined ? ` · ${log.sleepHours}h sleep` : ''}
                          {log.curfewKept ? ' · Curfew ✓' : ''}
                          {log.bdnfMovement ? ' · Move ✓' : ''}
                        </span>
                        {log.notes && (
                          <p className="truncate text-[11px] text-slate-400 mt-0.5">{log.notes}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteDailyLog(log.id)}
                        aria-label="Delete daily log"
                        className="text-slate-500 hover:text-rose-400 shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>

          {/* Weekly Sunday Boss Test */}
          <form
            onSubmit={handleSaveBoss}
            className="theme-framed-card theme-corner-bevels rounded-lg p-5 space-y-4"
          >
            <OrnateCornerHardware variant="card" />
            <div className="border-b border-slate-700/50 pb-3 flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-amber-400">⚔️ Weekly Audit · Auto-Adjust Trigger</p>
                <h3 className="text-lg font-semibold text-slate-100">Sunday Boss Test</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Compare scores against Phase targets. Two Reds trigger Light Track; 2 Greens unlock stretch reps.
                </p>
              </div>
              <DeepDiveButton id="boss-test" compact label="Why it works" />
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'green', emoji: '🟢', label: 'GREEN', sub: 'Met all targets' },
                    { id: 'yellow', emoji: '🟡', label: 'YELLOW', sub: 'Close (1–2 gaps)' },
                    { id: 'red', emoji: '🔴', label: 'RED', sub: 'Missed / strained' },
                  ] as const
                ).map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBossBand(b.id)}
                    className={`rounded-md border p-3 text-left transition-colors ${
                      bossBand === b.id
                        ? bandStyle(b.id)
                        : 'border-slate-700/60 bg-[var(--bg-canvas)] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold tracking-wider">{b.emoji} {b.label}</div>
                    <div className="text-[11px] opacity-85 mt-0.5">{b.sub}</div>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                <span>Inspect selected band rule:</span>
                <DeepDiveButton
                  id={`boss-${bossBand}`}
                  compact
                  label={`Why ${bossBand.toUpperCase()} triggers this`}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Sunday Date</label>
                <input
                  type="date"
                  value={bossDate}
                  onChange={(e) => setBossDate(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Evaluated Phase</label>
                <select
                  value={bossPhase}
                  onChange={(e) => setBossPhase(e.target.value)}
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100"
                >
                  {PHASES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.numberLabel}: {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Speed 1–250 (s)</label>
                <input
                  type="number"
                  step="0.1"
                  value={speedSec}
                  onChange={(e) => setSpeedSec(e.target.value)}
                  placeholder="40.0"
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-sm text-slate-100 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Speed Acc (%)</label>
                <input
                  type="number"
                  value={speedAcc}
                  onChange={(e) => setSpeedAcc(e.target.value)}
                  placeholder="95"
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-sm text-slate-100 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Chunking (/10)</label>
                <input
                  type="number"
                  max={10}
                  value={chunkScore}
                  onChange={(e) => setChunkScore(e.target.value)}
                  placeholder="9"
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-sm text-slate-100 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Palace Recall (%)</label>
                <input
                  type="number"
                  value={palacePct}
                  onChange={(e) => setPalacePct(e.target.value)}
                  placeholder="98"
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-sm text-slate-100 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Recording (%)</label>
                <input
                  type="number"
                  value={recordingPct}
                  onChange={(e) => setRecordingPct(e.target.value)}
                  placeholder="90"
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-sm text-slate-100 tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Chain / Recall (%)</label>
                <input
                  type="number"
                  value={recallPct}
                  onChange={(e) => setRecallPct(e.target.value)}
                  placeholder="75"
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-sm text-slate-100 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Audit Observations & Next Week Adjustment
              </label>
              <input
                type="text"
                value={bossNotes}
                onChange={(e) => setBossNotes(e.target.value)}
                placeholder="e.g., Chunking hit 9/10; Recording verbatim verbs at 91%."
                className="w-full rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
            >
              Log Sunday Boss Test
            </button>

            {state.bossTests.length > 0 && (
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <p className="text-xs font-medium text-slate-400">
                  Boss Test History ({state.bossTests.length})
                </p>
                <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                  {state.bossTests.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3 py-2 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-semibold ${b.band === 'green' ? 'text-emerald-300' : b.band === 'yellow' ? 'text-amber-300' : 'text-rose-300'}`}>
                          {bandLabel(b.band)}
                        </span>
                        <span className="font-mono-tabular text-slate-400">
                          {b.date} · {PHASES.find((p) => p.id === b.phaseId)?.numberLabel}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-3 text-[11px] text-slate-400 font-mono-tabular">
                        {b.metrics.speedSeconds !== undefined && <span>Speed: {b.metrics.speedSeconds}s</span>}
                        {b.metrics.chunkingScore !== undefined && <span>Chunk: {b.metrics.chunkingScore}/10</span>}
                        {b.metrics.palaceRecallPct !== undefined && <span>Palace: {b.metrics.palaceRecallPct}%</span>}
                        {b.metrics.recordingRecallPct !== undefined && <span>Rec: {b.metrics.recordingRecallPct}%</span>}
                        {b.metrics.activeRecallPct !== undefined && <span>Recall: {b.metrics.activeRecallPct}%</span>}
                      </div>
                      {b.metrics.notes && <p className="text-[11px] text-slate-300">{b.metrics.notes}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>
          </div>
        </div>
      )}

      {/* SUBTAB 2: FULL EXIT GATES CHECKLIST */}
      {subTab === 'gates' && (
        <div key="tab-gates" className="space-y-5 animate-cockpit-enter">
          {/* Explorer Mode vs Strict Rule 2 Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4">
            <div className="flex items-start gap-3">
              {state.profile.explorerMode ? (
                <Unlock className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              ) : (
                <Lock className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <div>
                <h3 className="text-sm font-semibold text-slate-100">
                  {state.profile.explorerMode
                    ? isFoolMode
                      ? 'Explorer Mode Active (Gentle Guide · Rule 2)'
                      : 'Explorer Mode Active (Rule 2 Advisory)'
                    : isFoolMode
                      ? 'Steady Step-by-Step Guide (Rule 2)'
                      : 'Strict Progression Lock Enforced (Rule 2)'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {state.profile.explorerMode
                    ? isFoolMode
                      ? 'You can peek ahead and check off any phase freely. As a calm rule of thumb, keep earlier check-ins green before pushing live practice into the next stage.'
                      : 'You can inspect and verify gates in any phase freely. Remember Rule 2: never advance your live active training phase while any earlier Exit Gate is still Yellow or Red.'
                    : isFoolMode
                      ? 'Later stages stay tucked away gently until every earlier check-in turns GREEN—so each step rests on a solid floor.'
                      : 'Phases remain locked until 100% of preceding Exit Gates are verified GREEN.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleExplorerMode}
              className="rounded-md border border-[var(--border-frame)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[var(--accent-primary)]"
            >
              {state.profile.explorerMode
                ? isFoolMode
                  ? 'Turn On Step-by-Step Lock'
                  : 'Enable Strict Phase Lock'
                : 'Enable Explorer Mode'}
            </button>
          </div>

          {/* Phase Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {PHASES.map((phase) => {
              const pGates = EXIT_GATES.filter((g) => g.phaseId === phase.id);
              const done = pGates.filter((g) => Boolean(state.verifiedGates[g.id])).length;
              const locked = isPhaseLocked(phase.id);
              const selected = gatePhaseFilter === phase.id;
              const allGreen = pGates.length > 0 && done === pGates.length;
              const pVis = PHASE_VISUALS[phase.id] || { emoji: '⚡', color: 'sky' as const, stageTag: 'Phase' };
              const pal = DOMAIN_PALETTES[pVis.color];
              const gateStatusEmoji = allGreen ? '✅' : locked ? '🔒' : done > 0 ? '🟡' : '⛩️';
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setGatePhaseFilter(phase.id)}
                  className={`rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? `${pal.border} ${pal.surface} text-slate-100`
                      : 'border-slate-800 bg-[var(--bg-surface)] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    <span aria-hidden="true">{pVis.emoji}</span>
                    <span>{phase.numberLabel}</span>
                    <span className={`font-mono-tabular text-[11px] ${allGreen ? 'text-emerald-400' : 'text-slate-400'}`}>
                      {gateStatusEmoji} {done}/{pGates.length}
                    </span>
                  </div>
                  <div className="text-[11px] opacity-80">{phase.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Gate List */}
          {filterPhaseMeta && (
            <div className="theme-framed-card theme-corner-bevels rounded-lg p-5 space-y-4">
              <OrnateCornerHardware variant="card" />
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <p className={`text-xs font-medium ${DOMAIN_PALETTES[(PHASE_VISUALS[filterPhaseMeta.id] || { color: 'sky' as const }).color].softText}`}>
                    {(PHASE_VISUALS[filterPhaseMeta.id] || { emoji: '⛩️' }).emoji} {filterPhaseMeta.numberLabel} · {filterPhaseMeta.months}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-100">
                    {gatesDoneCount === gatesForFilter.length && gatesForFilter.length > 0 ? '✅ ' : '⛩️ '}
                    {filterPhaseMeta.title} Exit Gates ({gatesDoneCount}/{gatesForFilter.length} GREEN)
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <DeepDiveButton id={filterPhaseMeta.id} compact label="Why this phase works" />
                  {state.profile.activePhaseId !== filterPhaseMeta.id && !isPhaseLocked(filterPhaseMeta.id) && (
                    <button
                      type="button"
                      onClick={() => onSetActivePhase(filterPhaseMeta.id)}
                      className="rounded-md border border-[var(--border-frame-strong)] bg-[var(--accent-active-bg)] px-3 py-1.5 text-xs font-medium text-[var(--accent-active-text)] transition-colors"
                    >
                      Set as Active Phase
                    </button>
                  )}
                </div>
              </div>
              {gatesForFilter.length > 0 && (
                <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${Math.round((gatesDoneCount / gatesForFilter.length) * 100)}%` }}
                  />
                </div>
              )}

              {isPhaseLocked(filterPhaseMeta.id) && (
                <div className="flex items-center gap-2 rounded-md border border-amber-500/40 bg-amber-950/30 p-3 text-xs text-amber-200">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>
                    Strict Progression Lock active: complete all Exit Gates in the previous phase before checking off gates here.
                  </span>
                </div>
              )}

              <div className="space-y-2.5">
                {gatesForFilter.map((gate) => {
                  const checkedAt = state.verifiedGates[gate.id];
                  const locked = isPhaseLocked(gate.phaseId);
                  return (
                    <button
                      key={gate.id}
                      type="button"
                      disabled={locked}
                      onClick={() => onToggleGate(gate.id)}
                      className={`flex w-full items-start gap-3 rounded-md border p-3.5 text-left transition-colors ${
                        checkedAt
                          ? 'border-emerald-500/40 bg-emerald-950/20'
                          : 'border-slate-800 bg-[var(--bg-canvas)] hover:border-slate-600'
                      } disabled:opacity-50`}
                    >
                      <CheckCircle2
                        className={`h-5 w-5 shrink-0 mt-0.5 ${
                          checkedAt ? 'text-emerald-400' : 'text-slate-600'
                        }`}
                      />
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-100">{gate.title}</span>
                          <span className="text-[11px] font-medium text-slate-400 uppercase">
                            {gate.category} · {checkedAt ? `GREEN (${checkedAt.slice(0, 10)})` : 'Pending'}
                          </span>
                        </div>
                        <p className="text-xs text-sky-300">Target: {gate.target}</p>
                        <p className="text-xs text-slate-400">
                          {lens === 'crew' ? `Brain Crew: ${gate.crewHint}` : `Neurobiology: ${gate.neuroRationale}`}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: UNIFIED LOGBOOK & JSON BACKUP */}
      {subTab === 'logbook' && (
        <div key="tab-logbook" className="space-y-6 animate-cockpit-enter">
          {/* JSON Export & Import Vault */}
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <p className="text-xs font-medium text-emerald-400">Local Persistence & Portability</p>
                <h3 className="text-lg font-semibold text-slate-100">JSON Backup & Restore Vault</h3>
                <p className="text-xs text-slate-400">
                  All daily logs, Boss Tests, 5 Palaces, Forge Tower runs, Patterns, and Field Notes live locally in your browser. Export regularly.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onCopyBackup && (
                  <button
                    type="button"
                    onClick={handleCopyBackup}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-sky-400"
                  >
                    <Copy className="h-3.5 w-3.5 text-sky-400" />
                    Copy JSON
                  </button>
                )}
                <button
                  type="button"
                  onClick={onExportBackup}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                >
                  <Download className="h-4 w-4" />
                  Download JSON Backup
                </button>
              </div>
            </div>

            {backupNotice && (
              <div
                className={`rounded-md border px-3 py-2 text-xs ${
                  backupNotice.ok
                    ? 'border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                    : 'border-rose-500/40 bg-rose-950/30 text-rose-300'
                }`}
              >
                {backupNotice.msg}
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3.5">
                <label className="block text-xs font-medium text-slate-300">
                  Restore from JSON File
                </label>
                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400">
                  <Upload className="h-3.5 w-3.5 text-sky-400" />
                  Choose .json Backup File
                  <input type="file" accept=".json,application/json" onChange={handleFileImport} className="hidden" />
                </label>
              </div>

              <div className="space-y-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <label className="block text-xs font-medium text-slate-300">
                    Or Paste Backup JSON
                  </label>
                  <button
                    type="button"
                    onClick={handleReadClipboardPaste}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:text-sky-300"
                  >
                    <ClipboardPaste className="h-3 w-3" />
                    Paste Clipboard
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={importPaste}
                  onChange={(e) => setImportPaste(e.target.value)}
                  placeholder='{"version":1,"profile":...}'
                  className="w-full rounded-md border border-slate-700 bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-mono-tabular text-slate-100 placeholder:text-slate-600 focus:border-sky-400 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={!importPaste.trim()}
                  onClick={handlePasteImport}
                  className="min-h-[38px] rounded-md bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-40"
                >
                  Restore from Pasted JSON
                </button>
              </div>
            </div>

            {/* Inline Reset Confirmation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
              <span className="text-xs text-slate-500">
                Archive totals: {state.dailyLogs.length} daily · {state.bossTests.length} boss ·{' '}
                {state.drillHistory.length} drills · {state.forgeRuns.length} Forge ·{' '}
                {state.studySessions.length} study · {state.patterns.length} patterns ·{' '}
                {state.mentalModels.length} models · {state.blindspotAudits.length} audits ·{' '}
                {state.fieldNotes.length} notes
              </span>
              {!confirmResetStep ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetStep(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-400 hover:text-rose-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset All Local Data
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-rose-300">Erase all logs and palaces?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmResetStep(false);
                      setBackupNotice({ ok: true, msg: 'All local COS data reset to baseline defaults.' });
                    }}
                    className="rounded bg-rose-500 px-2.5 py-1 text-xs font-semibold text-white hover:bg-rose-400"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetStep(false)}
                    className="rounded border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Searchable Multi-Stream Logbook */}
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-semibold text-slate-100">Unified Activity &amp; Field Note Archive</h3>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                  <input
                    type="text"
                    value={logSearch}
                    onChange={(e) => setLogSearch(e.target.value)}
                    placeholder="Filter logs & notes..."
                    className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] pl-8 pr-3 py-1.5 text-xs text-slate-100"
                  />
                </div>
                <select
                  value={logKind}
                  onChange={(e) => setLogKind(e.target.value as typeof logKind)}
                  className="rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-200"
                >
                  <option value="all">All Streams</option>
                  <option value="daily">Daily Check-Ins ({state.dailyLogs.length})</option>
                  <option value="boss">Sunday Boss Tests ({state.bossTests.length})</option>
                  <option value="drills">Live Drill Runs ({state.drillHistory.length})</option>
                  <option value="forge">Forge Tower Runs ({state.forgeRuns.length})</option>
                  <option value="decisions">Quick Decisions ({state.quickDecisions.length})</option>
                  <option value="study">Active Recall / Feynman ({state.studySessions.length})</option>
                  <option value="patterns">Pattern Library ({state.patterns.length})</option>
                  <option value="audits">Blindspot Audits ({state.blindspotAudits.length})</option>
                  <option value="notes">Manual Field Notes ({state.fieldNotes.length})</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 max-h-[520px] overflow-y-auto pr-1">
              {(logKind === 'all' || logKind === 'drills') &&
                state.drillHistory
                  .filter(
                    (d) =>
                      !normalizedQuery ||
                      d.drillName.toLowerCase().includes(normalizedQuery) ||
                      d.scoreLabel.toLowerCase().includes(normalizedQuery) ||
                      (d.notes || '').toLowerCase().includes(normalizedQuery)
                  )
                  .map((d) => (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-sky-300">Drill · {d.drillName}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className="font-mono-tabular text-slate-200">{d.scoreLabel}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className={d.passedGate ? 'text-emerald-400' : 'text-amber-300'}>
                          {d.passedGate ? 'GATE MET' : 'TRAINING REP'}
                        </span>
                        {d.notes && <p className="text-[11px] text-slate-400 mt-0.5">{d.notes}</p>}
                      </div>
                      <span className="font-mono-tabular text-[11px] text-slate-500">
                        {d.createdAt.slice(0, 10)} · {d.modality}
                      </span>
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'notes') &&
                state.fieldNotes
                  .filter(
                    (n) =>
                      !normalizedQuery ||
                      n.content.toLowerCase().includes(normalizedQuery) ||
                      n.sectionTitle.toLowerCase().includes(normalizedQuery)
                  )
                  .map((n) => (
                    <div
                      key={n.id}
                      className="flex items-start justify-between gap-3 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-amber-300 font-semibold">
                          <FileText className="h-3.5 w-3.5" />
                          <span>
                            Field Note ·{' '}
                            {MANUAL_CHAPTERS.find((c) => c.id === n.chapterId)?.title || n.chapterId}
                          </span>
                        </div>
                        <p className="text-slate-200 leading-relaxed whitespace-pre-wrap">{n.content}</p>
                        <p className="text-[11px] text-slate-500 font-mono-tabular">
                          {n.sectionTitle} · {n.createdAt.slice(0, 10)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteFieldNote(n.id)}
                        className="text-slate-500 hover:text-rose-400 shrink-0"
                        aria-label="Delete field note"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'decisions') &&
                state.quickDecisions
                  .filter(
                    (qd) =>
                      !normalizedQuery ||
                      qd.decision.toLowerCase().includes(normalizedQuery) ||
                      qd.choice.toLowerCase().includes(normalizedQuery)
                  )
                  .map((qd) => (
                    <div
                      key={qd.id}
                      className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="font-semibold text-emerald-300">
                          {qd.mode} · {qd.decision}
                        </span>
                        <span className="font-mono-tabular text-slate-500">{qd.date}</span>
                      </div>
                      <p className="text-slate-300">
                        Need: {qd.mainNeed || '—'} · Choice: {qd.choice} · First Action: {qd.firstAction}
                      </p>
                      {qd.outcome && <p className="text-[11px] text-slate-400">Outcome: {qd.outcome}</p>}
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'daily') &&
                state.dailyLogs
                  .filter(
                    (d) =>
                      !normalizedQuery ||
                      d.notes.toLowerCase().includes(normalizedQuery) ||
                      d.date.includes(normalizedQuery)
                  )
                  .map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-2 rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-slate-200">{symbolDisplay(d.symbol)}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className="text-slate-400">{d.durationMinutes}m ({d.modality})</span>
                        {d.notes && <span className="ml-2 text-slate-300">— {d.notes}</span>}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono-tabular text-slate-500">{d.date}</span>
                        <button
                          type="button"
                          onClick={() => onDeleteDailyLog(d.id)}
                          aria-label="Delete daily log"
                          className="text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'boss') &&
                state.bossTests
                  .filter(
                    (b) =>
                      !normalizedQuery ||
                      b.band.includes(normalizedQuery) ||
                      (b.metrics.notes || '').toLowerCase().includes(normalizedQuery)
                  )
                  .map((b) => (
                    <div
                      key={b.id}
                      className="flex items-center justify-between rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2 text-xs"
                    >
                      <span className="font-semibold text-slate-200">
                        Boss Test · {bandLabel(b.band)}
                        {b.metrics.notes ? ` — ${b.metrics.notes}` : ''}
                      </span>
                      <span className="font-mono-tabular text-slate-500">{b.date}</span>
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'forge') &&
                state.forgeRuns
                  .filter(
                    (f) =>
                      !normalizedQuery ||
                      f.title.toLowerCase().includes(normalizedQuery) ||
                      f.lockWallOption.toLowerCase().includes(normalizedQuery)
                  )
                  .map((f) => (
                    <div
                      key={f.id}
                      className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-amber-300">
                          Forge Tower ({f.status === 'halted' ? 'HALTED · FOG' : f.status.toUpperCase()}) · {f.title}
                        </span>
                        <span className="font-mono-tabular text-slate-500">{f.createdAt.slice(0, 10)}</span>
                      </div>
                      <p className="text-slate-300">
                        Need: {f.rootNeed || '—'} · Heat {f.initialHeat}→{f.postClosetHeat} · Seal:{' '}
                        {f.lockWallFormula || f.lockWallOption || 'In progress'}
                      </p>
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'study') &&
                state.studySessions
                  .filter(
                    (s) =>
                      !normalizedQuery ||
                      s.topic.toLowerCase().includes(normalizedQuery) ||
                      s.notes.toLowerCase().includes(normalizedQuery)
                  )
                  .map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2 text-xs"
                    >
                      <div>
                        <span className="font-semibold text-emerald-300">Study Loop · {s.topic}</span>
                        <span className="mx-1.5 text-slate-600">·</span>
                        <span className="text-slate-300">
                          Recall {s.recallCorrect}/{s.recallTotal} · Feynman {s.feynmanSeconds || 0}s
                        </span>
                      </div>
                      <span className="font-mono-tabular text-slate-500">{s.date}</span>
                    </div>
                  ))}

              {(logKind === 'all' || logKind === 'audits') &&
                state.blindspotAudits
                  .filter(
                    (a) =>
                      !normalizedQuery ||
                      a.biasName.toLowerCase().includes(normalizedQuery) ||
                      a.ifThenRule.toLowerCase().includes(normalizedQuery)
                  )
                  .map((a) => (
                    <div
                      key={a.id}
                      className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2 text-xs"
                    >
                      <span className="font-semibold text-rose-300">Blindspot · {a.biasName}</span>
                      <span className="mx-1.5 text-slate-600">·</span>
                      <span className="text-slate-300">{a.ifThenRule}</span>
                    </div>
                  ))}

              {(logKind === 'patterns') &&
                state.patterns
                  .filter(
                    (p) =>
                      !normalizedQuery ||
                      p.title.toLowerCase().includes(normalizedQuery) ||
                      p.coreMechanism.toLowerCase().includes(normalizedQuery)
                  )
                  .map((p) => (
                    <div
                      key={p.id}
                      className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] px-3.5 py-2 text-xs"
                    >
                      <span className="font-semibold text-sky-300">Pattern ({p.glyph}) · {p.title}</span>
                      <p className="text-slate-400">{p.coreMechanism}</p>
                    </div>
                  ))}

              {((logKind === 'daily' && state.dailyLogs.length === 0) ||
                (logKind === 'boss' && state.bossTests.length === 0) ||
                (logKind === 'drills' && state.drillHistory.length === 0) ||
                (logKind === 'forge' && state.forgeRuns.length === 0) ||
                (logKind === 'decisions' && state.quickDecisions.length === 0) ||
                (logKind === 'study' && state.studySessions.length === 0) ||
                (logKind === 'audits' && state.blindspotAudits.length === 0) ||
                (logKind === 'notes' && state.fieldNotes.length === 0) ||
                (logKind === 'all' &&
                  state.dailyLogs.length === 0 &&
                  state.bossTests.length === 0 &&
                  state.drillHistory.length === 0 &&
                  state.forgeRuns.length === 0 &&
                  state.studySessions.length === 0 &&
                  state.blindspotAudits.length === 0 &&
                  state.quickDecisions.length === 0 &&
                  state.fieldNotes.length === 0)) && (
                <div className="rounded-md border border-dashed border-slate-700 p-8 text-center text-xs text-slate-500">
                  {logKind === 'all'
                    ? 'Your logbook is empty. Log a ⭐/🔸/⭕ session above, run any interactive drill inside the manual, or save a chapter field note to populate your personal COS record.'
                    : 'No entries recorded in this log stream yet.'}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
