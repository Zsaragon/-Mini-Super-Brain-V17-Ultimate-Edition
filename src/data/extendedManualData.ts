export const PART_1A_DIRECTIVES = [
  {
    num: '01',
    title: 'Sequence True Dependencies',
    detail:
      'Start Learning Loops, Guided Forge Tower, and your first 15-spot Palace on Day 1. Save true stacked skills—like 20–30s Glyphs or 5 Palaces—until the simpler habit underneath feels steady.',
  },
  {
    num: '02',
    title: 'Embodied or Silent Equivalence',
    detail:
      'Train either aloud/physical (Embodied) in private or silent/internal (Silent) in public. Consistency matters more than room privacy.',
  },
  {
    num: '03',
    title: 'Exit Gates Over Calendars',
    detail:
      'Month numbers are estimates; Exit Gates are honest readiness checks for each skill track—never a reason to delay useful Day-1 tools.',
  },
  {
    num: '04',
    title: 'Sleep & Cortisol Protect Plasticity',
    detail:
      'Daytime drills only mark synapses; 8.5 hours of screen-protected sleep and emotional regulation physically wire them in.',
  },
];

export const PART_1A_VOICE_TRAITS = [
  'Direct & Practical: No academic fluff—every paragraph tells you exactly what to do, for how many seconds, and how to measure it.',
  'Honest About Friction: Strain, the 100-Wall, and dropped chunks are normal signals of myelination in progress—never signs to quit.',
  'Dual-Lens Translation: Accessible Brain Crew metaphors for effortless intuitive recall alongside exact neuro-engineering mechanisms.',
  'Clear on Readiness, Kind on Bad Days: Mini sessions (10 min) protect streaks on hectic days, while Exit Gates measure readiness per track.',
  'Transfer-First Design: Every lab must show up in school/work learning, real-life decisions, conflict resolution, and money/time habits.',
];

export const CALLOUT_CONVENTIONS = [
  {
    badge: '🔒 NON-NEGOTIABLE',
    meaning: 'Hard system constraint. Violating it causes plateaus, cross-contamination, or burnout.',
  },
  {
    badge: '⚠️ COMMON MISTAKE',
    meaning: 'Predictable execution trap (e.g., gist-summarizing instead of verbatim Recording, or teleporting in Palaces).',
  },
  {
    badge: '💡 INSIGHT',
    meaning: 'Core neuroplasticity principle explaining why the protocol works under the hood.',
  },
  {
    badge: '🛠️ IF THIS BREAKS',
    meaning: 'Immediate diagnostic repair protocol when a timer, chunk, or image collapses.',
  },
  {
    badge: '⛩️ EXIT GATE / 🔓 PHASE UNLOCKED',
    meaning: 'Mandatory verification standard required across consecutive Sundays before unlocking the next phase.',
  },
];

export const PHASE1_BOSS_TEST_TABLE = [
  {
    skill: 'Speed Thinking (1–250)',
    green: '~40s Embodied / ~48–58s Silent · ≥90% crisp articulation · zero rhythm stalls',
    yellow: '43–55s Embodied (or 59–70s Silent) · minor 100-Wall hesitation',
    red: '>55s Embodied · frequent slurring, skipped numbers, or tense throat fatigue',
  },
  {
    skill: 'Chunking (7-Digit 3–4 Split)',
    green: '9–10/10 exact recall automatically · zero single-digit reading',
    yellow: '7–8/10 exact recall · occasional drop on final 2 digits of Chunk 2',
    red: '≤6/10 recall · reverting to 7 loose single-digit counting',
  },
  {
    skill: 'Bathroom Memory Palace (15 Spots)',
    green: '95–100% same-day recall · smooth eyes-closed walkthrough · zero teleporting',
    yellow: '80–94% recall · 1–2 fuzzy spots or weak sensory engagement',
    red: '<80% recall · skipped loci, static flat images, or fading overnight',
  },
  {
    skill: 'Recording (100-Word Passage)',
    green: '≥90% verbatim accuracy including exact verbs, numbers, and modifiers',
    yellow: '75–89% accuracy · captures topic well but drifts into synonym paraphrases',
    red: '<75% accuracy · loses phrasing after sentence 2 (semantic gist collapse)',
  },
];

