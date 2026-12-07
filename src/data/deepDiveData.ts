import { CORE_DEEP_DIVE_ENTRIES, type DeepDiveEntry } from './deepDiveCoreData';
import { LAB_AND_FORGE_DEEP_DIVE_ENTRIES } from './deepDiveLabAndForgeData';

export type { DeepDiveEntry };

export const DEEP_DIVE_ENTRIES: Record<string, DeepDiveEntry> = {
  ...CORE_DEEP_DIVE_ENTRIES,
  ...LAB_AND_FORGE_DEEP_DIVE_ENTRIES,
};

export const DEEP_DIVE_TERM_PATTERNS: { pattern: RegExp; entryId: string }[] = [
  { pattern: /\bMyelination\b/i, entryId: 'myelination' },
  { pattern: /\bSTDP\b/, entryId: 'stdp' },
  { pattern: /\bHippocamp(?:us|al)\b/i, entryId: 'hippocampus' },
  { pattern: /\bBasal Ganglia\b/i, entryId: 'basal-ganglia' },
  { pattern: /\bCerebell(?:um|ar)\b/i, entryId: 'cerebellum' },
  { pattern: /\b(?:Prefrontal Cortex|dlPFC|vmPFC|PFC)\b/, entryId: 'pfc' },
  { pattern: /\bAmygdala\b/i, entryId: 'amygdala' },
  { pattern: /\bCorpus Callosum\b/i, entryId: 'corpus-callosum' },
  { pattern: /\bMental Incineration Closet\b/i, entryId: 'mental-incineration-closet' },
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
];
