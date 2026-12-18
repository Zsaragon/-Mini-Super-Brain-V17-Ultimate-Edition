import { CORE_DEEP_DIVE_ENTRIES, type DeepDiveCausalChain, type DeepDiveEntry } from './deepDiveCoreData';
import { LAB_AND_FORGE_DEEP_DIVE_ENTRIES } from './deepDiveLabAndForgeData';
import { DEEP_DIVE_EXTENSIONS } from './deepDiveRelations';

export type { DeepDiveCausalChain, DeepDiveEntry };

const RAW_DEEP_DIVE_ENTRIES: Record<string, DeepDiveEntry> = {
  ...CORE_DEEP_DIVE_ENTRIES,
  ...LAB_AND_FORGE_DEEP_DIVE_ENTRIES,
};

export const DEEP_DIVE_ENTRIES: Record<string, DeepDiveEntry> = Object.fromEntries(
  Object.entries(RAW_DEEP_DIVE_ENTRIES).map(([id, entry]) => {
    const ext = DEEP_DIVE_EXTENSIONS[id];
    if (!ext) return [id, entry];
    return [
      id,
      {
        ...entry,
        causalChain: ext.causalChain,
        whyNaiveFails: ext.whyNaiveFails,
        crewMembers: ext.crewMembers,
        phases: ext.phases,
        relatedIds: ext.relatedIds,
        crewSteps: ext.extraCrewSteps ? [...entry.crewSteps, ...ext.extraCrewSteps] : entry.crewSteps,
        neuroSteps: ext.extraNeuroSteps ? [...entry.neuroSteps, ...ext.extraNeuroSteps] : entry.neuroSteps,
      },
    ];
  })
);

export const DEEP_DIVE_TERM_PATTERNS: { pattern: RegExp; entryId: string }[] = [
  { pattern: /\bWakeful Rest(?:\s+Protocol)?\b/i, entryId: 'drill-wakefulrest' },
  { pattern: /\bNames\s*&\s*Faces(?:\s+Rapid Lock)?\b/i, entryId: 'drill-namesfaces' },
  { pattern: /\bSpaced Repetition\b/i, entryId: 'drill-spacedcards' },
  { pattern: /\bInterleaved Practice\b/i, entryId: 'drill-interleaved' },
  { pattern: /\b(?:The\s+)?Major System\b/i, entryId: 'drill-majorsystem' },
  { pattern: /\bMental Incineration Closet\b/i, entryId: 'mental-incineration-closet' },
  { pattern: /\b5-Palace(?: Architecture)?\b/i, entryId: 'palace-5-system' },
  { pattern: /\bPattern Library\b/i, entryId: 'pattern-catalog' },
  { pattern: /\bMental Models?\b/i, entryId: 'mental-models' },
  { pattern: /\bMyelination\b/i, entryId: 'myelination' },
  { pattern: /\bSTDP\b/, entryId: 'stdp' },
  { pattern: /\bHippocamp(?:us|al)\b/i, entryId: 'hippocampus' },
  { pattern: /\bBasal Ganglia\b/i, entryId: 'basal-ganglia' },
  { pattern: /\bCerebell(?:um|ar)\b/i, entryId: 'cerebellum' },
  { pattern: /\b(?:Prefrontal Cortex|dlPFC|vmPFC|PFC)\b/, entryId: 'pfc' },
  { pattern: /\bAmygdala\b/i, entryId: 'amygdala' },
  { pattern: /\bCorpus Callosum\b/i, entryId: 'corpus-callosum' },
  { pattern: /\bSpeed Thinking\b/i, entryId: 'drill-speed' },
  { pattern: /\bDual N-Back\b/i, entryId: 'drill-nback' },
  { pattern: /\bActive Recall\b/i, entryId: 'drill-study' },
  { pattern: /\bTower of Hanoi\b/i, entryId: 'drill-hanoi' },
  { pattern: /\bReverse-Inhibition\b/i, entryId: 'drill-reverse' },
  { pattern: /\bDice Oracle\b/i, entryId: 'drill-decision' },
  { pattern: /\bFeynman\b/i, entryId: 'feynman' },
  { pattern: /\bKnowledge Maps?\b/i, entryId: 'knowledge-map' },
  { pattern: /\bInner Scribe\b/i, entryId: 'inner-scribe' },
  { pattern: /\bInner Symphony\b/i, entryId: 'inner-symphony' },
  { pattern: /\bFlame Seed\b/i, entryId: 'flame-seed' },
  { pattern: /\bSpirit Zone(?: Bubble)?\b/i, entryId: 'spirit-zone' },
  { pattern: /\bBrain Showers?\b/i, entryId: 'brain-shower' },
  { pattern: /\bSub-Zones?\b/i, entryId: 'sub-zones' },
  { pattern: /\bSASEB\b/, entryId: 'saseb' },
  { pattern: /\bWRAP\b/, entryId: 'wrap' },
  { pattern: /\bChunking\b/i, entryId: 'chunking' },
  { pattern: /\bRecording\b/, entryId: 'recording' },
  { pattern: /\bSPARK\b/, entryId: 'glyph-SPARK' },
  { pattern: /\bWEB\b/, entryId: 'glyph-WEB' },
  { pattern: /\bPRISM\b/, entryId: 'glyph-PRISM' },
  { pattern: /\bBLOOM\b/, entryId: 'glyph-BLOOM' },
  { pattern: /\bExit Gates?\b/i, entryId: 'rule-gates' },
  { pattern: /\b8\.5\s*h(?:ours?)?\s*(?:of\s*)?sleep\b/i, entryId: 'rule-sleep' },
  { pattern: /\bAppendix A\b/i, entryId: 'drill-academic' },
];
