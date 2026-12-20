import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  List,
  Printer,
  Search,
  X,
} from 'lucide-react';
import {
  BRAIN_CREW_MEMBERS,
  EXIT_GATES,
  GLOBAL_BENCHMARKS,
  PHASES,
} from '../data/manualData';
import {
  ACADEMIC_PLUGIN_SCHEDULE,
  APPENDIX_A_TOOLS,
  DIAGNOSTIC_MATRIX,
  FAQ_ITEMS,
  FORGE_TOWER_MOTTO,
  FORGE_TOWER_PREREQUISITES,
  FORGE_TOWER_STATIONS,
  FORMULA_SYMBOL_LEXICON,
  GLOSSARY_TERMS,
  HLAB_PROTOCOLS,
  MAJOR_SYSTEM_00_99_BANK,
  MAJOR_SYSTEM_PAO_STARTER,
  MAJOR_SYSTEM_TABLE,
  NUMBER_PEGS_1_TO_10,
  RECORDING_PASSAGES,
  SEED_PATTERNS,
} from '../data/referenceData';
import {
  CALLOUT_CONVENTIONS,
  FORGE_6_POINT_CHEATSHEET,
  FORGE_6_REGIONS,
  FORGE_ALEX_WALKTHROUGH,
  PART_1A_DIRECTIVES,
  PART_6_EXTENDED,
  PART_7_SYNTHESIS_TABLE,
  PHASE1_BOSS_TEST_TABLE,
  PHASE1_PROTOCOL_STEPS,
  PHASE2_EXECUTION_DETAILS,
  PHASE3_EXTENDED,
  PHASE4_EXTENDED,
  PHASE5_EXTENDED,
  PHASE6_EXTENDED,
  PHASE7_8_EXTENDED,
} from '../data/extendedManualData';
import {
  SECRET_BOOSTERS_GUIDES,
  SECRET_FAST_START,
  SECRET_GROUND_RULES,
  SECRET_INTEGRATION_GUIDES,
  SECRET_MANIFESTO_LINES,
  SECRET_MANUAL_PARTS,
  SECRET_ROUTINES,
  SECRET_TRACK_A_GUIDES,
  SECRET_TRACK_B_GUIDES,
  SECRET_TRACK_C_GUIDES,
  SECRET_UPGRADE_GUIDES,
  type SecretManualPartId,
  type SecretStepGuide,
} from '../data/secretV17ManualData';
import { ScienceNotesDrawer } from './FoolModeKit';

interface SecretV17ManualModalProps {
  onClose: () => void;
}

interface SearchHit {
  key: string;
  partId: SecretManualPartId;
  anchorId: string;
  partLabel: string;
  title: string;
  snippet: string;
  resetHFilter?: boolean;
}

const StepGuideCard: React.FC<{ guide: SecretStepGuide; highlighted?: boolean }> = ({
  guide,
  highlighted = false,
}) => (
  <article
    id={`card-${guide.id}`}
    className={`rounded-lg border p-5 space-y-3.5 scroll-mt-6 transition-all duration-300 print:border-neutral-300 print:bg-white print:break-inside-avoid ${
      highlighted
        ? 'border-[#D4AF6A] bg-[#211812] ring-2 ring-[#D4AF6A]/60 shadow-[0_0_24px_rgba(212,175,106,0.22)]'
        : 'border-[#4E3D24]/70 bg-[#181210]/95'
    }`}
  >
    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3A2E1D] pb-2.5 print:border-neutral-300">
      <h3 className="font-editorial text-lg font-semibold text-[#F6ECDC] print:text-neutral-900">
        {guide.title}
      </h3>
      <span className="text-[11px] font-medium uppercase tracking-wider text-[#D4AF6A] whitespace-nowrap shrink-0 print:text-neutral-600">
        {guide.tag}
      </span>
    </div>

    <p className="text-sm leading-relaxed text-[#EEDFB9] print:text-neutral-800">{guide.oneLiner}</p>

    <div className="text-xs text-[#C7B69F] print:text-neutral-700">
      <strong className="text-[#E6C987] print:text-neutral-900">What you need:</strong> {guide.need}
    </div>

    <div className="space-y-1.5">
      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF6A] print:text-neutral-700">
        Do this step-by-step
      </div>
      <ol className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed text-[#E5DAC8] list-decimal list-inside print:text-neutral-900">
        {guide.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </div>

    <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
      <div className="rounded-md border border-[#3E3221] bg-[#120D0B] p-3 space-y-1 print:border-neutral-300 print:bg-neutral-50">
        <div className="font-semibold text-[#D8C293] print:text-neutral-900">Everyday example</div>
        <p className="leading-relaxed text-[#CEC0AA] print:text-neutral-700">{guide.example}</p>
      </div>
      <div className="rounded-md border border-[#4A2527]/70 bg-[#160D0D] p-3 space-y-1 print:border-neutral-300 print:bg-neutral-50">
        <div className="font-semibold text-[#E5A3A6] print:text-neutral-900">Common mistake → quick fix</div>
        <p className="leading-relaxed text-[#D8C1C2] print:text-neutral-700">{guide.mistake}</p>
      </div>
    </div>

    <div className="flex flex-wrap items-start justify-between gap-3 pt-1">
      <p className="text-xs text-[#B9D8C0] flex-1 min-w-[200px] print:text-neutral-800">
        <strong className="text-[#8CD29C] print:text-neutral-900">How you know it worked:</strong> {guide.check}
      </p>
      <div className="print:hidden">
        <ScienceNotesDrawer title="Science note" leadIn="" defaultOpen={false}>
          <p className="text-xs leading-relaxed text-[#D5C9B6]">{guide.scienceNote}</p>
        </ScienceNotesDrawer>
      </div>
    </div>
  </article>
);

const PartHeading: React.FC<{ num: string; title: string; subtitle: string }> = ({
  num,
  title,
  subtitle,
}) => (
  <header className="border-b border-[#5A4628]/70 pb-4 space-y-1.5">
    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF6A]">
      Part {num} · Complete v17 Manual (Fool Edition)
    </div>
    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F7EEE0]">
      {title}
    </h2>
    <p className="text-sm text-[#C7B69F] leading-relaxed">{subtitle}</p>
  </header>
);

const DOMAIN_ORDER: Array<'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6' | 'H7' | 'H8'> = [
  'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'H7', 'H8',
];