export const PHASE1_PROTOCOL_STEPS = {
  speedThinking: {
    embodied: [
      'Step 1 — Posture & Breath Anchor: Sit tall or stand loose; inhale cleanly through the nose on odd beats, exhale quietly through the mouth on even beats.',
      'Step 2 — Thigh-Tap Drumbeat: Tap left/right thighs softly in strict steady rhythm—never speed up ahead of your mouth or freeze on decade transitions.',
      'Step 3 — Clean Crisp Whisper: Articulate every syllable cleanly at low whisper volume (never shout or tense the jaw).',
      'Step 4 — Shatter the 100-Wall: Drop "and" permanently ("one-hundred-one, one-hundred-two..."), keeping identical cadence from 99 through 110.',
    ],
    silent: [
      'Step 1 — Tongue & Throat Stillness: Rest tongue gently on the roof of your mouth; eliminate audible breath or vocal-cord tension.',
      'Step 2 — 3-Color Inner Flash: Pair your silent inner count with crisp alternating flashes (Bright Red → Brilliant Blue → Glowing Green) so imagery holds timing.',
      'Step 3 — Internal Drumbeat: Feel an even subcortical pulse in your fingers or toes without visible twitching.',
      'Step 4 — Early Checkpoint (Months 1–2): Hit 1–100 in <45s Embodied / <55s Silent before pushing 1–250 sprints; True Clearance = 1–250 feels automatic.',
    ],
  },
  chunking: {
    embodied: [
      'Step 1 — Visual Snap Split: Split 7 digits immediately into a 3-digit left unit and a 4-digit right unit (e.g., 482 | 9147).',
      'Step 2 — Two-Finger Physical Anchors: Tap left index finger while naming Chunk 1 ("four-eighty-two"), then tap right middle finger while naming Chunk 2 ("ninety-one-forty-seven").',
      'Step 3 — Speak Chunk 2 First Drill: Look away after 1.5–2 seconds and occasionally recall Chunk 2 before Chunk 1 so the trailing tail never evaporates.',
      'Step 4 — Scale to 8–12 Digits (Stretch): Once 7 digits hits 9/10, group 8–12 digits cleanly as 4–4–4 physical beats.',
    ],
    silent: [
      'Step 1 — Glowing Color Boxes: Project Chunk 1 inside a glowing Red 3D box on the left and Chunk 2 inside a glowing Blue 3D box on the right.',
      'Step 2 — Dual-Snap Glance: Flick eyes left-to-right across the two boxes inside 1.5–2s—forbid single-digit inner reading.',
      'Step 3 — Blank-Screen Hold: Close eyes or look at a blank wall, hold both glowing boxes steady for 3 seconds, then transcribe or mentally confirm.',
      'Step 4 — True Clearance Signal: 7-digit phone/passcode numbers automatically group into 2 solid objects the instant you see them.',
    ],
  },
  palaceWalks: [
    'Walk 1 · Eyes-Open Blueprint Lock: Physically stand at Spot 1 (Doorknob) through Spot 15 (Laundry Hamper) naming each locus aloud without placing any items yet.',
    'Walk 2 · H4.4 Inner Scribe + SASEB Placement: At each spot, first mentally trace the word stroke-by-stroke onto the physical surface, then trigger a giant, bizarre, multi-sensory SASEB explosion.',
    'Walk 3 · Slow Eyes-Closed Walk: Walk your body mentally step-by-step down the corridor, feeling physical turns and distances between every adjacent spot.',
    'Walk 4 · Speed-Walk + Direct Jump: Sweep 1→15 in under 60 seconds, then test random direct jumps ("What is Spot 9?") without walking from Spot 1.',
    'Walk 5 · Evening SWS Prime: Do one relaxed 60-second eyes-closed walkthrough 15 minutes before sleep so 140–200Hz ripples replay the spatial chain overnight.',
  ],
  palaceTroubleshooting: [
    {
      issue: 'Items Not Physically Linked to the Spot',
      fix: 'If the item floats near the mirror instead of cracking, gluing onto, or flooding the mirror, rebuild the scene so the physical fixture is altered.',
    },
    {
      issue: 'Teleporting Between Spots',
      fix: 'Whenever you jump from Toilet to Shower without turning past the Sink, walk the physical hallway again with eyes open to restore parietal spatial continuity.',
    },
    {
      issue: 'Images Fade Overnight',
      fix: 'Check Rule 3 (8.5h sleep + 90-min digital curfew), ensure H4.4 Inner Scribe pre-burn ran first, and verify all 5 SASEB flags (especially Emotion & 3+ Senses).',
    },
    {
      issue: 'Tempted to Build Palace 2 Early',
      fix: 'Recommended focus: lock 1 solid 15-spot palace at ~90%+ before expanding into Palace 2—no need to finish unrelated speed or N-Back gates first.',
    },
  ],
  recordingLadder: [
    {
      rung: 'Rung 1 · Echo (8–15 Words)',
      desc: 'Hear one short sentence once; repeat it word-for-word immediately like a studio microphone—zero paraphrasing allowed.',
    },
    {
      rung: 'Rung 2 · Visualize (25–45 Words)',
      desc: 'Play a vivid miniature movie of every exact noun, verb, and modifier while the speaker talks, anchoring exact wording to the action.',
    },
    {
      rung: 'Rung 3 · Chunk-Visualize (60–100 Words)',
      desc: 'Snap clauses into 3–4 vivid movie frames stitched in sequence; replay verbatim at 90%+ exact accuracy (troubleshooting: if substituting synonyms, drop back to 60–75w for 5 days).',
    },
  ],
};

