import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Compass,
  DoorOpen,
  Eye,
  EyeOff,
  Flame,
  Layers,
  Lock,
  PauseOctagon,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  FORGE_TOWER_MOTTO,
  FORGE_TOWER_PREREQUISITES,
  FORGE_TOWER_STATIONS,
} from '../data/referenceData';
import { FORGE_6_REGIONS } from '../data/extendedManualData';
import { makeId } from '../store/useCosStore';
import {
  DOMAIN_PALETTES,
  FORGE_LAYER_VISUALS,
  FORGE_STATION_EMOJIS,
  ROOT_NEED_VISUALS,
} from '../data/visualSemantics';
import type { ForgeTowerRun, RootNeed, ViewLens } from '../types/cos';
import { DeepDiveButton, DeepDiveText } from './DeepDive';
import { FOOL_FORGE_STATION_PLAIN, FOOL_MODE_CORE } from '../data/foolModeData';
import {
  OneRuleAnchor,
  ScienceNotesDrawer,
  ThompsonReassuranceBanner,
  useReadingTone,
} from './FoolModeKit';

interface ForgeTowerStudioProps {
  lens: ViewLens;
  runs: ForgeTowerRun[];
  onUpsertRun: (run: ForgeTowerRun) => void;
  onDeleteRun: (id: string) => void;
}

const NEEDS: { key: RootNeed; veinColor: string; desc: string }[] = [
  { key: 'Safety', veinColor: 'text-slate-300', desc: 'Tight chest, braced to protect stability & avoid loss' },
  { key: 'Connection', veinColor: 'text-emerald-300', desc: 'Warm pull toward belonging, or ache of distance' },
  { key: 'Growth', veinColor: 'text-amber-300', desc: 'Restless spark to learn, stretch, and not stay stuck' },
  { key: 'Freedom', veinColor: 'text-sky-300', desc: 'Urge to breathe easy, keep agency & self-respect' },
  { key: 'Meaning', veinColor: 'text-rose-300', desc: 'Quiet weight of what actually matters long-term' },
];

const LAYER_GROUPS: {
  layer: 1 | 2 | 3;
  title: string;
  subtitle: string;
  accent: string;
  stations: { idx: number; label: string }[];
}[] = [
  {
    layer: 1,
    title: '🪨 Layer 1 · Substrate',
    subtitle: 'Clean Brain Before Thinking',
    accent: 'text-amber-300',
    stations: [
      { idx: 0, label: '🚧 Gate ≤5' },
      { idx: 1, label: '🔥 S1 Fire' },
    ],
  },
  {
    layer: 2,
    title: '⚓ Layer 2 · Anchor',
    subtitle: 'Find True North',
    accent: 'text-sky-300',
    stations: [
      { idx: 2, label: '🪞 S2 Mirror' },
      { idx: 3, label: '🧭 S3 ROOT' },
    ],
  },
  {
    layer: 3,
    title: '🏛️ Layer 3 · Architecture',
    subtitle: 'Generate → Feel → Analyze → Commit',
    accent: 'text-emerald-300',
    stations: [
      { idx: 4, label: '🧱 S4 Walls' },
      { idx: 5, label: '⏳ S5 Road' },
      { idx: 6, label: '🪑 S6 Table' },
      { idx: 7, label: '🔒 S7 Lock' },
    ],
  },
];

function createEmptyRun(title: string): ForgeTowerRun {
  return {
    id: makeId('forge'),
    title,
    createdAt: new Date().toISOString(),
    status: 'in_progress',
    currentStation: 0,
    initialHeat: 4,
    postClosetHeat: 4,
    incineratedEmotion: '',
    mirrorCheckDone: false,
    needRatings: { Safety: 3, Connection: 3, Growth: 3, Freedom: 3, Meaning: 3 },
    rootNeed: '',
    rootReason: '',
    phonologicalLockSpoken: false,
    compassStatus: 'locked',
    actWall: ['', '', ''],
    stopWall: ['', '', ''],
    waitWall: ['', '', ''],
    convergenceInsight: '',
    doubleFear1: '',
    doubleFear2: '',
    temporalVerdicts: { commitWord: '', holdWord: '', exitWord: '' },
    sixChairs: { white: '', red: '', black: '', yellow: '', green: '', blue: '' },
    lockWallOption: '',
    lockWallClockTime: '',
    lockWallFirstAction: '',
    lockWallFormula: '',
    finalBodyCheckPassed: false,
  };
}

