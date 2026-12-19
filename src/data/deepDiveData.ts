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

export { DEEP_DIVE_TERM_PATTERNS } from './deepDiveIndex';