export const PHASE2_EXECUTION_DETAILS = {
  realTalk:
    'If the 8-Step timer feels uncomfortably fast in Months 7–8, good—strain is the biological signal forcing your PFC and Basal Ganglia to drop slow perfectionism. NEVER pause or extend the timer mid-run; when seconds expire, advance immediately so the sequential rhythm consolidates.',
  versionASteps: [
    { code: 'Step 1 (10s)', title: 'Peak Anchor', spec: 'Stand or sit tall, take 3 deep breaths, and set calm executive tone: "I decide with a clear mind." If Heat ≥ 6/10, run the 6-step Mental Incineration Closet first.' },
    { code: 'Step 2 (15s)', title: 'Human Needs', spec: 'Rate Safety, Connection, Growth, Freedom, and Meaning 1–5. Use Sequential Necessity Tie-Breaker if tied and lock ONE Main Driving Need.' },
    { code: 'Step 3 (25s)', title: 'Idea Web', spec: 'Rapidly dump 10+ distinct options across taking action, waiting, stopping, asking help, or blending hybrids before judging any of them.' },
    { code: 'Step 4 (20s)', title: 'SWOT Analysis', spec: 'Scan top contenders through a crisp 2×2 grid: Strengths, Weaknesses, Opportunities, and Threats.' },
    { code: 'Step 5 (20s)', title: 'Lateral Leap', spec: 'Project 3 months, 1 year, and 3 years forward across COMMIT, HOLD, and EXIT—feeling somatic expansion vs. heaviness/numbness.' },
    { code: 'Step 6 (15s)', title: 'Critical Cut', spec: 'Cut options starving your Main Need, ask "Looking back 5 years from now, which choice makes me proud?", and listen to your gut.' },
    { code: 'Step 7 (30s)', title: 'Six Hats Audit (~5s each)', spec: 'White (facts) · Red (raw gut) · Black (realistic worst-case) · Yellow (upside) · Green (creative upgrade) · Blue (process check).' },
    { code: 'Step 8 (10s)', title: 'Bloom Reality', spec: 'Speak choice aloud once, assign an exact clock time within 24 hours, and execute one physical <5-minute external trace immediately.' },
  ],
  versionBRules:
    'Version A (Full ~145s Assembly) runs until every filter fires cleanly; Version B (~20–30s Silent/Internal) drops spoken prompts into single mental flashes once Phases 2–3 settle—previewing Phase 4 Visual Glyphs.',
  missions: [
    { name: 'Mission A · Career / School', detail: 'Choosing majors or job offers (Job A Safe Corporate vs Job B High-Growth Startup), negotiating project scope, or tackling study bottlenecks.' },
    { name: 'Mission B · Relationships / Conflict', detail: 'Tough boundary talks with friends or family, repairing trust after an argument, separating Connection vs Freedom/Self-Respect.' },
    { name: 'Mission C · Money / Time', detail: 'Major purchases vs compound savings, weekly schedule over-commitment cuts, stopping doom-scrolling.' },
  ],
  supportLabs: [
    {
      title: '1. Bilateral Sequence Writing (2m daily)',
      desc: 'Write 1→20 with your left hand simultaneously while writing A→T with your right hand to strengthen Corpus Callosum inter-hemispheric coordination.',
    },
    {
      title: '2. H2.1 Advanced Number Grouping (9–15 digits)',
      desc: 'Scale Phase 1 Chunking beyond 7 digits into 3–4–4 or 4–4–4 mental objects while keeping single-digit counting off.',
    },
    {
      title: '3. H2.2 Dual N-Back (2-Back → 3-Back >75%)',
      desc: 'Track simultaneous spatial grid positions and spoken audio letters 2–3 steps back to expand dlPFC updating under emotional interference.',
    },
    {
      title: '4. H5.6 3-Act Story Sprint (90s)',
      desc: 'Timed creative improvisation (Setup → Crisis Twist → Resolution) using 3 random constraints to keep Lateral Leap flexible.',
    },
    {
      title: '5. Perspective Carousel (4 Seats)',
      desc: 'Rotate across 4 viewpoints: (1) YOU (raw hot feelings) → (2) THEM (most generous charitable read) → (3) NEUTRAL CAMERA (cold facts) → (4) FUTURE YOU — 1 Year Ahead.',
    },
    {
      title: '6. The Dice Oracle (Anti-Paralysis)',
      desc: 'When stuck between valid finalists, assign options 1–N, roll, and defend the rolled winner for 60s while watching whether your gut feels relieved or tense.',
    },
    {
      title: '7. Mental Incineration Closet (6 Steps)',
      desc: '1. Isolate (dark room, close door) → 2. Load (name exact emotion as heavy sphere) → 3. Ignite (white furnace) → 4. Burn to Ash (watch disintegrate) → 5. Vent & Clear (cool mist, sweep ash) → 6. Energy Reclaim (breathe out calm ≤5/10).',
    },
  ],
};