export const SecretV17ManualModal: React.FC<SecretV17ManualModalProps> = ({
  onClose,
}) => {
  const [activePartId, setActivePartId] = useState<SecretManualPartId>('part-0-welcome');
  const [searchQuery, setSearchQuery] = useState('');
  const [tocOpen, setTocOpen] = useState(false);
  const [hDomainFilter, setHDomainFilter] = useState<string>('ALL');
  const [pendingAnchorId, setPendingAnchorId] = useState<string | null>(null);
  const [highlightedAnchorId, setHighlightedAnchorId] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<'idle' | 'copied'>('idle');
  const scrollPaneRef = useRef<HTMLDivElement | null>(null);
  const readingContentRef = useRef<HTMLDivElement | null>(null);
  const highlightTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, [onClose]);

  useEffect(() => {
    if (!pendingAnchorId || searchQuery.trim()) return;
    const targetId = pendingAnchorId;
    const frame = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        let parent: HTMLElement | null = el.parentElement;
        while (parent && parent !== scrollPaneRef.current) {
          if (parent.tagName === 'DETAILS') {
            (parent as HTMLDetailsElement).open = true;
          }
          parent = parent.parentElement;
        }
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHighlightedAnchorId(targetId);
        if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
        highlightTimerRef.current = window.setTimeout(() => {
          setHighlightedAnchorId(null);
        }, 2200);
      }
      setPendingAnchorId(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activePartId, hDomainFilter, pendingAnchorId, searchQuery]);

  const jumpToPart = (
    partId: SecretManualPartId,
    options?: { anchorId?: string; resetHFilter?: boolean }
  ) => {
    setActivePartId(partId);
    setTocOpen(false);
    setSearchQuery('');
    if (options?.resetHFilter) {
      setHDomainFilter('ALL');
    }
    if (options?.anchorId) {
      setPendingAnchorId(options.anchorId);
    } else {
      setPendingAnchorId(null);
      setHighlightedAnchorId(null);
      if (scrollPaneRef.current) {
        scrollPaneRef.current.scrollTop = 0;
      }
    }
  };

  const handleCopyPart = async () => {
    const rawText = readingContentRef.current?.innerText?.trim();
    if (!rawText) return;
    const partMeta = SECRET_MANUAL_PARTS.find((p) => p.id === activePartId);
    const payload = partMeta
      ? `v17 Complete Manual (Fool Edition) — Part ${partMeta.num}: ${partMeta.title}\n\n${rawText}`
      : rawText;
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = payload;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopyState('copied');
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopyState('idle'), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const hl = (anchorId: string) =>
    highlightedAnchorId === anchorId
      ? 'border-[#D4AF6A] ring-2 ring-[#D4AF6A]/60 shadow-[0_0_24px_rgba(212,175,106,0.22)]'
      : '';

  const activeIndex = SECRET_MANUAL_PARTS.findIndex((p) => p.id === activePartId);
  const prevPart = activeIndex > 0 ? SECRET_MANUAL_PARTS[activeIndex - 1] : null;
  const nextPart =
    activeIndex >= 0 && activeIndex < SECRET_MANUAL_PARTS.length - 1
      ? SECRET_MANUAL_PARTS[activeIndex + 1]
      : null;

  const manualHLabs = useMemo(
    () =>
      HLAB_PROTOCOLS.map((h) =>
        h.code === 'H1.7'
          ? {
              ...h,
              steps: [
                'Hard Stop: The exact second your study, reading, or memory block ends, shut books and lock screens.',
                'Dark/Quiet Reset: Sit comfortably and close your eyes for 5–10 minutes (15 minutes after heavy deep-study sessions).',
                'Passive Drift: Do NOT rehearse lists, quiz yourself, or plan your day. Let thoughts float gently so your brain can replay the session on its own.',
                'Clean Exit: When the soft chime rings, open your eyes slowly, stretch, and return to your day (leave active quizzing for your next H3.1/H3.5 review block).',
              ],
            }
          : h
      ),
    []
  );

  const searchIndex = useMemo<SearchHit[]>(() => {
    const hits: SearchHit[] = [];
    const addGuides = (partId: SecretManualPartId, partLabel: string, guides: SecretStepGuide[]) => {
      for (const g of guides) {
        hits.push({
          key: `g-${g.id}`,
          partId,
          anchorId: `card-${g.id}`,
          partLabel,
          title: g.title,
          snippet: `${g.oneLiner} ${g.steps.join(' ')} ${g.example} ${g.mistake}`,
        });
      }
    };
    addGuides('part-0-welcome', 'Part 00 · Welcome', SECRET_GROUND_RULES);
    addGuides('part-1-fast-start', 'Part 01 · Fast Start', SECRET_FAST_START);
    addGuides('part-2-learning', 'Part 02 · Learning Loops', SECRET_TRACK_A_GUIDES);
    addGuides('part-3-decisions', 'Part 03 · Decisions & Forge Tower', SECRET_TRACK_B_GUIDES);
    addGuides('part-4-memory', 'Part 04 · Practical Memory', SECRET_TRACK_C_GUIDES);
    addGuides('part-5-boosters', 'Part 05 · Optional Boosters', SECRET_BOOSTERS_GUIDES);
    addGuides('part-6-upgrades', 'Part 06 · Dependency Upgrades', SECRET_UPGRADE_GUIDES);
    addGuides('part-7-integration', 'Part 07 · Integration', SECRET_INTEGRATION_GUIDES);

    hits.push({
      key: 'sec-directives',
      partId: 'part-0-welcome',
      anchorId: 'sec-directives',
      partLabel: 'Part 00 · Core Directives',
      title: '4 Core Operating Directives & Traffic-Light Rules',
      snippet: `${PART_1A_DIRECTIVES.map((d) => `${d.title} ${d.detail}`).join(' ')} ${CALLOUT_CONVENTIONS.map((c) => `${c.badge} ${c.meaning}`).join(' ')} Green Yellow Red auto adjust`,
    });

    for (const m of BRAIN_CREW_MEMBERS) {
      hits.push({
        key: `crew-${m.id}`,
        partId: 'part-0-welcome',
        anchorId: `crew-${m.id}`,
        partLabel: 'Part 00 · Brain Helpers',
        title: `${m.emoji} ${m.crewName}`,
        snippet: `${m.crewAnalogy} ${m.anatomicalStructure}`,
      });
    }

    hits.push({
      key: 'sec-phase3-ext',
      partId: 'part-2-learning',
      anchorId: 'sec-phase3-ext',
      partLabel: 'Part 02 · Learning Loop Diagram',
      title: 'Phase 3 Learning Loop, Mapping & Fixes',
      snippet: `${PHASE3_EXTENDED.loopDiagram} ${PHASE3_EXTENDED.mandatoryIntegrations} ${PHASE3_EXTENDED.hardwareMapping.map((h) => `${h.p12} ${h.powers}`).join(' ')} ${PHASE3_EXTENDED.troubleshooting.map((t) => `${t.issue} ${t.fix}`).join(' ')}`,
    });

    hits.push({
      key: 'sec-phase2-ext',
      partId: 'part-3-decisions',
      anchorId: 'sec-phase2-ext',
      partLabel: 'Part 03 · 8-Step Execution',
      title: 'Version A (~145s) vs Version B (~20–30s), SWOT & 3 Missions',
      snippet: `${PHASE2_EXECUTION_DETAILS.realTalk} ${PHASE2_EXECUTION_DETAILS.versionBRules} ${PHASE2_EXECUTION_DETAILS.missions.map((m) => `${m.name} ${m.detail}`).join(' ')}`,
    });

    for (const st of FORGE_TOWER_STATIONS) {
      hits.push({
        key: `forge-${st.station}`,
        partId: 'part-3-decisions',
        anchorId: `forge-${st.station}`,
        partLabel: 'Part 03 · Forge Tower v2.1',
        title: st.name,
        snippet: `${st.subtitle} ${st.protocol.join(' ')}`,
      });
    }

    hits.push({
      key: 'sec-palace-walks',
      partId: 'part-4-memory',
      anchorId: 'sec-palace-walks',
      partLabel: 'Part 04 · Palace Blueprint',
      title: '5-Walk Palace Blueprint & Troubleshooting',
      snippet: `${PHASE1_PROTOCOL_STEPS.palaceWalks.join(' ')} ${PHASE1_PROTOCOL_STEPS.palaceTroubleshooting.map((t) => `${t.issue} ${t.fix}`).join(' ')}`,
    });

    for (const d of MAJOR_SYSTEM_TABLE) {
      hits.push({
        key: `maj-${d.digit}`,
        partId: 'part-4-memory',
        anchorId: 'sec-major-system',
        partLabel: 'Part 04 · Major System',
        title: `Major System Digit ${d.digit} (${d.consonants})`,
        snippet: `${d.memoryHook} ${d.sampleWords}`,
      });
    }

    for (const pass of RECORDING_PASSAGES) {
      hits.push({
        key: `rec-${pass.id}`,
        partId: 'part-5-boosters',
        anchorId: `rec-${pass.id}`,
        partLabel: 'Part 05 · Recording Passages',
        title: pass.rung,
        snippet: pass.text,
      });
    }

    hits.push({
      key: 'sec-phase4-ext',
      partId: 'part-6-upgrades',
      anchorId: 'sec-phase4-ext',
      partLabel: 'Part 06 · Phase 4 Glyphs',
      title: '4-Month Glyph Ladder & H5.1–H5.3 Analyst Toolkit',
      snippet: `${PHASE4_EXTENDED.pipelineDiagram} ${PHASE4_EXTENDED.installationLadder.map((l) => `${l.month} ${l.detail}`).join(' ')} ${PHASE4_EXTENDED.analystToolkit.map((a) => `${a.code} ${a.name} ${a.target}`).join(' ')} ${PHASE4_EXTENDED.troubleshooting.map((t) => `${t.issue} ${t.fix}`).join(' ')}`,
    });

    hits.push({
      key: 'sec-phase5-ext',
      partId: 'part-6-upgrades',
      anchorId: 'sec-phase5-ext',
      partLabel: 'Part 06 · Phase 5 Stress',
      title: 'H6.1 4-Level Ladder, Pressure Ladder & Stress Fixes',
      snippet: `${PHASE5_EXTENDED.h61Levels.join(' ')} ${PHASE5_EXTENDED.pressureLadder.map((w) => `${w.week} ${w.detail}`).join(' ')} ${PHASE5_EXTENDED.troubleshooting.map((t) => `${t.issue} ${t.fix}`).join(' ')}`,
    });

    hits.push({
      key: 'sec-phase6-ext',
      partId: 'part-6-upgrades',
      anchorId: 'sec-phase6-ext',
      partLabel: 'Part 06 · 5-Palace Expansion',
      title: '5 Palaces Table, Sub-Zones, Landscape, Portals & 8-Month Roadmap',
      snippet: `${PHASE6_EXTENDED.fivePalacesTable.map((p) => `${p.num} ${p.domain} ${p.space}`).join(' ')} ${PHASE6_EXTENDED.threeStageBuild.join(' ')} ${PHASE6_EXTENDED.subZoneMethods.join(' ')} ${PHASE6_EXTENDED.subZoneSteps} ${PHASE6_EXTENDED.landscapeStages.join(' ')} ${PHASE6_EXTENDED.crossPalaceSteps.join(' ')} ${PHASE6_EXTENDED.troubleshooting.map((t) => `${t.issue} ${t.fix}`).join(' ')}`,
    });

    hits.push({
      key: 'sec-ghost-clearing',
      partId: 'part-6-upgrades',
      anchorId: 'sec-ghost-clearing',
      partLabel: 'Part 06 · Ghost Clearing',
      title: PHASE6_EXTENDED.ghostClearingProtocol.title,
      snippet: `${PHASE6_EXTENDED.ghostClearingProtocol.intro} ${PHASE6_EXTENDED.ghostClearingProtocol.steps.map((s) => `${s.step} ${s.detail}`).join(' ')}`,
    });

    for (const pat of SEED_PATTERNS) {
      hits.push({
        key: `pat-${pat.id}`,
        partId: 'part-7-integration',
        anchorId: `pat-${pat.id}`,
        partLabel: 'Part 07 · Seed Patterns',
        title: pat.title,
        snippet: `${pat.category} ${pat.coreMechanism} ${pat.glyph} ${pat.palace5Spot} ${pat.countermeasure}`,
      });
    }

    hits.push({
      key: 'sec-phase78-ext',
      partId: 'part-7-integration',
      anchorId: 'sec-phase78-ext',
      partLabel: 'Part 07 · Phase 7 & 8 Workflows',
      title: 'H7.1 Blindspot Hunt, H7.2 Pattern Workflow, H7.3 Sunday Shower & H8.3 Blocks',
      snippet: `${PHASE7_8_EXTENDED.h71BlindspotSteps.join(' ')} ${PHASE7_8_EXTENDED.h72Workflow.join(' ')} ${PHASE7_8_EXTENDED.h73BrainShowerStages.map((s) => `${s.stage} ${s.detail}`).join(' ')} ${PHASE7_8_EXTENDED.h83BlocksTable.map((b) => `${b.block} ${b.focus} ${b.tasks}`).join(' ')} ${PHASE7_8_EXTENDED.heroMode}`,
    });

    hits.push({
      key: 'sec-synthesis',
      partId: 'part-7-integration',
      anchorId: 'sec-synthesis',
      partLabel: 'Part 07 · Synthesis Table',
      title: 'How Phases 1–8 Feed Forge Tower v2.1',
      snippet: PART_7_SYNTHESIS_TABLE.map((r) => `${r.phase} ${r.build} ${r.powers}`).join(' '),
    });

    hits.push({
      key: 'sec-benchmarks',
      partId: 'part-8-roadmap',
      anchorId: 'sec-benchmarks',
      partLabel: 'Part 08 · Benchmarks',
      title: 'Global Benchmarks (Baseline → Mastery)',
      snippet: GLOBAL_BENCHMARKS.map((b) => `${b.dimension} ${b.baseline} ${b.mastery}`).join(' '),
    });

    hits.push({
      key: 'sec-boss-test',
      partId: 'part-8-roadmap',
      anchorId: 'sec-boss-test',
      partLabel: 'Part 08 · Boss Test',
      title: 'Phase 1 Boss Test (Green / Yellow / Red)',
      snippet: PHASE1_BOSS_TEST_TABLE.map((r) => `${r.skill} ${r.green} ${r.yellow} ${r.red}`).join(' '),
    });

    for (const p of PHASES) {
      hits.push({
        key: `ph-${p.id}`,
        partId: 'part-8-roadmap',
        anchorId: `ph-${p.id}`,
        partLabel: 'Part 08 · Roadmap',
        title: `${p.numberLabel} · ${p.title}`,
        snippet: `${p.kidSummary} ${p.keyExitGatesSummary} ${p.nonNegotiableRule}`,
      });
    }
    for (const g of EXIT_GATES) {
      hits.push({
        key: `gate-${g.id}`,
        partId: 'part-8-roadmap',
        anchorId: `gate-${g.id}`,
        partLabel: 'Part 08 · Exit Gates',
        title: g.title,
        snippet: `${g.target} ${g.crewHint}`,
      });
    }
    for (const h of manualHLabs) {
      hits.push({
        key: `hlab-${h.code}`,
        partId: 'part-9-hlabs',
        anchorId: `hlab-${h.code}`,
        partLabel: `Part 09 · ${h.domain} Library`,
        title: `${h.code} · ${h.title}`,
        snippet: `${h.crewAnalogy} ${h.steps.join(' ')} ${h.targetsAndGate}`,
        resetHFilter: true,
      });
    }

    hits.push({
      key: 'sec-emotion-halt',
      partId: 'part-10-fixes',
      anchorId: 'sec-emotion-halt',
      partLabel: 'Part 10 · Emotion Halt Rule',
      title: 'Diagnostic Emotion Rule (Surface vs. Unnameable Fog)',
      snippet: PART_6_EXTENDED.diagnosticEmotionRule.map((r) => `${r.state} ${r.action}`).join(' '),
    });

    for (const t of DIAGNOSTIC_MATRIX) {
      hits.push({
        key: `tr-${t.id}`,
        partId: 'part-10-fixes',
        anchorId: `tr-${t.id}`,
        partLabel: 'Part 10 · Troubleshooting',
        title: t.symptom,
        snippet: `${t.bottleneck} ${t.remediation}`,
      });
    }
    for (const gl of GLOSSARY_TERMS) {
      hits.push({
        key: `gl-${gl.term}`,
        partId: 'part-10-fixes',
        anchorId: `gl-${gl.term}`,
        partLabel: 'Part 10 · Glossary',
        title: gl.term,
        snippet: `${gl.crewNote} ${gl.definition}`,
      });
    }
    for (const f of FAQ_ITEMS) {
      hits.push({
        key: `faq-${f.question}`,
        partId: 'part-10-fixes',
        anchorId: `faq-${f.question}`,
        partLabel: 'Part 10 · FAQ',
        title: f.question,
        snippet: f.answer,
      });
    }

    hits.push({
      key: 'sec-formula-symbols',
      partId: 'part-11-routines',
      anchorId: 'sec-formula-symbols',
      partLabel: 'Part 11 · Formula Symbols',
      title: 'Formula Symbol Lexicon (+, −, ×, ÷, √, ∫, ∑, π, e, α, β, θ, λ, Δ)',
      snippet: FORMULA_SYMBOL_LEXICON.map((s) => `${s.symbol} ${s.name} ${s.defaultImage}`).join(' '),
    });

    hits.push({
      key: 'sec-number-pegs',
      partId: 'part-11-routines',
      anchorId: 'sec-number-pegs',
      partLabel: 'Part 11 · Number Pegs',
      title: 'Rhyme Number Pegs 1–10 (Gun, Shoe, Tree... Hen)',
      snippet: NUMBER_PEGS_1_TO_10.map((p) => `${p.num} ${p.peg} ${p.cue}`).join(' '),
    });

    for (const a of APPENDIX_A_TOOLS) {
      hits.push({
        key: `app-${a.id}`,
        partId: 'part-11-routines',
        anchorId: `app-${a.id}`,
        partLabel: 'Part 11 · Appendix A',
        title: `${a.number}. ${a.title}`,
        snippet: `${a.bestFor} ${a.cosIntegration}`,
      });
    }
    hits.push({
      key: 'sec-manifesto',
      partId: 'part-11-routines',
      anchorId: 'sec-manifesto',
      partLabel: 'Part 11 · Manifesto',
      title: 'Closing Manifesto (3 Pillars & 6 Promises)',
      snippet: `${PART_6_EXTENDED.manifestoSections.map((m) => `${m.heading} ${m.body}`).join(' ')} ${SECRET_MANIFESTO_LINES.join(' ')}`,
    });
    return hits;
  }, [manualHLabs]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((item) => {
        const hay = `${item.title} ${item.partLabel} ${item.snippet}`.toLowerCase();
        return tokens.every((t) => hay.includes(t));
      })
      .slice(0, 30);
  }, [searchIndex, searchQuery]);

  const filteredHLabs = useMemo(
    () =>
      hDomainFilter === 'ALL'
        ? manualHLabs
        : manualHLabs.filter((h) => h.domain === hDomainFilter),
    [hDomainFilter, manualHLabs]
  );

  const groupedToc = useMemo(() => {
    const groups: Array<'Start' | 'Day-1 Tracks' | 'Growth' | 'Reference'> = [
      'Start',
      'Day-1 Tracks',
      'Growth',
      'Reference',
    ];
    return groups.map((group) => ({
      group,
      parts: SECRET_MANUAL_PARTS.filter((p) => p.group === group),
    }));
  }, []);

  const majorBankPairs = useMemo(() => Object.entries(MAJOR_SYSTEM_00_99_BANK), []);
  const paoEntries = useMemo(() => Object.entries(MAJOR_SYSTEM_PAO_STARTER), []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Complete v17 Field Manual (Fool Edition)"
      className="secret-manual-print fixed inset-0 z-50 flex flex-col bg-[#0D0908] text-[#F5EFE4] print:static print:inset-auto print:bg-white print:text-neutral-900 print:overflow-visible"
    >
      <style>{`@media print { .secret-manual-print, .secret-manual-print * { background: transparent !important; color: #111827 !important; border-color: #d1d5db !important; box-shadow: none !important; } .secret-manual-print .print\\:hidden { display: none !important; } }`}</style>
      {/* Top Bar */}
      <header className="flex flex-wrap items-center gap-2.5 border-b border-[#4E3D24]/70 bg-[#140E0C] px-4 py-3 shrink-0 print:hidden">
        <button
          type="button"
          onClick={() => setTocOpen((o) => !o)}
          className="lg:hidden inline-flex items-center gap-1.5 rounded-md border border-[#6E5630] bg-[#1E1613] px-2.5 py-1.5 text-xs font-medium text-[#EED59F] hover:border-[#D4AF6A]"
        >
          <List className="h-3.5 w-3.5" />
          Contents
        </button>

        <div className="flex items-center gap-2 min-w-0 mr-auto">
          <BookOpen className="h-4 w-4 text-[#D4AF6A] shrink-0" />
          <div className="min-w-0">
            <div className="truncate font-editorial text-base sm:text-lg font-semibold text-[#F7EEE0] leading-tight">
              v17 Complete Manual · Fool Edition
            </div>
            <div className="hidden sm:block text-[11px] text-[#B9A78E] truncate">
              龍祥 Hidden Archive · Every step in plain English, best learning order
            </div>
          </div>
        </div>

        <label className="relative flex-1 min-w-[160px] max-w-xs">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#B9A78E]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any step, lab, or fix..."
            className="w-full rounded-md border border-[#5A4628] bg-[#0F0B0A] pl-8 pr-3 py-1.5 text-xs text-[#F5EFE4] placeholder-[#8E7D67] focus:border-[#D4AF6A] focus:outline-none"
          />
        </label>

        {!searchQuery.trim() && (
          <>
            <button
              type="button"
              onClick={handleCopyPart}
              aria-label="Copy current part as plain text"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#5A4628] bg-[#1E1613] px-2.5 py-1.5 text-xs font-medium text-[#EED59F] hover:border-[#D4AF6A] transition-colors shrink-0"
            >
              {copyState === 'copied' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#8CD29C]" />
                  <span className="text-[#8CD29C]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy Part</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print current part"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#5A4628] bg-[#1E1613] px-2.5 py-1.5 text-xs font-medium text-[#EED59F] hover:border-[#D4AF6A] transition-colors shrink-0"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close complete manual"
          className="inline-flex items-center gap-1.5 rounded-md border border-[#6E5630] bg-[#1E1613] px-3 py-1.5 text-xs font-semibold text-[#F5E7C6] hover:border-[#D4AF6A] hover:bg-[#7A1A1F]/40 transition-colors shrink-0"
        >
          <X className="h-3.5 w-3.5" />
          <span>Close</span>
        </button>
      </header>

      {/* Body Split */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden print:block print:overflow-visible">
        {/* Left Contents Rail (desktop always visible, mobile drawer) */}
        <aside
          className={`${
            tocOpen ? 'flex absolute inset-y-0 left-0 z-30 w-72 shadow-2xl' : 'hidden'
          } lg:flex lg:static lg:w-72 flex-col border-r border-[#4E3D24]/70 bg-[#120D0B] overflow-y-auto shrink-0 print:hidden`}
        >
          <div className="p-4 space-y-5">
            {groupedToc.map(({ group, parts }) => (
              <div key={group} className="space-y-1.5">
                <div className="px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B9A78E]">
                  {group}
                </div>
                {parts.map((part) => {
                  const active = part.id === activePartId && !searchQuery.trim();
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => jumpToPart(part.id)}
                      className={`w-full rounded-md px-2.5 py-2 text-left transition-colors ${
                        active
                          ? 'bg-[#7A1A1F]/35 border border-[#B8924A]/60 text-[#F7EEE0]'
                          : 'border border-transparent text-[#CFC0AA] hover:bg-[#1E1613] hover:text-[#F5EFE4]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono-tabular text-[11px] text-[#D4AF6A] shrink-0">
                          {part.num}
                        </span>
                        <span className="text-xs font-medium leading-snug">{part.title}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        {tocOpen && (
          <button
            type="button"
            aria-label="Close contents menu"
            onClick={() => setTocOpen(false)}
            className="lg:hidden absolute inset-0 z-20 bg-black/60"
          />
        )}

        {/* Main Reading Canvas */}
        <main
          ref={scrollPaneRef}
          className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8 print:overflow-visible print:px-0 print:py-0"
        >
          <div ref={readingContentRef} className="mx-auto max-w-3xl space-y-8 pb-12 print:max-w-none print:pb-0">
            {/* Search Results View */}
            {searchQuery.trim() ? (
              <section className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#5A4628]/70 pb-3">
                  <h2 className="font-editorial text-xl font-semibold text-[#F7EEE0]">
                    Search results for “{searchQuery.trim()}”
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-[#D4AF6A] hover:underline"
                  >
                    Clear search
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <p className="rounded-lg border border-[#4E3D24]/60 bg-[#181210] p-5 text-sm text-[#C7B69F]">
                    Nothing matched that phrase. Try a simpler word like <strong className="text-[#E6C987]">mirror</strong>, <strong className="text-[#E6C987]">flame</strong>, <strong className="text-[#E6C987]">ghost</strong>, <strong className="text-[#E6C987]">SWOT</strong>, <strong className="text-[#E6C987]">H1.7</strong>, or <strong className="text-[#E6C987]">peg</strong>.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {searchResults.map((hit) => (
                      <button
                        key={hit.key}
                        type="button"
                        onClick={() =>
                          jumpToPart(hit.partId, {
                            anchorId: hit.anchorId,
                            resetHFilter: hit.resetHFilter,
                          })
                        }
                        className="w-full rounded-lg border border-[#4E3D24]/60 bg-[#181210] p-4 text-left hover:border-[#D4AF6A] transition-colors space-y-1"
                      >
                        <div className="text-[11px] font-medium uppercase tracking-wider text-[#D4AF6A]">
                          {hit.partLabel}
                        </div>
                        <div className="text-sm font-semibold text-[#F7EEE0]">{hit.title}</div>
                        <p className="text-xs text-[#C7B69F] line-clamp-2 leading-relaxed">
                          {hit.snippet}
                        </p>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <>
                {/* PART 0: WELCOME */}
                {activePartId === 'part-0-welcome' && (
                  <div className="space-y-6">
                    <PartHeading
                      num="00"
                      title="Welcome & How to Use This Book"
                      subtitle="Every single move of v17 explained calmly in plain English — zero scare tactics, zero jargon wall, arranged in the smartest order to actually learn."
                    />
                    <div className="rounded-lg border border-[#5A4628]/70 bg-[#181210] p-5 space-y-3 text-sm leading-relaxed text-[#E5DAC8]">
                      <p>
                        Think of this manual as a calm friend sitting next to you at the kitchen table. You do <strong className="text-[#EED59F]">not</strong> need to read all 12 parts in one night, and you do <strong className="text-[#EED59F]">not</strong> need to finish months of warm-up drills before using the best tools.
                      </p>
                      <div className="grid gap-2.5 sm:grid-cols-3 pt-1 text-xs">
                        <button
                          type="button"
                          onClick={() => jumpToPart('part-2-learning')}
                          className="rounded-md border border-[#4E3D24] bg-[#120D0B] p-3 text-left hover:border-[#D4AF6A] transition-colors space-y-1"
                        >
                          <div className="font-semibold text-[#E6C987]">Track A · Learn Better</div>
                          <p className="text-[#C7B69F]">Active Recall, Feynman, Maps, Flashcards, Wakeful Rest.</p>
                        </button>
                        <button
                          type="button"
                          onClick={() => jumpToPart('part-3-decisions')}
                          className="rounded-md border border-[#4E3D24] bg-[#120D0B] p-3 text-left hover:border-[#D4AF6A] transition-colors space-y-1"
                        >
                          <div className="font-semibold text-[#E6C987]">Track B · Decide Clearly</div>
                          <p className="text-[#C7B69F]">Calm Check, 8-Step Chain & Forge Tower v2.1 on Day 1.</p>
                        </button>
                        <button
                          type="button"
                          onClick={() => jumpToPart('part-4-memory')}
                          className="rounded-md border border-[#4E3D24] bg-[#120D0B] p-3 text-left hover:border-[#D4AF6A] transition-colors space-y-1"
                        >
                          <div className="font-semibold text-[#E6C987]">Track C · Remember More</div>
                          <p className="text-[#C7B69F]">15-Spot Bathroom Palace, Names & Faces, Major System.</p>
                        </button>
                      </div>
                      <p className="text-xs text-[#B9A78E]">
                        Speed Thinking (1–250), Dual N-Back, Bilateral Writing, and 100-word Verbatim Recording live in Part 05 as <strong className="text-[#E6C987]">optional boosters</strong>—they never block Tracks A, B, or C.
                      </p>
                    </div>

                    <div className="space-y-4">
                      {SECRET_GROUND_RULES.map((g) => (
                        <StepGuideCard
                          key={g.id}
                          guide={g}
                          highlighted={highlightedAnchorId === `card-${g.id}`}
                        />
                      ))}
                    </div>

                    <section
                      id="sec-directives"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 scroll-mt-6 transition-all duration-300 ${hl('sec-directives')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        4 Core Directives, Traffic-Light Rules &amp; Callout Key
                      </h3>
                      <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                        {PART_1A_DIRECTIVES.map((d) => (
                          <div key={d.num} className="rounded-md border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#E6C987]">
                              {d.num} · {d.title}
                            </div>
                            <p className="text-[#CFC0AA] leading-relaxed">{d.detail}</p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3 text-xs pt-1">
                        <div className="rounded-md border border-[#3C5C42] bg-[#101812] p-3 space-y-1">
                          <div className="font-semibold text-[#8CD29C]">🟢 Green · Advance</div>
                          <p className="text-[#D4E6D7]">Hit target smoothly. Keep going or add one tiny notch next session.</p>
                        </div>
                        <div className="rounded-md border border-[#6E5630] bg-[#19140E] p-3 space-y-1">
                          <div className="font-semibold text-[#EED59F]">🟡 Yellow · Hold &amp; Polish</div>
                          <p className="text-[#E5DAC8]">Almost there. Stay at the same difficulty for 2–4 clean sessions.</p>
                        </div>
                        <div className="rounded-md border border-[#6A3032] bg-[#191011] p-3 space-y-1">
                          <div className="font-semibold text-[#E5A3A6]">🔴 Red · Drop 20% Lightly</div>
                          <p className="text-[#E3CDD0]">Two Reds in a row? Cut reps in half, protect 8.5h sleep, add Flame Seed/Spirit Zone calm warm-ups.</p>
                        </div>
                      </div>
                      <div className="grid gap-1.5 sm:grid-cols-2 text-xs border-t border-[#3E3221] pt-3">
                        {CALLOUT_CONVENTIONS.map((c) => (
                          <p key={c.badge} className="text-[#CFC0AA]">
                            <strong className="text-[#F5EFE4]">{c.badge}:</strong> {c.meaning}
                          </p>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Meet Your 8 Brain Helpers
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {BRAIN_CREW_MEMBERS.map((m) => (
                          <div
                            key={m.id}
                            id={`crew-${m.id}`}
                            className={`rounded-lg border border-[#4E3D24]/60 bg-[#181210] p-4 space-y-1.5 scroll-mt-6 transition-all duration-300 ${hl(`crew-${m.id}`)}`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-semibold text-[#F6ECDC]">
                                {m.emoji} {m.crewName}
                              </span>
                              <div className="print:hidden">
                                <ScienceNotesDrawer title="Brain part" leadIn="" defaultOpen={false}>
                                  <p className="text-xs text-[#D5C9B6]">
                                    <strong>{m.anatomicalStructure}:</strong> {m.neuroFunction}
                                  </p>
                                </ScienceNotesDrawer>
                              </div>
                            </div>
                            <p className="text-xs leading-relaxed text-[#CFC0AA]">{m.crewAnalogy}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 1: DAY-1 FAST START */}
                {activePartId === 'part-1-fast-start' && (
                  <div className="space-y-5">
                    <PartHeading
                      num="01"
                      title="Day-1 Fast Start (Your First 15 Minutes)"
                      subtitle="Skip the overthinking. Run these 4 tiny steps right now and feel how the whole system works before finishing your drink."
                    />
                    {SECRET_FAST_START.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}
                  </div>
                )}

                {/* PART 2: TRACK A LEARNING LOOPS */}
                {activePartId === 'part-2-learning' && (
                  <div className="space-y-5">
                    <PartHeading
                      num="02"
                      title="Track A · Learning Loops (Day 1 Ready)"
                      subtitle="The highest-payoff study and understanding tools in v17. Use them on real books, work docs, and skills starting today."
                    />
                    {SECRET_TRACK_A_GUIDES.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}

                    <section
                      id="sec-phase3-ext"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-phase3-ext')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Full Phase 3 Learning Loop &amp; Quick Fixes
                      </h3>
                      <div className="rounded-md border border-[#3E3221] bg-[#120D0B] p-3 font-mono-tabular text-[11px] leading-relaxed text-[#EED59F]">
                        {PHASE3_EXTENDED.loopDiagram}
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {PHASE3_EXTENDED.hardwareMapping.map((m) => (
                          <div key={m.p12} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#8CD29C]">{m.p12}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{m.powers}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[#C7B69F]">
                        <strong className="text-[#E6C987]">Built-in supports:</strong> {PHASE3_EXTENDED.mandatoryIntegrations}
                      </p>
                      <div className="grid gap-2 sm:grid-cols-2 border-t border-[#3E3221] pt-3">
                        {PHASE3_EXTENDED.troubleshooting.map((t) => (
                          <div key={t.issue} className="rounded border border-[#4A2527]/60 bg-[#140D0D] p-3 space-y-1">
                            <div className="font-semibold text-[#E5A3A6]">{t.issue}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{t.fix}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 3: TRACK B DECISIONS & FORGE TOWER v2.1 */}
                {activePartId === 'part-3-decisions' && (
                  <div className="space-y-6">
                    <PartHeading
                      num="03"
                      title="Track B · Guided Decisions & Forge Tower v2.1"
                      subtitle="Cool down first, find the honest root need, see every real option, feel the future before rationalizing, and lock one tiny real step."
                    />
                    {SECRET_TRACK_B_GUIDES.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}

                    <section
                      id="sec-phase2-ext"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-phase2-ext')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Version A (~145s) vs. Version B (~20–30s), SWOT Grid &amp; 3 Real-World Missions
                      </h3>
                      <p className="text-[#EEDFB9] leading-relaxed">{PHASE2_EXECUTION_DETAILS.realTalk}</p>
                      <p className="text-[#C7B69F] leading-relaxed">
                        <strong className="text-[#E6C987]">Graduation rule:</strong> {PHASE2_EXECUTION_DETAILS.versionBRules}
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="rounded border border-[#3C5C42] bg-[#101812] p-2.5">
                          <strong className="text-[#8CD29C]">S · Strengths:</strong> What already works inside your control?
                        </div>
                        <div className="rounded border border-[#6E5630] bg-[#19140E] p-2.5">
                          <strong className="text-[#EED59F]">W · Weaknesses:</strong> What internal gap could trip this up?
                        </div>
                        <div className="rounded border border-[#3E4F6A] bg-[#0F141C] p-2.5">
                          <strong className="text-[#9EC5F2]">O · Opportunities:</strong> What upside opens if you commit?
                        </div>
                        <div className="rounded border border-[#6A3032] bg-[#191011] p-2.5">
                          <strong className="text-[#E5A3A6]">T · Threats:</strong> What realistic outside risk must you hedge?
                        </div>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-3 pt-1">
                        {PHASE2_EXECUTION_DETAILS.missions.map((m) => (
                          <div key={m.name} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#E6C987]">{m.name}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{m.detail}</p>
                          </div>
                        ))}
                      </div>
                      <p className="text-[#B9D8C0]">
                        <strong className="text-[#8CD29C]">Field proof:</strong> Run and log 10 real-world decisions across Missions A, B, and C—revisit each outcome at 30 and 90 days.
                      </p>
                    </section>

                    <section className="rounded-lg border border-[#6E5630] bg-[#181210] p-5 space-y-4">
                      <div className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF6A]">
                          Complete Station Blueprint
                        </div>
                        <h3 className="font-editorial text-2xl font-semibold text-[#F7EEE0]">
                          Forge Tower v2.1 (Gate + Stations 1–7)
                        </h3>
                        <p className="font-editorial italic text-sm text-[#EED59F]">
                          “{FORGE_TOWER_MOTTO}”
                        </p>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 text-xs">
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                          <div className="font-semibold text-[#8CD29C]">Needed on Day 1</div>
                          <p className="text-[#E5DAC8]">{FORGE_TOWER_PREREQUISITES.dayOne.join(' · ')}</p>
                        </div>
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                          <div className="font-semibold text-[#D4AF6A]">Optional Eyes-Closed Boosters</div>
                          <p className="text-[#C7B69F]">{FORGE_TOWER_PREREQUISITES.boosters.join(' · ')}</p>
                        </div>
                      </div>
                      <p className="text-xs text-[#CFC0AA]">
                        <strong className="text-[#E6C987]">Pass rule:</strong> One direction per pass; reset cleanly to Station 1 or 3 if a gate trips.
                      </p>

                      <div className="space-y-3">
                        {FORGE_TOWER_STATIONS.map((st) => (
                          <div
                            key={st.station}
                            id={`forge-${st.station}`}
                            className={`rounded-md border border-[#4E3D24]/60 bg-[#120D0B] p-4 space-y-2 text-xs scroll-mt-6 transition-all duration-300 ${hl(`forge-${st.station}`)}`}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#F6ECDC]">{st.name}</span>
                              <span className="text-[#D4AF6A]">{st.subtitle}</span>
                            </div>
                            <ol className="space-y-1 text-[#DED2BF] list-decimal list-inside leading-relaxed">
                              {st.protocol.map((p, i) => (
                                <li key={i}>{p}</li>
                              ))}
                            </ol>
                            <div className="print:hidden">
                              <ScienceNotesDrawer title="Science note" leadIn="" defaultOpen={false}>
                                <p className="text-xs text-[#D5C9B6] leading-relaxed">{st.whyItWorks}</p>
                              </ScienceNotesDrawer>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 text-xs pt-1">
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3.5 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">
                            6 Brain Regions (Integrated Multi-Channel Encoding)
                          </div>
                          {FORGE_6_REGIONS.map((r) => (
                            <p key={r.region} className="text-[#CFC0AA]">
                              <strong className="text-[#F5EFE4]">{r.region}:</strong> {r.role}
                            </p>
                          ))}
                        </div>
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3.5 space-y-1.5">
                          <div className="font-semibold text-[#8CD29C]">6-Point Pocket Cheat Sheet</div>
                          {FORGE_6_POINT_CHEATSHEET.map((pt) => (
                            <p key={pt} className="text-[#CFC0AA]">{pt}</p>
                          ))}
                        </div>
                      </div>

                      <details className="group rounded border border-[#4E3D24]/70 bg-[#120D0B] text-xs">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3.5 py-2.5 font-semibold text-[#E6C987]">
                          <span className="inline-flex items-center gap-1.5">
                            <ChevronRight className="w-3.5 h-3.5 group-open:hidden" />
                            <ChevronDown className="w-3.5 h-3.5 hidden group-open:inline" />
                            <span>Full Room Walkthrough (Atmosphere + Alex’s Story)</span>
                          </span>
                        </summary>
                        <div className="border-t border-[#3E3221] p-3.5 space-y-3">
                          <div className="grid gap-2 sm:grid-cols-2">
                            {FORGE_TOWER_STATIONS.map((st) => (
                              <p key={st.station} className="text-[#C7B69F] leading-relaxed">
                                <strong className="text-[#F5EFE4]">{st.name}:</strong>{' '}
                                <span className="italic">{st.spatialEnv}</span>
                              </p>
                            ))}
                          </div>
                          <div className="border-t border-[#3E3221] pt-3 space-y-1.5">
                            {FORGE_ALEX_WALKTHROUGH.map((step) => (
                              <p key={step} className="text-[#DED2BF] leading-relaxed">{step}</p>
                            ))}
                          </div>
                        </div>
                      </details>
                    </section>
                  </div>
                )}

                {/* PART 4: TRACK C PRACTICAL MEMORY */}
                {activePartId === 'part-4-memory' && (
                  <div className="space-y-6">
                    <PartHeading
                      num="04"
                      title="Track C · Practical Memory & Your First Palace"
                      subtitle="Build one rock-solid 15-spot shelf, steady your mental screen, glue names to faces, turn numbers into movies, and engrave key ideas stroke-by-stroke."
                    />
                    {SECRET_TRACK_C_GUIDES.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}

                    <section
                      id="sec-palace-walks"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-palace-walks')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        The 5-Walk Palace Blueprint &amp; Quick Fixes
                      </h3>
                      <ol className="space-y-1.5 text-[#E5DAC8] list-decimal list-inside leading-relaxed">
                        {PHASE1_PROTOCOL_STEPS.palaceWalks.map((w, i) => (
                          <li key={i}>{w}</li>
                        ))}
                      </ol>
                      <div className="grid gap-2 sm:grid-cols-2 border-t border-[#3E3221] pt-3">
                        {PHASE1_PROTOCOL_STEPS.palaceTroubleshooting.map((t) => (
                          <div key={t.issue} className="rounded border border-[#4A2527]/60 bg-[#140D0D] p-3 space-y-1">
                            <div className="font-semibold text-[#E5A3A6]">{t.issue}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{t.fix}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section
                      id="sec-major-system"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 scroll-mt-6 transition-all duration-300 ${hl('sec-major-system')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Major System Cheat Tables (0–9, 00–99 &amp; PAO Starters)
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="py-2 pr-3">Digit</th>
                              <th className="py-2 pr-3">Sounds</th>
                              <th className="py-2 pr-3">Easy Hook</th>
                              <th className="py-2">Examples</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {MAJOR_SYSTEM_TABLE.map((row) => (
                              <tr key={row.digit}>
                                <td className="py-1.5 pr-3 font-mono-tabular font-semibold text-[#E6C987]">{row.digit}</td>
                                <td className="py-1.5 pr-3 text-[#F5EFE4]">{row.consonants}</td>
                                <td className="py-1.5 pr-3 text-[#C7B69F]">{row.memoryHook}</td>
                                <td className="py-1.5 text-[#DED2BF]">{row.sampleWords}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <details className="group rounded border border-[#4E3D24]/70 bg-[#120D0B] text-xs">
                        <summary className="flex cursor-pointer list-none items-center gap-1.5 px-3.5 py-2.5 font-semibold text-[#E6C987]">
                          <ChevronRight className="w-3.5 h-3.5 group-open:hidden" />
                          <ChevronDown className="w-3.5 h-3.5 hidden group-open:inline" />
                          <span>Full 00–99 Word Bank + PAO Starter Examples</span>
                        </summary>
                        <div className="border-t border-[#3E3221] p-3.5 space-y-4">
                          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 font-mono-tabular text-[11px]">
                            {majorBankPairs.map(([code, word]) => (
                              <div key={code} className="rounded bg-[#1A1411] px-2 py-1 text-[#DED2BF]">
                                <span className="text-[#D4AF6A] font-semibold">{code}</span> {word}
                              </div>
                            ))}
                          </div>
                          <div className="space-y-1 border-t border-[#3E3221] pt-3">
                            <div className="font-semibold text-[#E6C987]">PAO Starter Triples (Person · Action · Object)</div>
                            {paoEntries.map(([code, pao]) => (
                              <p key={code} className="text-[#CFC0AA]">
                                <strong className="font-mono-tabular text-[#D4AF6A]">{code}</strong>: {pao.person} · {pao.action} · {pao.object}
                              </p>
                            ))}
                          </div>
                        </div>
                      </details>
                    </section>
                  </div>
                )}

                {/* PART 5: OPTIONAL BOOSTERS */}
                {activePartId === 'part-5-boosters' && (
                  <div className="space-y-5">
                    <PartHeading
                      num="05"
                      title="Optional Fluency & Focus Boosters"
                      subtitle="Every optional sharpener split into its own clean card — fun for speed, rhythm, and focus stamina, and NEVER blockers for learning, decisions, or memory palaces."
                    />
                    {SECRET_BOOSTERS_GUIDES.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}

                    <section className="rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Recording Practice Passages (Rungs 1–3)
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {PHASE1_PROTOCOL_STEPS.recordingLadder.map((r) => (
                          <div key={r.rung} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#E6C987]">{r.rung}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{r.desc}</p>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-3 border-t border-[#3E3221] pt-3">
                        {RECORDING_PASSAGES.map((p) => (
                          <div
                            key={p.id}
                            id={`rec-${p.id}`}
                            className={`rounded-md border border-[#4E3D24]/60 bg-[#120D0B] p-3.5 space-y-1.5 scroll-mt-6 transition-all duration-300 ${hl(`rec-${p.id}`)}`}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#F6ECDC]">{p.rung}</span>
                              <span className="font-mono-tabular text-[11px] text-[#D4AF6A]">{p.wordCount} words</span>
                            </div>
                            <p className="text-[13px] leading-relaxed text-[#E5DAC8]">{p.text}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 6: REAL DEPENDENCY UPGRADES */}
                {activePartId === 'part-6-upgrades' && (
                  <div className="space-y-6">
                    <PartHeading
                      num="06"
                      title="Real Dependency Upgrades (Build After Basics Feel Easy)"
                      subtitle="These genuinely stack on top of simpler skills: written 8-Step Chain before 20–30s Glyphs, and 1 steady Palace before expanding to 5."
                    />
                    {SECRET_UPGRADE_GUIDES.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}

                    <section
                      id="sec-phase4-ext"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-phase4-ext')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Phase 4 Blueprint · 4-Month Glyph Ladder &amp; Analyst Toolkit
                      </h3>
                      <div className="rounded-md border border-[#3E3221] bg-[#120D0B] p-3 font-mono-tabular text-[11px] leading-relaxed text-[#EED59F]">
                        {PHASE4_EXTENDED.pipelineDiagram}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {PHASE4_EXTENDED.installationLadder.map((m) => (
                          <div key={m.month} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#E6C987]">{m.month}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{m.detail}</p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2 border-t border-[#3E3221] pt-3">
                        {PHASE4_EXTENDED.analystToolkit.map((a) => (
                          <div key={a.code} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#8CD29C]">
                              <span className="font-mono-tabular mr-1.5">{a.code}</span>
                              {a.name}
                            </div>
                            <p className="text-[#DED2BF]">{a.target}</p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3 border-t border-[#3E3221] pt-3">
                        {PHASE4_EXTENDED.troubleshooting.map((t) => (
                          <div key={t.issue} className="rounded border border-[#4A2527]/60 bg-[#140D0D] p-2.5 space-y-1">
                            <div className="font-semibold text-[#E5A3A6]">{t.issue}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{t.fix}</p>
                          </div>
                        ))}
                      </div>
                      <div className="print:hidden">
                        <ScienceNotesDrawer title="Brain teamwork (why Glyphs fire so fast)" leadIn="" defaultOpen={false}>
                          <div className="space-y-1 text-xs text-[#D5C9B6]">
                            {PHASE4_EXTENDED.synergies.map((s) => (
                              <p key={s.region}>
                                <strong>{s.region}:</strong> {s.role}
                              </p>
                            ))}
                          </div>
                        </ScienceNotesDrawer>
                      </div>
                    </section>

                    <section
                      id="sec-phase5-ext"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-phase5-ext')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Phase 5 Blueprint · H6.1 4-Level Ladder &amp; 4-Week Pressure Ladder
                      </h3>
                      <ol className="space-y-1.5 text-[#E5DAC8] list-decimal list-inside leading-relaxed">
                        {PHASE5_EXTENDED.h61Levels.map((l, i) => (
                          <li key={i}>{l}</li>
                        ))}
                      </ol>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {PHASE5_EXTENDED.pressureLadder.map((w) => (
                          <div key={w.week} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#E6C987]">{w.week}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{w.detail}</p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3 border-t border-[#3E3221] pt-3">
                        {PHASE5_EXTENDED.troubleshooting.map((t) => (
                          <div key={t.issue} className="rounded border border-[#4A2527]/60 bg-[#140D0D] p-2.5 space-y-1">
                            <div className="font-semibold text-[#E5A3A6]">{t.issue}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{t.fix}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section
                      id="sec-phase6-ext"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-phase6-ext')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Phase 6 Blueprint · 5 Palaces, Sub-Zones, Landscape &amp; 8-Month Roadmap
                      </h3>
                      <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                        <div className="font-semibold text-[#8CD29C]">Before Expanding to 5 Palaces</div>
                        <div className="grid gap-1 sm:grid-cols-2 text-[#CFC0AA]">
                          {PHASE6_EXTENDED.prerequisites.map((pr) => (
                            <p key={pr}>{pr}</p>
                          ))}
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="py-2 pr-3">Palace</th>
                              <th className="py-2 pr-3">Domain</th>
                              <th className="py-2 pr-3">Space</th>
                              <th className="py-2">Capacity</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {PHASE6_EXTENDED.fivePalacesTable.map((p) => (
                              <tr key={p.num}>
                                <td className="py-1.5 pr-3 font-semibold text-[#E6C987] whitespace-nowrap">{p.num}</td>
                                <td className="py-1.5 pr-3 text-[#DED2BF]">{p.domain}</td>
                                <td className="py-1.5 pr-3 text-[#C7B69F]">{p.space}</td>
                                <td className="py-1.5 text-[#8CD29C] whitespace-nowrap">{p.capacity}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">3-Stage Build</div>
                          {PHASE6_EXTENDED.threeStageBuild.map((s) => (
                            <p key={s} className="text-[#CFC0AA] leading-relaxed">• {s}</p>
                          ))}
                        </div>
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">3 Sub-Zone Methods</div>
                          {PHASE6_EXTENDED.subZoneMethods.map((s) => (
                            <p key={s} className="text-[#CFC0AA] leading-relaxed">{s}</p>
                          ))}
                          <p className="text-[#B9D8C0] pt-1">{PHASE6_EXTENDED.subZoneSteps}</p>
                        </div>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">Outdoor Landscape Memory (3 Stages)</div>
                          {PHASE6_EXTENDED.landscapeStages.map((s) => (
                            <p key={s} className="text-[#CFC0AA] leading-relaxed">• {s}</p>
                          ))}
                        </div>
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">Cross-Palace Portal Links</div>
                          {PHASE6_EXTENDED.crossPalaceSteps.map((s) => (
                            <p key={s} className="text-[#CFC0AA] leading-relaxed">• {s}</p>
                          ))}
                        </div>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-3">
                        {PHASE6_EXTENDED.roadmap8Month.map((r) => (
                          <div key={r.months} className="rounded border border-[#3E3221] bg-[#120D0B] p-2.5 space-y-0.5">
                            <div className="font-semibold text-[#D4AF6A]">{r.months}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{r.milestone}</p>
                          </div>
                        ))}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2 border-t border-[#3E3221] pt-3">
                        {PHASE6_EXTENDED.troubleshooting.map((t) => (
                          <div key={t.issue} className="rounded border border-[#4A2527]/60 bg-[#140D0D] p-2.5 space-y-1">
                            <div className="font-semibold text-[#E5A3A6]">{t.issue}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{t.fix}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section
                      id="sec-ghost-clearing"
                      className={`rounded-lg border border-[#5A4628]/70 bg-[#181210] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-ghost-clearing')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        {PHASE6_EXTENDED.ghostClearingProtocol.title}
                      </h3>
                      <p className="text-[#EEDFB9] leading-relaxed">{PHASE6_EXTENDED.ghostClearingProtocol.intro}</p>
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {PHASE6_EXTENDED.ghostClearingProtocol.steps.map((s) => (
                          <div key={s.step} className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1">
                            <div className="font-semibold text-[#E6C987]">{s.step}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{s.detail}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 7: PATTERN LIBRARY & INTEGRATION */}
                {activePartId === 'part-7-integration' && (
                  <div className="space-y-6">
                    <PartHeading
                      num="07"
                      title="Pattern Library, Brain Shower & Lifetime Integration"
                      subtitle="Turn years of hard-won lessons into a quick weekly spring-cleaning and a painless 15–20 minute daily anchor."
                    />
                    {SECRET_INTEGRATION_GUIDES.map((g) => (
                      <StepGuideCard
                        key={g.id}
                        guide={g}
                        highlighted={highlightedAnchorId === `card-${g.id}`}
                      />
                    ))}

                    <section className="space-y-3 text-xs">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Starter Real-World Seed Patterns
                      </h3>
                      <div className="grid gap-2.5 sm:grid-cols-3">
                        {SEED_PATTERNS.map((pat) => (
                          <div
                            key={pat.id}
                            id={`pat-${pat.id}`}
                            className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-4 space-y-1.5 scroll-mt-6 transition-all duration-300 ${hl(`pat-${pat.id}`)}`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#F6ECDC]">{pat.title}</span>
                              <span className="font-mono-tabular text-[10px] text-[#D4AF6A]">{pat.glyph}</span>
                            </div>
                            <p className="text-[#C7B69F] leading-relaxed">{pat.coreMechanism}</p>
                            <p className="text-[#B9D8C0]">
                              <strong className="text-[#8CD29C]">Counter-move:</strong> {pat.countermeasure}
                            </p>
                            <p className="text-[#A99882] text-[11px]">{pat.palace5Spot}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section
                      id="sec-phase78-ext"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-4 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-phase78-ext')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        H7.1 Blindspot Hunt, H7.2 Pattern Workflow, H7.3 Sunday Shower &amp; H8.3 Blocks
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">H7.1 · 4-Step Blindspot Hunt</div>
                          {PHASE7_8_EXTENDED.h71BlindspotSteps.map((s) => (
                            <p key={s} className="text-[#CFC0AA] leading-relaxed">{s}</p>
                          ))}
                        </div>
                        <div className="rounded border border-[#3E3221] bg-[#120D0B] p-3 space-y-1.5">
                          <div className="font-semibold text-[#E6C987]">H7.2 · 5-Step Pattern Workflow</div>
                          {PHASE7_8_EXTENDED.h72Workflow.map((s) => (
                            <p key={s} className="text-[#CFC0AA] leading-relaxed">{s}</p>
                          ))}
                        </div>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-5">
                        {PHASE7_8_EXTENDED.h73BrainShowerStages.map((s) => (
                          <div key={s.stage} className="rounded border border-[#3E3221] bg-[#120D0B] p-2.5 space-y-1">
                            <div className="font-semibold text-[#D4AF6A]">{s.stage}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{s.detail}</p>
                          </div>
                        ))}
                      </div>
                      <div className="overflow-x-auto border-t border-[#3E3221] pt-3">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="py-1.5 pr-3">H8.3 Block</th>
                              <th className="py-1.5 pr-3">Focus</th>
                              <th className="py-1.5">Daily Move</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {PHASE7_8_EXTENDED.h83BlocksTable.map((b) => (
                              <tr key={b.block}>
                                <td className="py-1.5 pr-3 font-semibold text-[#E6C987] whitespace-nowrap">{b.block}</td>
                                <td className="py-1.5 pr-3 text-[#F5EFE4]">{b.focus}</td>
                                <td className="py-1.5 text-[#CFC0AA]">{b.tasks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <p className="mt-2.5 text-[#B9D8C0]">{PHASE7_8_EXTENDED.heroMode}</p>
                      </div>
                    </section>

                    <section
                      id="sec-synthesis"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-synthesis')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        How Phases 1–8 Feed Forge Tower v2.1
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="py-1.5 pr-3">Phase</th>
                              <th className="py-1.5 pr-3">What You Build</th>
                              <th className="py-1.5">How It Powers Forge Tower</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {PART_7_SYNTHESIS_TABLE.map((row) => (
                              <tr key={row.phase}>
                                <td className="py-1.5 pr-3 font-semibold text-[#E6C987] whitespace-nowrap">{row.phase}</td>
                                <td className="py-1.5 pr-3 text-[#DED2BF]">{row.build}</td>
                                <td className="py-1.5 text-[#CFC0AA]">{row.powers}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 8: 8-PHASE ROADMAP & EXIT GATES */}
                {activePartId === 'part-8-roadmap' && (
                  <div className="space-y-6">
                    <PartHeading
                      num="08"
                      title="8-Phase Roadmap, Benchmarks & Exit Gates"
                      subtitle="The full 42-month long view, Baseline → Mastery benchmarks, Phase 1 Boss Test, and every skill-track self-check. Remember: Exit Gates check readiness for THAT skill—they never lock Day-1 tools."
                    />

                    <section
                      id="sec-benchmarks"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-benchmarks')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Global Benchmarks (Baseline → Mastery)
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="py-1.5 pr-3">Dimension</th>
                              <th className="py-1.5 pr-3">Day-1 Baseline</th>
                              <th className="py-1.5">Mastery Target</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {GLOBAL_BENCHMARKS.map((b) => (
                              <tr key={b.dimension}>
                                <td className="py-1.5 pr-3 font-semibold text-[#E6C987] whitespace-nowrap">{b.dimension}</td>
                                <td className="py-1.5 pr-3 text-[#C7B69F]">{b.baseline}</td>
                                <td className="py-1.5 text-[#B9D8C0]">{b.mastery}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>

                    <section
                      id="sec-boss-test"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-boss-test')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Phase 1 Boss Test (Optional Readiness Traffic Lights)
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="py-1.5 pr-3">Skill</th>
                              <th className="py-1.5 pr-3">🟢 Green</th>
                              <th className="py-1.5 pr-3">🟡 Yellow</th>
                              <th className="py-1.5">🔴 Red</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {PHASE1_BOSS_TEST_TABLE.map((row) => (
                              <tr key={row.skill}>
                                <td className="py-1.5 pr-3 font-semibold text-[#F5EFE4]">{row.skill}</td>
                                <td className="py-1.5 pr-3 text-[#B9D8C0]">{row.green}</td>
                                <td className="py-1.5 pr-3 text-[#EED59F]">{row.yellow}</td>
                                <td className="py-1.5 text-[#E5A3A6]">{row.red}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>

                    <div className="space-y-3">
                      {PHASES.map((ph) => (
                        <div
                          key={ph.id}
                          id={`ph-${ph.id}`}
                          className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-4 space-y-2 text-xs scroll-mt-6 transition-all duration-300 ${hl(`ph-${ph.id}`)}`}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-editorial text-lg font-semibold text-[#F6ECDC]">
                              {ph.numberLabel} · {ph.title}
                            </h3>
                            <span className="text-[#D4AF6A] font-medium">{ph.months} · {ph.dailyCommitment}</span>
                          </div>
                          <p className="text-sm text-[#E5DAC8] leading-relaxed">{ph.kidSummary}</p>
                          <p className="text-[#C7B69F]">
                            <strong className="text-[#E6C987]">Self-check summary:</strong> {ph.keyExitGatesSummary}
                          </p>
                          <p className="text-[#B9D8C0]">
                            <strong className="text-[#8CD29C]">Key guideline:</strong> {ph.nonNegotiableRule}
                          </p>
                        </div>
                      ))}
                    </div>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        All Readiness Exit Gates ({EXIT_GATES.length})
                      </h3>
                      <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                        {EXIT_GATES.map((g) => (
                          <div
                            key={g.id}
                            id={`gate-${g.id}`}
                            className={`rounded-md border border-[#4E3D24]/60 bg-[#181210] p-3.5 space-y-1 scroll-mt-6 transition-all duration-300 ${hl(`gate-${g.id}`)}`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#F6ECDC]">{g.title}</span>
                              <span className="text-[10px] uppercase tracking-wider text-[#D4AF6A] shrink-0">
                                {g.phaseId}
                              </span>
                            </div>
                            <p className="text-[#EED59F]">Target: {g.target}</p>
                            <p className="text-[#C7B69F] leading-relaxed">{g.crewHint}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 9: ALL 39 H-LABS */}
                {activePartId === 'part-9-hlabs' && (
                  <div className="space-y-5">
                    <PartHeading
                      num="09"
                      title={`Complete H-Lab Library (${HLAB_PROTOCOLS.length} Protocols · H1–H8)`}
                      subtitle="Every single hands-on protocol in v17—plain analogy, exact setup, numbered steps, target, and real-world transfer."
                    />

                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => setHDomainFilter('ALL')}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                          hDomainFilter === 'ALL'
                            ? 'border-[#D4AF6A] bg-[#7A1A1F]/40 text-[#F7EEE0]'
                            : 'border-[#4E3D24] bg-[#181210] text-[#CFC0AA] hover:border-[#D4AF6A]'
                        }`}
                      >
                        All ({HLAB_PROTOCOLS.length})
                      </button>
                      {DOMAIN_ORDER.map((dom) => (
                        <button
                          key={dom}
                          type="button"
                          onClick={() => setHDomainFilter(dom)}
                          className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                            hDomainFilter === dom
                              ? 'border-[#D4AF6A] bg-[#7A1A1F]/40 text-[#F7EEE0]'
                              : 'border-[#4E3D24] bg-[#181210] text-[#CFC0AA] hover:border-[#D4AF6A]'
                          }`}
                        >
                          {dom}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {filteredHLabs.map((h) => (
                        <article
                          key={h.code}
                          id={`hlab-${h.code}`}
                          className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-4 space-y-2.5 text-xs scroll-mt-6 transition-all duration-300 ${hl(`hlab-${h.code}`)}`}
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3A2E1D] pb-2">
                            <h3 className="text-sm font-semibold text-[#F7EEE0]">
                              <span className="font-mono-tabular text-[#D4AF6A] mr-2">{h.code}</span>
                              {h.title}
                            </h3>
                            <span className="text-[11px] text-[#B9A78E]">
                              {h.domainName} · {h.tier}
                            </span>
                          </div>
                          <p className="text-sm text-[#EEDFB9] leading-relaxed">{h.crewAnalogy}</p>
                          <p className="text-[#C7B69F]">
                            <strong className="text-[#E6C987]">Setup:</strong> {h.setup}
                          </p>
                          <ol className="space-y-1 text-[#DED2BF] list-decimal list-inside leading-relaxed">
                            {h.steps.map((s, idx) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ol>
                          <p className="text-[#B9D8C0]">
                            <strong className="text-[#8CD29C]">Target:</strong> {h.targetsAndGate}
                          </p>
                          <p className="text-[#C7B69F]">
                            <strong className="text-[#E6C987]">Real-life use:</strong> {h.realWorldTransfer}
                          </p>
                          <div className="print:hidden">
                            <ScienceNotesDrawer title="Science note" leadIn="" defaultOpen={false}>
                              <p className="text-xs text-[#D5C9B6] leading-relaxed">{h.neuroMechanism}</p>
                            </ScienceNotesDrawer>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* PART 10: TROUBLESHOOTING, GLOSSARY & FAQ */}
                {activePartId === 'part-10-fixes' && (
                  <div className="space-y-7">
                    <PartHeading
                      num="10"
                      title="Troubleshooting, Emotion Halt Rule, Glossary & FAQ"
                      subtitle="Hit a wall or forgot what a term means? Look up the exact symptom, safety halt rule, plain fix, and simple translation here."
                    />

                    <section
                      id="sec-emotion-halt"
                      className={`rounded-lg border border-[#6A3032]/80 bg-[#191011] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-emotion-halt')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Diagnostic Emotion Rule (Mandatory Safety Halt)
                      </h3>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {PART_6_EXTENDED.diagnosticEmotionRule.map((r) => (
                          <div key={r.state} className="rounded border border-[#4E3D24]/70 bg-[#120D0B] p-3.5 space-y-1.5">
                            <div className="font-semibold text-[#EED59F]">{r.state}</div>
                            <p className="text-[#DED2BF] leading-relaxed">{r.action}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Quick Fixes When Stuck
                      </h3>
                      <div className="space-y-2.5 text-xs">
                        {DIAGNOSTIC_MATRIX.map((row) => (
                          <div
                            key={row.id}
                            id={`tr-${row.id}`}
                            className={`rounded-lg border border-[#4E3D24]/60 bg-[#181210] p-4 space-y-1 scroll-mt-6 transition-all duration-300 ${hl(`tr-${row.id}`)}`}
                          >
                            <div className="font-semibold text-[#F6ECDC]">{row.symptom}</div>
                            <p className="text-[#E5A3A6]">Why it happens: {row.bottleneck}</p>
                            <p className="text-[#B9D8C0]">Quick fix: {row.remediation}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Plain-English Glossary
                      </h3>
                      <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                        {GLOSSARY_TERMS.map((g) => (
                          <div
                            key={g.term}
                            id={`gl-${g.term}`}
                            className={`rounded-md border border-[#4E3D24]/60 bg-[#181210] p-3.5 space-y-1 scroll-mt-6 transition-all duration-300 ${hl(`gl-${g.term}`)}`}
                          >
                            <div className="font-semibold text-[#E6C987]">{g.term}</div>
                            <p className="text-[#E5DAC8]">{g.crewNote}</p>
                            <p className="text-[#A99882] leading-relaxed">{g.definition}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Frequently Asked Questions
                      </h3>
                      <div className="space-y-2.5 text-xs">
                        {FAQ_ITEMS.map((f) => (
                          <div
                            key={f.question}
                            id={`faq-${f.question}`}
                            className={`rounded-lg border border-[#4E3D24]/60 bg-[#181210] p-4 space-y-1.5 scroll-mt-6 transition-all duration-300 ${hl(`faq-${f.question}`)}`}
                          >
                            <div className="font-semibold text-[#F6ECDC]">{f.question}</div>
                            <p className="text-[#D5C9B6] leading-relaxed">{f.answer}</p>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* PART 11: APPENDIX A, ROUTINES & MANIFESTO */}
                {activePartId === 'part-11-routines' && (
                  <div className="space-y-7">
                    <PartHeading
                      num="11"
                      title="Appendix A, Symbols, Pegs, Routines & Manifesto"
                      subtitle="Ready-made daily menus, math/science formula pictures, rhyme pegs 1–10, 9 optional study plug-ins, and the full closing vow."
                    />

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Plug-and-Play Daily Menus
                      </h3>
                      <div className="grid gap-3 sm:grid-cols-3 text-xs">
                        {SECRET_ROUTINES.map((r) => (
                          <div
                            key={r.title}
                            className="rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-4 space-y-2"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#E6C987]">{r.title}</span>
                            </div>
                            <ul className="space-y-1.5 text-[#DED2BF] leading-relaxed">
                              {r.blocks.map((b) => (
                                <li key={b}>• {b}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section
                      id="sec-formula-symbols"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-formula-symbols')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Formula Symbol Lexicon (Turn Math Into Movies)
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {FORMULA_SYMBOL_LEXICON.map((s) => (
                          <div key={s.symbol} className="flex items-start gap-2.5 rounded border border-[#3E3221] bg-[#120D0B] p-2.5">
                            <span className="font-mono-tabular text-base font-bold text-[#D4AF6A] w-6 text-center shrink-0">
                              {s.symbol}
                            </span>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#F5EFE4]">{s.name}</div>
                              <p className="text-[#CFC0AA] leading-snug">{s.defaultImage}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section
                      id="sec-number-pegs"
                      className={`rounded-lg border border-[#4E3D24]/70 bg-[#181210] p-5 space-y-3 text-xs scroll-mt-6 transition-all duration-300 ${hl('sec-number-pegs')}`}
                    >
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Rhyme Number Pegs (1–10 Instant Fast List)
                      </h3>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {NUMBER_PEGS_1_TO_10.map((p) => (
                          <div key={p.num} className="rounded border border-[#3E3221] bg-[#120D0B] px-3 py-2 flex items-baseline gap-2.5">
                            <span className="font-mono-tabular font-semibold text-[#D4AF6A] w-5 shrink-0">{p.num}</span>
                            <span className="font-semibold text-[#F5EFE4] shrink-0">{p.peg}</span>
                            <span className="text-[#CFC0AA]">— {p.cue}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Optional Academic Plug-In Tools (Appendix A · {APPENDIX_A_TOOLS.length})
                      </h3>
                      <div className="space-y-2.5 text-xs">
                        {APPENDIX_A_TOOLS.map((a) => (
                          <div
                            key={a.id}
                            id={`app-${a.id}`}
                            className={`rounded-lg border border-[#4E3D24]/60 bg-[#181210] p-4 space-y-1 scroll-mt-6 transition-all duration-300 ${hl(`app-${a.id}`)}`}
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#F6ECDC]">
                                {a.number}. {a.title}
                              </span>
                              <span className="text-[#D4AF6A]">{a.bestFor}</span>
                            </div>
                            <p className="text-[#CFC0AA] leading-relaxed">{a.cosIntegration}</p>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-3">
                      <h3 className="font-editorial text-xl font-semibold text-[#F6ECDC]">
                        Optional Student / Heavy-Study Weekly Schedule
                      </h3>
                      <div className="overflow-x-auto rounded-lg border border-[#4E3D24]/60 bg-[#181210]">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[#4E3D24] text-[#D4AF6A] uppercase text-[10px]">
                            <tr>
                              <th className="px-3 py-2">Day</th>
                              <th className="px-3 py-2">Core Slot</th>
                              <th className="px-3 py-2">Optional Addition</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#33281A]">
                            {ACADEMIC_PLUGIN_SCHEDULE.map((row) => (
                              <tr key={row.day}>
                                <td className="px-3 py-2 font-semibold text-[#F6ECDC] whitespace-nowrap">{row.day}</td>
                                <td className="px-3 py-2 text-[#CFC0AA]">{row.coreSlot}</td>
                                <td className="px-3 py-2 text-[#DED2BF]">{row.pluginAddition}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>

                    <section
                      id="sec-manifesto"
                      className={`rounded-lg border border-[#B8924A]/60 bg-[#1A1110] p-6 space-y-5 scroll-mt-6 transition-all duration-300 ${hl('sec-manifesto')}`}
                    >
                      <div className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF6A]">
                        龍祥 · Closing Manifesto
                      </div>
                      <div className="grid gap-3 sm:grid-cols-3 text-xs">
                        {PART_6_EXTENDED.manifestoSections.map((sec) => (
                          <div key={sec.heading} className="rounded border border-[#4E3D24]/70 bg-[#120D0B] p-3.5 space-y-1.5">
                            <div className="font-semibold text-[#E6C987]">{sec.heading}</div>
                            <p className="text-[#CFC0AA] leading-relaxed">{sec.body}</p>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-2 max-w-xl mx-auto border-t border-[#4E3D24]/60 pt-4 text-center">
                        {SECRET_MANIFESTO_LINES.map((line) => (
                          <p key={line} className="font-editorial italic text-base text-[#F2E5C7]">
                            {line}
                          </p>
                        ))}
                      </div>
                    </section>
                  </div>
                )}

                {/* Prev / Next Chapter Footer */}
                <nav className="flex flex-wrap items-center justify-between gap-3 border-t border-[#4E3D24]/70 pt-5 print:hidden">
                  {prevPart ? (
                    <button
                      type="button"
                      onClick={() => jumpToPart(prevPart.id)}
                      className="inline-flex items-center gap-2 rounded-md border border-[#5A4628] bg-[#181210] px-3.5 py-2 text-xs text-[#EED59F] hover:border-[#D4AF6A] transition-colors"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>
                        {prevPart.num} · {prevPart.title}
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {nextPart ? (
                    <button
                      type="button"
                      onClick={() => jumpToPart(nextPart.id)}
                      className="inline-flex items-center gap-2 rounded-md border border-[#B8924A] bg-[#7A1A1F]/35 px-3.5 py-2 text-xs font-semibold text-[#F7EEE0] hover:bg-[#7A1A1F]/55 transition-colors"
                    >
                      <span>
                        {nextPart.num} · {nextPart.title}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-md border border-[#B8924A] bg-[#7A1A1F]/40 px-4 py-2 text-xs font-semibold text-[#F7EEE0] hover:bg-[#7A1A1F]/65 transition-colors"
                    >
                      Seal Archive &amp; Return
                    </button>
                  )}
                </nav>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default SecretV17ManualModal;
