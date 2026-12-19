import React, { useEffect, useState } from 'react';
import { getLocalIsoDate } from '../store/useCosStore';
import {
  Check,
  Compass,
  Play,
  Plus,
  RotateCcw,
  Shuffle,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { PHASE6_EXTENDED } from '../data/extendedManualData';
import { DOMAIN_PALETTES, GLYPH_VISUALS } from '../data/visualSemantics';
import type {
  BlindspotAuditEntry,
  KnowledgeMapNode,
  MemoryPalace,
  MentalModelArchetype,
  MentalModelEntry,
  PalaceSpot,
  PatternEntry,
} from '../types/cos';
import { DeepDiveButton } from './DeepDive';
import { FOOL_MODE_CORE, FOOL_PALACE_TAB_GUIDES } from '../data/foolModeData';
import {
  FoolWhyAndReuseStrip,
  OneRuleAnchor,
  ThompsonReassuranceBanner,
  useReadingTone,
} from './FoolModeKit';

interface PalaceAndPatternProps {
  palaces: MemoryPalace[];
  patterns: PatternEntry[];
  blindspotAudits: BlindspotAuditEntry[];
  knowledgeNodes: KnowledgeMapNode[];
  mentalModels: MentalModelEntry[];
  onUpdateSpot: (palaceId: string, spotIndex: number, updater: (s: PalaceSpot) => PalaceSpot) => void;
  onUpdatePalaceMeta: (palaceId: string, physicalSpace: string, corridor: string) => void;
  onAddPattern: (p: Omit<PatternEntry, 'id' | 'createdAt'>) => void;
  onDeletePattern: (id: string) => void;
  onAddAudit: (a: Omit<BlindspotAuditEntry, 'id'>) => void;
  onAddKnowledgeNode: (n: Omit<KnowledgeMapNode, 'id'>) => void;
  onDeleteKnowledgeNode: (id: string) => void;
  onAddMentalModel: (m: Omit<MentalModelEntry, 'id' | 'createdAt'>) => void;
  onDeleteMentalModel: (id: string) => void;
}

export const PalaceArchitect: React.FC<{
  palaces: MemoryPalace[];
  onUpdateSpot: (palaceId: string, spotIndex: number, updater: (s: PalaceSpot) => PalaceSpot) => void;
  onUpdatePalaceMeta: (palaceId: string, physicalSpace: string, corridor: string) => void;
  initialPalaceNumber?: number;
}> = ({ palaces, onUpdateSpot, onUpdatePalaceMeta, initialPalaceNumber = 1 }) => {
  const [selectedNum, setSelectedNum] = useState(initialPalaceNumber);
  const [editingSpotIdx, setEditingSpotIdx] = useState<number>(1);
  const [jumpSpot, setJumpSpot] = useState<PalaceSpot | null>(null);
  const [jumpRevealed, setJumpRevealed] = useState(false);

  // Cross-palace sweep stopwatch (<5 min gate)
  const [sweepRunning, setSweepRunning] = useState(false);
  const [sweepSec, setSweepSec] = useState(0);

  // Palace 1 30-second Scrub Walk countdown timer
  const [scrubRunning, setScrubRunning] = useState(false);
  const [scrubLeft, setScrubLeft] = useState(30);
  const [scrubDone, setScrubDone] = useState(false);

  // Sub-zone form
  const [subPos, setSubPos] = useState<'Top' | 'Middle' | 'Bottom'>('Top');
  const [subLabel, setSubLabel] = useState('');
  const [subImage, setSubImage] = useState('');

  useEffect(() => {
    if (!sweepRunning) return;
    const id = window.setInterval(() => setSweepSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [sweepRunning]);

  useEffect(() => {
    if (!scrubRunning) return;
    const id = window.setInterval(() => {
      setScrubLeft((prev) => {
        if (prev <= 1) {
          setScrubRunning(false);
          setScrubDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [scrubRunning]);

  const palace = palaces.find((p) => p.number === selectedNum) || palaces[0];
  const activeSpot = palace.spots.find((s) => s.index === editingSpotIdx) || palace.spots[0];

  const encodedCount = palace.spots.filter((s) => s.inscribedWord.trim().length > 0).length;
  const subZoneCount = palace.spots.reduce((acc, s) => acc + s.subZones.length, 0);

  const canAddSubZone = (spot: PalaceSpot) => {
    if (!spot.lastSubZoneAddedAt) return true;
    const hours = (Date.now() - new Date(spot.lastSubZoneAddedAt).getTime()) / 3600000;
    return hours >= 24;
  };

  const triggerRandomJump = () => {
    const pool = palace.spots.filter((s) => s.inscribedWord.trim().length > 0);
    const source = pool.length > 0 ? pool : palace.spots;
    const picked = source[Math.floor(Math.random() * source.length)];
    setJumpSpot(picked);
    setJumpRevealed(false);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex w-full sm:w-auto overflow-x-auto gap-1.5 rounded-lg bg-[var(--bg-canvas)] p-1 border border-slate-700/50">
          {palaces.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setSelectedNum(p.number);
                setEditingSpotIdx(1);
                setJumpSpot(null);
              }}
              className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors ${
                selectedNum === p.number
                  ? 'bg-violet-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-[var(--bg-elevated)]'
              }`}
            >
              {p.type === 'landscape' ? '🌲 ' : '🏠 '}
              P{p.number} · {p.type === 'landscape' ? 'Landscape' : p.name.split('· ')[1]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={triggerRandomJump}
            className="inline-flex items-center gap-1.5 rounded border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Direct-Access Jump Quiz
          </button>
          <button
            onClick={() => setSweepRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-1.5 font-mono-tabular text-xs text-slate-200"
          >
            <Play className="w-3 h-3 text-emerald-400" />
            Sweep: {Math.floor(sweepSec / 60)}:{String(sweepSec % 60).padStart(2, '0')} (&lt;5m)
          </button>
          {sweepSec > 0 && (
            <button
              onClick={() => {
                setSweepRunning(false);
                setSweepSec(0);
              }}
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {jumpSpot && (
        <div className="rounded-md border border-sky-500/40 bg-[var(--bg-canvas)] p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs text-sky-400">Shuffled Direct-Access Check (&lt;3s target)</div>
            <div className="text-sm font-semibold text-white mt-0.5">
              Jump straight to Spot {jumpSpot.index}: {jumpSpot.locusName} — What is inscribed &amp; happening here?
            </div>
            {jumpRevealed && (
              <div className="mt-2 text-xs text-emerald-300">
                Word: <strong>{jumpSpot.inscribedWord || '(Empty locus)'}</strong> · SASEB:{' '}
                {jumpSpot.sasebImage || '(No image logged yet)'}
              </div>
            )}
          </div>
          <button
            onClick={() => setJumpRevealed((r) => !r)}
            className="rounded bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
          >
            {jumpRevealed ? 'Hide Answer' : 'Reveal Spot'}
          </button>
        </div>
      )}

      {/* Palace Domain & Transit Corridor Header */}
      <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 grid gap-3 sm:grid-cols-3">
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400">Assigned Domain (Zero Cross-Contamination)</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[11px] font-medium ${
                palace.id === 'palace-1'
                  ? 'bg-slate-800 text-slate-300 border border-slate-600/60'
                  : 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
              }`}
            >
              {palace.id === 'palace-1' ? '🌧️ Temp Filter: B&W / Rain' : '☀️ Lighting Tag: Bright Daylight'}
            </span>
          </div>
          <div className="text-sm font-semibold text-slate-100 mt-0.5">{palace.domain}</div>
          <div className="text-xs text-slate-400 mt-1 font-mono-tabular">
            {encodedCount}/{palace.spots.length} base loci · {subZoneCount} sub-zones · Target {palace.targetCapacity}
          </div>
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Your Physical Room / Route</label>
          <input
            type="text"
            value={palace.physicalSpace}
            onChange={(e) => onUpdatePalaceMeta(palace.id, e.target.value, palace.transitCorridorToNext)}
            className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Transit Corridor to Next Palace</label>
          <input
            type="text"
            value={palace.transitCorridorToNext}
            onChange={(e) => onUpdatePalaceMeta(palace.id, palace.physicalSpace, e.target.value)}
            className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
          />
        </div>
      </div>

      {/* Palace 1 / Temporary Sub-Zones: 3-Step Ghost-Image Clearing Protocol */}
      {palace.id === 'palace-1' && (
        <div className="rounded-lg border border-amber-500/35 bg-[var(--bg-surface)] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-amber-300">
                🧹 {PHASE6_EXTENDED.ghostClearingProtocol.title}
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {PHASE6_EXTENDED.ghostClearingProtocol.intro}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (scrubRunning) {
                    setScrubRunning(false);
                  } else {
                    setScrubDone(false);
                    if (scrubLeft === 0) setScrubLeft(30);
                    setScrubRunning(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded border border-amber-500/40 bg-amber-500/15 px-3 py-1.5 font-mono-tabular text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
              >
                <Play className="w-3 h-3" />
                {scrubRunning
                  ? `Scrub Walk: ${scrubLeft}s`
                  : scrubDone
                  ? 'Scrub Walk Done ✓'
                  : 'Start 30s Scrub Walk'}
              </button>
              {(scrubRunning || scrubLeft < 30 || scrubDone) && (
                <button
                  type="button"
                  onClick={() => {
                    setScrubRunning(false);
                    setScrubLeft(30);
                    setScrubDone(false);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {PHASE6_EXTENDED.ghostClearingProtocol.steps.map((s) => (
              <div
                key={s.step}
                className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-1 text-xs"
              >
                <div className="font-semibold text-slate-100">{s.step}</div>
                <p className="text-slate-400 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2-Column Split: Spot Route List + Active Spot Editor */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-3 max-h-[240px] lg:max-h-[480px] overflow-y-auto divide-y divide-slate-800/70">
          {palace.spots.map((spot) => {
            const active = spot.index === activeSpot.index;
            const sasebDone = Object.values(spot.sasebChecks).filter(Boolean).length;
            return (
              <button
                key={spot.index}
                onClick={() => setEditingSpotIdx(spot.index)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 text-left text-xs rounded transition-colors ${
                  active ? 'bg-sky-500/15 text-sky-200' : 'hover:bg-[var(--bg-elevated)] text-slate-300'
                }`}
              >
                <div className="truncate">
                  <span className="font-mono-tabular text-slate-500 mr-2">
                    {spot.inscribedWord ? '✅' : '·'} {String(spot.index).padStart(2, '0')}
                  </span>
                  <span className="font-medium">{spot.locusName}</span>
                  {spot.inscribedWord && (
                    <span className="ml-2 text-emerald-400">· {spot.inscribedWord}</span>
                  )}
                </div>
                <span className="font-mono-tabular text-[11px] text-slate-400 shrink-0">
                  {sasebDone}/5 · {spot.subZones.length}sz
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/50 pb-3">
            <div>
              <span className="text-xs text-sky-400">
                Spot {activeSpot.index} · H4.4 Inscription + 5 SASEB Rules
              </span>
              <input
                type="text"
                value={activeSpot.locusName}
                onChange={(e) =>
                  onUpdateSpot(palace.id, activeSpot.index, (s) => ({
                    ...s,
                    locusName: e.target.value,
                  }))
                }
                className="mt-1 block w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 text-sm font-semibold text-white"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <label className="block text-xs text-slate-400">
                  1. H4.4 Inner Scribe Word Label (Inscribe stroke-by-stroke onto surface FIRST)
                </label>
                <DeepDiveButton id="inner-scribe" compact label="Why Inner Scribe works" />
              </div>
              <input
                type="text"
                value={activeSpot.inscribedWord}
                onChange={(e) =>
                  onUpdateSpot(palace.id, activeSpot.index, (s) => ({
                    ...s,
                    inscribedWord: e.target.value,
                  }))
                }
                placeholder="Target word / concept inscribed on this locus..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100"
              />
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <label className="block text-xs text-slate-400">
                  2. SASEB 3D Sensory-Rich Scene (Must physically alter the locus)
                </label>
                <DeepDiveButton id="saseb" compact label="Why SASEB works" />
              </div>
              <textarea
                rows={2}
                value={activeSpot.sasebImage}
                onChange={(e) =>
                  onUpdateSpot(palace.id, activeSpot.index, (s) => ({
                    ...s,
                    sasebImage: e.target.value,
                  }))
                }
                placeholder="e.g., A giant exploding apple jammed onto the doorknob dripping freezing sticky juice..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-3 py-2 text-xs text-slate-100"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { k: 'size', label: 'S · Size (Giant/Micro)' },
                  { k: 'action', label: 'A · Action (Explode/Crash)' },
                  { k: 'senses', label: 'S · 3+ Senses' },
                  { k: 'emotion', label: 'E · Emotion' },
                  { k: 'bizarre', label: 'B · Physics-Breaking' },
                ] as const
              ).map((rule) => {
                const checked = activeSpot.sasebChecks[rule.k];
                return (
                  <button
                    key={rule.k}
                    type="button"
                    onClick={() =>
                      onUpdateSpot(palace.id, activeSpot.index, (s) => ({
                        ...s,
                        sasebChecks: { ...s.sasebChecks, [rule.k]: !checked },
                      }))
                    }
                    className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs border transition-colors ${
                      checked
                        ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200'
                        : 'border-slate-700 bg-[var(--bg-canvas)] text-slate-400'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                    {rule.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sub-Zones (Phase 6) */}
          <div className="border-t border-slate-700/50 pt-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-amber-300">
                  Phase 6 Sub-Zones (Top / Middle / Bottom · 24h Spacing Rule)
                </span>
                <DeepDiveButton id="sub-zones" compact label="Why 24h spacing" />
              </div>
              {!canAddSubZone(activeSpot) && (
                <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
                  <AlertCircle className="w-3.5 h-3.5" />
                  24h gap active (let base/previous image consolidate before stacking)
                </span>
              )}
            </div>

            {activeSpot.subZones.length > 0 && (
              <div className="space-y-1.5">
                {activeSpot.subZones.map((sz, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-2 rounded bg-[var(--bg-canvas)] px-3 py-2 text-xs border border-slate-800"
                  >
                    <div>
                      <span className="font-semibold text-sky-300">{sz.position}:</span>{' '}
                      <span className="text-slate-100">{sz.label}</span>
                      {sz.sasebImage && (
                        <span className="text-slate-400"> — {sz.sasebImage}</span>
                      )}
                    </div>
                    <button
                      onClick={() =>
                        onUpdateSpot(palace.id, activeSpot.index, (s) => ({
                          ...s,
                          subZones: s.subZones.filter((_, i) => i !== idx),
                        }))
                      }
                      className="text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="grid gap-2 sm:grid-cols-4">
              <select
                value={subPos}
                onChange={(e) => setSubPos(e.target.value as 'Top' | 'Middle' | 'Bottom')}
                className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1.5 text-xs text-slate-100"
              >
                <option value="Top">Top</option>
                <option value="Middle">Middle</option>
                <option value="Bottom">Bottom</option>
              </select>
              <input
                type="text"
                value={subLabel}
                onChange={(e) => setSubLabel(e.target.value)}
                placeholder="Sub-zone word..."
                className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <input
                type="text"
                value={subImage}
                onChange={(e) => setSubImage(e.target.value)}
                placeholder="SASEB cue..."
                className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <button
                type="button"
                onClick={() => {
                  if (!subLabel.trim()) return;
                  const now = new Date().toISOString();
                  onUpdateSpot(palace.id, activeSpot.index, (s) => ({
                    ...s,
                    lastSubZoneAddedAt: now,
                    subZones: [
                      ...s.subZones,
                      { position: subPos, label: subLabel.trim(), sasebImage: subImage.trim(), createdAt: now },
                    ],
                  }));
                  setSubLabel('');
                  setSubImage('');
                }}
                className="inline-flex items-center justify-center gap-1 rounded bg-sky-500/15 border border-sky-500/40 px-3 py-1.5 text-xs font-semibold text-sky-300"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Sub-Zone
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PatternAndKnowledgeStudio: React.FC<PalaceAndPatternProps> = ({
  palaces,
  patterns,
  blindspotAudits,
  knowledgeNodes,
  mentalModels,
  onUpdateSpot,
  onUpdatePalaceMeta,
  onAddPattern,
  onDeletePattern,
  onAddAudit,
  onAddKnowledgeNode,
  onDeleteKnowledgeNode,
  onAddMentalModel,
  onDeleteMentalModel,
}) => {
  const [subTab, setSubTab] = useState<'palaces' | 'patterns' | 'knowledge' | 'models'>('palaces');

  // Pattern form
  const [patTitle, setPatTitle] = useState('');
  const [patCat, setPatCat] = useState('Decision Strategy');
  const [patMech, setPatMech] = useState('');
  const [patGlyph, setPatGlyph] = useState<'SPARK' | 'WEB' | 'PRISM' | 'BLOOM'>('PRISM');
  const [patSpot, setPatSpot] = useState('Palace 5 · Spot 1');
  const [patCounter, setPatCounter] = useState('');
  const [patFilter, setPatFilter] = useState('');

  // Blindspot audit form
  const [auditEvent, setAuditEvent] = useState('');
  const [auditDistortion, setAuditDistortion] = useState('');
  const [auditBias, setAuditBias] = useState('');
  const [auditRule, setAuditRule] = useState('');

  // Knowledge node form
  const [knSubject, setKnSubject] = useState('Neurobiology COS');
  const [knLabel, setKnLabel] = useState('');
  const [knLinks, setKnLinks] = useState('');
  const [knKind, setKnKind] = useState<'structure' | 'process'>('process');
  const [knPriority, setKnPriority] = useState<'core' | 'unclear' | 'normal'>('core');
  const [selectedKnId, setSelectedKnId] = useState<string | null>(null);

  // Mental Model form
  const [mmTitle, setMmTitle] = useState('');
  const [mmArch, setMmArch] = useState<MentalModelArchetype>('Feedback Loop');
  const [mmRule, setMmRule] = useState('');
  const [mmExamples, setMmExamples] = useState('');
  const [mmAnchor, setMmAnchor] = useState('Palace 3 · Spot 1');

  const filteredPatterns = patterns.filter(
    (p) =>
      p.title.toLowerCase().includes(patFilter.toLowerCase()) ||
      p.coreMechanism.toLowerCase().includes(patFilter.toLowerCase()) ||
      p.category.toLowerCase().includes(patFilter.toLowerCase())
  );

  const { isFoolMode } = useReadingTone();

  return (
    <div className="space-y-6">
      {isFoolMode && (
        <div className="space-y-2.5">
          <ThompsonReassuranceBanner
            headline="Your brain already maps familiar rooms automatically."
            body={FOOL_MODE_CORE.palacesIntro}
            compact
          />
          <OneRuleAnchor compact />
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-violet-400">
            🏰 Spatial Architecture &amp; Pattern Alchemist
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-50">
            5-Palace Builder · 850+ Patterns · Knowledge Maps &amp; Mental Models
          </h2>
        </div>
        <div className="flex w-full sm:w-auto overflow-x-auto items-center gap-1 rounded-md bg-[var(--bg-surface)] p-1 border border-violet-500/30">
          {[
            { id: 'palaces', label: '🏰 5-Palace & Landscape' },
            { id: 'patterns', label: `🧩 Pattern Library (${patterns.length}/850)` },
            { id: 'knowledge', label: `🗺️ Knowledge Maps (${knowledgeNodes.length})` },
            { id: 'models', label: `🧠 Mental Models (${mentalModels.length}/100)` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id as 'palaces' | 'patterns' | 'knowledge' | 'models')}
              className={`px-3 py-2 sm:py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 ${
                subTab === t.id ? 'bg-violet-500 text-slate-950 font-semibold' : 'text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div key={subTab} className="animate-cockpit-enter space-y-4">
        {isFoolMode && FOOL_PALACE_TAB_GUIDES[subTab] && (
          <FoolWhyAndReuseStrip
            whyHeadache={FOOL_PALACE_TAB_GUIDES[subTab].whyHeadache}
            reusesWin={FOOL_PALACE_TAB_GUIDES[subTab].reusesWin}
            compact
          />
        )}
        {subTab === 'palaces' && (
          <PalaceArchitect
            palaces={palaces}
            onUpdateSpot={onUpdateSpot}
            onUpdatePalaceMeta={onUpdatePalaceMeta}
          />
        )}

        {subTab === 'patterns' && (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!patTitle.trim() || !patMech.trim()) return;
                onAddPattern({
                  title: patTitle.trim(),
                  category: patCat,
                  coreMechanism: patMech.trim(),
                  glyph: patGlyph,
                  palace5Spot: patSpot.trim(),
                  countermeasure: patCounter.trim(),
                });
                setPatTitle('');
                setPatMech('');
                setPatCounter('');
              }}
              className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-100">
                  H7.2 Pattern Alchemist Logger (Target: 10+ New Patterns/Week)
                </h4>
                <DeepDiveButton id="pattern-catalog" compact label="Why Palace 5 works" />
              </div>
              <div className="grid gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  value={patTitle}
                  onChange={(e) => setPatTitle(e.target.value)}
                  placeholder="Punchy Pattern Title..."
                  className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                />
                <input
                  type="text"
                  value={patCat}
                  onChange={(e) => setPatCat(e.target.value)}
                  placeholder="Domain / Category..."
                  className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                />
                <select
                  value={patGlyph}
                  onChange={(e) => setPatGlyph(e.target.value as 'SPARK' | 'WEB' | 'PRISM' | 'BLOOM')}
                  className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                >
                  <option value="SPARK">⚡ Glyph: SPARK</option>
                  <option value="WEB">🕸️ Glyph: WEB</option>
                  <option value="PRISM">💎 Glyph: PRISM</option>
                  <option value="BLOOM">🌸 Glyph: BLOOM</option>
                </select>
              </div>
              <input
                type="text"
                value={patMech}
                onChange={(e) => setPatMech(e.target.value)}
                placeholder="1-Sentence Core Causal Rule (e.g., Saying yes out of guilt delays conflict 48h)..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={patSpot}
                  onChange={(e) => setPatSpot(e.target.value)}
                  placeholder="Palace 5 Anchor Spot..."
                  className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                />
                <input
                  type="text"
                  value={patCounter}
                  onChange={(e) => setPatCounter(e.target.value)}
                  placeholder="If-Then Countermeasure..."
                  className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
                />
              </div>
              <button
                type="submit"
                className="rounded bg-violet-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-violet-400"
              >
                🧩 Anchor Pattern in Palace 5
              </button>
            </form>

            <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-100">Cataloged Patterns</h4>
                <input
                  type="text"
                  value={patFilter}
                  onChange={(e) => setPatFilter(e.target.value)}
                  placeholder="Filter patterns..."
                  className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-slate-100"
                />
              </div>
              <div className="divide-y divide-slate-800">
                {filteredPatterns.map((p) => {
                  const gv = GLYPH_VISUALS[p.glyph];
                  const pal = DOMAIN_PALETTES[gv.color];
                  return (
                    <div key={p.id} className="py-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-semibold text-slate-100">
                          {p.title}{' '}
                          <span className={`text-xs font-medium ${pal.text}`}>
                            · {gv.emoji} {p.glyph}
                          </span>
                        </div>
                        <button
                          onClick={() => onDeletePattern(p.id)}
                          className="text-slate-500 hover:text-rose-400"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-300">{p.coreMechanism}</p>
                      <p className="text-[11px] text-slate-400">
                        {p.category} · 🏰 {p.palace5Spot} · 🛡️ Countermeasure: {p.countermeasure}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* H7.1 Blindspot Hunt */}
          <div className="lg:col-span-5 space-y-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!auditEvent.trim() || !auditRule.trim()) return;
                onAddAudit({
                  date: getLocalIsoDate(),
                  eventSummary: auditEvent.trim(),
                  distortionPoint: auditDistortion.trim(),
                  biasName: auditBias.trim() || 'Unspecified Bias',
                  ifThenRule: auditRule.trim(),
                });
                setAuditEvent('');
                setAuditDistortion('');
                setAuditBias('');
                setAuditRule('');
              }}
              className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-2.5"
            >
              <h4 className="text-sm font-semibold text-slate-100">
                H7.1 Metacognitive Blindspot Hunt
              </h4>
              <input
                type="text"
                value={auditEvent}
                onChange={(e) => setAuditEvent(e.target.value)}
                placeholder="Notable decision / friction event..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <input
                type="text"
                value={auditDistortion}
                onChange={(e) => setAuditDistortion(e.target.value)}
                placeholder="Where did SPARK / WEB / PRISM distort?"
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <input
                type="text"
                value={auditBias}
                onChange={(e) => setAuditBias(e.target.value)}
                placeholder="Named Bias (e.g. Sunk-Cost Trap, Optimism Blindness)..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <input
                type="text"
                value={auditRule}
                onChange={(e) => setAuditRule(e.target.value)}
                placeholder="If-Then Countermeasure Rule..."
                className="w-full rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
              />
              <button
                type="submit"
                className="w-full rounded bg-amber-500/15 border border-amber-500/40 py-1.5 text-xs font-semibold text-amber-200"
              >
                Log Blindspot Countermeasure
              </button>
            </form>

            <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-4 space-y-2">
              <h4 className="text-xs font-semibold text-slate-300">Documented If-Then Shields</h4>
              {blindspotAudits.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">No weekly bias audits logged yet.</p>
              ) : (
                <div className="divide-y divide-slate-800">
                  {blindspotAudits.map((a) => (
                    <div key={a.id} className="py-2.5 text-xs space-y-0.5">
                      <div className="font-semibold text-amber-300">{a.biasName}</div>
                      <div className="text-slate-300">{a.eventSummary}</div>
                      <div className="text-emerald-300">Rule: {a.ifThenRule}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {subTab === 'knowledge' && (
        <div className="rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5 space-y-4">
          <p className="text-xs text-slate-400">
            H3.3 Living Knowledge Maps: Keep node labels 1–3 words long, separate Structures vs. Processes, mark high-leverage principles with ★ and unclear links with ? for your next Feynman Loop.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!knLabel.trim()) return;
              onAddKnowledgeNode({
                subject: knSubject.trim() || 'General',
                label: knLabel.trim(),
                linksTo: knLinks.trim(),
                kind: knKind,
                priority: knPriority,
              });
              setKnLabel('');
              setKnLinks('');
            }}
            className="grid gap-2 sm:grid-cols-7"
          >
            <input
              type="text"
              value={knSubject}
              onChange={(e) => setKnSubject(e.target.value)}
              placeholder="Subject..."
              className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
            />
            <input
              type="text"
              value={knLabel}
              onChange={(e) => setKnLabel(e.target.value)}
              placeholder="Node (1–3 words)..."
              className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
            />
            <select
              value={knKind}
              onChange={(e) => setKnKind(e.target.value as 'structure' | 'process')}
              className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1.5 text-xs text-slate-100"
            >
              <option value="process">Process</option>
              <option value="structure">Structure</option>
            </select>
            <input
              type="text"
              value={knLinks}
              onChange={(e) => setKnLinks(e.target.value)}
              placeholder="Causes / Requires → Node..."
              className="sm:col-span-2 rounded border border-slate-700 bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-slate-100"
            />
            <select
              value={knPriority}
              onChange={(e) => setKnPriority(e.target.value as 'core' | 'unclear' | 'normal')}
              className="rounded border border-slate-700 bg-[var(--bg-canvas)] px-2 py-1.5 text-xs text-slate-100"
            >
              <option value="core">★ Core Principle</option>
              <option value="unclear">? Needs Feynman</option>
              <option value="normal">Standard Node</option>
            </select>
            <button
              type="submit"
              className="rounded bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
            >
              Add Node
            </button>
          </form>

          {/* Interactive 2D Node-Link SVG Spatial Map */}
          {knowledgeNodes.length > 0 && (
            <div className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sky-300">2D Spatial Map Topology (Click a node to inspect links)</span>
                  <DeepDiveButton id="knowledge-map" compact label="Why 2D Maps work" />
                </div>
                <span className="text-[11px] text-slate-400">
                  ★ Gold = Core · ? Rose = Needs Feynman · Solid = Structure · Rounded = Process
                </span>
              </div>
              <svg viewBox="0 0 760 230" className="w-full h-auto rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                <defs>
                  <marker id="kn-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38BDF8" />
                  </marker>
                </defs>
                {(() => {
                  const coords = knowledgeNodes.map((n, idx) => {
                    const col = idx % 4;
                    const row = Math.floor(idx / 4);
                    return { id: n.id, x: 95 + col * 185, y: 54 + row * 82 };
                  });
                  return (
                    <>
                      {knowledgeNodes.map((src, sIdx) => {
                        const targetIdx = knowledgeNodes.findIndex(
                          (dst) =>
                            dst.id !== src.id &&
                            src.linksTo.toLowerCase().includes(dst.label.toLowerCase())
                        );
                        if (targetIdx === -1) return null;
                        const p1 = coords[sIdx];
                        const p2 = coords[targetIdx];
                        const highlighted = selectedKnId === src.id || selectedKnId === knowledgeNodes[targetIdx].id;
                        return (
                          <line
                            key={`edge-${src.id}`}
                            x1={p1.x}
                            y1={p1.y}
                            x2={p2.x}
                            y2={p2.y}
                            stroke={highlighted ? '#38BDF8' : '#334155'}
                            strokeWidth={highlighted ? '2' : '1.4'}
                            markerEnd="url(#kn-arrow)"
                          />
                        );
                      })}
                      {knowledgeNodes.map((n, idx) => {
                        const pos = coords[idx];
                        const selected = selectedKnId === n.id;
                        const stroke =
                          n.priority === 'core' ? '#F59E0B' : n.priority === 'unclear' ? '#F43F5E' : '#38BDF8';
                        return (
                          <g
                            key={n.id}
                            className="cursor-pointer"
                            onClick={() => setSelectedKnId(selected ? null : n.id)}
                          >
                            <rect
                              x={pos.x - 70}
                              y={pos.y - 22}
                              width="140"
                              height="44"
                              rx={n.kind === 'structure' ? 3 : 12}
                              fill={selected ? 'rgba(56,189,248,0.22)' : 'var(--bg-surface)'}
                              stroke={stroke}
                              strokeWidth={selected ? '2.4' : '1.4'}
                            />
                            <text x={pos.x} y={pos.y - 2} textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="600">
                              {n.priority === 'core' ? '★ ' : n.priority === 'unclear' ? '? ' : ''}
                              {n.label.slice(0, 18)}
                            </text>
                            <text x={pos.x} y={pos.y + 12} textAnchor="middle" fill="#94A3B8" fontSize="8.5">
                              {(n.linksTo || n.subject).slice(0, 22)}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()}
              </svg>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {knowledgeNodes.map((n) => (
              <div
                key={n.id}
                onClick={() => setSelectedKnId(n.id)}
                className={`rounded-md border p-3.5 flex items-start justify-between gap-2 cursor-pointer transition-colors ${
                  selectedKnId === n.id
                    ? 'border-sky-400 bg-sky-500/10'
                    : 'border-slate-700/60 bg-[var(--bg-canvas)]'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-[11px] text-slate-400">
                    {n.subject} · {n.kind === 'structure' ? 'Structure' : 'Process'}
                  </div>
                  <div className="text-sm font-semibold text-slate-100">
                    {n.priority === 'core' ? '★ ' : n.priority === 'unclear' ? '? ' : ''}
                    {n.label}
                  </div>
                  {n.linksTo && (
                    <div className="text-xs text-sky-300 flex items-center gap-1">
                      <Compass className="w-3 h-3" /> {n.linksTo}
                    </div>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteKnowledgeNode(n.id);
                  }}
                  className="text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'models' && (
        <div className="space-y-4 rounded-lg border border-slate-700/60 bg-[var(--bg-surface)] p-5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="text-sm font-semibold text-slate-100">
                Skill 14 · Mental Models Library (Target 50–100 Schemas Across 4 Archetypes)
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Compress recurring causal rules across domains: Process · Feedback Loop · Trade-Off · Threshold / Phase Shift.
              </p>
            </div>
            <DeepDiveButton id="mental-models" compact label="Why Mental Models work" />
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!mmTitle.trim() || !mmRule.trim()) return;
              onAddMentalModel({
                title: mmTitle.trim(),
                archetype: mmArch,
                rule: mmRule.trim(),
                crossDomainExamples: mmExamples.trim(),
                palaceAnchor: mmAnchor.trim(),
              });
              setMmTitle('');
              setMmRule('');
              setMmExamples('');
            }}
            className="grid gap-2.5 sm:grid-cols-2 rounded border border-slate-800 bg-[var(--bg-canvas)] p-4"
          >
            <input
              type="text"
              value={mmTitle}
              onChange={(e) => setMmTitle(e.target.value)}
              placeholder="Model Name (e.g., Activation Energy)..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            />
            <select
              value={mmArch}
              onChange={(e) => setMmArch(e.target.value as MentalModelArchetype)}
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            >
              <option value="Process">Archetype 1 · Process</option>
              <option value="Feedback Loop">Archetype 2 · Feedback Loop</option>
              <option value="Trade-Off">Archetype 3 · Trade-Off</option>
              <option value="Threshold">Archetype 4 · Threshold / Phase Shift</option>
            </select>
            <input
              type="text"
              value={mmRule}
              onChange={(e) => setMmRule(e.target.value)}
              placeholder="One-sentence causal rule..."
              className="sm:col-span-2 rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            />
            <input
              type="text"
              value={mmExamples}
              onChange={(e) => setMmExamples(e.target.value)}
              placeholder="2–3 cross-domain examples..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            />
            <input
              type="text"
              value={mmAnchor}
              onChange={(e) => setMmAnchor(e.target.value)}
              placeholder="Palace 3 / Map Anchor..."
              className="rounded border border-slate-700 bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-slate-100"
            />
            <button
              type="submit"
              className="sm:col-span-2 rounded bg-emerald-500 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              Save Mental Model Schema
            </button>
          </form>

          <div className="grid gap-3 md:grid-cols-2">
            {mentalModels.map((m) => (
              <div
                key={m.id}
                className="rounded-md border border-slate-800 bg-[var(--bg-canvas)] p-4 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="font-semibold text-emerald-300">
                    {m.title} <span className="text-slate-500 font-normal">· {m.archetype}</span>
                  </div>
                  <p className="text-slate-200 leading-relaxed">{m.rule}</p>
                  {m.crossDomainExamples && (
                    <p className="text-slate-400">Examples: {m.crossDomainExamples}</p>
                  )}
                  <p className="text-[11px] text-sky-300 font-mono-tabular">{m.palaceAnchor}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteMentalModel(m.id)}
                  className="text-slate-500 hover:text-rose-400 shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
    </div>
  );
};