export const PHASE3_EXTENDED = {
  hardwareMapping: [
    { p12: 'Recording (90%+)', powers: 'Sets your H1.4 WRAP Intake Ceiling—you catch exact definitions and numbers on one pass instead of re-reading.' },
    { p12: '8-Step Decision Chain', powers: 'Governs Study Prioritization—picking high-leverage exam models instead of busywork highlighting.' },
    { p12: 'Mental Incineration Closet', powers: 'Performance Anxiety Shield—cools blank-page panic or exam heat to ≤5/10 before retrieval starts.' },
  ],
  archetypes: [
    { name: '1. Process Model', ex: 'Glycolysis, Supply Chain, Compound Interest' },
    { name: '2. Feedback Loop Model', ex: 'Reinforcing habits vs balancing thermostats' },
    { name: '3. Trade-Off Model', ex: 'Opportunity Cost, Speed vs Accuracy, CAP Theorem' },
    { name: '4. Threshold / Phase Shift', ex: '100-Wall, Activation Energy, Boiling Point' },
  ],
  sixStepModelBuild:
    '1. Spot recurring mechanism → 2. Name its archetype → 3. Write a 1-sentence causal law → 4. Attach 2–3 cross-domain examples → 5. Pair with SASEB imagery + H3.3 Map node → 6. Test in <90s Feynman.',
  loopDiagram:
    '[1. H1.4 WRAP Intake] → [2. H3.1 Active Recall (✓/~/✗)] → [3. H3.2 Feynman (<3m)] → [4. H3.3 Knowledge Map (★/?)] → [5. H3.4 Speed Read + Inner Symphony (300+ WPM)]',
  mandatoryIntegrations:
    'H2.4 Focus Container (15→45m drift-free) · H1.4 WRAP on missed facts · H4.2 Draw-from-Memory (2×/wk diagrams) · H5.6 Story Sprint on dry concepts.',
  troubleshooting: [
    { issue: 'Active Recall <60% After Studying', fix: 'Stop re-reading passively. Convert notes into closed-book questions first and immediately run H1.1 WRAP on every ✗ item.' },
    { issue: 'Feynman Keeps Hitting "Uh..." Stumbles', fix: 'Isolate only the single broken paragraph (max 5m repair) using simple analogies—never polish the parts you already know.' },
    { issue: 'Subvocalization Traps Speed Reading <220 WPM', fix: 'Hold a continuous 3-minute Inner Symphony tone/chord in your phonological loop before gliding eyes across 3–4 word chunks.' },
    { issue: 'Knowledge Map Looks Like a Cluttered Spiderweb', fix: 'Restrict node labels strictly to 1–3 words, separate Structures vs Processes visually, and verb-label every connecting arrow.' },
  ],
};

export const PHASE4_EXTENDED = {
  pipelineDiagram:
    '[Dilemma Trigger] → SPARK (5–8s: Calm + Need + Problem + 3+ Paths) → WEB (5–8s: SWOT + 3 Futures) → PRISM (4–5s: Regret Cut + Body Check) → BLOOM (6–9s: 6 Hats + <24h Trace)',
  synergies: [
    { region: 'Striatal Pattern Routing', role: 'Basal ganglia medium spiny neurons bind each visual icon directly to multi-step prefrontal routines.' },
    { region: 'Visual Cortex Stability', role: 'Phase 1 Flame Seed & Spirit Zone keep 3D geometry of Web/Prism stable without fading under load.' },
    { region: 'Hippocampal Associative Retrieval', role: 'Pulls past outcome patterns cleanly while running WEB 1–3 year projections.' },
    { region: 'Cerebellar Timing', role: 'Holds the crisp 20–30 second cadence so no single glyph drags out into anxious over-analysis.' },
  ],
  installationLadder: [
    { month: 'Month 19 · Slow-Mo Imprinting', detail: 'Trace each glyph slowly with H4.4 Inner Scribe + speak verbal Phase 2 anchor phrase out loud.' },
    { month: 'Month 20 · Parallel Quadrant Execution', detail: 'Fire two glyphs side-by-side (~45–60s total run) while checking SWOT + Regret outputs.' },
    { month: 'Month 21 · Cold-Start Compression', detail: 'Zero warm-up cold start: flash all 4 glyphs cleanly in 15s and finish full runs in 20–30s.' },
    { month: 'Month 22 · High-Load Integration', detail: 'Execute glyphs cleanly while solving H5.1 Tower of Hanoi / H5.3 Schedule conflicts.' },
  ],
  analystToolkit: [
    { code: 'H5.1', name: 'Tower of Hanoi + 5-Item WRAP', target: '31 moves (5 disks) while retaining 5/5 verbal items' },
    { code: 'H5.2', name: 'Rapid Chess / Strategy Reflection', target: '10+0 match + immediate blunder causal post-mortem' },
    { code: 'H5.3', name: 'Mock Schedule Conflict Solver', target: 'Resolve 6–8 tangled time blocks in <12 min, zero overlap' },
    { code: 'H2.4', name: '60-Min Focus Endurance Block', target: '60m clean deep work with ≤1 minor drift' },
  ],
  troubleshooting: [
    { issue: 'Glyphs Collapse Under Fatigue (Not Cold-Start Stable)', fix: 'Run 15-second Cold-Start Glyph Flashes immediately upon waking before coffee or warmups.' },
    { issue: 'Skipping BLOOM Clock-Time Commitment', fix: 'Treat BLOOM as invalid until an exact clock hour + <5m physical trace is locked externally.' },
    { issue: 'H5.1 Hanoi Disks Freeze Verbal Recall', fix: 'Pause 2 seconds between recursive sub-towers (every 7 moves) to refresh the 5-item WRAP auditory loop.' },
  ],
};