export const ForgeTowerStudio: React.FC<ForgeTowerStudioProps> = ({
  lens,
  runs,
  onUpsertRun,
  onDeleteRun,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [activeRunId, setActiveRunId] = useState<string | null>(
    runs.find((r) => r.status === 'in_progress')?.id || null
  );
  const [mapView, setMapView] = useState<'poster' | 'schematic'>('poster');
  const [mobilePane, setMobilePane] = useState<'controls' | 'map'>(
    runs.some((r) => r.status === 'in_progress') ? 'controls' : 'map'
  );
  const [showCorrectiveLabels, setShowCorrectiveLabels] = useState(true);
  const [posterError, setPosterError] = useState(false);
  const [inspectedStation, setInspectedStation] = useState<number>(0);

  const [bypassOpen, setBypassOpen] = useState(false);
  const [bypassRealQuestion, setBypassRealQuestion] = useState('');
  const [df2Countdown, setDf2Countdown] = useState(0);
  const [df2Unlocked, setDf2Unlocked] = useState(false);
  const [lockValidationError, setLockValidationError] = useState('');

  // Local state for Room 2 Clouded -> Nameable flow
  const [mirrorFork, setMirrorFork] = useState<'none' | 'clouded_prompt' | 'clouded_yes'>('none');

  const activeRun = runs.find((r) => r.id === activeRunId) || null;

  useEffect(() => {
    if (activeRun) {
      setInspectedStation(activeRun.currentStation);
      setMirrorFork('none');
      setDf2Unlocked(Boolean(activeRun.doubleFear2));
      setLockValidationError('');
    }
  }, [activeRun?.id, activeRun?.currentStation]);

  useEffect(() => {
    if (df2Countdown <= 0) return;
    const id = window.setTimeout(() => {
      if (df2Countdown === 1) {
        setDf2Countdown(0);
        setDf2Unlocked(true);
      } else {
        setDf2Countdown((c) => c - 1);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [df2Countdown]);

  const safetyBiasAlert = useMemo(() => {
    const completed = runs
      .filter((r) => r.status === 'completed' && r.satisfaction30Day !== undefined)
      .slice(0, 10);
    const lowSafety = completed.filter((r) => r.rootNeed === 'Safety' && (r.satisfaction30Day ?? 10) <= 5);
    return lowSafety.length >= 2;
  }, [runs]);

  const startNewRun = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const run = createEmptyRun(newTitle.trim());
    onUpsertRun(run);
    setActiveRunId(run.id);
    setNewTitle('');
    setDf2Unlocked(false);
    setMirrorFork('none');
    setInspectedStation(0);
    setMobilePane('controls');
  };

  const loadSampleAlexRun = () => {
    const sample: ForgeTowerRun = {
      ...createEmptyRun('Set overdue $800 loan boundary with close friend'),
      currentStation: 4,
      initialHeat: 6,
      postClosetHeat: 4,
      incineratedEmotion: 'Ashamed',
      mirrorCheckDone: true,
      mirrorState: 'clear',
      needRatings: { Safety: 3, Connection: 5, Growth: 2, Freedom: 5, Meaning: 4 },
      rootNeed: 'Freedom',
      rootReason: 'Resentment is silently destroying real friendship anyway',
      phonologicalLockSpoken: true,
      compassStatus: 'locked',
      actWall: ['Text a calm clear deadline tonight', 'Offer split payment schedule', 'Schedule 10-min coffee check-in'],
      stopWall: ['Stop pretending it does not bother me', 'Stop lending again while unpaid', ''],
      waitWall: ['Wait 24h after writing draft', '', ''],
      convergenceInsight: 'Honest clarity + firm timetable protects both Freedom and real Connection.',
      doubleFear1: 'Name the exact repayment date directly without softening',
    };
    onUpsertRun(sample);
    setActiveRunId(sample.id);
    setInspectedStation(4);
    setDf2Unlocked(false);
    setMobilePane('controls');
  };

  const updateActive = (patch: Partial<ForgeTowerRun>) => {
    if (!activeRun) return;
    onUpsertRun({ ...activeRun, ...patch });
  };

  const topTiedNeeds = useMemo(() => {
    if (!activeRun) return [];
    const maxVal = Math.max(...Object.values(activeRun.needRatings));
    return (Object.keys(activeRun.needRatings) as RootNeed[]).filter(
      (k) => activeRun.needRatings[k] === maxVal
    );
  }, [activeRun]);

  const handleLockWallSubmit = () => {
    if (!activeRun) return;
    const actionLower = activeRun.lockWallFirstAction.toLowerCase();
    const bannedPhrases = ['think about', 'make a list', 'ponder', 'consider', 'journal about'];
    if (bannedPhrases.some((b) => actionLower.includes(b))) {
      setLockValidationError(
        'External Trace Rule (v2.1): Action must leave an unretrievable external trace (<5 min) — e.g., email sent, text delivered, calendar locked — never "think about" or "make a list".'
      );
      return;
    }
    if (
      !activeRun.lockWallOption.trim() ||
      !activeRun.lockWallClockTime.trim() ||
      !activeRun.lockWallFirstAction.trim()
    ) {
      setLockValidationError('Fill option, exact clock time (e.g. 5:30 PM), and <5-min external trace action.');
      return;
    }
    setLockValidationError('');
    const formula = `I choose ${activeRun.lockWallOption.trim()} because ${activeRun.rootNeed}. At ${activeRun.lockWallClockTime.trim()} I will ${activeRun.lockWallFirstAction.trim()}.`;
    updateActive({
      lockWallFormula: formula,
      finalBodyCheckPassed: true,
      status: 'completed',
    });
  };

  const inspectedSpec = FORGE_TOWER_STATIONS.find((s) => s.station === inspectedStation) || FORGE_TOWER_STATIONS[0];

  const canJumpToInspected =
    activeRun &&
    activeRun.status === 'in_progress' &&
    inspectedStation !== activeRun.currentStation &&
    inspectedStation <= activeRun.currentStation;

  const { isFoolMode } = useReadingTone();
  const activeStationPlain = FOOL_FORGE_STATION_PLAIN[inspectedStation];

  return (
    <div className="space-y-6">
      {isFoolMode && (
        <div className="space-y-2.5">
          <ThompsonReassuranceBanner
            headline="No panic—we sort one messy thought at a time."
            body={FOOL_MODE_CORE.forgeIntro}
            compact
          />
          <OneRuleAnchor compact />
          {activeStationPlain && (
            <div className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs space-y-0.5">
              <div className="font-semibold text-emerald-300">
                Current Stop ({inspectedSpec.crewTitle}) — Why It Helps:
              </div>
              <p className="text-slate-200 leading-relaxed">
                {activeStationPlain.why}{' '}
                <span className="text-amber-200 font-medium">{activeStationPlain.cue}</span>
              </p>
            </div>
          )}
        </div>
      )}
      {/* Header + Tower Motto + Prerequisites Strip */}
      <div className="rounded-lg border border-amber-500/35 bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Layers className="h-3.5 w-3.5" />
              🔥 Forge Tower v2.1 · 7-Station Decision Gauntlet
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-slate-50">
              "{FORGE_TOWER_MOTTO}"
            </h3>
            {isFoolMode ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Three quiet floors keep cooling off, finding what really matters, and planning your next real step in separate rooms—so hurried logic never talks over your honest gut.
                </p>
                <ScienceNotesDrawer
                  leadIn="Why separating these 3 floors works in the brain."
                  defaultOpen={false}
                >
                  <p className="text-slate-300 leading-relaxed">
                    Enforces strict vertical modularity: Layer 1 affect clearance (Gate ≤5/10 + Incinerator), Layer 2 phonological ROOT anchoring (Mirror Gate + Compass), and Layer 3 high-load architecture (Three-Wall Flood → Temporal Corridor → Hexagonal Table → integrated multi-channel Lock Wall).
                  </p>
                </ScienceNotesDrawer>
              </div>
            ) : (
              <p className="text-xs text-slate-400 leading-relaxed">
                {lens === 'crew'
                  ? 'Three distinct vertical floors keep emotional cleaning, true-north anchoring, and deep strategic analysis in separate locked rooms so logic cannot talk you out of gut truth.'
                  : 'Enforces strict vertical modularity: Layer 1 affect clearance (Gate ≤5/10 + Incinerator), Layer 2 phonological ROOT anchoring (Mirror Gate + Compass), and Layer 3 high-load architecture (Three-Wall Flood → Temporal Corridor → Hexagonal Table → integrated multi-channel Lock Wall).'}
              </p>
            )}
          </div>

          <form onSubmit={startNewRun} className="flex gap-2 w-full lg:w-auto">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Enter tough decision to climb..."
              className="flex-1 lg:w-64 rounded-md border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-md bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              Enter Tower
            </button>
          </form>
        </div>

        {/* Split Prerequisites Strip: Day-1 Guided vs Optional Mastery Boosters */}
        <div className="border-t border-slate-800 pt-3 space-y-1.5 text-[11px] text-slate-400">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold uppercase tracking-wider text-emerald-300">
              Needed on Day 1:
            </span>
            {FORGE_TOWER_PREREQUISITES.dayOne.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span className="text-slate-600">·</span>}
                <span className="text-slate-200">{item}</span>
              </React.Fragment>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold uppercase tracking-wider text-amber-300">
              Optional Eyes-Closed Mastery Boosters:
            </span>
            {FORGE_TOWER_PREREQUISITES.boosters.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span className="text-slate-600">·</span>}
                <span className="text-slate-300">{item}</span>
              </React.Fragment>
            ))}
          </div>
          <p className="text-slate-400 pt-0.5">
            <span className="font-semibold text-sky-300">Pass Rule:</span> One direction per pass; reset cleanly to Station 1 or 3 if a gate trips.
          </p>
        </div>

        {safetyBiasAlert && (
          <div className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
            <strong>90-Day Calibration Alert:</strong> Multiple recent Safety-anchored decisions scored ≤5/10 satisfaction. Safety bias may be accumulating silently—run 20 calibration reps to restore your clean ROOT felt sense.
          </div>
        )}
      </div>

      {/* Mobile-Only View Switcher (Eliminates vertical scroll between Cutaway & Active Room) */}
      <div className="lg:hidden grid grid-cols-2 gap-2 rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-1.5">
        <button
          type="button"
          onClick={() => setMobilePane('controls')}
          className={`rounded-md py-2 text-xs font-semibold transition-colors ${
            mobilePane === 'controls'
              ? 'bg-sky-500 text-slate-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          {activeRun ? `Climb Controls (S${activeRun.currentStation})` : 'Climb Controls'}
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('map')}
          className={`rounded-md py-2 text-xs font-semibold transition-colors ${
            mobilePane === 'map'
              ? 'bg-sky-500 text-slate-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Tower Cutaway &amp; Rooms
        </button>
      </div>

      {/* Balanced Two-Zone Spatial Cockpit */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        {/* LEFT ZONE: Interactive Cutaway Map / Vector Schematic + Room Inspector */}
        <div className={`${mobilePane === 'map' ? 'block' : 'hidden'} lg:block lg:col-span-5 space-y-4`}>
          <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMapView('poster')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    mapView === 'poster'
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-[var(--bg-canvas)] text-slate-300 border border-slate-700 hover:border-slate-500'
                  }`}
                >
                  Poster Cutaway
                </button>
                <button
                  type="button"
                  onClick={() => setMapView('schematic')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    mapView === 'schematic'
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-[var(--bg-canvas)] text-slate-300 border border-slate-700 hover:border-slate-500'
                  }`}
                >
                  Vector Schematic
                </button>
              </div>

              {mapView === 'poster' && (
                <button
                  type="button"
                  onClick={() => setShowCorrectiveLabels((v) => !v)}
                  title="Toggle clean HUD badges clarifying baked-in poster text (ACT chalk label & 5-Need Compass axis)"
                  className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 ${
                    showCorrectiveLabels
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-400'
                  }`}
                >
                  {showCorrectiveLabels ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                  Corrective Labels
                </button>
              )}
            </div>

            {mapView === 'poster' ? (
              <div className="relative overflow-hidden rounded-lg border border-[var(--border-frame)] bg-[var(--bg-canvas)]">
                {!posterError ? (
                  <>
                    <img
                      src="/assets/forge-tower-v2.1.webp"
                      alt="The Forge Tower v2.1 Architectural Cutaway"
                      referrerPolicy="no-referrer"
                      onError={() => setPosterError(true)}
                      className="block w-full h-auto select-none"
                    />

                    {/* Clickable Room Hotspots synced to progress & inspector */}
                    {FORGE_TOWER_STATIONS.map((st) => {
                      const cur = activeRun?.currentStation ?? -1;
                      const isCurrent = activeRun?.status === 'in_progress' && cur === st.station;
                      const isCleared =
                        activeRun?.status === 'completed' ||
                        (activeRun?.status === 'in_progress' && cur > st.station);
                      const isInspected = inspectedStation === st.station;

                      return (
                        <button
                          key={st.station}
                          type="button"
                          onClick={() => setInspectedStation(st.station)}
                          style={{
                            top: `${st.hotspot.top}%`,
                            left: `${st.hotspot.left}%`,
                            width: `${st.hotspot.width}%`,
                            height: `${st.hotspot.height}%`,
                          }}
                          aria-label={`Inspect ${st.name}`}
                          className={`group absolute rounded-md border transition-all text-left cursor-pointer focus:outline-none ${
                            isCurrent
                              ? 'border-sky-400 bg-sky-500/15 shadow-[0_0_0_2px_rgba(56,189,248,0.4)]'
                              : isCleared
                              ? 'border-emerald-400/70 bg-emerald-500/10 hover:bg-emerald-500/15'
                              : isInspected
                              ? 'border-amber-400 bg-amber-500/15'
                              : 'border-slate-300/20 bg-transparent hover:border-amber-300/75 hover:bg-slate-900/25'
                          } ${isInspected && !isCurrent ? 'ring-2 ring-amber-400/80' : ''}`}
                        >
                          <span
                            className={`absolute top-1 left-1 rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-tight backdrop-blur-sm ${
                              isCurrent
                                ? 'bg-sky-500 text-slate-950'
                                : isCleared
                                ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/50'
                                : isInspected
                                ? 'bg-amber-400 text-slate-950'
                                : 'bg-[var(--bg-canvas)]/80 text-slate-200 border border-slate-600/60 opacity-85 group-hover:opacity-100'
                            }`}
                          >
                            {st.shortTag}
                          </span>
                        </button>
                      );
                    })}

                    {/* Non-destructive Corrective HUD Badges over baked-in poster typos */}
                    {showCorrectiveLabels && (
                      <>
                        {/* Fixes chalk typo "ACK" -> "ACT" in Room 4 left chalkboard */}
                        <div
                          style={{ top: '21.8%', left: '22.3%' }}
                          title="Corrective label: Room 4 left wall is ACT (Start / Move Toward)"
                          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-emerald-400/80 bg-[var(--bg-canvas)]/95 px-2 py-0.5 text-[11px] font-bold tracking-wider text-emerald-300 shadow-lg"
                        >
                          ACT
                        </div>
                        {/* Clarifies duplicate "Growth" ray on Room 3 floor compass */}
                        <div
                          style={{ top: '61.5%', left: '67.7%' }}
                          title="Clarifies duplicate Growth ray: 5 ROOT veins are Safety, Connection, Growth, Freedom, and Meaning"
                          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-sky-400/80 bg-[var(--bg-canvas)]/95 px-1.5 py-0.5 text-[11px] font-semibold text-sky-200 shadow-lg whitespace-nowrap"
                        >
                          5-Need Axis
                        </div>
                      </>
                    )}
                  </>
                ) : (
                  <div className="p-6 text-center text-xs text-slate-400 space-y-2">
                    <p className="font-semibold text-slate-200">Cutaway illustration unavailable offline</p>
                    <button
                      type="button"
                      onClick={() => setMapView('schematic')}
                      className="rounded bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                    >
                      Switch to Vector Schematic
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Vector Schematic Fallback / Alternative View */
              <svg viewBox="0 0 780 235" className="w-full h-auto rounded-md border border-slate-800 bg-[var(--bg-canvas)]">
                {/* Bypass Shaft Chute */}
                <rect
                  x="20"
                  y="18"
                  width="50"
                  height="198"
                  rx="4"
                  fill={activeRun?.status === 'bypassed' ? 'rgba(244,63,94,0.18)' : 'rgba(15,23,42,0.85)'}
                  stroke={activeRun?.status === 'bypassed' ? '#F43F5E' : '#334155'}
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x="45"
                  y="118"
                  textAnchor="middle"
                  fill={activeRun?.status === 'bypassed' ? '#FDA4AF' : '#94A3B8'}
                  fontSize="10"
                  transform="rotate(-90 45 118)"
                >
                  BYPASS SHAFT
                </text>

                {/* Compass Alignment Spine */}
                <line
                  x1="104"
                  y1="186"
                  x2="740"
                  y2="44"
                  stroke={activeRun?.rootNeed ? '#38BDF8' : '#1E293B'}
                  strokeWidth={activeRun?.rootNeed ? '2' : '1'}
                  strokeDasharray="5 4"
                />

                {[
                  { idx: 0, label: 'Gate ≤5', sub: 'L1 · Heat', x: 94, y: 168 },
                  { idx: 1, label: 'S1 Fire', sub: 'L1 · Burn', x: 176, y: 150 },
                  { idx: 2, label: 'S2 Mirror', sub: 'L2 · Look', x: 258, y: 132 },
                  { idx: 3, label: 'S3 ROOT', sub: 'L2 · Compass', x: 340, y: 114 },
                  { idx: 4, label: 'S4 Walls', sub: 'L3 · 2xFear', x: 422, y: 96 },
                  { idx: 5, label: 'S5 Road', sub: 'L3 · Body', x: 504, y: 78 },
                  { idx: 6, label: 'S6 Table', sub: 'L3 · 6 Hats', x: 586, y: 60 },
                  { idx: 7, label: 'S7 Lock', sub: 'L3 · Trace', x: 668, y: 40 },
                ].map((node) => {
                  const cur = activeRun?.currentStation ?? -1;
                  const isCurrent = activeRun?.status === 'in_progress' && cur === node.idx;
                  const isCleared =
                    activeRun?.status === 'completed' || (activeRun?.status === 'in_progress' && cur > node.idx);
                  const isInspected = inspectedStation === node.idx;
                  const fill = isCurrent
                    ? 'rgba(56,189,248,0.22)'
                    : isCleared
                    ? 'rgba(16,185,129,0.16)'
                    : 'var(--bg-surface)';
                  const stroke = isCurrent
                    ? '#38BDF8'
                    : isInspected
                    ? '#FBBF24'
                    : isCleared
                    ? '#10B981'
                    : '#334155';
                  return (
                    <g
                      key={node.idx}
                      onClick={() => setInspectedStation(node.idx)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x}
                        y={node.y}
                        width="74"
                        height="42"
                        rx="5"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurrent || isInspected ? '2' : '1.25'}
                      />
                      <text x={node.x + 37} y={node.y + 18} textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600">
                        {node.label}
                      </text>
                      <text
                        x={node.x + 37}
                        y={node.y + 32}
                        textAnchor="middle"
                        fill={isCurrent ? '#7DD3FC' : isCleared ? '#6EE7B7' : '#94A3B8'}
                        fontSize="9"
                      >
                        {node.sub}
                      </text>
                    </g>
                  );
                })}

                {/* Heat Indicator Bar bottom-right */}
                <rect x="480" y="182" width="262" height="28" rx="4" fill="var(--bg-surface)" stroke="#334155" />
                <text x="492" y="200" fill="#94A3B8" fontSize="10">
                  ENTRY HEAT:
                </text>
                <rect x="572" y="190" width="120" height="10" rx="2" fill="var(--bg-canvas)" stroke="#334155" />
                <rect
                  x="572"
                  y="190"
                  width={Math.min(120, Math.max(12, ((activeRun?.postClosetHeat ?? 4) / 10) * 120))}
                  height="10"
                  rx="2"
                  fill={
                    (activeRun?.postClosetHeat ?? 4) <= 5
                      ? '#10B981'
                      : (activeRun?.postClosetHeat ?? 4) <= 7
                      ? '#F59E0B'
                      : '#F43F5E'
                  }
                />
                <text x="702" y="200" fill="#E2E8F0" fontSize="10" fontWeight="600">
                  {activeRun?.postClosetHeat ?? 4}/10
                </text>
              </svg>
            )}

            <p className="text-[11px] text-slate-400">
              Click any room on the Tower map to inspect its protocol or revisit an unlocked station.
            </p>
          </div>

          {/* Interactive Station Inspector Card */}
          <div
            key={inspectedStation}
            className={`rounded-lg border ${DOMAIN_PALETTES[FORGE_LAYER_VISUALS[inspectedSpec.layerNumber].color].border} bg-[var(--bg-surface)] p-4 space-y-2.5 text-xs animate-panel-reveal`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <div>
                <span className={`text-[11px] font-semibold uppercase tracking-wider ${DOMAIN_PALETTES[FORGE_LAYER_VISUALS[inspectedSpec.layerNumber].color].softText}`}>
                  {FORGE_LAYER_VISUALS[inspectedSpec.layerNumber].emoji} {inspectedSpec.layerTitle} · {inspectedSpec.layerSubtitle}
                </span>
                <h4 className="text-sm font-semibold text-slate-100 mt-0.5 flex items-center gap-1.5">
                  <span aria-hidden="true">{FORGE_STATION_EMOJIS[inspectedSpec.station] || '📍'}</span>
                  <span>{inspectedSpec.name}</span>
                </h4>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <DeepDiveButton id={`forge-station-${inspectedStation}`} compact label="Step-by-step why" />
                {canJumpToInspected && (
                  <button
                    type="button"
                    onClick={() => updateActive({ currentStation: inspectedStation })}
                    className="rounded border border-sky-500/50 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/25 whitespace-nowrap shrink-0"
                  >
                    Jump to {inspectedSpec.shortTag}
                  </button>
                )}
              </div>
            </div>
            <p className="text-slate-400 italic">{inspectedSpec.spatialEnv}</p>
            <ul className="space-y-1 text-slate-300 list-disc list-inside">
              {inspectedSpec.protocol.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  <DeepDiveText text={step} />
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-emerald-300 pt-1">
              <strong>Why it works:</strong> <DeepDiveText text={inspectedSpec.whyItWorks} />
            </p>
          </div>
        </div>

        {/* RIGHT ZONE: Layer-Grouped Climb Controls & Active Station Deck */}
        <div className={`${mobilePane === 'controls' ? 'block' : 'hidden'} lg:block lg:col-span-7 space-y-5`}>
          {!activeRun ? (
            <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                    Ready for Ascent
                  </span>
                  <h4 className="font-editorial text-xl font-semibold text-slate-100">
                    Three-Layer Architecture Overview
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={loadSampleAlexRun}
                  className="rounded border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 whitespace-nowrap shrink-0"
                >
                  Load Sample Climb (Alex Boundary Talk)
                </button>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Type a high-stakes decision in the top bar to start a climb, load Alex&apos;s interactive sample run at Room 4, or click any room on the cutaway to inspect its rules.
              </p>

              <div className="grid gap-3">
                {LAYER_GROUPS.map((grp) => (
                  <div
                    key={grp.layer}
                    className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`text-xs font-semibold ${grp.accent}`}>{grp.title}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">{grp.subtitle}</span>
                        <DeepDiveButton id={`forge-layer-${grp.layer}`} compact label="Why" />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {grp.stations.map((st) => (
                        <button
                          key={st.idx}
                          type="button"
                          onClick={() => setInspectedStation(st.idx)}
                          className={`rounded border px-2.5 py-1 text-xs transition-colors ${
                            inspectedStation === st.idx
                              ? 'border-amber-400 bg-amber-500/15 text-amber-200 font-semibold'
                              : 'border-slate-700 bg-[var(--bg-surface)] text-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-5">
              {/* Climb Header & Compass Status */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/50 pb-4">
                <div>
                  <span className="text-xs text-slate-400">Active Climb</span>
                  <h4 className="text-base font-semibold text-slate-100">{activeRun.title}</h4>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {activeRun.currentStation >= 3 && activeRun.rootNeed && (
                    <div className="inline-flex items-center gap-1.5 rounded border border-sky-500/40 bg-sky-500/10 px-2.5 py-1 text-xs text-sky-200">
                      <Compass className="w-3.5 h-3.5 text-sky-400" />
                      🧭 Compass:{' '}
                      <strong className="text-white">
                        {ROOT_NEED_VISUALS[activeRun.rootNeed]?.emoji} {activeRun.rootNeed}
                      </strong>
                      <span className="text-slate-400">({activeRun.compassStatus})</span>
                    </div>
                  )}
                  {activeRun.status === 'in_progress' && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setBypassOpen((b) => !b)}
                        className="inline-flex items-center gap-1.5 rounded border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                      >
                        <DoorOpen className="w-3.5 h-3.5" />
                        🚪 Bypass Shaft
                      </button>
                      <DeepDiveButton id="forge-bypass" compact label="When?" />
                    </div>
                  )}
                </div>
              </div>

              {/* Layer-Grouped Interactive Stepper */}
              <div className="grid gap-2 sm:grid-cols-3">
                {LAYER_GROUPS.map((grp) => {
                  const lPal = DOMAIN_PALETTES[FORGE_LAYER_VISUALS[grp.layer].color];
                  return (
                  <div
                    key={grp.layer}
                    className={`rounded-md border ${lPal.border} bg-[var(--bg-canvas)] p-2.5 space-y-1.5`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px]">
                      <span className={`font-semibold uppercase tracking-wider ${grp.accent}`}>
                        {grp.title}
                      </span>
                      <DeepDiveButton id={`forge-layer-${grp.layer}`} compact label="Why" />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {grp.stations.map((st) => {
                        const isCur =
                          activeRun.status === 'in_progress' && activeRun.currentStation === st.idx;
                        const isCleared =
                          activeRun.status === 'completed' ||
                          (activeRun.status === 'in_progress' && activeRun.currentStation > st.idx);
                        const clickable =
                          activeRun.status === 'in_progress' && st.idx <= activeRun.currentStation;
                        return (
                          <button
                            key={st.idx}
                            type="button"
                            onClick={() => {
                              setInspectedStation(st.idx);
                              if (clickable) updateActive({ currentStation: st.idx });
                            }}
                            className={`rounded px-2 py-1 text-center text-[11px] font-medium border transition-colors ${
                              isCur
                                ? 'border-sky-400 bg-sky-500/20 text-sky-200 font-semibold'
                                : isCleared
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                                : 'border-slate-800 bg-[var(--bg-surface)] text-slate-500 hover:text-slate-300'
                            }`}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  );
                })}
              </div>

              {bypassOpen && activeRun.status === 'in_progress' && (
                <div className="rounded-md border border-rose-500/40 bg-[var(--bg-canvas)] p-4 space-y-2.5">
                  <p className="text-xs font-semibold text-rose-300">
                    Emergency Bypass Shaft — Realized you are solving the wrong underlying question?
                  </p>
                  <p className="text-xs text-slate-400">
                    Walking out of a wrong question is a massive win of architecture—it prevents hardwiring the wrong answer.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <input
                      type="text"
                      value={bypassRealQuestion}
                      onChange={(e) => setBypassRealQuestion(e.target.value)}
                      placeholder="Real decision is [X]..."
                      className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        updateActive({
                          status: 'bypassed',
                          bypassRealDecision: bypassRealQuestion.trim() || 'Reframed upstream question',
                        });
                        setBypassOpen(false);
                      }}
                      className="rounded bg-rose-500/20 border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-200"
                    >
                      Exit via Bypass Shaft
                    </button>
                  </div>
                </div>
              )}

              {/* STATION 0: BINARY ENTRY GATE */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 0 && (
                <div key="st-0" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-amber-500/35 space-y-4 animate-cockpit-enter">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                        🪨 Layer 1 · Substrate
                      </span>
                      <h5 className="text-sm font-semibold text-slate-100">
                        🚧 Binary Entry Gate: Emotional Activation ≤ 5/10
                      </h5>
                    </div>
                    <span
                      className={`font-mono-tabular text-sm font-semibold ${
                        activeRun.postClosetHeat <= 5
                          ? 'text-emerald-400'
                          : activeRun.postClosetHeat <= 7
                          ? 'text-amber-400'
                          : 'text-rose-400'
                      }`}
                    >
                      {activeRun.postClosetHeat <= 5 ? '🟢 ' : activeRun.postClosetHeat <= 7 ? '🟡 ' : '🔴 '}
                      Heat: {activeRun.postClosetHeat}/10
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={activeRun.postClosetHeat}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      updateActive({ initialHeat: val, postClosetHeat: val });
                    }}
                    className="w-full accent-sky-400"
                  />
                  {activeRun.postClosetHeat > 7 && (
                    <div className="rounded border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200 flex items-start gap-2">
                      <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        {isFoolMode ? (
                          <>
                            <strong>Pause &amp; Cool Down (&gt;7/10):</strong> Hold off before stepping into the tower. When feelings run this loud, it is hard to see options clearly—cool down first in the Mental Incineration Closet until heat drops below 7/10, then check again.
                          </>
                        ) : (
                          <>
                            <strong>Hard Stop (&gt;7/10):</strong> Do not enter any palace. Above 5/10 threat circuits block Double Fear excavation. Run the Mental Incineration Closet until heat drops below 7/10, then re-evaluate.
                          </>
                        )}
                      </div>
                    </div>
                  )}
                  {activeRun.postClosetHeat >= 6 && activeRun.postClosetHeat <= 7 && (
                    <div className="rounded border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200 space-y-2">
                      <div>
                        <strong>6–7/10 Caution:</strong> Run a 6-step Mental Incineration Closet outside the Tower (Isolate → Load → Ignite → Burn to Ash → Vent → Reclaim) before opening Station 1.
                      </div>
                      <button
                        type="button"
                        onClick={() => updateActive({ postClosetHeat: 4 })}
                        className="rounded bg-amber-500/20 border border-amber-500/40 px-3 py-1 text-xs font-semibold text-amber-100"
                      >
                        Completed Outside Closet → Heat Dropped to 4/10
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    disabled={activeRun.postClosetHeat > 5}
                    onClick={() => updateActive({ currentStation: 1 })}
                    className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                  >
                    Open Heavy Stone Door (Enter Room 1)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* STATION 1: THE INCINERATOR */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 1 && (
                <div key="st-1" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                      Layer 1 · Substrate
                    </span>
                    <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold mt-0.5">
                      <Flame className="w-4 h-4" />
                      Room 1 — The Incinerator (1. Name It · 2. See It Burn · 3. White Breath)
                    </div>
                  </div>
                  {(activeRun.mirrorRetryCount ?? 0) > 0 && activeRun.cloudedEmotionNote && (
                    <div className="rounded border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                      <strong>Mirror Retry 1/1:</strong> "{activeRun.cloudedEmotionNote}" surfaced at Station 2. Burn it clean here, exhale, and take one fresh look at the Mirror Gate. (A second clouded look ends this session.)
                    </div>
                  )}
                  <p className="text-xs text-slate-400">
                    Name your #1 surface emotion in one exact word ("Ashamed", "Terrified", "Angry"—never vague "kinda stressed"), picture tossing it into the fire, watch it burn to ash, and exhale a clean white breath.
                  </p>
                  <input
                    type="text"
                    value={activeRun.incineratedEmotion}
                    onChange={(e) => updateActive({ incineratedEmotion: e.target.value })}
                    placeholder="Exact 1-word emotion burned to ash (e.g., Ashamed, Dread)..."
                    className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-sm text-slate-100"
                  />
                  <button
                    type="button"
                    disabled={!activeRun.incineratedEmotion.trim()}
                    onClick={() => updateActive({ currentStation: 2 })}
                    className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                  >
                    White Breath Exhale &amp; Climb to Mirror Gate (Room 2)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* STATION 2: MIRROR GATE (ONE LOOK ONLY · 1 RETRY MAX) & STAIRCASE 2 */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 2 && (() => {
                const retryCount = activeRun.mirrorRetryCount ?? 0;
                const retryExhausted = retryCount >= 1;
                return (
                  <div key="st-2" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                          Layer 2 · Anchor
                        </span>
                        <h5 className="text-sm font-semibold text-slate-100 mt-0.5">
                          Room 2 — The Mirror Gate &amp; Staircase Anchor (ONE LOOK ONLY)
                        </h5>
                      </div>
                      {retryExhausted && (
                        <span className="rounded border border-amber-500/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 whitespace-nowrap shrink-0">
                          Retry 1/1 used
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Cast <strong>one look only</strong> into the Mirror Gate. Clear? Climb on. Clouded and nameable? Reset to Station 1 once (max 1 same-session retry). Two clouded looks — or unnameable fog — end this session.
                    </p>

                    {/* Diagnostic Fork Buttons */}
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMirrorFork('none');
                          updateActive({
                            mirrorState: 'clear',
                            mirrorCheckDone: true,
                            cloudedEmotionNote: retryExhausted ? activeRun.cloudedEmotionNote : undefined,
                          });
                        }}
                        className={`rounded-md border p-3 text-left text-xs transition-colors ${
                          activeRun.mirrorState === 'clear'
                            ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                            : 'border-slate-700 bg-[var(--bg-surface)] text-slate-300 hover:border-emerald-500/60'
                        }`}
                      >
                        <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                          <span aria-hidden="true">✨</span>
                          <span>Clear → Proceed</span>
                        </div>
                        <p className="mt-1 text-[11px] text-slate-400">
                          Glass is clear. Step directly onto Staircase 2 and anchor your ROOT whisper every 2 seconds.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (retryExhausted) {
                            setMirrorFork('none');
                            updateActive({
                              mirrorState: 'clouded_halt',
                              mirrorCheckDone: false,
                              status: 'halted',
                            });
                          } else {
                            setMirrorFork('clouded_prompt');
                            updateActive({
                              mirrorState: 'clouded_nameable',
                              mirrorCheckDone: false,
                            });
                          }
                        }}
                        className={`rounded-md border p-3 text-left text-xs transition-colors ${
                          retryExhausted
                            ? 'border-rose-500/50 bg-rose-500/10 text-rose-100 hover:bg-rose-500/20'
                            : mirrorFork !== 'none' || activeRun.mirrorState === 'clouded_nameable'
                              ? 'border-amber-400 bg-amber-500/15 text-amber-100'
                              : 'border-slate-700 bg-[var(--bg-surface)] text-slate-300 hover:border-amber-500/60'
                        }`}
                      >
                        <div className={`font-semibold ${retryExhausted ? 'text-rose-300' : 'text-amber-300'}`}>
                          {retryExhausted ? '🛑 Still Clouded → End Session' : '🌫️ Clouded → Nameable?'}
                        </div>
                        <p className="mt-1 text-[11px] text-slate-400">
                          {retryExhausted
                            ? 'Retry already used. A second clouded look ends this session so you can return fresh later.'
                            : 'Haze detected on first look. If nameable, burn it at Station 1 once (max 1 retry).'}
                        </p>
                      </button>
                    </div>

                    {/* Clouded Fork (only before retry is exhausted): Nameable vs Unnameable Fog */}
                    {!retryExhausted &&
                      (mirrorFork === 'clouded_prompt' ||
                        mirrorFork === 'clouded_yes' ||
                        activeRun.mirrorState === 'clouded_nameable') && (
                        <div className="rounded-md border border-amber-500/40 bg-[var(--bg-surface)] p-4 space-y-3 text-xs">
                          <div className="font-semibold text-amber-200">
                            Clouded Diagnostic: Can you name this fog in one crisp word right now?
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setMirrorFork('clouded_yes')}
                              className={`rounded border px-3 py-1.5 font-semibold ${
                                mirrorFork === 'clouded_yes'
                                  ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                                  : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-200 hover:border-emerald-500/50'
                              }`}
                            >
                              Yes — Nameable Emotion (Reset to S1)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateActive({
                                  mirrorState: 'clouded_halt',
                                  mirrorCheckDone: false,
                                  status: 'halted',
                                })
                              }
                              className="rounded border border-rose-500/50 bg-rose-500/15 px-3 py-1.5 font-semibold text-rose-200 hover:bg-rose-500/25"
                            >
                              No — Unnameable Fog (End Session)
                            </button>
                          </div>

                          {(mirrorFork === 'clouded_yes' ||
                            (activeRun.mirrorState === 'clouded_nameable' && Boolean(activeRun.cloudedEmotionNote))) && (
                            <div className="space-y-2 pt-1">
                              <div className="flex flex-wrap gap-2">
                                <input
                                  type="text"
                                  value={activeRun.cloudedEmotionNote || ''}
                                  onChange={(e) => updateActive({ cloudedEmotionNote: e.target.value })}
                                  placeholder="1-word emotion (e.g., Resentful, Guilty)..."
                                  className="flex-1 min-w-[200px] rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 text-xs text-slate-100"
                                />
                                <button
                                  type="button"
                                  disabled={!(activeRun.cloudedEmotionNote || '').trim()}
                                  onClick={() => {
                                    const named = (activeRun.cloudedEmotionNote || '').trim();
                                    setMirrorFork('none');
                                    updateActive({
                                      mirrorState: 'clouded_nameable',
                                      cloudedEmotionNote: named,
                                      incineratedEmotion: named,
                                      mirrorRetryCount: 1,
                                      mirrorCheckDone: false,
                                      currentStation: 1,
                                    });
                                  }}
                                  className="rounded bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950 disabled:opacity-40"
                                >
                                  Reset to Station 1 (Retry 1/1)
                                </button>
                              </div>
                              <p className="text-[11px] text-slate-400">
                                One direction per pass: returning to Station 1 gives you one clean burn before your final Mirror Gate check.
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                    {activeRun.mirrorCheckDone && (
                      <div className="rounded border border-sky-500/30 bg-sky-500/10 p-3 text-xs text-sky-200">
                        <strong>Staircase 2 Anchor:</strong> Phonological loop decays in ~2 seconds under load. Whisper your need aloud on every step up to Room 3 so focus never slips.
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={!activeRun.mirrorCheckDone}
                      onClick={() => updateActive({ currentStation: 3 })}
                      className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                    >
                      Climb Staircase 2 → Reach ROOT Stone (Room 3)
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })()}

              {/* STATION 3: THE ROOT STONE & THE COMPASS */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 3 && (
                <div key="st-3" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                      Layer 2 · Anchor
                    </span>
                    <h5 className="text-sm font-semibold text-slate-100 mt-0.5">
                      Room 3 — The ROOT Stone + Compass
                    </h5>
                  </div>
                  <p className="text-xs text-slate-400">
                    Rate all 5 colored veins from 1–5 for THIS decision (prevents stress from defaulting to Safety).
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-5">
                    {NEEDS.map((n) => {
                      const nv = ROOT_NEED_VISUALS[n.key];
                      const chosen = activeRun.rootNeed === n.key;
                      return (
                        <div
                          key={n.key}
                          className={`rounded p-3 border space-y-1.5 transition-colors ${
                            chosen ? nv.activeSurface : 'bg-[var(--bg-surface)] border-slate-800'
                          }`}
                        >
                          <div className={`text-xs font-semibold flex items-center gap-1 ${nv.veinText}`}>
                            <span aria-hidden="true">{nv.emoji}</span>
                            <span>{n.key}</span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">{n.desc}</p>
                          <input
                            type="number"
                            min={1}
                            max={5}
                            value={activeRun.needRatings[n.key]}
                            onChange={(e) =>
                              updateActive({
                                needRatings: {
                                  ...activeRun.needRatings,
                                  [n.key]: Math.max(1, Math.min(5, Number(e.target.value))),
                                },
                              })
                            }
                            className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1 font-mono-tabular text-xs text-slate-100"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {topTiedNeeds.length > 1 && (
                    <div className="rounded border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                      <strong>⚖️ Tie-Breaker ({topTiedNeeds.join(' vs. ')}):</strong> Apply the Sequential Necessity Test — <em>"If A were satisfied, would I still need B?"</em> Select the upstream prerequisite as your true ROOT.
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <select
                      value={activeRun.rootNeed}
                      onChange={(e) => updateActive({ rootNeed: e.target.value as RootNeed })}
                      className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
                    >
                      <option value="">🧭 Select Locked ROOT Need...</option>
                      {NEEDS.map((n) => (
                        <option key={n.key} value={n.key}>
                          {ROOT_NEED_VISUALS[n.key].emoji} {n.key} (Rated {activeRun.needRatings[n.key]}/5)
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={activeRun.rootReason}
                      onChange={(e) => updateActive({ rootReason: e.target.value })}
                      placeholder="Because [specific honest reason]..."
                      className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs text-sky-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeRun.phonologicalLockSpoken}
                      onChange={(e) => updateActive({ phonologicalLockSpoken: e.target.checked })}
                      className="accent-sky-400"
                    />
                    Phonological Lock Spoken Aloud: "The main need driving this decision is{' '}
                    {activeRun.rootNeed || '[ROOT]'} because {activeRun.rootReason || '[reason]'}."
                    (Compass spawns after full sentence &amp; stays in hand until Lock Wall)
                  </label>

                  <button
                    type="button"
                    disabled={!activeRun.rootNeed || !activeRun.rootReason.trim() || !activeRun.phonologicalLockSpoken}
                    onClick={() => updateActive({ currentStation: 4, compassStatus: 'locked' })}
                    className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                  >
                    Take Compass &amp; Enter Three-Wall Flood (Room 4)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* STATION 4: THE THREE-WALL FLOOD + DOUBLE FEAR */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 4 && (() => {
                const actFilled = activeRun.actWall.filter((x) => x.trim()).length;
                const stopFilled = activeRun.stopWall.filter((x) => x.trim()).length;
                const waitFilled = activeRun.waitWall.filter((x) => x.trim()).length;
                const allWallsHaveEntry = actFilled >= 1 && stopFilled >= 1 && waitFilled >= 1;
                return (
                  <div key="st-4" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                          Layer 3 · Architecture
                        </span>
                        <h5 className="text-sm font-semibold text-slate-100 mt-0.5">
                          Room 4 — The Three-Wall Flood (ACT / STOP / WAIT)
                        </h5>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateActive({ compassStatus: 'reanchored' })}
                        className="rounded border border-sky-500/40 px-2.5 py-1 text-xs text-sky-300"
                      >
                        1s Compass Check (Whisper Re-Anchor)
                      </button>
                    </div>

                    <div className="grid gap-3 md:grid-cols-3">
                      {[
                        { key: 'actWall' as const, label: '🟢 Wall 1 · ACT (Start / Move)', count: actFilled, color: 'text-emerald-300', boxBorder: 'border-emerald-500/30' },
                        { key: 'stopWall' as const, label: '🔴 Wall 2 · STOP (Quit / End)', count: stopFilled, color: 'text-rose-300', boxBorder: 'border-rose-500/30' },
                        { key: 'waitWall' as const, label: '🟡 Wall 3 · WAIT (Delay / Watch)', count: waitFilled, color: 'text-amber-300', boxBorder: 'border-amber-500/30' },
                      ].map((wall) => (
                        <div key={wall.key} className={`rounded bg-[var(--bg-surface)] p-3 border ${wall.boxBorder} space-y-2`}>
                          <div className="flex items-center justify-between gap-1">
                            <span className={`text-xs font-semibold ${wall.color}`}>{wall.label}</span>
                            <span className="font-mono-tabular text-[11px] text-slate-400">{wall.count}/3</span>
                          </div>
                          {activeRun[wall.key].map((val, idx) => (
                            <input
                              key={idx}
                              type="text"
                              value={val}
                              onChange={(e) => {
                                const next = [...activeRun[wall.key]];
                                next[idx] = e.target.value;
                                updateActive({ [wall.key]: next });
                              }}
                              placeholder={`Option ${idx + 1}...`}
                              className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                            />
                          ))}
                        </div>
                      ))}
                    </div>

                    <input
                      type="text"
                      value={activeRun.convergenceInsight}
                      onChange={(e) => updateActive({ convergenceInsight: e.target.value })}
                      placeholder="Wall Convergence Scan (v2.1): Do options across ACT/STOP/WAIT share one underlying move?"
                      className="w-full rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
                    />

                    <div className="rounded border border-amber-500/30 bg-[var(--bg-surface)] p-4 space-y-3">
                      <div className="text-xs font-semibold text-amber-300">
                        Double Fear Excavation (The Most Important Moment in the Tower)
                      </div>
                      <div>
                        <label className="block text-xs text-slate-300 mb-1">
                          Pass 1: "What option haven’t I placed because it makes me uncomfortable?"
                        </label>
                        <input
                          type="text"
                          value={activeRun.doubleFear1}
                          onChange={(e) => updateActive({ doubleFear1: e.target.value })}
                          placeholder="Surface uncomfortable option..."
                          className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100"
                        />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <label className="text-xs text-slate-300">
                            Pass 2 (★ Critical): "What option would change something about who I am that I’m not ready to change?"
                          </label>
                          {!df2Unlocked && (
                            <button
                              type="button"
                              onClick={() => setDf2Countdown(3)}
                              disabled={df2Countdown > 0}
                              className="rounded bg-amber-500/20 border border-amber-500/40 px-2.5 py-1 text-xs font-semibold text-amber-200 whitespace-nowrap shrink-0"
                            >
                              {df2Countdown > 0 ? `Hold Silence... ${df2Countdown}s` : 'Hold 3s Silent Pause'}
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          disabled={!df2Unlocked && !activeRun.doubleFear2}
                          value={activeRun.doubleFear2}
                          onChange={(e) => updateActive({ doubleFear2: e.target.value })}
                          placeholder={
                            df2Unlocked
                              ? 'Write the identity-shift option...'
                              : 'Complete the mandatory 3-second silent pause to unlock Pass 2...'
                          }
                          className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100 disabled:opacity-50"
                        />
                      </div>
                    </div>

                    {!allWallsHaveEntry && (
                      <p className="text-[11px] text-amber-300">
                        Populate at least 1 option on each wall (ACT, STOP, WAIT) to cure ACT-clustering bias before advancing.
                      </p>
                    )}

                    <button
                      type="button"
                      disabled={!allWallsHaveEntry || !activeRun.doubleFear1.trim() || !activeRun.doubleFear2.trim()}
                      onClick={() => updateActive({ currentStation: 5 })}
                      className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                    >
                      Enter Temporal Corridor (Room 5)
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })()}

              {/* STATION 5: THE TEMPORAL CORRIDOR */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 5 && (
                <div key="st-5" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      Layer 3 · Architecture
                    </span>
                    <h5 className="text-sm font-semibold text-slate-100 mt-0.5">
                      Room 5 — The Temporal Corridor (Somatic-First)
                    </h5>
                  </div>
                  <p className="text-xs text-slate-400">
                    Inhabit 1-year and 3-year futures across each doorway first. Tag each with ONE somatic word (e.g., "Alive", "Heavy", "Numb"). Body testimony beats neat rationalization—check White Hat facts first, and pause if new evidence or healthy fear conflicts.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      { key: 'commitWord' as const, label: 'COMMIT · inhabit 1yr, 3yr future', color: 'text-emerald-300' },
                      { key: 'holdWord' as const, label: 'HOLD · cost of delay', color: 'text-amber-300' },
                      { key: 'exitWord' as const, label: 'EXIT · opposite decision', color: 'text-sky-300' },
                    ].map((r) => (
                      <div key={r.key} className="rounded bg-[var(--bg-surface)] p-3 border border-slate-800">
                        <label className={`block text-xs font-semibold mb-1.5 ${r.color}`}>{r.label}</label>
                        <input
                          type="text"
                          value={activeRun.temporalVerdicts[r.key]}
                          onChange={(e) =>
                            updateActive({
                              temporalVerdicts: { ...activeRun.temporalVerdicts, [r.key]: e.target.value },
                            })
                          }
                          placeholder="1-word somatic signal..."
                          className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                        />
                      </div>
                    ))}
                  </div>
                  <label className="flex items-start gap-2 rounded border border-sky-500/30 bg-sky-500/10 p-3 text-xs text-sky-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(activeRun.midCommitCompassOk)}
                      onChange={(e) => updateActive({ midCommitCompassOk: e.target.checked })}
                      className="mt-0.5 accent-sky-400"
                    />
                    <span>
                      <strong>Mid-COMMIT Compass check:</strong> Halfway down COMMIT, the needle still points toward{' '}
                      <span className="font-semibold text-sky-100">{activeRun.rootNeed || 'my locked ROOT'}</span>{' '}
                      (not people-pleasing or avoidance).
                    </span>
                  </label>
                  <button
                    type="button"
                    disabled={
                      !activeRun.temporalVerdicts.commitWord.trim() ||
                      !activeRun.temporalVerdicts.holdWord.trim() ||
                      !activeRun.temporalVerdicts.exitWord.trim()
                    }
                    onClick={() => updateActive({ currentStation: 6 })}
                    className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                  >
                    Sit at Hexagonal Table (Room 6)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* STATION 6: THE HEXAGONAL TABLE */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 6 && (
                <div key="st-6" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                        Layer 3 · Architecture
                      </span>
                      <h5 className="text-sm font-semibold text-slate-100 mt-0.5">
                        Room 6 — The Hexagonal Table (Analysis AFTER Body Speaks)
                      </h5>
                    </div>
                    <button
                      type="button"
                      onClick={() => updateActive({ currentStation: 3, compassStatus: 'wobbling' })}
                      className="inline-flex items-center gap-1 rounded border border-amber-500/40 px-2.5 py-1 text-xs text-amber-300"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Needle Drifting? Return to ROOT Stone
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        key: 'white' as const,
                        label: '⚪ White Chair · Hard Facts',
                        hint: 'Only verifiable numbers, dates, and what actually happened.',
                        placeholder: 'Cold facts only...',
                      },
                      {
                        key: 'red' as const,
                        label: '❤️ Red Chair · Gut Signal',
                        hint: 'Raw felt reaction right now without explaining it away.',
                        placeholder: 'Tight throat, relieved, wary...',
                      },
                      {
                        key: 'black' as const,
                        label: '⚫ Black Chair · Worst Outcome',
                        hint: 'Is it survivable? Name the real downside plainly.',
                        placeholder: 'Worst case — and is it survivable?',
                      },
                      {
                        key: 'yellow' as const,
                        label: '🟡 Yellow Chair · Best Upside',
                        hint: 'Realistic payoff if this goes well.',
                        placeholder: 'Best realistic outcome...',
                      },
                      {
                        key: 'green' as const,
                        label: '🟢 Green Chair · Transformation (Not Softening)',
                        hint: 'Softening: "Drop it to keep peace." Transformation: "Propose a clear split-payment schedule."',
                        placeholder: 'Upgrade delivery while keeping truth intact...',
                      },
                      {
                        key: 'blue' as const,
                        label: '🔵 Blue Chair · Timing & Missing Data',
                        hint: 'If load-bearing data is missing, pause & gather it before committing.',
                        placeholder: 'First timing step — or missing data to gather...',
                      },
                    ].map((c) => (
                      <div key={c.key} className="rounded bg-[var(--bg-surface)] p-3 border border-slate-800 space-y-1.5">
                        <label className="block text-xs font-semibold text-slate-200">{c.label}</label>
                        <p className="text-[11px] text-slate-400 leading-snug">{c.hint}</p>
                        <input
                          type="text"
                          value={activeRun.sixChairs[c.key]}
                          onChange={(e) =>
                            updateActive({
                              sixChairs: { ...activeRun.sixChairs, [c.key]: e.target.value },
                            })
                          }
                          placeholder={c.placeholder}
                          className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                        />
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={Object.values(activeRun.sixChairs).some((v) => !v.trim())}
                    onClick={() => updateActive({ currentStation: 7 })}
                    className="inline-flex items-center gap-1.5 rounded bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 disabled:opacity-40"
                  >
                    Approach Lock Wall (Room 7)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* STATION 7: THE LOCK WALL */}
              {activeRun.status === 'in_progress' && activeRun.currentStation === 7 && (
                <div key="st-7" className="rounded-md bg-[var(--bg-canvas)] p-5 border border-slate-800 space-y-4 animate-cockpit-enter">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                      Layer 3 · Architecture
                    </span>
                    <div className="flex items-center gap-2 text-sky-300 text-sm font-semibold mt-0.5">
                      <Lock className="w-4 h-4" />
                      Room 7 — The Lock Wall (6 Regions · Integrated Multi-Channel Encoding)
                    </div>
                  </div>
                  <p className="text-xs text-slate-400">
                    H4.4 inscription engaging{' '}
                    {FORGE_6_REGIONS.map((r) => r.region.replace(/^\d+\.\s*/, '').replace(/\s*\(.*?\)/, '')).join(', ')}{' '}
                    together via integrated multi-channel encoding: "I choose [option] because [ROOT]. Lock Time: exact clock time for first action."
                  </p>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      value={activeRun.lockWallOption}
                      onChange={(e) => updateActive({ lockWallOption: e.target.value })}
                      placeholder="I choose [specific option]..."
                      className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
                    />
                    <input
                      type="text"
                      value={activeRun.lockWallClockTime}
                      onChange={(e) => updateActive({ lockWallClockTime: e.target.value })}
                      placeholder="Lock Time (e.g. 5:30 PM)..."
                      className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
                    />
                    <input
                      type="text"
                      value={activeRun.lockWallFirstAction}
                      onChange={(e) => updateActive({ lockWallFirstAction: e.target.value })}
                      placeholder="<5m external trace (send text/email)..."
                      className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-2 text-xs text-slate-100"
                    />
                  </div>

                  {lockValidationError && <p className="text-xs text-rose-400">{lockValidationError}</p>}

                  <div className="rounded border border-sky-500/30 bg-[var(--bg-surface)] p-3 text-xs">
                    <span className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
                      Live Stone Inscription Preview
                    </span>
                    <p className="mt-1 font-editorial italic text-sm text-slate-100">
                      "I choose {activeRun.lockWallOption.trim() || '[option]'} because{' '}
                      {activeRun.rootNeed || '[ROOT]'}. At{' '}
                      {activeRun.lockWallClockTime.trim() || '[exact clock time]'} I will{' '}
                      {activeRun.lockWallFirstAction.trim() || '[<5m external trace]'}."
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleLockWallSubmit}
                      className="rounded bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                    >
                      Post-Inscription Body Check = YES (Seal Decision)
                    </button>
                    <button
                      type="button"
                      onClick={() => updateActive({ currentStation: 3, compassStatus: 'wobbling' })}
                      className="rounded border border-rose-500/40 px-3.5 py-2 text-xs text-rose-300 hover:bg-rose-500/10"
                    >
                      Body Check = NO (Exit to Room 3 ROOT Stone)
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    If the Post-Inscription Body Check says <strong>No</strong>, do not merely reword the Lock Wall sentence—check ROOT upstream at Station 3.
                  </p>
                </div>
              )}

              {/* HALTED AT MIRROR GATE */}
              {activeRun.status === 'halted' && (
                <div key="st-halted" className="rounded-md border border-rose-500/40 bg-rose-500/10 p-5 space-y-3 text-xs animate-result-lock">
                  <div className="flex items-center gap-2 font-semibold text-rose-300 text-sm">
                    <PauseOctagon className="w-4 h-4" />
                    {(activeRun.mirrorRetryCount ?? 0) >= 1
                      ? '🛑 Session Ended at Room 2 (Two Clouded Looks)'
                      : '🛑 Session Ended at Room 2 (Unnameable Fog)'}
                  </div>
                  <p className="text-slate-200 leading-relaxed">
                    {(activeRun.mirrorRetryCount ?? 0) >= 1
                      ? 'The Mirror Gate stayed clouded after your one allowed retry to Station 1. Continuing now risks locking blind bias into the decision—step away cleanly and return later.'
                      : 'Continuing through the Tower while carrying unnameable emotional fog risks locking blind bias into the Lock Wall. Stop cleanly, let rest settle the emotional tone, and return later.'}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      updateActive({
                        status: 'in_progress',
                        currentStation: 0,
                        postClosetHeat: 4,
                        mirrorCheckDone: false,
                        mirrorState: undefined,
                        cloudedEmotionNote: undefined,
                        mirrorRetryCount: 0,
                      })
                    }
                    className="rounded bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    Resume Fresh Later (Reset at Gate ≤5/10)
                  </button>
                </div>
              )}

              {/* COMPLETED */}
              {activeRun.status === 'completed' && (
                <div key="st-completed" className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-4 space-y-2 animate-result-lock">
                  <div className="text-xs font-semibold text-emerald-300">
                    ✅ Lock Wall Sealed · 6-Region Binding Complete
                  </div>
                  <p className="font-editorial text-base italic text-white">"{activeRun.lockWallFormula}"</p>
                  <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                    <span>Emotion Burned: {activeRun.incineratedEmotion}</span>
                    {activeRun.cloudedEmotionNote && (
                      <>
                        <span>·</span>
                        <span>Mirror Reset: {activeRun.cloudedEmotionNote}</span>
                      </>
                    )}
                    <span>·</span>
                    <span>Double Fear 2: {activeRun.doubleFear2}</span>
                    <span>·</span>
                    <label className="inline-flex items-center gap-1.5">
                      30-Day Satisfaction (1–10):
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={activeRun.satisfaction30Day ?? ''}
                        onChange={(e) => updateActive({ satisfaction30Day: Number(e.target.value) })}
                        className="w-14 rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-0.5 font-mono-tabular text-xs"
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* BYPASSED */}
              {activeRun.status === 'bypassed' && (
                <div className="rounded-md border border-amber-500/40 bg-amber-500/10 p-4 text-xs text-amber-200">
                  <strong>Exited via Bypass Shaft:</strong> Real decision identified as "{activeRun.bypassRealDecision}".
                </div>
              )}
            </div>
          )}

          {/* Post-Tower Archive & 30/90-Day Audit Log */}
          <div className="rounded-lg border border-slate-700/50 bg-[var(--bg-surface)] p-5">
            <div className="flex items-center justify-between border-b border-slate-700/50 pb-3">
              <h4 className="text-sm font-semibold text-slate-100">
                Post-Tower Diagnostic Log &amp; 30/90-Day Audits
              </h4>
              <span className="font-mono-tabular text-xs text-slate-400">{runs.length} climbs</span>
            </div>
            {runs.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">
                No Forge Tower climbs recorded yet. Enter a real decision above to begin Station 0.
              </p>
            ) : (
              <div className="divide-y divide-slate-800">
                {runs.map((r) => (
                  <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveRunId(r.id)}
                      className="text-left hover:text-sky-300 transition-colors"
                    >
                      <div className="font-semibold text-slate-100">{r.title}</div>
                      <div className="text-slate-400">
                        {r.createdAt.slice(0, 10)} · {r.rootNeed || 'ROOT pending'} ·{' '}
                        {r.status === 'completed'
                          ? 'Sealed at Lock Wall'
                          : r.status === 'bypassed'
                          ? 'Bypassed'
                          : r.status === 'halted'
                          ? 'Halted (Unnameable Fog)'
                          : `Station ${r.currentStation}`}
                      </div>
                    </button>
                    <div className="flex items-center gap-3">
                      {r.satisfaction30Day !== undefined && (
                        <span className="font-mono-tabular text-emerald-300">
                          30d Audit: {r.satisfaction30Day}/10
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteRun(r.id);
                          if (activeRunId === r.id) {
                            const fallback = runs.find((other) => other.id !== r.id);
                            setActiveRunId(fallback?.id || null);
                          }
                        }}
                        aria-label="Delete run"
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
