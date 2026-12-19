import type { DomainColor } from '../data/visualSemantics';
import type { DeepDiveEntry } from './deepDiveCoreData';

/**
 * Tiny static manifest (~3 KB) so Deep-Dive underlines, buttons, and colors
 * render immediately on first paint while the full ~197 KB explanation datasets
 * load dynamically on hover, hold, click, or browser idle.
 */
export const DEEP_DIVE_ENTRY_COLORS: Record<string, DomainColor> = {
  // Core entries (39)
  'rule-consistency': 'rose',
  'rule-gates': 'rose',
  'rule-sleep': 'rose',
  'rule-pain-stop': 'amber',
  'myelination': 'sky',
  'stdp': 'sky',
  'hippocampus': 'violet',
  'basal-ganglia': 'emerald',
  'cerebellum': 'sky',
  'pfc': 'sky',
  'amygdala': 'amber',
  'corpus-callosum': 'violet',
  'chunking': 'sky',
  'wrap': 'emerald',
  'feynman': 'emerald',
  'knowledge-map': 'violet',
  'inner-scribe': 'violet',
  'inner-symphony': 'amber',
  'mental-incineration-closet': 'amber',
  'flame-seed': 'amber',
  'spirit-zone': 'sky',
  'dual-modality': 'emerald',
  'brain-shower': 'rose',
  'saseb': 'violet',
  'sub-zones': 'violet',
  'recording': 'sky',
  'glyph-SPARK': 'amber',
  'glyph-WEB': 'sky',
  'glyph-PRISM': 'violet',
  'glyph-BLOOM': 'emerald',
  'phase-1': 'sky',
  'phase-2': 'sky',
  'buffer-12': 'slate',
  'phase-3': 'emerald',
  'phase-4': 'emerald',
  'phase-5': 'amber',
  'phase-6': 'amber',
  'phase-7': 'rose',
  'phase-8': 'rose',
  // Lab & Forge entries (49)
  'drill-speed': 'sky',
  'drill-chunking': 'sky',
  'drill-recording': 'sky',
  'drill-viz': 'amber',
  'drill-wrap': 'emerald',
  'drill-cards': 'emerald',
  'drill-auditory': 'amber',
  'drill-trail': 'amber',
  'drill-nback': 'amber',
  'drill-focus': 'amber',
  'drill-wm': 'amber',
  'drill-study': 'emerald',
  'drill-speedread': 'amber',
  'drill-reverse': 'amber',
  'drill-corsi': 'violet',
  'drill-visualdiff': 'violet',
  'drill-drawscribe': 'violet',
  'drill-hanoi': 'rose',
  'drill-schedule': 'rose',
  'drill-dualtask': 'rose',
  'drill-sudoku': 'sky',
  'drill-fluency': 'sky',
  'drill-rituals': 'sky',
  'drill-decision': 'amber',
  'forge-layer-1': 'amber',
  'forge-layer-2': 'sky',
  'forge-layer-3': 'emerald',
  'forge-station-0': 'amber',
  'forge-station-1': 'amber',
  'forge-station-2': 'sky',
  'forge-station-3': 'sky',
  'forge-station-4': 'emerald',
  'forge-station-5': 'emerald',
  'forge-station-6': 'emerald',
  'forge-station-7': 'emerald',
  'forge-bypass': 'slate',
  'palace-5-system': 'violet',
  'pattern-catalog': 'violet',
  'mental-models': 'violet',
  'boss-test': 'rose',
  'boss-green': 'emerald',
  'boss-yellow': 'amber',
  'boss-red': 'rose',
  'drill-wakefulrest': 'emerald',
  'drill-namesfaces': 'emerald',
  'drill-spacedcards': 'sky',
  'drill-interleaved': 'amber',
  'drill-majorsystem': 'violet',
  'drill-academic': 'violet',
};

export function hasDeepDiveEntry(id: string): boolean {
  return Object.prototype.hasOwnProperty.call(DEEP_DIVE_ENTRY_COLORS, id);
}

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

let cachedEntriesPromise: Promise<Record<string, DeepDiveEntry>> | null = null;
let cachedEntries: Record<string, DeepDiveEntry> | null = null;

export function getCachedDeepDiveEntries(): Record<string, DeepDiveEntry> | null {
  return cachedEntries;
}

export function loadDeepDiveEntries(): Promise<Record<string, DeepDiveEntry>> {
  if (cachedEntries) {
    return Promise.resolve(cachedEntries);
  }
  if (!cachedEntriesPromise) {
    cachedEntriesPromise = import('./deepDiveData')
      .then((mod) => {
        cachedEntries = mod.DEEP_DIVE_ENTRIES;
        return cachedEntries;
      })
      .catch((err) => {
        cachedEntriesPromise = null;
        throw err;
      });
  }
  return cachedEntriesPromise;
}