export const PHASE5_EXTENDED = {
  h61Levels: [
    'Level 1 · Flat Stride + Forward 3s / Alphabet: Walk briskly indoors without slowing stride on mental transitions.',
    'Level 2 · Backward 7s + Brisk Stride (5 min): Subtract 7s cleanly aloud/silently; zero arm-swing or cadence stutter.',
    'Level 3 · Reverse Palace Walk While Walking Physically: Walk Bathroom Palace Spot 15→1 while physically walking outdoors.',
    'Level 4 · Phase 6 Bridge (Landmarks + Glyphs): Narrate live physical street landmarks interleaved with 20–30s Glyph decisions.',
  ],
  pressureLadder: [
    { week: 'Week 1 · Mild Time Crunch', detail: 'Execute 20–30s Glyphs under audible 30s countdown + background chatter.' },
    { week: 'Week 2 · Interpersonal Friction', detail: 'Run Perspective Carousel + Glyphs on live frustrating emails or boundary talks.' },
    { week: 'Week 3 · Physiological Arousal', detail: '60s burpees/sprint or cold water splash → Mental Incinerator Closet → H4.4 Stage 4 Stress Scribe.' },
    { week: 'Week 4 · High-Stakes Simulation', detail: 'Combined 5m H6.1 Walk + Live high-stakes choice targeting ≤1–2 variance vs rested baseline.' },
  ],
  troubleshooting: [
    { issue: 'Emotional Freeze (>5/10 Heat Mid-Decision)', fix: 'Halt full chain immediately. Run Mental Incinerator Closet to ≤5/10, then trigger the 3-Anchor Emergency Floor.' },
    { issue: 'Walking Cadence Slows Down During Backward 7s', fix: 'Lock 90 seconds of exaggerated brisk arm swing ONLY before adding arithmetic back in—protect basal ganglia gait loop.' },
    { issue: 'H4.4 Inner Scribe Blurs After Cold/Sprint', fix: 'Exhale for 6 seconds first, trace slower crisp strokes on a dark mental slate for just 3 test words before resuming.' },
  ],
};

