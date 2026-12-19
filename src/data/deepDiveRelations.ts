import type { DeepDiveCausalChain } from './deepDiveCoreData';

export interface DeepDiveExtension {
  causalChain: DeepDiveCausalChain;
  whyNaiveFails: string;
  crewMembers: string[];
  phases: string[];
  relatedIds: string[];
  extraCrewSteps?: string[];
  extraNeuroSteps?: string[];
}

export const DEEP_DIVE_EXTENSIONS: Record<string, DeepDiveExtension> = {
  /* ------------------------------------------------------------------------ */
  /* CORE RULES & BIOLOGICAL PILLARS                                          */
  /* ------------------------------------------------------------------------ */
  'rule-consistency': {
    causalChain: {
      before: 'Sporadic cramming lets microglia prune unreinforced circuits',
      shift: '4–5×/wk signal (or 10m Mini Session) keeps OPC insulation builders active',
      after: 'Steady compounding myelin thickness with zero reset-to-zero decay',
    },
    whyNaiveFails:
      'One heroic 3-hour Sunday marathon only releases a single pulse of activity—oligodendrocytes require days of repeated signaling across sleep cycles to actually lay down lipid sheaths.',
    crewMembers: ['The Habit Engine (Basal Ganglia)', 'The Timing Wizard (Cerebellum)'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['rule-sleep', 'myelination', 'boss-test'],
  },
  'rule-gates': {
    causalChain: {
      before: 'Stacking compressed or multi-palace drills on shaky habits feels noisy',
      shift: 'Track-based Exit Gates verify true dependencies while unlocking Day-1 tools immediately',
      after: 'Useful learning and decision habits start on Day 1 and scale cleanly when ready',
    },
    whyNaiveFails:
      'Either extreme fails: forcing months of unrelated speed drills delays real-world ROI, while jumping straight to 5 Palaces or 20–30s Glyphs before 1 steady Palace or written 8-Step Chain creates avoidable friction.',
    crewMembers: ['The Boss (PFC)', 'The Habit Engine (Basal Ganglia)'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['basal-ganglia', 'boss-test', 'buffer-12'],
  },
  'rule-sleep': {
    causalChain: {
      before: 'Late screens suppress melatonin and clip Slow-Wave Sleep replay',
      shift: '8.5h sleep + 90m curfew + 20m movement pumps BDNF & sharp-wave ripples',
      after: 'Daytime fragile traces weld permanently into fast neocortical networks',
    },
    whyNaiveFails:
      'Training hard while sleeping 6 hours is like hiring carpenters to frame a house and canceling the night shift that hammers the nails in—almost nothing stays pinned.',
    crewMembers: ['The Palace Builder (Hippocampus)', 'Brain Crew Maintenance'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['hippocampus', 'drill-wakefulrest', 'myelination'],
  },
  'rule-pain-stop': {
    causalChain: {
      before: 'Grinding through eye strain & mental fog fires sloppy high-noise signals',
      shift: '15m cap + instant No-Pain stop cuts training strictly to clean high-SNR bursts',
      after: 'Zero burnout and sharp precision locked into fast neural timing',
    },
    whyNaiveFails:
      'Plasticity is blind to intention—STDP wires whatever noisy, hesitant errors you fire when exhausted just as dutifully as clean reps.',
    crewMembers: ['The Boss (PFC)', 'The Timing Wizard (Cerebellum)'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['stdp', 'boss-red', 'rule-sleep'],
  },

  /* ------------------------------------------------------------------------ */
  /* NEUROSCIENCE & BRAIN CREW                                                */
  /* ------------------------------------------------------------------------ */
  myelination: {
    causalChain: {
      before: 'Bare axonal wiring leaks electrical charge and stalls complex thoughts',
      shift: 'Clean high-speed bursts signal oligodendrocytes to wrap concentric lipid layers',
      after: 'Saltatory conduction leaps 50–100× faster with minimal mental heat',
    },
    whyNaiveFails:
      'Reading faster in silence or taking caffeine cannot thicken physical axon insulation—only crisp, sustained, error-free velocity bursts release the local ATP/adenosine cue that recruits oligodendrocytes.',
    crewMembers: ['The Timing Wizard (Cerebellum)', 'The Habit Engine (Basal Ganglia)'],
    phases: ['P1', 'P2', 'P8'],
    relatedIds: ['drill-speed', 'stdp', 'rule-consistency'],
  },
  stdp: {
    causalChain: {
      before: 'Untimed, drifting practice lets pre/post-synaptic spikes miss by seconds',
      shift: 'Crisp beat-driven reps keep cue-to-action firing inside 10–40ms windows',
      after: 'NMDA Ca2+ influx triggers LTP, snapping multi-step checks into one reflex',
    },
    whyNaiveFails:
      'Lingering mid-drill or pausing timers weakens synaptic binding (LTD) instead of locking step A → step B together.',
    crewMembers: ['The Timing Wizard (Cerebellum)', 'The Habit Engine (Basal Ganglia)'],
    phases: ['P1', 'P2', 'P4'],
    relatedIds: ['myelination', 'basal-ganglia', 'drill-decision'],
  },
  hippocampus: {
    causalChain: {
      before: 'Plain abstract lists have zero physical hook and slide out within hours',
      shift: 'Binding exaggerated SASEB scenes onto 3D room spots engages place & grid cells',
      after: 'Instant GPS-guided recall & overnight ripple transfer to neocortex',
    },
    whyNaiveFails:
      'The human brain never evolved to memorize raw spreadsheets—it evolved for 3 million years to remember exact predators, berries, and paths inside 3D territory.',
    crewMembers: ['The Palace Builder (Hippocampus)'],
    phases: ['P1', 'P3', 'P6', 'P7'],
    relatedIds: ['saseb', 'palace-5-system', 'drill-wakefulrest'],
  },
  'basal-ganglia': {
    causalChain: {
      before: 'Consciously stepping through rules hogs limited dlPFC working memory',
      shift: '100+ consistent runs let striatal D1/D2 neurons bracket start-to-finish macros',
      after: 'Whole routines fire unconsciously in ~20s, leaving dlPFC free to watch strategy',
    },
    whyNaiveFails:
      'Understanding a checklist intellectually is purely prefrontal—only high-rep physical consistency hands execution keys over to the basal ganglia autopilot.',
    crewMembers: ['The Habit Engine (Basal Ganglia)'],
    phases: ['P1', 'P2', 'P4', 'P8'],
    relatedIds: ['glyph-SPARK', 'rule-gates', 'phase-4'],
  },
  cerebellum: {
    causalChain: {
      before: 'Uneven cadence causes stumbles at decades, speeches, and dual-task shifts',
      shift: 'Metronome pacing & rhythmic drills sharpen Purkinje cell sub-second timing',
      after: 'Smooth vocal flow, gait poise, and countdown steadiness under load',
    },
    whyNaiveFails:
      'Rushing faster without a steady internal beat breaks down speech articulation and causes body movement to freeze the moment thinking gets hard.',
    crewMembers: ['The Timing Wizard (Cerebellum)'],
    phases: ['P1', 'P4', 'P5', 'P7'],
    relatedIds: ['drill-speed', 'drill-dualtask', 'stdp'],
  },
  pfc: {
    causalChain: {
      before: 'Raw unchunked complexity overloads the ~4 working-memory desk slots',
      shift: 'Structured mental chains, inhibition braking & clean substrates shield dlPFC',
      after: 'Deliberate executive command, crisp logic, and calm overrides over panic',
    },
    whyNaiveFails:
      'Trying to willpower your way through 12 raw details while emotional alarms ring crashes Layer III recurrent firing in seconds.',
    crewMembers: ['The Boss (PFC)'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['chunking', 'amygdala', 'drill-hanoi'],
  },
  amygdala: {
    causalChain: {
      before: 'Arousal >5/10 floods dlPFC with catecholamines and hijacks reasoning',
      shift: 'Exact 1-word affect labeling + Incinerator routes inhibitory control via vmPFC',
      after: 'Threat alarm resets below 5/10 in ~60–90s so clear logic returns',
    },
    whyNaiveFails:
      'Debating logic while still furious or ashamed only arms the limbic alarm with smarter excuses—it never lowers physiological heat.',
    crewMembers: ['The Alarm Bell (Amygdala)', 'The Boss (PFC)'],
    phases: ['P2', 'P5', 'Tower'],
    relatedIds: ['mental-incineration-closet', 'forge-station-0', 'forge-station-1'],
  },
  'corpus-callosum': {
    causalChain: {
      before: 'Word logic (left) and spatial scenes (right) operate slowly in silos',
      shift: 'Bilateral 1–20/A–T writing + chalked SASEB scenes drive heavy cross-cable traffic',
      after: 'Synchronized verbal precision fused directly onto vivid 3D visual recall',
    },
    whyNaiveFails:
      'Doing only reading drills leaves spatial creativity weak; doing only fuzzy imagery forgets exact spelling and numbers.',
    crewMembers: ['The Left-Right Bridge (Corpus Callosum)'],
    phases: ['P2', 'P5', 'P7'],
    relatedIds: ['inner-scribe', 'drill-drawscribe', 'hippocampus'],
  },
  chunking: {
    causalChain: {
      before: '7–12 loose digits exceed your ~4 active parietal slots and fall off',
      shift: 'Prosodic 3–4 / 4–4–4 grouping compresses 3–4 digits into 1 single object',
      after: 'Holds triple the numeric span cleanly inside the exact same 4 neural slots',
    },
    whyNaiveFails:
      'Reciting digits individually ("4... 8... 2...") wastes one precious working-memory slot per digit instead of packing whole blocks into one pointer.',
    crewMembers: ['Mental Workspaces (Parietal Cortex)', 'The Boss (PFC)'],
    phases: ['P1', 'P2'],
    relatedIds: ['drill-chunking', 'pfc', 'drill-wm'],
  },
  wrap: {
    causalChain: {
      before: 'Passive silent skimming leaves one weak fading trace in reading cortex',
      shift: 'Write + Repeat + Articulate + Picture binds motor, sound, meaning & space',
      after: 'Four independent retrieval doors boost delayed free recall past 80–90%',
    },
    whyNaiveFails:
      'Highlighting feels productive only because seeing ink lights up visual familiarity—without active articulation or imagery, retrieval paths stay empty.',
    crewMembers: ['The Palace Builder', 'The Left-Right Bridge', 'The Spotlight'],
    phases: ['P1', 'P2', 'P3', 'P8'],
    relatedIds: ['drill-wrap', 'feynman', 'drill-spacedcards'],
  },
  feynman: {
    causalChain: {
      before: 'Jargon hides fuzzy causal holes under an illusion of fluency',
      shift: '<3m jargon-free teaching forces PFC to detect every broken step ("uh...")',
      after: 'Targeted 5m source repair cements deep transfer-ready understanding',
    },
    whyNaiveFails:
      'Re-reading polished textbook paragraphs convinces you that recognizing expert phrasing equals owning the causal mechanism.',
    crewMembers: ['The Boss (PFC)', 'The Spotlight'],
    phases: ['P3', 'P8'],
    relatedIds: ['drill-study', 'knowledge-map', 'wrap'],
  },
  'knowledge-map': {
    causalChain: {
      before: 'Linear page-by-page notes hide non-linear loops & cross-chapter links',
      shift: '2D solid Structures + Processes connected by labeled verb arrows',
      after: 'Whole subjects recall top-down in one visual vista with "?" gap markers',
    },
    whyNaiveFails:
      'Human memory evolved for 2D/3D spatial maps rather than 1D chronological transcripts—burying idea #4 three notebooks deep kills pattern visibility.',
    crewMembers: ['The Palace Builder (Hippocampus)', 'Mental Workspaces'],
    phases: ['P3', 'P4', 'P8'],
    relatedIds: ['feynman', 'mental-models', 'hippocampus'],
  },
  'inner-scribe': {
    causalChain: {
      before: 'Weird palace cartoons fade or make exact labels ("what drug was that?") fuzzy',
      shift: 'Mental chalk handwriting fires premotor + VWFA spelling straight onto loci',
      after: 'Exact word spelling locks inseparably onto wild 3D SASEB scenes',
    },
    whyNaiveFails:
      'Pure cartoon symbols rely on guessing backward later; chalking exact strokes onto the real surface locks both orthography and scene.',
    crewMembers: ['The Left-Right Bridge', 'The Palace Builder'],
    phases: ['P1', 'P2', 'P4', 'P5', 'P6'],
    relatedIds: ['saseb', 'drill-drawscribe', 'forge-station-7'],
  },
  'inner-symphony': {
    causalChain: {
      before: 'Silent throat whispering locks reading speed down at ~200 WPM speech pace',
      shift: 'Steady background melody occupies the phonological loop gently',
      after: 'Eyes sweep 3–5 word visual chunks directly into semantic meaning at 350+ WPM',
    },
    whyNaiveFails:
      'Trying to command yourself "stop saying words in your head!" just makes your voice monitor stare harder at every syllable.',
    crewMembers: ['The Timing Wizard', 'The Spotlight'],
    phases: ['P1', 'P3', 'P8'],
    relatedIds: ['drill-speedread', 'phase-3', 'recording'],
  },
  'mental-incineration-closet': {
    causalChain: {
      before: 'Diffuse hot emotion ("I feel overwhelmed") loops endlessly through amygdala',
      shift: '1-word label + vivid iron furnace imagery + exhale engages vmPFC brakes',
      after: 'Arousal drops ≤5/10 inside 60–90s, unlocking clear dlPFC access',
    },
    whyNaiveFails:
      'Suppressing feelings with "just be rational!" leaves amygdala alarms blaring under the floorboards, silently bending every downstream choice.',
    crewMembers: ['The Alarm Bell (Amygdala)', 'The Boss (PFC)'],
    phases: ['P2', 'P5', 'P7', 'Tower'],
    relatedIds: ['amygdala', 'forge-station-0', 'forge-station-1'],
  },
  'flame-seed': {
    causalChain: {
      before: 'Fuzzy, drifting mental screen blurs Palace objects within 2 seconds',
      shift: 'Holding 1–3 calm candle flames sharpens top-down visual cortex gain (V1–V4)',
      after: 'HD imagery endurance that stays bright across long Palace sweeps',
    },
    whyNaiveFails:
      'Jumping directly into complex multi-room palaces when your visual buffer cannot hold a single simple candle steady leads to instant image fade.',
    crewMembers: ['The Spotlight', 'The Palace Builder'],
    phases: ['P1', 'P4', 'P8'],
    relatedIds: ['drill-viz', 'spirit-zone', 'saseb'],
  },
  'spirit-zone': {
    causalChain: {
      before: 'Mental strain triggers shallow breath holding & creeping sympathetic tension',
      shift: 'Expanding breath bubble in the background co-runs cleanly beside 1–100 counting',
      after: 'Dual-lane nervous-system composure under live mental calculations',
    },
    whyNaiveFails:
      'Wait until panic hits to breathe deeply and your body has already slipped into tense fight-or-flight during hard problem solving.',
    crewMembers: ['The Timing Wizard', 'The Alarm Bell'],
    phases: ['P1', 'P5', 'P8'],
    relatedIds: ['drill-viz', 'drill-dualtask', 'flame-seed'],
  },
  'dual-modality': {
    causalChain: {
      before: 'Relying only on loud private study causes missed days whenever traveling/working',
      shift: 'Paired Embodied (motor+voice) & Silent (inner-visual+beat) training builds dual paths',
      after: '100% streak resilience in private rooms, libraries, transit, or meetings',
    },
    whyNaiveFails:
      'Skipping sessions because you cannot whisper out loud breaks consistency and invites synaptic pruning.',
    crewMembers: ['The Habit Engine', 'The Timing Wizard'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['rule-consistency', 'boss-yellow', 'drill-speed'],
  },
  'brain-shower': {
    causalChain: {
      before: 'Focusing only on latest phases lets early Speed & Palace circuits quietly detrain',
      shift: 'One crisp 35–45m (or 15–20m Daily Anchor) rinse touches all 8 networks weekly',
      after: 'Lifetime ~99% multi-circuit readiness with zero rusty modules',
    },
    whyNaiveFails:
      'Neural circuits follow strict metabolic cost pruning—any pathway unactivated for months gets dismantled regardless of how strong it once was.',
    crewMembers: ['All 8 Brain Crew Members'],
    phases: ['P7', 'P8'],
    relatedIds: ['phase-8', 'drill-rituals', 'rule-consistency'],
  },
  saseb: {
    causalChain: {
      before: 'Boring static objects blend into ordinary room clutter and vanish fast',
      shift: 'Size + Action + 3 Senses + Emotion + Bizarre forces neuromodulatory salience tags',
      after: 'Locus coeruleus & VTA mark the spot for priority overnight memory welding',
    },
    whyNaiveFails:
      'Picturing a "normal apple on the sink" carries zero surprise signal—your hippocampus filters normal scenes straight into the daily trash.',
    crewMembers: ['The Palace Builder (Hippocampus)', 'The Alarm Bell (Salience)'],
    phases: ['P1', 'P6', 'P7'],
    relatedIds: ['hippocampus', 'inner-scribe', 'sub-zones'],
  },
  'sub-zones': {
    causalChain: {
      before: 'Dropping 3 scenes onto one spot same-day causes messy CA3 blurring',
      shift: '24h sleep lock + distinct Top / Middle / Bottom height coordinates',
      after: '3× storage capacity (150–250+ items) with <3s clean direct jumps',
    },
    whyNaiveFails:
      'Before initial sharp-wave ripple consolidation stabilizes the base scene overnight, stacking extra images onto the same coordinates overwrites them.',
    crewMembers: ['The Palace Builder (Hippocampus)'],
    phases: ['P6'],
    relatedIds: ['palace-5-system', 'hippocampus', 'rule-sleep'],
  },
  recording: {
    causalChain: {
      before: 'Listeners paraphrase speech early into blurry "gist", dropping numbers & names',
      shift: 'Hold raw echoic film verbatim before reconstructing every verb & figure',
      after: '≥90% studio-mic auditory recall of briefings, instructions, and numbers',
    },
    whyNaiveFails:
      'Automatic gist summarization guesses probabilities ("about $500") rather than holding the exact high-entropy facts ("$482 by Thursday").',
    crewMembers: ['The Spotlight', 'Mental Workspaces'],
    phases: ['P1', 'P3', 'P5'],
    relatedIds: ['drill-recording', 'drill-auditory', 'wrap'],
  },

  /* ------------------------------------------------------------------------ */
  /* THE 4 GLYPHS                                                             */
  /* ------------------------------------------------------------------------ */
  'glyph-SPARK': {
    causalChain: {
      before: 'Crisis hits → panic narrows vision to "only 1 forced urgent option"',
      shift: 'SPARK flashes Calm Check + 5 Need-Dots + 5 diverging Option Rays in 5–8s',
      after: 'Immediate emotional safety + clear Root Need + 5 real options open',
    },
    whyNaiveFails:
      'Under sudden friction, tunnel vision forces premature yes/no choices before you have named what core value actually feels threatened.',
    crewMembers: ['The Boss', 'The Alarm Bell', 'The Habit Engine'],
    phases: ['P4', 'P5', 'P7', 'P8'],
    relatedIds: ['glyph-WEB', 'forge-station-3', 'forge-station-4'],
  },
  'glyph-WEB': {
    causalChain: {
      before: 'Present comfort blinds you to 1-year and 3-year compounding costs',
      shift: 'WEB snaps open a 2×2 SWOT grid traced across 3M, 1Y, and 3Y beams simultaneously',
      after: 'False "easy tonight, painful later" paths light up red immediately',
    },
    whyNaiveFails:
      'Untrained brains suffer hyperbolic discounting—over-weighting tonight’s tiny awkwardness while nearly ignoring 2 years of slow regret.',
    crewMembers: ['The Boss (Anterior PFC)', 'The Palace Builder'],
    phases: ['P4', 'P5', 'P7', 'P8'],
    relatedIds: ['glyph-SPARK', 'glyph-PRISM', 'forge-station-5'],
  },
  'glyph-PRISM': {
    causalChain: {
      before: '3 good-sounding options leave you spinning in endless comparison loops',
      shift: 'PRISM filters every beam against your locked Root Need & 5-year pride',
      after: 'Basal ganglia lateral inhibition leaves ONE clear winning beam standing',
    },
    whyNaiveFails:
      'Listing 8 pros and 8 cons on paper keeps all paths alive equally until boredom—not conviction—picks randomly.',
    crewMembers: ['The Habit Engine (Basal Ganglia)', 'The Boss'],
    phases: ['P4', 'P5', 'P7', 'P8'],
    relatedIds: ['glyph-WEB', 'glyph-BLOOM', 'drill-decision'],
  },
  'glyph-BLOOM': {
    causalChain: {
      before: 'Great mental conclusions evaporate without ever triggering action today',
      shift: '6 quick Hat petals check flaws, then pin one <5m move onto an exact clock hour',
      after: 'External prospective memory cue fires real movement automatically within 24h',
    },
    whyNaiveFails:
      'Saying "I should have that talk soon" lacks an environmental when/where/how motor trigger, so willpower quietly lets the week slip by.',
    crewMembers: ['The Habit Engine', 'The Timing Wizard'],
    phases: ['P4', 'P5', 'P7', 'P8'],
    relatedIds: ['glyph-PRISM', 'forge-station-7', 'phase-4'],
  },

  /* ------------------------------------------------------------------------ */
  /* PHASES 1–8                                                               */
  /* ------------------------------------------------------------------------ */
  'phase-1': {
    causalChain: {
      before: 'Slow baseline thought speed & loose ~4-item memory bottle-neck every skill',
      shift: 'Install Turbo Speed, 3–4 Chunking, Bathroom Palace & Recording in sequence',
      after: 'Fast, low-noise CPU/RAM/Disk hardware ready to carry Years 2–4 complexity',
    },
    whyNaiveFails:
      'Multi-palace expansion works much better after 1 solid 15-spot Palace feels effortless—whereas Phase 3 Learning Loops and Guided Forge Tower can start on Day 1 without waiting for speed drills.',
    crewMembers: ['All Phase 1 Core Circuits'],
    phases: ['P1 (Months 1–6)'],
    relatedIds: ['myelination', 'chunking', 'hippocampus', 'drill-wakefulrest'],
  },
  'phase-2': {
    causalChain: {
      before: 'Fast raw mind without emotional brakes still reacts impulsively under stress',
      shift: 'Combine Incinerator cooling + 150 slow ~145s P-H-I-S-L-C-S-B runs + Dual N-Back',
      after: 'Structured executive chain solid enough to compress into Phase 4 reflexes',
    },
    whyNaiveFails:
      'Memorizing shortcut acronyms before walking all 8 steps consciously turns shortcuts into shallow, anxious rationalization.',
    crewMembers: ['The Boss', 'The Alarm Bell', 'The Left-Right Bridge'],
    phases: ['P2 (Months 7–11)'],
    relatedIds: ['buffer-12', 'mental-incineration-closet', 'drill-decision'],
  },
  'buffer-12': {
    causalChain: {
      before: 'Heavy Year 1 learning still carries small speed, breath, or gist-slip cracks',
      shift: '4 zero-new-material weeks polish every P1–P2 circuit to effortless automaticity',
      after: 'Basal ganglia consolidation clears 4 straight Green Sundays before Study Systems',
    },
    whyNaiveFails:
      'Stacking demanding Phase 3 Active Recall & Speed Reading onto half-settled Year 1 wiring compounds hidden fatigue into plateaus.',
    crewMembers: ['The Habit Engine', 'The Timing Wizard'],
    phases: ['Month 12 Buffer'],
    relatedIds: ['phase-2', 'phase-3', 'rule-gates'],
  },
  'phase-3': {
    causalChain: {
      before: 'Highlighting & linear rereading leave ~20% recall after 1 week',
      shift: 'Chain WRAP → Active Recall/H3.5 Cards → Feynman <3m → 2D Maps → Speed Read',
      after: '70–90% multi-week understanding at double reading speed',
    },
    whyNaiveFails:
      'Re-reading optimizes smooth eye familiarity today instead of forcing active retrieval and causal debugging across spaced delays.',
    crewMembers: ['The Palace Builder', 'The Boss', 'The Spotlight'],
    phases: ['P3 (Months 13–18)'],
    relatedIds: ['drill-spacedcards', 'drill-interleaved', 'feynman', 'drill-wakefulrest'],
  },
  'phase-4': {
    causalChain: {
      before: 'Full 8-step analysis takes ~2–3 minutes—too slow for live meetings & talks',
      shift: 'Chunk all 8 steps into 4 vivid visual icons (SPARK → WEB → PRISM → BLOOM)',
      after: 'Complete full-depth analytical decisions firing cleanly in 20–30 seconds',
    },
    whyNaiveFails:
      'Without visual icon chunking and slow-mo imprinting, live social pressure forces people to abandon structured analysis altogether.',
    crewMembers: ['The Habit Engine', 'The Timing Wizard', 'The Boss'],
    phases: ['P4 (Months 19–22)'],
    relatedIds: ['glyph-SPARK', 'basal-ganglia', 'drill-hanoi'],
  },
  'phase-5': {
    causalChain: {
      before: 'Quiet-room skills shatter when heart rate climbs or distractions interrupt',
      shift: 'Run Walk + Backward-7s, Stress Scribe, 1.5× Inhibition & Emotional Pressure Ladder',
      after: 'Calm clarity holds ≤1–2 variance under live stakes, noise, and adrenaline',
    },
    whyNaiveFails:
      'Catecholamines during real emergencies disconnect fragile sofa-only routines unless pathways are explicitly stress-inoculated.',
    crewMembers: ['The Alarm Bell', 'The Timing Wizard', 'The Boss'],
    phases: ['P5 (Months 23–26)'],
    relatedIds: ['drill-dualtask', 'drill-reverse', 'forge-layer-1'],
  },
  'phase-6': {
    causalChain: {
      before: 'One starter bathroom crowds quickly once storing languages, formulas & patterns',
      shift: 'Build 4 new domain palaces + outdoor Landscape routes + 24h Sub-Zones + Portals',
      after: '150–250+ items retrievable across all 5 palaces in a <5m sweep at 90%+',
    },
    whyNaiveFails:
      'Mixing multiple topics inside one room or stacking Sub-Zones same-day creates severe proactive interference.',
    crewMembers: ['The Palace Builder (Hippocampus)', 'Entorhinal Path Circuits'],
    phases: ['P6 (Months 27–34)'],
    relatedIds: ['palace-5-system', 'sub-zones', 'drill-majorsystem'],
  },
  'phase-7': {
    causalChain: {
      before: 'Smart people fall into the exact same relationship, money & bias traps repeatedly',
      shift: 'Extract 850+ structural patterns into Palace 5 + weekly If-Then Blindspot Audits',
      after: 'Real-time trap spotting + weekly Sunday Brain Shower across every COS muscle',
    },
    whyNaiveFails:
      'Unspecified lessons like "I’ll be more careful next time" have zero memory hook—naming the pattern + pinning an If-Then rule in Palace 5 fires recognition automatically.',
    crewMembers: ['The Habit Engine', 'The Palace Builder', 'All 8 Crew'],
    phases: ['P7 (Months 35–38)'],
    relatedIds: ['pattern-catalog', 'mental-models', 'brain-shower'],
  },
  'phase-8': {
    causalChain: {
      before: 'Post-mastery coasting lets myelinated pathways slowly prune over 6–12 months',
      shift: 'H8.1 Full Stack + H8.2 Novice Teaching + 15–20m H8.3 Daily Anchor for life',
      after: 'Permanent ~99% unconscious competence preserved cleanly across decades',
    },
    whyNaiveFails:
      'Even peak elite skills erode silently when all 8 neural loops stop receiving brief regular trophic stimulation.',
    crewMembers: ['All 8 Brain Crew Members'],
    phases: ['P8 (Months 39–42+)'],
    relatedIds: ['brain-shower', 'rule-consistency', 'phase-1'],
  },

  /* ------------------------------------------------------------------------ */
  /* ALL INTERACTIVE DRILLS & MASTERY LABS                                    */
  /* ------------------------------------------------------------------------ */
  'drill-speed': {
    causalChain: {
      before: 'Uninsulated paths stumble over multi-syllable transitions ("one-hundred-and-one")',
      shift: 'Crisp high-frequency 1–250 bursts drive oligodendrocyte myelination + clean rhythm',
      after: 'Elevated cognitive clock speed spilling smoothly into math, reading & speech',
    },
    whyNaiveFails:
      'Mumbling fast only builds sloppy noisy articulation—clean syllable separation paired with steady IN/OUT breathing is what triggers rapid myelin precision.',
    crewMembers: ['The Timing Wizard', 'The Habit Engine'],
    phases: ['P1', 'P8'],
    relatedIds: ['myelination', 'cerebellum', 'phase-1'],
  },
  'drill-chunking': {
    causalChain: {
      before: 'Reading 7 digits one-by-one overwhelms your 4 working-memory slots immediately',
      shift: 'Group 3–4 or 4–4–4 visually & rhythmically into 2–3 solid composite bricks',
      after: '8–12 digit numbers stick in one brief glance without scratch paper',
    },
    whyNaiveFails:
      'Trying harder to chant single digits frantically ("4, 8, 2, 9, 1...") guarantees the front digits drop as soon as digit 6 arrives.',
    crewMembers: ['Mental Workspaces (Parietal)', 'The Boss'],
    phases: ['P1', 'P2'],
    relatedIds: ['chunking', 'drill-wm', 'pfc'],
  },
  'drill-recording': {
    causalChain: {
      before: 'Brain paraphrases speech into lazy approximations and drops exact verbs/figures',
      shift: 'Replay raw auditory buffer verbatim and audit every missed modifier immediately',
      after: '90%+ exact word-for-word capture during meetings, lectures, and briefings',
    },
    whyNaiveFails:
      'Paraphrasing while still listening occupies Broca’s language generator, overwriting the remaining words arriving from the speaker.',
    crewMembers: ['The Spotlight', 'Mental Workspaces'],
    phases: ['P1', 'P3', 'P5'],
    relatedIds: ['recording', 'drill-auditory', 'wrap'],
  },
  'drill-viz': {
    causalChain: {
      before: 'Flickering blurry imagery & rising chest tension destabilize palaces & choices',
      shift: 'Flame Seed steadies V1–V4 focus · Spirit Zone pairs breath · Closet burns spikes',
      after: 'HD bright mental projector plus sub-60s calm nervous-system composure',
    },
    whyNaiveFails:
      'Skipping imagery stabilization and jumping straight into 15-spot palaces leaves scenes dim, jittery, and fragile under mild distraction.',
    crewMembers: ['The Spotlight', 'The Alarm Bell', 'The Palace Builder'],
    phases: ['P1', 'P2', 'P5', 'P8'],
    relatedIds: ['flame-seed', 'spirit-zone', 'mental-incineration-closet'],
  },
  'drill-wrap': {
    causalChain: {
      before: 'Single-pass reading decays to ~20% within hours',
      shift: 'Write + Repeat + Articulate + Picture locks four redundant memory hooks + delayed test',
      after: '80–90% recall even after distracting interference windows',
    },
    whyNaiveFails:
      'Testing right after reading only reads off fading temporary echo rather than forcing genuine hippocampal pattern completion.',
    crewMembers: ['The Palace Builder', 'The Left-Right Bridge'],
    phases: ['P1', 'P2', 'P3', 'P8'],
    relatedIds: ['wrap', 'drill-wakefulrest', 'drill-spacedcards'],
  },
  'drill-cards': {
    causalChain: {
      before: 'Inner talking narrates visually complex cues too slowly (~1 card per 4s)',
      shift: '1–3s rapid flashes starve verbal rehearsal, forcing direct visual SASEB snapshots',
      after: 'High-speed visual capture of slides, scenes, and spatial placements',
    },
    whyNaiveFails:
      'Giving yourself 10+ seconds per visual item lets your slow inner voice dominate instead of forcing ultra-fast ventral visual binding.',
    crewMembers: ['The Palace Builder', 'The Spotlight'],
    phases: ['P1', 'P2', 'P6'],
    relatedIds: ['saseb', 'drill-visualdiff', 'hippocampus'],
  },
  'drill-auditory': {
    causalChain: {
      before: 'Background speech & room pings pull your attention spotlight off-channel',
      shift: 'Track strict target word/channel rules through active decoy streams at 1.25×',
      after: 'Thalamic gating mutes irrelevant chatter automatically in open rooms',
    },
    whyNaiveFails:
      'Training focus only in silent bedrooms leaves your auditory filter unprepared when real offices, cafes, or calls stack competing voices.',
    crewMembers: ['The Spotlight', 'The Timing Wizard'],
    phases: ['P1', 'P3', 'P5'],
    relatedIds: ['recording', 'drill-recording', 'drill-focus'],
  },
  'drill-trail': {
    causalChain: {
      before: 'Toggling between two mental rules (Numbers ↔ Letters) creates hesitant stalls',
      shift: 'Strict rapid 1→A→2→B alternation amidst 20 decoys oils PFC rule switching',
      after: 'Zero mental stall when interruptions force fast context jumps',
    },
    whyNaiveFails:
      'Practicing single-track sequences ("1, 2, 3" then "A, B, C") never challenges the dorsolateral task-set reconfiguration hinge.',
    crewMembers: ['The Boss (dlPFC)', 'The Spotlight'],
    phases: ['P1', 'P2', 'P3'],
    relatedIds: ['drill-nback', 'drill-interleaved', 'pfc'],
  },
  'drill-nback': {
    causalChain: {
      before: 'Older items smear into current working memory ("proactive interference")',
      shift: 'Simultaneous visual + spoken N-step updating forces rapid load-and-drop gating',
      after: 'Cleaner, deeper multi-variable working-memory capacity (>75% at 3-Back)',
    },
    whyNaiveFails:
      'Static span memorization tests peak shelf size once, whereas real reasoning requires constantly dropping stale numbers while loading new ones.',
    crewMembers: ['The Boss (dlPFC)', 'Mental Workspaces'],
    phases: ['P2', 'P4', 'P7'],
    relatedIds: ['pfc', 'drill-wm', 'drill-trail'],
  },
  'drill-focus': {
    causalChain: {
      before: 'Default Mode Network daydreams hijack 10–15 minutes before you notice',
      shift: 'Logging "Caught Drift" immediately trains insula/ACC early-warning detection',
      after: 'Drift-free single-task focus stretches smoothly from 15m to 60–90m',
    },
    whyNaiveFails:
      'Feeling guilty after drifting 20 minutes punishes focus; neutrally tapping Caught Drift builds fast non-judgmental network re-engagement.',
    crewMembers: ['The Spotlight', 'The Boss'],
    phases: ['P3', 'P4', 'P5', 'P8'],
    relatedIds: ['pfc', 'phase-3', 'drill-auditory'],
  },
  'drill-wm': {
    causalChain: {
      before: 'Calculations fall apart once intermediate results must be updated mid-step',
      shift: 'Chained mental math & backward digit spans exercise active dlPFC manipulation',
      after: 'Reliable multi-step arithmetic, estimates, and logical chains cleanly in head',
    },
    whyNaiveFails:
      'Reaching immediately for scratch paper or calculators stops dlPFC recurrent pyramidal circuits from stretching manipulation stamina.',
    crewMembers: ['Mental Workspaces (Parietal)', 'The Boss (dlPFC)'],
    phases: ['P1', 'P2', 'P3'],
    relatedIds: ['chunking', 'drill-chunking', 'drill-nback'],
  },
  'drill-study': {
    causalChain: {
      before: 'Textbook familiarity tricks students into empty recognition until exam day blanks',
      shift: 'Blind closed-book recall (✓/~/✗) + <3m plain-talk Feynman diagnostics',
      after: 'Causal gaps surface instantly and lock past 70%+ delayed mastery',
    },
    whyNaiveFails:
      'Highlighting and skimming train visual fluency, leaving CA3→CA1 pattern-completion retrieval pathways totally untested.',
    crewMembers: ['The Palace Builder', 'The Boss'],
    phases: ['P3', 'P8'],
    relatedIds: ['feynman', 'drill-spacedcards', 'drill-interleaved'],
  },
  'drill-speedread': {
    causalChain: {
      before: 'Subvocal throat whispering hard-caps reading around ~200 WPM',
      shift: 'Inner Symphony hum occupies Broca’s loop while eyes catch 3–5 word phrase blocks',
      after: '300–450+ WPM reading velocity holding 70–80%+ tested comprehension',
    },
    whyNaiveFails:
      'Racing eyes blindly across pages without occupying subvocalization or verifying comprehension yields fast nonsense skimming.',
    crewMembers: ['The Spotlight', 'The Timing Wizard'],
    phases: ['P1', 'P3', 'P8'],
    relatedIds: ['inner-symphony', 'phase-3', 'drill-study'],
  },
  'drill-reverse': {
    causalChain: {
      before: 'Overlearned forward momentum ("100, 101... A, B, C...") overrides deliberate control',
      shift: '100→2 by 7s & Z→A force D2 No-Go inhibition + deliberate rule reversal',
      after: 'Reliable mental brake pedal under stress, speed, or vestibular balance load',
    },
    whyNaiveFails:
      'Normal practice rewards autopilot forward habits; only reversing deeply entrenched sequences trains active rIFG/subthalamic braking.',
    crewMembers: ['The Boss (rIFG)', 'The Habit Engine (D2 Brakes)'],
    phases: ['P1', 'P5', 'P7', 'P8'],
    relatedIds: ['pfc', 'basal-ganglia', 'drill-dualtask'],
  },
  'drill-corsi': {
    causalChain: {
      before: '2D spatial geometry blurs quickly when switching rooms or reading diagrams',
      shift: 'Pure non-verbal lit-tile path replay (forward & reverse) trains parietal grids',
      after: 'Crisper 5-Palace layouts, stronger visual recall, and clean 6×6 sequence spans',
    },
    whyNaiveFails:
      'Translating screen tiles into verbal words ("top-left, bottom...") defeats right-hemisphere spatial growth and collapses at 6+ cells.',
    crewMembers: ['Mental Workspaces (Right Parietal)', 'The Palace Builder'],
    phases: ['P1', 'P2', 'P6'],
    relatedIds: ['drill-visualdiff', 'drill-drawscribe', 'palace-5-system'],
  },
  'drill-visualdiff': {
    causalChain: {
      before: 'Unorganized eyes bounce haphazardly and miss obvious shifts on a desk or screen',
      shift: 'Quadrant radar sweeps + 3s desk-layout snapshots systematically load visual WM',
      after: 'Sharp situational awareness, instant error spotting, and crisp Sub-Zone ordering',
    },
    whyNaiveFails:
      'Random saccades burn seconds re-scanning the center while leaving periphery corners completely uninspected.',
    crewMembers: ['The Spotlight (FEF)', 'Mental Workspaces'],
    phases: ['P1', 'P6'],
    relatedIds: ['drill-corsi', 'sub-zones', 'drill-cards'],
    extraCrewSteps: [
      'Step 4: Verifying every quadrant prevents accidental teleporting past hidden environmental details.',
    ],
    extraNeuroSteps: [
      'Builds structured top-down scanpaths via frontal eye fields (FEF) and posterior parietal cortex, eliminating unguided bottom-up capture.',
      'Pairs allocentric landmark ratios with egocentric spot placement required for Phase 6 Sub-Zone coordinates.',
    ],
  },
  'drill-drawscribe': {
    causalChain: {
      before: 'Mirrored movement stalls & silly palace cartoons lose exact technical labels overnight',
      shift: 'Contralateral drawing + mental white-chalk stroke writing binds motor, sight & word form',
      after: 'Orthographically exact formulas/terms stay glued cleanly inside 5-Palace rooms',
    },
    whyNaiveFails:
      'Just looking at a diagram or imagining a vague picture skips the motor-fusiform trace that protects exact terms from overnight sleep fade.',
    crewMembers: ['The Left-Right Bridge', 'The Palace Builder'],
    phases: ['P1', 'P2', 'P3', 'P5', 'P6'],
    relatedIds: ['inner-scribe', 'corpus-callosum', 'knowledge-map'],
    extraCrewSteps: [
      'Step 4: Feeling every letter stroke first ensures the wild SASEB picture never hijacks or blurs the exact label.',
    ],
    extraNeuroSteps: [
      'Simultaneously co-activates Exner’s premotor writing cortex, left fusiform Visual Word Form Area (VWFA), and CA1 hippocampal spatial loci.',
      'Builds stress-hardened calligraphy invariants resistant to Phase 5 catecholamine jitter.',
    ],
  },
  'drill-hanoi': {
    causalChain: {
      before: 'Greedy trial-and-error Step 1 moves trap multi-step projects in rework loops',
      shift: '31-move 5-disk lookahead (+ 5-word WRAP load) forces sub-goal trees before acting',
      after: 'Clear pre-planned dependency trees even while carrying unrelated mental facts',
    },
    whyNaiveFails:
      'Moving pieces impulsively toward the visible finish peg triggers greedy dead-ends that double move counts.',
    crewMembers: ['The Boss (Anterior/dlPFC)'],
    phases: ['P2', 'P4'],
    relatedIds: ['pfc', 'drill-schedule', 'phase-4'],
    extraCrewSteps: [
      'Step 4: Holding 5 WRAP words simultaneously tests whether planning survives real working-memory competition.',
    ],
    extraNeuroSteps: [
      'Deep recursive sub-goal decomposition exercises rostrolateral PFC goal trees alongside right inferior frontal inhibition of tempting invalid moves.',
      'Dual-loading with a 5-item verbal loop simulates real-world interrupted project execution.',
    ],
  },
  'drill-schedule': {
    causalChain: {
      before: 'Loud urgent pings hijack calm priorities and erase hidden buffer dependencies',
      shift: 'Constraint-first sorting enforces Blue/White dependency graphs under ticking clocks',
      after: 'Chaotic days collapse cleanly into conflict-free actionable timelines',
    },
    whyNaiveFails:
      'Tackling whichever noisy small task pops up first breaks strict chronological prerequisites and leaves high-impact bottlenecks unstarted.',
    crewMembers: ['The Boss', 'The Timing Wizard'],
    phases: ['P2', 'P3', 'P4'],
    relatedIds: ['drill-hanoi', 'forge-station-6', 'pfc'],
    extraCrewSteps: [
      'Step 4: Explicit travel & recovery buffers prevent fragile domino-effect schedule crashes.',
    ],
    extraNeuroSteps: [
      'Integrates dlPFC constraint propagation with prospective temporal estimation inside basal ganglia/cerebellar timing loops.',
      'Builds calm triage habits resilient against artificial deadline panic.',
    ],
  },
  'drill-dualtask': {
    causalChain: {
      before: 'Mental strain freezes physical cadence ("stop walking to subtract 7s")',
      shift: 'Explicitly split gait/beat (Cerebellum/Basal Ganglia) from math/recall (dlPFC)',
      after: 'Composed fluid speech & logic while moving through busy real-world pressure',
    },
    whyNaiveFails:
      'Practicing thinking strictly sitting still allows dlPFC to quietly borrow motor-monitoring bandwidth, which snaps the second you walk or speak under load.',
    crewMembers: ['The Timing Wizard', 'The Habit Engine', 'The Boss'],
    phases: ['P4', 'P5', 'P6', 'P8'],
    relatedIds: ['cerebellum', 'phase-5', 'drill-reverse'],
    extraCrewSteps: [
      'Step 4: Locking exaggerated arm swing first forces your legs onto autopilot before math ever begins.',
    ],
    extraNeuroSteps: [
      'Forces functional segregation between subcortical striatal/cerebellar rhythmic locomotion and dorsolateral prefrontal arithmetic buffers.',
      'Elevates physiological arousal tolerance so catecholamines stop scrambling live speech or working memory.',
    ],
  },
  'drill-sudoku': {
    causalChain: {
      before: 'Ambiguous puzzles tempt impulsive guessing instead of clean multi-rule proof',
      shift: 'Row × Column × Box intersection pruning under a light clock builds clean deduction',
      after: 'Faster bug-hunting, contract checking, and zero-guess logical troubleshooting',
    },
    whyNaiveFails:
      'Guessing "maybe a 4 goes here" skips the 3-second overlapping-constraint scan that proves every cell deterministically.',
    crewMembers: ['The Boss', 'Mental Workspaces'],
    phases: ['P7', 'P8'],
    relatedIds: ['phase-7', 'drill-fluency', 'pfc'],
    extraCrewSteps: [
      'Step 4: Holding candidate pairs across rows exercises non-verbal spatial working memory.',
    ],
    extraNeuroSteps: [
      'Recruits bilateral intraparietal sulcus relational sets and dlPFC hypothesis elimination with zero verbal crutches.',
      'Sharpens multi-constraint conflict monitoring inside anterior cingulate cortex.',
    ],
  },
  'drill-fluency': {
    causalChain: {
      before: 'Rich vocabulary sits buried behind slow semantic search stalls on the clock',
      shift: '60s constrained sweeps (+ No-Last-Letter rules) clear fast retrieval branches',
      after: 'Articulate examples, metaphors & exact words arrive smoothly in live talk',
    },
    whyNaiveFails:
      'Passively knowing words while reading uses easy recognition—timed production with exclusion rules is what strengthens downward lexical retrieval speed.',
    crewMembers: ['The Boss (Left IFG)', 'The Spotlight'],
    phases: ['P1', 'P7', 'P8'],
    relatedIds: ['drill-reverse', 'pattern-catalog', 'drill-rituals'],
    extraCrewSteps: [
      'Step 4: The No-Last-Letter constraint forces instant monitoring of both meaning and spelling before speaking.',
    ],
    extraNeuroSteps: [
      'Exercises left inferior frontal gyrus (Broca’s/semantic switch) cluster switching across temporal lexical networks.',
      'Adding inhibitory rules co-recruits ACC/rIFG error checking to block impulsive word repeats.',
    ],
  },
  'drill-rituals': {
    causalChain: {
      before: 'Open-ended "what should I practice today?" fatigue causes skipped weak domains',
      shift: 'Fixed timed sweeps cycle Speed, Inhibition, 5 Palaces, Glyphs & Patterns automatically',
      after: 'All 8 neural circuits receive crisp maintenance in 15–40m with zero friction',
    },
    whyNaiveFails:
      'Human habits default strictly to what already feels comfortable—letting neglected circuits prune quietly until a crisis exposes the rust.',
    crewMembers: ['All 8 Brain Crew Members'],
    phases: ['P2', 'P7', 'P8'],
    relatedIds: ['brain-shower', 'phase-8', 'rule-consistency'],
    extraCrewSteps: [
      'Step 4: Finishing with a clean checkmark seals momentum across consecutive weeks.',
    ],
    extraNeuroSteps: [
      'Delivers balanced multi-network neurotrophic (BDNF) and STDP co-activation across white-matter speed, hippocampal maps, and striatal decision pathways.',
      'Eliminates executive decision fatigue around daily training selection.',
    ],
  },
  'drill-decision': {
    causalChain: {
      before: 'Big choices spin endlessly in bias or freeze in 50/50 comparison deadlocks',
      shift: 'Practice slow 8-Step depth → compress to 26s Glyphs → break ties with Dice Oracle',
      after: 'Calibrated conviction in seconds with zero post-choice analysis paralysis',
    },
    whyNaiveFails:
      'Trying to crunch 60 variables simultaneously inside pure logic creates deadlock, while flipping a random coin without watching gut relief wastes somatic data.',
    crewMembers: ['The Boss', 'The Habit Engine', 'The Alarm Bell (Insula Gut)'],
    phases: ['P2', 'P4', 'P8'],
    relatedIds: ['glyph-SPARK', 'glyph-BLOOM', 'forge-station-5'],
  },

  /* ------------------------------------------------------------------------ */
  /* FORGE TOWER v2.1                                                         */
  /* ------------------------------------------------------------------------ */
  'forge-layer-1': {
    causalChain: {
      before: 'High heat (>5/10) smuggles defensive fear or pride into every upstairs option',
      shift: 'Entry Gate + Station 1 Incinerator cool arousal & burn named emotions first',
      after: 'Neutral, calm mental substrate cleared to inspect truth honestly',
    },
    whyNaiveFails:
      'Starting logic while angry or terrified only recruits smarter rationalizations for bad defensive reactions.',
    crewMembers: ['The Alarm Bell', 'The Boss'],
    phases: ['P2', 'P5', 'Tower'],
    relatedIds: ['forge-station-0', 'forge-station-1', 'mental-incineration-closet'],
  },
  'forge-layer-2': {
    causalChain: {
      before: 'Subtle unspoken dread or fuzzy values send brainstorming chasing fake goals',
      shift: 'Room 2 Mirror audits clarity + Room 3 ROOT Compass locks ONE spoken North Star',
      after: 'Every downstream move is tested cleanly against what truly matters',
    },
    whyNaiveFails:
      'Jumping straight into pros/cons without picking your #1 primary Root Need lets shifting anxiety move the goalposts mid-analysis.',
    crewMembers: ['The Boss', 'The Spotlight'],
    phases: ['Tower'],
    relatedIds: ['forge-station-2', 'forge-station-3', 'forge-layer-3'],
  },
  'forge-layer-3': {
    causalChain: {
      before: 'Fear, logistics, creativity & excuses all shout over each other inside one thought',
      shift: 'Four separate rooms sequence Options → Body Futures → 6 Chairs → Clock Lock',
      after: 'Full 360° courage paired with an unbreakable <5m action trigger today',
    },
    whyNaiveFails:
      'Letting the inner Black-Hat critic attack ideas inside the same second you brainstorm suppresses every bold identity-level breakthrough.',
    crewMembers: ['All 8 Brain Crew Members'],
    phases: ['P4', 'P7', 'Tower'],
    relatedIds: ['forge-station-4', 'forge-station-5', 'forge-station-6', 'forge-station-7'],
    extraNeuroSteps: [
      'Physical-spatial separation of Stations 4–7 maps onto distinct prefrontal sub-routines so inhibitory risk evaluation cannot prematurely silence divergent exploration.',
      'Sequences pre-linguistic insular somatic signals (Room 5) ahead of post-hoc verbal justification (Room 6) before sealing a 6-region Lock Wall commitment via integrated multi-channel encoding (Room 7).',
    ],
  },
  'forge-station-0': {
    causalChain: {
      before: 'Entering big choices hot triggers catecholamine dlPFC shutdown',
      shift: 'Honest 1–10 binary check refuses entry above 5/10 until Closet cooling passes',
      after: 'Zero panic-driven strategic mistakes ever get inside Layer 2–3',
    },
    whyNaiveFails:
      'Over 5–7/10 arousal, even intelligent people mistake urgency for clarity and lock down identical narrow options twice in Station 4.',
    crewMembers: ['The Alarm Bell', 'The Boss'],
    phases: ['Tower'],
    relatedIds: ['amygdala', 'forge-station-1', 'mental-incineration-closet'],
  },
  'forge-station-1': {
    causalChain: {
      before: 'Unlabeled diffuse frustration re-ignites endlessly in background working memory',
      shift: 'Exact 1-word label + physical furnace burn + white exhale resets limbic noise',
      after: 'Drops heat 2–4 points cleanly inside ~60 seconds',
    },
    whyNaiveFails:
      'Vague phrasing ("I just feel weird/bad") keeps the amygdala alarmed; precise affect labeling shifts activation immediately toward right vlPFC braking.',
    crewMembers: ['The Alarm Bell', 'The Palace Builder'],
    phases: ['P2', 'P5', 'Tower'],
    relatedIds: ['mental-incineration-closet', 'forge-station-0', 'forge-station-2'],
  },
  'forge-station-2': {
    causalChain: {
      before: 'Hidden sleep-debt fog or secondary pride quietly corrupts priority scoring',
      shift: 'One glance: if clouded and nameable, reset to Station 1 once (max 1 retry); two clouded looks or unnameable fog end the session',
      after: 'Only crisp, unclouded executive focus climbs Staircase 2 to Station 3',
    },
    whyNaiveFails:
      'Ruminating into the mirror for 5 minutes turns metacognition into anxious spiraling—one crisp glance catches either a 2nd feeling or genuine physiological fatigue.',
    crewMembers: ['The Spotlight', 'The Boss'],
    phases: ['Tower'],
    relatedIds: ['forge-station-1', 'forge-station-3', 'rule-sleep'],
  },
  'forge-station-3': {
    causalChain: {
      before: 'Two competing values (e.g., Connection vs Freedom) pull downstream choices apart',
      shift: 'Sequential Necessity tie-breaker + spoken ROOT sentence spawns the needle',
      after: 'Live somatic compass immediately alerts whenever later plans betray True North',
    },
    whyNaiveFails:
      'Keeping goals unspoken allows hidden Safety/people-pleasing bias to quietly hijack choices whenever awkward conflict arises in Rooms 4–6.',
    crewMembers: ['The Boss (vmPFC)', 'Broca’s Phonological Lock'],
    phases: ['Tower'],
    relatedIds: ['forge-station-2', 'forge-station-4', 'glyph-SPARK'],
  },
  'forge-station-4': {
    causalChain: {
      before: 'Brain clusters exclusively on "more things to DO" and stops after 1 tame confession',
      shift: 'Separate ACT/STOP/WAIT walls + Mandatory 3-second Double-Fear silence',
      after: 'High-leverage subtractions & the deep hidden identity shift step emerge cleanly',
    },
    whyNaiveFails:
      'Without a strict 3-second silent wait after Double Fear 1, your brain relieves discomfort with a safe surface confession and suppresses Pass 2.',
    crewMembers: ['The Boss', 'The Palace Builder', 'The Habit Engine'],
    phases: ['Tower'],
    relatedIds: ['forge-station-3', 'forge-station-5', 'glyph-SPARK'],
    extraNeuroSteps: [
      'Spatial wall segregation breaks additive bias inside dlPFC option search by forcing equal visual occupancy across STOP and WAIT channels.',
      'The 3-second forced silent pause allows lingering prefrontal inhibition over uncomfortable identity-level truths to relax so Double Fear Pass 2 surfaces.',
    ],
  },
  'forge-station-5': {
    causalChain: {
      before: 'Articulate excuses rationalize comfortable stagnation ("I’ll just wait passively")',
      shift: 'Walk COMMIT, HOLD & EXIT to 1Y/3Y end states and record raw pre-verbal chest feel',
      after: 'Felt body truth ("Numb" vs "Scary but Alive") anchors analysis before debate',
    },
    whyNaiveFails:
      'Inaction feels safe tonight because the hollow numbness of HOLD at Year 3 stays invisible unless you physically walk down that corridor first.',
    crewMembers: ['Anterior Insula (Body Gut)', 'The Palace Builder'],
    phases: ['Tower'],
    relatedIds: ['forge-station-4', 'forge-station-6', 'glyph-WEB'],
    extraNeuroSteps: [
      'Walks anterior insula interoceptive simulation through symmetrical 1Y/3Y episodic futures before left-hemisphere interpretive rationalization starts.',
      'Places equal concrete weight on passive delay (HOLD) vs active commitment (COMMIT) to neutralize omission bias.',
    ],
  },
  'forge-station-6': {
    causalChain: {
      before: 'Optimists ignore disaster; pessimists veto creative backups; truth gets softened',
      shift: 'Six empty chairs ensure every angle speaks & Green upgrades delivery without diluting truth',
      after: 'Bulletproof 360° plan keeping Double Fear 2’s core boundary 100% intact',
    },
    whyNaiveFails:
      'Using "creativity" to soften a boundary ("I’ll just avoid mentioning the money") breaks your ROOT integrity under the disguise of politeness.',
    crewMembers: ['The Boss', 'All Perspectives'],
    phases: ['Tower'],
    relatedIds: ['forge-station-5', 'forge-station-7', 'glyph-BLOOM'],
    extraNeuroSteps: [
      'Sequential colored chair switching prevents high-salience Black (fear) or Red (gut) circuits from monopolizing working memory.',
      'Green Chair reframing maintains vmPFC value fidelity to ROOT while recruiting lateral prefrontal flexibility for cleaner behavioral execution.',
    ],
  },
  'forge-station-7': {
    causalChain: {
      before: 'Insights drift away tonight without changing real behavior tomorrow',
      shift: 'H4.4 chalk inscription + spoken sentence + <5m external trace on exact clock time',
      after: '6 brain regions align via integrated multi-channel encoding so action fires reliably inside 24h',
    },
    whyNaiveFails:
      'Passive resolutions ("think harder about finances") create zero motor or temporal implementation intention for your basal ganglia to execute.',
    crewMembers: ['All 6 Synchronized Lock-Wall Regions'],
    phases: ['Tower'],
    relatedIds: ['inner-scribe', 'forge-station-6', 'glyph-BLOOM'],
  },
  'forge-bypass': {
    causalChain: {
      before: 'Climbing a heavy 7-room citadel for small reversible choices drains battery',
      shift: 'Pull Bypass Shaft anytime stakes are low or you realize you asked the wrong question',
      after: 'Settles small picks in 10s (Dice Oracle) and saves willpower for crossroads',
    },
    whyNaiveFails:
      'Applying deep surgical emotional clearance to restaurant menus wastes scarce daily glucose and decision stamina.',
    crewMembers: ['The Boss', 'The Timing Wizard'],
    phases: ['Tower'],
    relatedIds: ['drill-decision', 'forge-station-0', 'forge-layer-1'],
    extraNeuroSteps: [
      'Calibrates metacognitive effort allocation inside dorsal anterior cingulate cortex so high-cost deliberation is gated strictly for high-consequence irreversibility.',
      'Hands trivial 50/50 ties directly to Dice Oracle somatic surprise detection.',
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* PALACES, PATTERNS & SCORECARD                                            */
  /* ------------------------------------------------------------------------ */
  'palace-5-system': {
    causalChain: {
      before: 'Stuffing languages, code & life patterns into 1 room smears scenes together',
      shift: '5 strictly segregated real-world buildings + transit portals (<5m sweep)',
      after: '150–250+ items at 90%+ next-day recall with zero cross-domain drift',
    },
    whyNaiveFails:
      'Reusing identical loci for unrelated domains triggers rapid hippocampal CA3 pattern collision.',
    crewMembers: ['The Palace Builder (Hippocampus)', 'Entorhinal Grid Maps'],
    phases: ['P1', 'P6', 'P7', 'P8'],
    relatedIds: ['hippocampus', 'sub-zones', 'phase-6'],
    extraNeuroSteps: [
      'Distinct physical macro-architectures assign separate hippocampal context ensembles, cleanly isolating Palace 2 vocabulary from Palace 3 technical formulas.',
      'Impossible inter-palace skybridges recruit entorhinal path integration so P1→P5 transitions fire seamlessly in under 5 minutes.',
    ],
  },
  'pattern-catalog': {
    causalChain: {
      before: 'Experiencing a mistake still leaves no fast reflex trigger next time it starts',
      shift: 'Extract 1-line mechanism + assign Glyph + bind If-Then shield inside Palace 5',
      after: 'Somatic pattern intuition catches repeating traps days or weeks early',
    },
    whyNaiveFails:
      'Unindexed journal reflections sit buried inside notebooks and never fire inside the 2-second live social window when traps strike.',
    crewMembers: ['The Palace Builder', 'The Habit Engine', 'The Boss'],
    phases: ['P7', 'P8'],
    relatedIds: ['phase-7', 'mental-models', 'boss-test'],
    extraNeuroSteps: [
      'Links declarative causal schemas in Palace 5 hippocampal sub-zones to pre-compiled corticostriatal If-Then action triggers.',
      'Weekly H7.1 Blindspot Hunts engage ACC error-detection to dismantle Sunk-Cost, Halo, and False-Urgency biases systematically.',
    ],
  },
  'mental-models': {
    causalChain: {
      before: 'Memorized field trivia locks inside one narrow class and never transfers',
      shift: 'Distill universal archetype (Feedback Loop, Trade-Off, Threshold) + 2+ domains',
      after: 'One master blueprint accelerates mastery across brand-new fields instantly',
    },
    whyNaiveFails:
      'Collecting isolated definitions forces you to re-learn the same bottleneck math from scratch in biology, coding, and economics.',
    crewMembers: ['The Boss', 'The Palace Builder'],
    phases: ['P3', 'P7', 'P8'],
    relatedIds: ['knowledge-map', 'feynman', 'pattern-catalog'],
    extraNeuroSteps: [
      'Cross-domain relational mapping builds high-level structural schemas across anterior temporal cortex and rostrolateral PFC.',
      'Pairing each archetype with a SASEB anchor converts abstract laws into fast concrete retrieval handles.',
    ],
  },
  'boss-test': {
    causalChain: {
      before: 'Training by "feelings" makes tired weeks feel broken or pushes unsafe jumps',
      shift: 'Objective Sunday seconds/% + Traffic-Light automation (Red×2 / Green×2 / Yellow×3)',
      after: 'Consistent multi-year progression with zero burnout or false plateaus',
    },
    whyNaiveFails:
      'Subjective self-rating misreads temporary sleep debt as broken talent or pushes a track faster than its current fluency supports.',
    crewMembers: ['The Boss', 'All 8 Crew Audit'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['boss-green', 'boss-yellow', 'boss-red', 'rule-gates'],
    extraNeuroSteps: [
      'Implements closed-loop allostatic load feedback: scaling challenge strictly after verified consolidation while protecting recovery during high cortisol/fatigue.',
      'Preserves Exit Gate benchmarks invariant so standards never erode silently.',
    ],
  },
  'boss-green': {
    causalChain: {
      before: 'Escalating difficulty after 1 lucky session snaps still-wet wiring',
      shift: 'Require TWO consecutive Green Sundays before pushing stretch challenges',
      after: 'Earned high-reliability progress straight toward Exit Gate clearance',
    },
    whyNaiveFails:
      'Single-day speed spikes often reflect temporary warm-up alertness rather than durable myelinated stabilization.',
    crewMembers: ['The Habit Engine', 'The Boss'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['boss-test', 'rule-gates', 'boss-yellow'],
    extraNeuroSteps: [
      'Multi-week verified ≥90% accuracy confirms stable NMDA-mediated LTP consolidation and subcortical transfer across consecutive sleep cycles.',
    ],
  },
  'boss-yellow': {
    causalChain: {
      before: 'Seeing a plateau triggers either panic-quitting or forcing ahead at 75%',
      shift: 'Hold current phase steady + pivot Embodied ↔ Silent modality after 3+ Yellows',
      after: 'Unlocks stalled wiring via fresh sensory routes without abandoning quality',
    },
    whyNaiveFails:
      'Repeating an identical failing drill week after week without altering sensory modality lets habituated cortical loops stagnate.',
    crewMembers: ['The Left-Right Bridge', 'The Timing Wizard'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['dual-modality', 'boss-test', 'boss-red'],
    extraNeuroSteps: [
      'Toggling Embodied ↔ Silent swaps sensorimotor/auditory reafference vs internal visuospatial pacing, re-engaging fresh STDP across parallel white-matter routes.',
    ],
  },
  'boss-red': {
    causalChain: {
      before: 'Doubling reps during illness or sleep debt spikes cortisol and cements sloppy noise',
      shift: 'Red×2 auto-activates Light Track (50% reps + 2× calm warm-up + 8.5h sleep lock)',
      after: 'Nervous system clears stress fast without triggering synaptic pruning',
    },
    whyNaiveFails:
      'Willpower grinding under sleep deprivation suppresses hippocampal LTP while forcing sloppy compensatory circuits.',
    crewMembers: ['The Alarm Bell', 'The Habit Engine'],
    phases: ['All Phases (1–8)'],
    relatedIds: ['rule-sleep', 'rule-pain-stop', 'rule-consistency'],
    extraNeuroSteps: [
      'Cortisol overload downregulates BDNF and impairs CA1 LTP; halving volume preserves minimal anti-pruning maintenance signals while restoring metabolic reserve.',
    ],
  },

  /* ------------------------------------------------------------------------ */
  /* EXPANSION PROTOCOLS & ACADEMIC TOOLKIT                                   */
  /* ------------------------------------------------------------------------ */
  'drill-wakefulrest': {
    causalChain: {
      before: 'Checking phone right after studying triggers retroactive interference over wet traces',
      shift: '5–15m eyes-closed zero-input drift + 60s silent seal check immediately post-study',
      after: 'Hippocampal sharp-wave ripples lock higher recall out of identical study hours',
    },
    whyNaiveFails:
      'Opening a social feed or podcast feels like "resting", yet fresh sensory novelty floods hippocampal CA1 and competes directly with the memories you just built.',
    crewMembers: ['The Palace Builder (Hippocampus)', 'Brain Crew Maintenance'],
    phases: ['P1', 'P2', 'P3', 'P6', 'P8'],
    relatedIds: ['hippocampus', 'rule-sleep', 'drill-wrap'],
    extraNeuroSteps: [
      'During wakeful quiet rest, endogenous 140–200Hz sharp-wave ripples time-compress and replay newly tagged CA3→CA1 neuronal ensembles.',
      'Even 60s of silent un-cued seal recall afterward verifies early consolidation stability without distracting interference.',
    ],
  },
  'drill-namesfaces': {
    causalChain: {
      before: 'Bare spoken names hold zero visual hook and vanish 4 seconds after a handshake',
      shift: '3s Echo → Permanent facial feature → Concrete sound-alike toy → 2s SASEB fuse',
      after: 'Seeing their face tomorrow triggers the toy sound instantly (8/10+ 24h recall)',
    },
    whyNaiveFails:
      'Trying to remember someone’s name by nodding politely or latching onto temporary clothes/glasses breaks as soon as they take off a jacket or smile differently.',
    crewMembers: ['The Spotlight', 'The Palace Builder (FFA → Hippocampus)'],
    phases: ['P1', 'P2', 'P5'],
    relatedIds: ['saseb', 'hippocampus', 'drill-cards'],
    extraNeuroSteps: [
      'Binds specialized right-hemisphere Fusiform Face Area (FFA) geometry directly onto semantic/phonetic object representations.',
      'Immediate 3s vocal echo + farewell seal establishes dual acoustic-motor reinforcement before conversation interference builds.',
    ],
  },
  'drill-spacedcards': {
    causalChain: {
      before: 'Digital fast-flipping mistakes visual recognition ("oh right!") for recall mastery',
      shift: 'Day 1/2/4/7/14 expanding intervals + mandatory handwritten blind recall + 1× error rewrite',
      after: '70%+ accuracy on unannounced Week-2 card sweeps with zero cramming',
    },
    whyNaiveFails:
      'Reading a card’s answer 1 second after guessing mentally bypasses motor-visual reconstruction and drops long-term curve durability.',
    crewMembers: ['The Palace Builder', 'The Left-Right Bridge'],
    phases: ['P3', 'P6', 'P8'],
    relatedIds: ['drill-study', 'inner-scribe', 'drill-interleaved'],
    extraNeuroSteps: [
      'Retrieving information right near forgetting threshold multiplies synaptic re-consolidation strength compared to massed restudy.',
      'Physical handwriting on blind recall & error repair activates primary motor + fusiform orthography synchronously.',
    ],
  },
  'drill-interleaved': {
    causalChain: {
      before: '20 identical drills in a row let temporary RAM auto-apply the chapter formula',
      shift: 'Strict 2-item same-type cap + hidden headers + mandatory 3s Strategy Call first',
      after: '80%+ accurate problem diagnosis on mixed exams & unlabelled real challenges',
    },
    whyNaiveFails:
      'Blocked practice builds false confidence because short-term working memory never has to clear and re-identify which tool fits the disguised problem.',
    crewMembers: ['The Boss (PFC)', 'The Spotlight'],
    phases: ['P3', 'P7', 'P8'],
    relatedIds: ['drill-study', 'pattern-catalog', 'drill-trail'],
    extraNeuroSteps: [
      'Breaking blocked repetition prevents short-term priming inside dlPFC so SST→PV interneuron disinhibition must repeatedly re-select the proper schema.',
      'The 3-second Strategy Call strengthens discriminative cue detection ("which feature separates Type A from Type B?").',
    ],
  },
  'drill-majorsystem': {
    causalChain: {
      before: 'Abstract digits (1492, PINs, constants) slide smoothly off visual palaces',
      shift: 'Fixed 0–9 consonant code converts number pairs into concrete physical SASEB objects',
      after: '6+ digits encode inside 15s onto Palace 3 spots with 100% blind reverse check',
    },
    whyNaiveFails:
      'Repeating raw digits verbally relies on fragile short-term phonological loops; concrete nouns like TiRe + PeN behave like durable physical props.',
    crewMembers: ['The Palace Builder', 'Mental Workspaces', 'The Left-Right Bridge'],
    phases: ['P1', 'P6', 'P8'],
    relatedIds: ['palace-5-system', 'saseb', 'chunking'],
    extraNeuroSteps: [
      'Maps meaningless numeric tokens through invariant consonant phonemes into high-imagery nouns that activate ventral visual cortex & CA3 spatial anchors.',
      'Reverse phonetic consonant decoding guarantees lossless numeric fidelity.',
    ],
  },
  'drill-academic': {
    causalChain: {
      before: 'Loading 9 extra academic tools on Day 1 bloats & breaks the 42-month Core habit',
      shift: 'System Rule 2 keeps Core lean by default & snaps in Academic Mode cleanly when needed',
      after: 'Cornell, Keyword, Pegs & Binary plug seamlessly into Palaces 2–3 & H3.5 decks',
    },
    whyNaiveFails:
      'Mixing specialized university/coding techniques into core daily foundational speed drills overwhelms habits and hides what Core COS prioritizes.',
    crewMembers: ['The Boss', 'The Palace Builder'],
    phases: ['Optional P3 / P6 Plug-In'],
    relatedIds: ['phase-3', 'drill-spacedcards', 'palace-5-system'],
    extraNeuroSteps: [
      'Separating core universal plasticity drivers from modular domain encoders preserves habit-loop simplicity while letting high-load learners route specialized data straight into Palace 2 (Keyword) and Palace 3 (Binary/Cornells).',
    ],
  },
};