export const PHASE6_EXTENDED = {
  prerequisites: [
    '1. Stress-proof visual stability (Phase 5 cleared GREEN)',
    '2. H6.1 Walk + Backward 7s clean for 5+ min',
    '3. H6.4 Ecological dual-task errands automated',
    '4. Mental Incineration Closet drops arousal ≤5/10 on demand',
  ],
  fivePalacesTable: [
    { num: 'Palace 1', domain: 'General Reference, Core Frameworks & Fast Lists', space: 'Home Bathroom (15 spots)', capacity: '15–30 items' },
    { num: 'Palace 2', domain: 'Languages, Vocabulary & Verbatim Quotes', space: 'Bedroom (15–20 spots)', capacity: '30–45 items (Sub-Zones)' },
    { num: 'Palace 3', domain: 'Professional Skills, Study Subjects & Formulas', space: 'Kitchen & Dining (15–20 spots)', capacity: '30–45 items (Sub-Zones)' },
    { num: 'Palace 4', domain: 'Landscape Memory (Active Projects & Daily Retrieval)', space: 'Outdoor Commute / Neighborhood Loop (2 routes)', capacity: '20–40 items' },
    { num: 'Palace 5', domain: 'Phase 7 Pattern Library Anchors & High-Value Models', space: 'Hallway / Work Path / Second Home (15–20 spots)', capacity: '45–90 items (Sub-Zones)' },
  ],
  threeStageBuild: [
    'Stage 1 (Weeks 1–2) · Empty Route Lock: Walk physical path eyes-open 5× and eyes-closed 3× until zero teleporting occurs.',
    'Stage 2 (Weeks 3–5) · H4.4 Inscription + SASEB Population: Encode 3–5 new spots per session with strict SASEB altering.',
    'Stage 3 (Weeks 6–8) · Consolidation & Direct-Access Jumps: Pass ≥90% 24h & 7-day audits plus <3s random spot jump retrieval.',
  ],
  subZoneMethods: [
    '1. Vertical Stacking (Top / Middle / Bottom shelves or heights on one locus)',
    '2. Front-Back Depth (Foreground doorway vs background wall inside same locus)',
    '3. Motion Trails (Dynamic spinning/orbiting micro-loops anchored onto the base locus)',
  ],
  subZoneSteps:
    'Strict 4-Step Rule: Wait 24h after base spot locks → Confirm base spot intact → Add ONLY 1 sub-zone item per day → Run displacement check (does base image stay vivid?).',
  ghostClearingProtocol: {
    title: 'Palace Reuse & Ghost-Image Clearing Protocol (Palace 1 / Temporary Sub-Zones)',
    intro:
      'Use these three rules whenever recycling temporary Memory Palaces or temporary lists so old imagery never bleeds into or "ghosts" over new data:',
    steps: [
      {
        step: '1. Wait-Out Decay (3–7 Days)',
        detail:
          'Leave temporary palaces unreviewed for 3–7 days before reusing them so weak traces fade naturally.',
      },
      {
        step: '2. Scrub Walk (30-Second Reset)',
        detail:
          'Mentally hose down, sweep, or paint over every locus in a quick 30-second reset walk before loading new data.',
      },
      {
        step: '3. Lighting / Mood Tag',
        detail:
          'Keep permanent palaces (Palaces 2–5) in bright, consistent daylight; place temporary lists in a distinct visual filter (e.g., black-and-white or rain) so permanent and temporary images never blur together.',
      },
    ],
  },
  landscapeStages: [
    'Stage 1 · Landmark Lock (Weeks 1–2): Walk an outdoor commute twice eyes-open, naming 10–15 permanent landmarks (gate, oak tree, stop sign, hydrant, bridge—never parked cars).',
    'Stage 2 · Active Weather / Crowds Encoding (Weeks 3–5): Place crisp H4.4 + SASEB project anchors along the route while keeping natural walking stride intact.',
    'Stage 3 · Blind Commute & Direct Jump (Weeks 6–8): Recall all 10–15 route anchors backward and by random landmark jump from indoors in <90s at ≥90% accuracy.',
  ],
  crossPalaceSteps: [
    'Step 1 · Physical Portal Anchor: Build an impossible sensory portal between each palace exit and the next entrance (e.g., Bathroom glass skybridge → Bedroom door).',
    'Step 2 · 60-Second Domain Switch: Pause 2 seconds inside the portal to clear sensory tone before entering the next palace’s distinct lighting and domain.',
    'Step 3 · P1→P5 Cross-Sweep Drill: Sweep all 5 palaces cleanly in under 5 minutes without cross-contamination or teleporting.',
  ],
  roadmap8Month: [
    { months: 'Months 26–27', milestone: 'Palace 2 (Bedroom · Languages/Quotes) Stage 1–3 build + Palace 1 Sub-Zone mastery' },
    { months: 'Month 28', milestone: 'Palace 2 stabilization (≥90% 7-day recall) + Sub-Zone 24h stacking audits' },
    { months: 'Months 29–30', milestone: 'Palace 3 (Kitchen/Dining · Pro Skills/Study) build + Portal Skybridge P1→P3' },
    { months: 'Month 31', milestone: 'Palace 4 Landscape Memory Stage 1–2 (10–15 outdoor landmarks across 2 commute routes)' },
    { months: 'Months 32–33', milestone: 'Palace 5 (Hallway/Work Path · Patterns & Models) Stage 1–3 build + Landscape Stage 3' },
    { months: 'Month 34', milestone: 'Full P1→P5 Cross-Sweep <5 min (<3s direct jump · ≥90% recall across 150–250+ loci)' },
  ],
  troubleshooting: [
    { issue: 'Cross-Contamination Between Two Palaces', fix: 'Enforce strict single-domain assignment per palace and widen visual contrast (color/lighting/weather) between rooms.' },
    { issue: 'Sub-Zones Overwrite Base Spot Image', fix: 'Enforce the 24-hour gap rule strictly; never stack Top and Middle on the same locus in the same 24h window.' },
    { issue: 'Transit Corridor Between Palaces Feels Blurry', fix: 'Place an unmistakable physical portal (e.g., glowing neon escalator from Bathroom Window into Kitchen Sink).' },
    { issue: 'Landscape Route Breaks in Bad Weather / Night', fix: 'Bind loci to permanent illuminated landmarks (streetlamps, hydrants, storefronts), never parked cars or trees.' },
    { issue: 'Direct-Access Jump >5 Seconds', fix: 'Drill random number-to-locus flashcards ("Spot 14 → Mirror cabinet!") until <3s.' },
  ],
};

export const PHASE7_8_EXTENDED = {
  h71BlindspotSteps: [
    'Step 1 · Pick 1 Real Decision or Conflict from the past 7 days.',
    'Step 2 · Forensic Interrogation: Did SPARK miss a hidden Safety bias? Did WEB ignore Black/Worst downside? Did PRISM dismiss a body warning?',
    'Step 3 · Name the Exact Cognitive Bias (Sunk-Cost, Availability, Halo, Confirmation, Optimism).',
    'Step 4 · Forge an "If-Then" Countermeasure Rule and anchor it onto Palace 5.',
  ],
  h72Workflow: [
    '1. Extract 2–3 recurring causal patterns per day from work, study, or H5.2 games.',
    '2. Condense to 1 punchy title + 1-sentence core rule.',
    '3. Tag the matching Glyph trigger (SPARK/WEB/PRISM/BLOOM).',
    '4. Anchor flagship patterns inside Palace 5 Sub-Zones.',
    '5. Test weekly recognition speed until pattern fires automatically (<3s).',
  ],
  h73BrainShowerStages: [
    { stage: 'Stage 1 (5m)', detail: 'Speed Thinking (1–250 sprint) + H3.4 Reverse-Inhibition (100→2 by 7s).' },
    { stage: 'Stage 2 (8m)', detail: 'Dual N-Back 3-Back / H7.2 Hard Timed Sudoku (0 hints) / H7.1 No-Last-Letter Fluency.' },
    { stage: 'Stage 3 (8m)', detail: 'Full 5-Palace Cross-Sweep (P1→P5 in <5m) + Direct-Access Jump quiz.' },
    { stage: 'Stage 4 (7m)', detail: '3 High-Pressure Timed Glyph Pipelines (20–30s each).' },
    { stage: 'Stage 5 (10m)', detail: 'Log Weekly Patterns + Complete H7.1 Blindspot Hunt "If-Then" rule.' },
  ],
  h83BlocksTable: [
    { block: 'Block 1 (5 min)', focus: 'Hardware & Spatial Flush', tasks: 'Speed Thinking (1–250) + Rotate 1 Palace walk (Mon P1 → Fri P5).' },
    { block: 'Block 2 (5 min)', focus: 'Executive Glyphs', tasks: 'Run 1–3 timed 20–30s SPARK→WEB→PRISM→BLOOM pipelines on real daily choices.' },
    { block: 'Block 3 (5 min)', focus: 'Learning Loop Pulse', tasks: 'Rotate Active Recall closed-book test, <3m Feynman Loop, or Living Knowledge Map update.' },
    { block: 'Block 4 (5 min)', focus: 'Rotating Support + H6.1', tasks: 'Rotate Flame Seed / Spirit Zone / Reverse-Inhibition / Fluency + 3×/wk 10-min H6.1 Walk.' },
  ],
  heroMode: 'Weekend Optional Hero Mode (1–2×/wk): Add a new Palace Wing/Sub-Zone, solve a timed 9×9 Sudoku, or run a deep H7.1 Forensic Review.',
};

export const PART_6_EXTENDED = {
  diagnosticEmotionRule: [
    {
      state: 'Nameable Surface Emotion ("Anxious about deadline", "Angry at unfair comment")',
      action: 'Standard protocol: Enter the Mental Incineration Closet, name it precisely, incinerate it down to ≤5/10, and proceed with the task or Forge Tower.',
    },
    {
      state: 'Unnameable Pre-Conscious Clouding (Heavy diffuse fog, somatic dread with no pinpointable label)',
      action: 'Mandatory Halt Rule: STOP cognitive pushing immediately, step out of high-load drills, hydrate/walk/sleep first, and resume cleanly next session.',
    },
  ],
  manifestoSections: [
    {
      heading: '1. Reject the Illusion of the "Quick Fix"',
      body: 'Viral hacks promise effortless genius without sweat. True cognitive upgrading is physical biological remodeling—myelin sheaths, dendritic spines, and hippocampal maps require unhurried daily repetition protected by 8.5 hours of sleep.',
    },
    {
      heading: '2. The Ethical Responsibility of Cognitive Power',
      body: 'Faster retrieval, calm emotional gating, and 850+ strategic patterns grant immense leverage in conversations, negotiations, and decisions. Point that clarity toward truth, constructive building, empathy across perspectives (Perspective Carousel), and zero regret—never manipulation.',
    },
    {
      heading: '3. The Final Directive',
      body: 'Protect the Daily 15–20 Minute Anchor, respect every Exit Gate honestly, audit your own blindspots every Sunday, and keep rebuilding patiently until extraordinary composure under pressure becomes your ordinary baseline.',
    },
  ],
};

export const PART_7_SYNTHESIS_TABLE = [
  { phase: 'Phase 1 · Engine Build', build: 'Speed 1–250, Chunking, Bathroom Palace, Recording, H4.4 Inner Scribe', powers: 'Supplies verbal precision, instant Palace locus inscription at the Lock Wall, and clean background visualization.' },
  { phase: 'Phase 2 · Decision Power', build: '8-Step Chain, Mental Incineration Closet, Perspective Carousel, Bilateral Writing', powers: 'Becomes the actual backbone of Stations 1–7, the Entry Gate Heat Check, and Inter-hemispheric emotional steadiness.' },
  { phase: 'Phase 3 · Learning Systems', build: 'WRAP, Active Recall, Feynman <3m, Mental Models, Knowledge Maps', powers: 'Feeds accurate causal models and structured mechanisms into Station 4 Walls (ACT/STOP/WAIT) and Station 6 Six Chairs.' },
  { phase: 'Phase 4 · Glyph Compression', build: 'SPARK → WEB → PRISM → BLOOM reflexes + H5.1 Executive Load', powers: 'Fires each Forge Tower station inside 20–30s fluently when crises demand speed outside formal quiet sessions.' },
  { phase: 'Phase 5 · Stress Mastery', build: 'H6.1 Walk + Arithmetic, Stage 4 Stress Scribe, Pressure Ladder', powers: 'Keeps the Entry Gate ≤5/10 intact and prevents amygdala hijack from taking Stations 3–6 offline under real stakes.' },
  { phase: 'Phase 6 · 5-Palace Architecture', build: '5 Linked Domain Palaces, Sub-Zones (24h gap), Landscape Routes', powers: 'Hosts Forge Tower as a rock-solid 3D mental structure that never teleports or collapses mid-dilemma.' },
  { phase: 'Phase 7 · Pattern & Shower', build: '850+ Patterns in Palace 5, H7.1 Blindspot Hunt, H7.3 Sunday Shower', powers: 'Supplies instant historical traps on the STOP/WAIT walls and weekly Safety-bias self-audits.' },
  { phase: 'Phase 8 · Full Integration', build: 'H8.1 Full Stack, H8.2 Teach Novice, H8.3 15–20m Daily Anchor', powers: 'Maintains all 7 Forge Tower stations permanently on autopilot so clarity under pressure feels second nature.' },
];

export const FORGE_6_REGIONS = [
  { region: '1. Hippocampus', role: 'Anchors the chosen commitment spatially on the carved Station 7 Lock Wall stone.' },
  { region: '2. vmPFC (Ventromedial PFC)', role: 'Maintains emotional quiet (≤5/10) and locks value weighting to the chosen Root Need.' },
  { region: '3. Motor Cortex', role: 'Simulates and triggers the physical hand/body reaching out to execute the <5m trace.' },
  { region: '4. Broca’s Area', role: 'Crystallizes the spoken commitment seal ("Before [Time], I will do [Action]") cleanly.' },
  { region: '5. Basal Ganglia', role: 'Converts the sealed commitment into an automated "Go" initiation motor program.' },
  { region: '6. Insula (v2.1 Continuity Thread)', role: 'Binds somatic gut alignment (+3y felt truth) directly to the immediate present action.' },
];

export const FORGE_ALEX_WALKTHROUGH = [
  'Entry Gate: Alex has been delaying a tough boundary talk with a close friend who borrowed money months ago and keeps dodging him. Heat is 6/10 → He runs the 6-step Mental Incineration Closet outside the Tower → Heat drops to 4/10 and he opens the stone door.',
  'Station 1 (The Incinerator) & Station 2 (Mirror Gate + Staircase 2): Names his #1 emotion precisely as "Ashamed" (feeling foolish for letting it slide), burns it completely to gray ash, clears the Mirror Gate, and climbs Staircase 2 without stopping.',
  'Station 3 (ROOT Stone & Compass): Rates Safety (2), Connection (5), Growth (3), Freedom / Self-Respect (5), Meaning (4). Tied 5/5 between Connection and Freedom/Self-Respect → Applies Sequential Necessity ("If I kept the friendship fake-peaceful, would I feel right? No—I need Self-Respect first"). Speaks aloud: "The main need driving this decision is Freedom and Self-Respect because real friendship cannot run on quiet resentment." Compass spawns in his hand.',
  'Station 4 (Three Walls + Double Fear): Populates ACT (3 ideas), STOP (3 ideas), WAIT (3 ideas), and checks Compass. Double Fear 1: "Tell him directly how this is hurting our friendship." Takes the MANDATORY 3-second silent pause → Double Fear 2 hits: "Stop being the \'nice guy\' who swallows mistreatment just so people won\'t leave."',
  'Station 5 (Temporal Corridor): Walks all 3 sunlit trajectories to +1/+3 yr: HOLD feels "Numb and resentful"; EXIT (ghosting/cutting off) feels "Sad but light"; COMMIT (clear boundary talk) feels "Scary but clean." Body confirms COMMIT.',
  'Station 6 (Hexagonal Table): White (exact dollar amount & 4 dodged dates), Red (tight throat, relieved thinking of honesty), Black (he gets defensive—survivable within 30 days), Yellow (either true repair or clean freedom), Green Chair transforms Double Fear 2 into calm firmness ("Not attacking him—proposing a concrete repayment plan tonight"), Blue (send invite by 5:30 PM).',
  'Station 7 (Lock Wall): Inscribes via H4.4 stroke-by-stroke white chalk: "I choose to state a clear, calm boundary because of Freedom and Self-Respect. At 5:30 PM today I will send the text proposing a simple repayment plan." Post-inscription body check = YES; sends the text on schedule (<5m real trace).',
];

export const FORGE_6_POINT_CHEATSHEET = [
  '1. Never enter above 5/10 Heat—use the Exterior Bench & Station 1 Closet first.',
  '2. Isolate ONE Root Need verbally at the Station 3 Compass (Phonological Lock).',
  '3. Put options on 3 separate walls (ACT / STOP / WAIT) and sit silently 3 full seconds after Double Fear.',
  '4. Walk +3m / +1y / +3y in your body (Insular feel) before weighing the Six Chairs.',
  '5. Use the Bypass Shaft immediately whenever you notice you are arguing the wrong question.',
  '6. Seal the Lock Wall with H4.4 inscription + spoken sentence + <5m external trace (<24h), then audit at 30/90 days.',
];
