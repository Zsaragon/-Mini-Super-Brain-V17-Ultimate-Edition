import type {
  BrainCrewMember,
  EmojiKeyItem,
  ExitGateDefinition,
  ManualChapterId,
  PhaseOverviewData,
} from '../types/cos';

export interface ManualNavChapter {
  id: ManualChapterId;
  partLabel: string;
  title: string;
  subtitle: string;
  months?: string;
}

export const MANUAL_CHAPTERS: ManualNavChapter[] = [
  {
    id: 'overview',
    partLabel: '00 · Start Here',
    title: 'System Cockpit & Roadmap',
    subtitle: '42-Month Overview, Daily Quick Log & Active Phase',
  },
  {
    id: 'part-1a',
    partLabel: 'Part 1A',
    title: 'Foundations & The Scorecard',
    subtitle: 'Ch. 1–2 · Neurobiology, 3 Unbreakable Rules, Brain Crew & Auto-Adjust',
  },
  {
    id: 'part-1b-phase-1',
    partLabel: 'Part 1B · Phase 1',
    title: 'The Engine Build',
    subtitle: 'Ch. 3 · Speed Thinking, Chunking, Bathroom Palace & Recording',
    months: 'Months 1–6',
  },
  {
    id: 'part-2a-phase-2',
    partLabel: 'Part 2A · Phase 2 + Buffer',
    title: 'Decision Power & Month 12',
    subtitle: 'Ch. 4A–4B · 8-Step Chain, Emotional Labs & Reset Buffer',
    months: 'Months 7–12',
  },
  {
    id: 'part-2b-phase-3',
    partLabel: 'Part 2B · Phase 3',
    title: 'Learning Systems',
    subtitle: 'Ch. 5 · Active Recall, Feynman, Mental Models, Maps & Speed Read',
    months: 'Months 13–18',
  },
  {
    id: 'part-3a-phase-4',
    partLabel: 'Part 3A · Phase 4',
    title: 'Glyph Compression',
    subtitle: 'Ch. 6 · SPARK, WEB, PRISM, BLOOM & Analyst Load Labs',
    months: 'Months 19–22',
  },
  {
    id: 'part-3b-phase-5',
    partLabel: 'Part 3B · Phase 5',
    title: 'Stress-Proof Mastery',
    subtitle: 'Ch. 7 · Dual-Task Gait, Cooking Questions & Emotional Ladder',
    months: 'Months 23–26',
  },
  {
    id: 'part-3c-phase-6',
    partLabel: 'Part 3C · Phase 6',
    title: '5-Palace Architecture',
    subtitle: 'Ch. 8 · 5 Linked Palaces, Sub-Zones & Landscape Memory',
    months: 'Months 27–34',
  },
  {
    id: 'part-4-phase-7',
    partLabel: 'Part 4A · Phase 7',
    title: 'Pattern Library & Brain Shower',
    subtitle: 'Ch. 9 · 850+ Patterns, Blindspot Hunt & NeuroMotor Lab',
    months: 'Months 35–38',
  },
  {
    id: 'part-4-phase-8',
    partLabel: 'Part 4B · Phase 8',
    title: 'Full System Integration',
    subtitle: 'Ch. 10 · Full Stack, Teach a Novice & 15-Min Daily Anchor',
    months: 'Months 39–42+',
  },
  {
    id: 'part-5-hlabs',
    partLabel: 'Part 5 · Reference',
    title: 'Master H-Lab Library (H1–H8)',
    subtitle: 'Complete Specifications for All Functional Cognitive Domains',
  },
  {
    id: 'part-6-appendix',
    partLabel: 'Part 6 · Deep Reference',
    title: 'Neuro-Appendix, Matrix & Lexicon',
    subtitle: 'Ch. 11 Microcircuits, Diagnostic Matrix, Glossary, FAQ & Manifesto',
  },
  {
    id: 'part-7-forge-tower',
    partLabel: 'Part 7 · Synthesis',
    title: 'Forge Tower v2.1',
    subtitle: 'Spatial Decision Architecture, Plain-English Tour & Live Walkthrough',
  },
];

export const BRAIN_CREW_MEMBERS: BrainCrewMember[] = [
  {
    id: 'boss',
    crewName: 'The Boss',
    emoji: '🎯',
    anatomicalStructure: 'Prefrontal Cortex (PFC)',
    crewAnalogy:
      'Makes the big plans, holds numbers on the mental desk, stops knee-jerk reactions, and keeps everyone working in order.',
    neuroFunction:
      'Executive control, dorsolateral PFC working memory manipulation, planning, and top-down impulse suppression.',
  },
  {
    id: 'habit-engine',
    crewName: 'The Habit Engine',
    emoji: '🎮',
    anatomicalStructure: 'Basal Ganglia',
    crewAnalogy:
      'Turns hard, clunky drills like Turbo Counting and Glyphs into effortless autopilot reflexes—just like riding a bike.',
    neuroFunction:
      'Subcortical proceduralization via D1 (Go) and D2 (No-Go) striatal medium spiny neuron pathways and STDP.',
  },
  {
    id: 'timing-wizard',
    crewName: 'The Timing Wizard',
    emoji: '⏱️',
    anatomicalStructure: 'Cerebellum',
    crewAnalogy:
      'Keeps your internal drumbeat crisp so your taps, breathing, walking stride, and decision steps never stumble.',
    neuroFunction:
      'Fine-tuning motor-cognitive rhythm, predictive sequencing, pacing calibration, and sub-second timing cutoffs.',
  },
  {
    id: 'palace-builder',
    crewName: 'The Palace Builder',
    emoji: '🏰',
    anatomicalStructure: 'Hippocampus',
    crewAnalogy:
      'Draws permanent 3D maps of rooms and outdoor walks so memories lock onto physical places instead of fading away.',
    neuroFunction:
      'Encoding spatial maps and episodic traces via place cells, grid cells, trisynaptic loop (EC→DG→CA3→CA1), and SWS consolidation.',
  },
  {
    id: 'mental-workspaces',
    crewName: 'Mental Workspaces',
    emoji: '📐',
    anatomicalStructure: 'Parietal Cortex',
    crewAnalogy:
      'Holds your mental number lines and Lego-block chunking slots so 7-digit or 12-digit numbers snap together cleanly.',
    neuroFunction:
      'Spatial quantity representation, number lines, and compressed working memory slot binding.',
  },
  {
    id: 'left-right-bridge',
    crewName: 'The Left-Right Bridge',
    emoji: '🔗',
    anatomicalStructure: 'Corpus Callosum',
    crewAnalogy:
      'The high-speed cable linking left and right brain halves, trained by writing numbers and letters at the same time.',
    neuroFunction:
      'Inter-hemispheric coordination and inhibitory gating strengthened via bilateral sequence writing and contralateral NeuroMotor drills.',
  },
  {
    id: 'spotlight',
    crewName: 'The Spotlight',
    emoji: '👀',
    anatomicalStructure: 'Salience & Attention Networks',
    crewAnalogy:
      'Blocks out hallway noise and wandering thoughts, locking a bright beam onto the exact target signal.',
    neuroFunction:
      'Top-down attentional gating, distractor suppression, and sustained vigilance across H2 protocols.',
  },
  {
    id: 'alarm-bell',
    crewName: 'The Alarm Bell',
    emoji: '🚨',
    anatomicalStructure: 'Amygdala & Stress Axis',
    crewAnalogy:
      'Screams when fear, embarrassment, or deadlines hit—cooled down by The Boss using the Mental Incineration Closet.',
    neuroFunction:
      'Threat and emotional salience detection; regulated top-down by ventromedial PFC (vmPFC) GABAergic inhibition.',
  },
];

export const EMOJI_KEY: EmojiKeyItem[] = [
  { emoji: '🧠', meaning: 'Brain / Neurobiology: Theory, anatomy, and synaptic mechanisms', example: 'BRAIN MAP: Neurobiological Blueprint' },
  { emoji: '⚡', meaning: 'Speed / Urgency: Processing velocity, timing windows, rapid drills', example: '1.2.1 Myelination' },
  { emoji: '🏗️', meaning: 'Building / Construction: Foundational architecture and structural work', example: 'Part 1B: The Engine Build' },
  { emoji: '🎯', meaning: 'Target / Goal: Quantifiable metrics and mastery standards', example: 'Target: 1–250 in ~40s' },
  { emoji: '🔥', meaning: 'Intensity / Challenge: High-load cognitive strain and stress drills', example: 'INTENSE DRILL' },
  { emoji: '❄️', meaning: 'Cool-down / Rest: Neural recovery, integration, and consolidation', example: '30:00–35:00 → Brain Shower' },
  { emoji: '🧱', meaning: 'Core Skill: Non-negotiable foundational cognitive pillars', example: 'Core Skill 1: Speed Thinking' },
  { emoji: '🔁', meaning: 'Repetition / Loop: Daily consistency and reinforcement cycles', example: 'Rule 1: Absolute Consistency' },
  { emoji: '🧪', meaning: 'H-Lab Protocol: Hands-on circuit-training laboratory drills', example: 'H-Lab 1.1: WRAP Encoding' },
  { emoji: '🗺️', meaning: 'Memory Palace / Space: Spatial navigation, loci, and knowledge maps', example: '1.2.2 Hippocampal Transfer' },
  { emoji: '📝', meaning: 'Inner Scribe / Writing: Mental inscription, journaling, and articulation', example: '18:00–22:00 → Recording + Inner Scribe' },
  { emoji: '🎭', meaning: 'Perspective / Reframing: Cognitive empathy, Six Hats, and Carousel drills', example: 'Perspective Shifting' },
  { emoji: '🎲', meaning: 'Dice Oracle / Uncertainty: Structured randomization to break paralysis', example: 'Dice Oracle Protocol' },
  { emoji: '⚖️', meaning: 'Decision / SWOT: Weighing options, trade-offs, and critical cuts', example: 'DECISION POINT' },
  { emoji: '🏋️', meaning: 'NeuroMotor: Embodied movement and cross-hemispheric coordination', example: 'NeuroMotor Lab' },
  { emoji: '🚿', meaning: 'Brain Shower: Systematic multi-circuit maintenance sweeps', example: 'Ch. 9: The Brain Shower' },
  { emoji: '🔴🟡🟢', meaning: 'Scorecard Status: Traffic-light diagnostic feedback bands', example: 'Green = Met all targets' },
  { emoji: '⛩️', meaning: 'Exit Gate: Skill-track readiness self-checks', example: 'EXIT GATES' },
  { emoji: '🧩', meaning: 'Pattern / Glyph: Compressed visual icons and pattern recognition', example: 'PATTERN RECOGNITION' },
  { emoji: '👁️', meaning: 'Visualization: Mental imagery, Flame Seed, and Spirit Zone', example: '22:00–25:00 → Visualization Warmup' },
  { emoji: '🔒', meaning: 'Core Principle: Key structural rule for reliable practice', example: 'CORE PRINCIPLE' },
  { emoji: '⚠️', meaning: 'Common Mistake: Frequent execution errors to avoid', example: 'COMMON MISTAKE' },
  { emoji: '💡', meaning: 'Insight: Key neuroplasticity principles and breakthroughs', example: 'INSIGHT' },
  { emoji: '🛠️', meaning: 'Troubleshooting: Diagnostic fixes for plateaus and bottlenecks', example: 'TROUBLESHOOTING' },
  { emoji: '📊', meaning: 'Scorecard / Metrics: Quantitative tracking logs and Boss Tests', example: 'Your Cognitive Dashboard' },
  { emoji: '📅', meaning: 'Timeline / Schedule: Monthly phases and weekly session blueprints', example: 'Months 1–6: Phase 1' },
  { emoji: '🌊', meaning: 'Flow State: Unconscious competence and effortless execution', example: 'Full System Integration' },
  { emoji: '🪞', meaning: 'Metacognition: Self-reflection and bias auditing', example: 'Metacognitive Journaling' },
  { emoji: '🌿', meaning: 'Environment / Lifestyle: Sleep, nutrition, BDNF exercise, cortisol control', example: 'Rule 3: Environmental Optimization' },
];

export const GLOBAL_BENCHMARKS = [
  {
    dimension: 'Processing Speed',
    baseline: 'Baseline unmyelinated rate',
    mastery: '1–250 in ~40–50s, effortless automatic rhythm',
  },
  {
    dimension: 'Working Memory Span',
    baseline: '~5–7 isolated items',
    mastery: '~15 chunked items (90%+ 7-digit / strong 8–12 digit)',
  },
  {
    dimension: 'Long-Term Spatial Capacity',
    baseline: 'Fuzzy, rapidly decaying notes',
    mastery: '150–250 structured items across 5 linked palaces + Landscape routes (90%+ recall)',
  },
  {
    dimension: 'Complex Decision Latency',
    baseline: 'Days of rumination & bias',
    mastery: '20–30 seconds via SPARK → WEB → PRISM → BLOOM with full 8-step coverage',
  },
  {
    dimension: 'Stress & Dual-Task Resilience',
    baseline: 'Collapse under load/emotion',
    mastery: 'Clean gait + 80%+ backward 7s (H6.1); emotional regulation ≤5/10 on demand',
  },
  {
    dimension: 'Learning & Retention',
    baseline: '~20% passive reading retention',
    mastery: '~70–90% active recall retention via WRAP, Feynman (<3 min), Maps & Speed Reading',
  },
  {
    dimension: 'Pattern Recognition',
    baseline: 'Random, uncalibrated gut guesses',
    mastery: '~850 logged domain patterns recognized nearly instantaneously',
  },
  {
    dimension: 'System Automaticity',
    baseline: 'Conscious, fatiguing effort',
    mastery: '~99% unconscious competence (+60–85 IQ-equivalent gain) sustained on 15–20 min/day',
  },
];

export const PHASES: PhaseOverviewData[] = [
  {
    id: 'phase-1',
    numberLabel: 'Phase 1',
    title: 'Engine Build',
    months: 'Months 1–6',
    colorToken: 'sky',
    chapterId: 'part-1b-phase-1',
    kidSummary: 'Upgrade brain CPU & RAM: turbo counting, chunking, 1st memory palace, exact listening.',
    neuroFocus: 'Basal ganglia myelination, parietal WM slots, hippocampal place cells, phonological loop.',
    keyExitGatesSummary: '1–250 in ~40s; 7-digit chunking 90%; 15-spot palace 98%; 100-word recording 90%.',
    dailyCommitment: '25–37 min/day · 5 days/week + weekend consolidation',
    powerBars: [
      { label: 'Processing Speed', delta: 'BIG UP', mechanism: 'Driven by basal ganglia automaticity' },
      { label: 'Working Memory Efficiency', delta: 'BIG UP', mechanism: 'Driven by 3–4 chunked slot compression' },
      { label: 'Basic Long-Term Recall', delta: 'MEDIUM UP', mechanism: 'Driven by hippocampal spatial encoding' },
      { label: 'Visualization Substrate', delta: 'FOUNDATION BUILT', mechanism: 'Imagery networks + Inner Scribe loop primed' },
    ],
    brainMap: [
      { protocol: 'Speed Thinking', structures: 'Basal Ganglia + Cerebellum', adaptation: 'Activity-dependent myelination thickens counting pathways; automaticity liberates PFC for higher-order reasoning.' },
      { protocol: 'Chunking', structures: 'Prefrontal Cortex (PFC) + Parietal Maps', adaptation: 'Working memory slot efficiency increases; each slot holds a compressed multi-digit unit rather than isolated digits.' },
      { protocol: 'Memory Palace', structures: 'Hippocampus + Spatial Navigation Networks', adaptation: 'Hippocampal place cells and grid cells anchor information to fixed spatial coordinates, preventing trace decay.' },
      { protocol: 'Recording', structures: 'Phonological Loop + Auditory Cortex', adaptation: 'Preserves exact verbatim phonological traces rather than compressing input into low-resolution semantic gist.' },
      { protocol: 'H4.4 Inner Scribe', structures: 'Motor Cortex + Visual Cortex + Fusiform Gyrus', adaptation: 'Imagined stroke-by-stroke handwriting fires tri-region synchrony, shifting imagery from passive placement to deep inscription.' },
      { protocol: 'Visualization Warmups', structures: 'Visual Imagery Networks + Attention Control', adaptation: 'Builds sustained background visual stability alongside foreground tasks—substrate required for Phase 5 dual-tasking.' },
    ],
    weeklyTimeline: [
      { block: 'Warm-Up & Inhibition', duration: '0:00–2:00', protocol: 'H3.4 Reverse-Inhibition (100→2 by 7s or Z→A) + H3.1 Number-Letter Chain' },
      { block: 'Speed Engine', duration: '2:00–10:00', protocol: 'Speed Thinking (Embodied or Silent, 3–5 timed runs + log)' },
      { block: 'Primary Boss Block', duration: '10:00–18:00', protocol: 'Chunking (Mon/Wed) · H4.4 Inner Scribe + H4.1 Corsi + Palace Walk (Tue/Fri) · H2.1 + Recording (Thu)' },
      { block: 'H-Lab Integration', duration: '18:00–24:00', protocol: 'H3.2 / H3.3 (Mon/Wed) · H1.1 WRAP (Thu) · H1.6 Card Recall (Fri)' },
      { block: 'Visualization Substrate', duration: '24:00–30:00', protocol: 'Flame Seed, Spirit Zone Bubble, Inner Symphony, or Intro Speed Reading' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'H3.4 Reverse-Inhibition + H2.2 Trail-Making + H3.1 Chain', coreBlock: 'Speed Thinking + Chunking (7-digit 3–4 split)', finisher: 'H3.2 Computational Memory Chains (5–8 steps)' },
      { day: 'Tuesday', warmup: 'H3.4 Reverse-Inhibition + H3.1 Chain', coreBlock: 'Speed Thinking + H4.4 Inner Scribe (5–7 min) + H4.1 Corsi', finisher: 'Bathroom Palace Walk (15 spots) + Flame Seed' },
      { day: 'Wednesday', warmup: 'H3.4 Reverse-Inhibition + H2.2 Trail-Making + H3.1 Chain', coreBlock: 'Speed Thinking + Chunking (7-digit 3–4 split)', finisher: 'H3.3 Sequence Reproduction (Forward & Backward Span)' },
      { day: 'Thursday', warmup: 'H3.4 Reverse-Inhibition + H3.1 Chain + H2.1 Auditory Attention', coreBlock: 'Speed Thinking + Recording (3-Step Ladder)', finisher: 'H1.1 WRAP Encoding + Inner Symphony / Intro Speed Read' },
      { day: 'Friday', warmup: 'H3.4 Reverse-Inhibition + H3.1 Chain', coreBlock: 'Speed Thinking + H4.4 Inner Scribe (5–7 min)', finisher: 'Palace Walk + H1.6 Card Exposure-Recall + Spirit Zone' },
      { day: 'Sat / Sun', warmup: 'Sunday Boss Test (Weekly Traffic-Light Audit)', coreBlock: 'H1.2 Delayed Free Recall (30-min block) + H1.3 Real-World List', finisher: 'H7.1 Category Fluency Baseline (60s timed)' },
    ],
    nonNegotiableRule: 'Phase 1 gates build speed and fluency, not permission to learn. Speed Thinking (1–250) and 100-word Recording are optional fluency tracks—use Phase 3 Learning Loops, Guided Forge Tower, and your 15-spot starter Palace anytime from Day 1.',
  },
  {
    id: 'phase-2',
    numberLabel: 'Phase 2',
    title: 'Decision Power',
    months: 'Months 7–11',
    colorToken: 'sky',
    chapterId: 'part-2a-phase-2',
    kidSummary: 'Install 8-step thinking machine (P-H-I-S-L-C-S-B) + emotional control labs.',
    neuroFocus: 'PFC executive sequencing, corpus callosum integration, vmPFC-amygdala inhibition.',
    keyExitGatesSummary: 'Full 8-step chain <2 min; compressed ~20–30s; Dual N-Back 3-Back >75%; 10+ real decisions logged.',
    dailyCommitment: '30–35 min/day · 5 days/week',
    powerBars: [
      { label: 'Decision Structure & Clarity', delta: 'BIG UP', mechanism: '8 sequential filters eliminate blind spots and rumination' },
      { label: 'Emotional Hijack During Choices', delta: 'DOWN', mechanism: 'Mental Incineration Closet & vmPFC inhibition keep heat ≤5/10' },
      { label: 'Working Memory Load Capacity', delta: 'BIG UP', mechanism: 'H2.1 Number Grouping (12 digits), H2.2 Dual N-Back, Bilateral Writing' },
    ],
    brainMap: [
      { protocol: '8-Step Decision Chain', structures: 'Dorsolateral PFC + Striatum', adaptation: 'Installs structured executive filtering; transitions from 145s deliberate assembly to 20–30s basal ganglia reflex.' },
      { protocol: 'Bilateral Sequence Writing', structures: 'Corpus Callosum + Motor Cortex', adaptation: 'Asymmetric dual-motor streams (1–20 left / A–T right) harden inhibitory gating against step-blending.' },
      { protocol: 'Mental Incineration Closet', structures: 'vmPFC → Intercalated Amygdala Neurons', adaptation: 'Top-down affect labeling and visual competition drop emotional arousal below 5/10.' },
      { protocol: 'Dual N-Back (3-Back)', structures: 'Frontoparietal Working Memory Loop', adaptation: 'Expands continuous updating capacity via slow-decay NMDA receptor kinetics.' },
    ],
    weeklyTimeline: [
      { block: 'Warm-Up & Inhibition', duration: '0:00–5:00', protocol: 'Bilateral Sequence Writing (1–20 / A–T) + H4.4 Inner Scribe (Stage 3 3-min primer)' },
      { block: 'Working Memory Forge', duration: '5:00–13:00', protocol: 'H2.2 Dual N-Back (3-Back, Mon/Wed/Fri) OR H2.1 Number Grouping (9–12 digits, Tue/Thu)' },
      { block: 'Core Decision Engine', duration: '13:00–25:00', protocol: '8-Step Decision Chain (2 timed Version A runs on real/simulated dilemmas + log)' },
      { block: 'Support Lab Rotation', duration: '25:00–32:00', protocol: 'Mon: H5.6 Story Sprint · Tue: Perspective Carousel · Wed: Dice Oracle · Thu: Closet · Fri: H5.2 Chess / H5.5' },
      { block: 'P1 Engine Maintenance', duration: '32:00–35:00', protocol: 'Quick Speed Thinking sprint (1–250) + Bathroom Palace (15-spot) check' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'Bilateral Writing + H4.4 Stage 3', coreBlock: 'H2.2 Dual N-Back + 8-Step Chain (2 runs)', finisher: 'H5.6 Story Sprint + P1 Maintenance' },
      { day: 'Tuesday', warmup: 'Bilateral Writing + H4.4 Stage 3', coreBlock: 'H2.1 Number Grouping (9–12d) + 8-Step Chain', finisher: 'Perspective Carousel + P1 Maintenance' },
      { day: 'Wednesday', warmup: 'Bilateral Writing + H4.4 Stage 3', coreBlock: 'H2.2 Dual N-Back + 8-Step Chain', finisher: 'Dice Oracle + P1 Maintenance' },
      { day: 'Thursday', warmup: 'Bilateral Writing + H4.4 Stage 3', coreBlock: 'H2.1 Number Grouping + 8-Step Chain', finisher: 'Mental Incineration Closet + P1 Maintenance' },
      { day: 'Friday', warmup: 'Bilateral Writing + H4.4 Stage 3', coreBlock: 'H2.2 Dual N-Back + 8-Step Chain', finisher: 'H5.2 Chess Reflection / H5.5 Sequencing + P1 Maintenance' },
    ],
    nonNegotiableRule: 'Respect the timer during the 8-Step Chain. Overthinking and lingering on one step destroys the rhythm of the chain—when seconds expire, move immediately to the next step.',
  },
  {
    id: 'buffer-12',
    numberLabel: 'Mo 12 Buffer',
    title: 'Month 12 System Reset',
    months: 'Month 12',
    colorToken: 'slate',
    chapterId: 'part-2a-phase-2',
    kidSummary: 'Pit-stop tune-up to lock in speed and decisions before school/study systems.',
    neuroFocus: 'Basal ganglia proceduralization consolidation and latent deficit repair.',
    keyExitGatesSummary: 'All Phase 1 & Phase 2 Exit Gates maintained GREEN for 4 consecutive weeks.',
    dailyCommitment: '25–35 min/day · 4-Week Calibration Schedule',
    powerBars: [
      { label: 'Procedural Automaticity', delta: 'LOCKED', mechanism: 'Transfers P1 & P2 into effortless subcortical reflexes' },
      { label: 'Latent Drift Repair', delta: 'RESTORED', mechanism: 'Eliminates subtle gist-paraphrasing or step-skipping' },
    ],
    brainMap: [
      { protocol: 'Cross-System Integration', structures: 'Basal Ganglia + Hippocampus + PFC', adaptation: 'Combines Recording, Bathroom Palace, and compressed 8-Step Chain inside a single unified workflow.' },
    ],
    weeklyMatrix: [
      { day: 'Week 1', warmup: 'Hardware Audit', coreBlock: 'Re-verify all 4 Phase 1 Boss Skills', finisher: 'H4.4 Inner Scribe Stage 3 transitions' },
      { day: 'Week 2', warmup: 'Emotional Audit', coreBlock: 'Timed P-H-I-S-L-C-S-B chains under mild pressure', finisher: 'Mental Incineration Closet + Bilateral Writing check' },
      { day: 'Week 3', warmup: 'H2.4 Focus Primer (15m)', coreBlock: 'Cross-system combo: Record 100w → Store in Palace → Decision Chain', finisher: 'H1.4 WRAP + H4.2 Draw-from-Memory baseline' },
      { day: 'Week 4', warmup: 'Optional Consolidation Check-In', coreBlock: 'Calm audit of any P1 & P2 gates you want to polish', finisher: 'Ready to deepen your chosen track at your own pace' },
    ],
    nonNegotiableRule: 'Month 12 is an optional consolidation check-in to polish your speed, palace, and decision habits—never a hard lock on Phase 3 Learning Loops or Guided Forge Tower.',
  },
  {
    id: 'phase-3',
    numberLabel: 'Phase 3',
    title: 'Learning Systems',
    months: 'Months 13–18',
    colorToken: 'emerald',
    chapterId: 'part-2b-phase-3',
    kidSummary: 'Turn studying into a machine: Active Recall, Feynman teaching, Knowledge Maps, Speed Reading.',
    neuroFocus: 'Hippocampal-neocortical retrieval loops, spatial concept mapping, subvocalization suppression.',
    keyExitGatesSummary: 'Active Recall >70%; Feynman <3 min; live Knowledge Maps; 45-min focus blocks.',
    dailyCommitment: '45–50 min/day · 5 days/week',
    powerBars: [
      { label: 'Retention & Understanding', delta: 'BIG UP', mechanism: 'Rises from ~20% passive reading to 70%+ active recall retention' },
      { label: 'Cross-Domain Transfer', delta: 'MEDIUM–BIG UP', mechanism: 'Driven by 50–100 Mental Models & Living Knowledge Maps' },
      { label: 'Sustained Focus Endurance', delta: 'BIG UP', mechanism: 'Scales clean, drift-free concentration from 15 min to 45 min' },
    ],
    brainMap: [
      { protocol: 'Active Recall Chains', structures: 'Hippocampus (CA3→CA1) + Neocortical Loops', adaptation: 'Forces pattern completion from partial cues, driving LTP along retrieval roads rather than passive familiarity.' },
      { protocol: 'Feynman Loops', structures: 'PFC Error-Detection + Language Networks', adaptation: 'Every hesitation ("uh...") triggers anterior cingulate/PFC conflict detection, exposing exact mechanistic gaps.' },
      { protocol: 'Mental Models', structures: 'Parietal Relational Maps + PFC Abstraction', adaptation: 'Compresses thousands of isolated facts into 50–100 causal schemas across disciplines.' },
      { protocol: 'Knowledge Maps', structures: 'Hippocampal Spatial Maps + Visual-Spatial Cortex', adaptation: 'Converts linear text into 2D node-and-link spatial topology.' },
      { protocol: 'Speed Reading + Inner Symphony', structures: 'Visual Word Form Area + Phonological Loop', adaptation: 'Suppresses word-by-word subvocalization via steady background tone while training 3–4 word phrase fixations.' },
    ],
    weeklyTimeline: [
      { block: 'Container & Warm-Up', duration: '0:00–5:00', protocol: 'Start H2.4 Focus Timer (15→45 min) + H3.4 Inner Symphony (3 min tone) + H4.2 Draw-from-Memory (Tue/Thu)' },
      { block: 'Stage 1: Intake', duration: '5:00–15:00', protocol: 'H1.4 WRAP Passage Training (2–4 paragraphs or 5-min lecture → WRAP 6–8 details)' },
      { block: 'Stage 2: Retrieval', duration: '15:00–27:00', protocol: 'H3.1 Active Recall Chain + H3.5 Handwritten Flashcards (Write questions → close book → answer → WRAP repair → H3.6 Interleaved mix)' },
      { block: 'Stage 3: Synthesis', duration: '27:00–35:00', protocol: 'H3.2 Feynman Loop (<3 min plain-language aloud) OR Mental Model Sketch (Wed/Fri)' },
      { block: 'Stage 4: Spatial & Speed', duration: '35:00–45:00', protocol: 'H3.3 Living Knowledge Map update (5 min) + H3.4 Phrase-Chunking Speed Read (5 min)' },
      { block: 'Cool-Down & Maint', duration: '45:00–55:00', protocol: 'Speed Thinking + Palace / 20s Chain + H1.7 Wakeful Rest (5–10m quiet eyes-closed seal)' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'H2.4 Focus + Inner Symphony', coreBlock: 'H1.4 WRAP + H3.1 Active Recall + H3.2 Feynman', finisher: 'Knowledge Map + Speed Read + P1 Maint' },
      { day: 'Tuesday', warmup: 'H2.4 Focus + H4.2 Draw-from-Memory', coreBlock: 'H1.4 WRAP + H3.1 Active Recall + H3.2 Feynman', finisher: 'Knowledge Map + Speed Read + P2 Maint' },
      { day: 'Wednesday', warmup: 'H2.4 Focus + Inner Symphony', coreBlock: 'H1.4 WRAP + H3.1 Active Recall + Mental Model', finisher: 'Knowledge Map + Speed Read + P1 Maint' },
      { day: 'Thursday', warmup: 'H2.4 Focus + H4.2 Draw-from-Memory', coreBlock: 'H1.4 WRAP + H3.1 Active Recall + H3.2 Feynman', finisher: 'Knowledge Map + Speed Read + P2 Maint' },
      { day: 'Friday', warmup: 'H2.4 Focus + H5.6 Story Sprint', coreBlock: 'H1.4 WRAP + H3.1 Active Recall + Mental Model', finisher: 'Knowledge Map + Week-Later Recall Audit' },
    ],
    nonNegotiableRule: 'Retrieval comes first, re-exposure comes second. Never compress into Phase 4 Glyphs if Knowledge Maps are sparse or Feynman explanations still rely on jargon.',
  },
  {
    id: 'phase-4',
    numberLabel: 'Phase 4',
    title: 'Glyph Compression',
    months: 'Months 19–22',
    colorToken: 'emerald',
    chapterId: 'part-3a-phase-4',
    kidSummary: 'Compress the 8-step chain into 4 instant visual app icons (SPARK, WEB, PRISM, BLOOM).',
    neuroFocus: 'Neural transfer from deliberate PFC execution to automatic striatal basal ganglia reflexes.',
    keyExitGatesSummary: 'Full glyph decision sequence in ~20–30s; 60-min clean focus block; 5-disk Hanoi + 5-item recall.',
    dailyCommitment: '45–50 min/day · 5 days/week',
    powerBars: [
      { label: 'Decision Latency', delta: '20–30s', mechanism: 'Collapses 2–10 min verbal chain into parallel visual symbols' },
      { label: 'Cognitive Bandwidth', delta: 'BIG UP', mechanism: 'Shifts load from sequential verbal WM to low-energy striatal pattern routing' },
    ],
    brainMap: [
      { protocol: 'SPARK / WEB / PRISM / BLOOM', structures: 'Basal Ganglia (Striatum) + Visual Cortex + Cerebellum', adaptation: 'Medium spiny neurons route a single visual trigger directly into full PFC analytical subnetworks within 20–30 seconds.' },
      { protocol: 'H5.1 Tower of Hanoi Dual-Load', structures: 'dlPFC Lookahead + Working Memory Buffer', adaptation: 'Trains 31-move recursive planning while PFC bandwidth holds a 5-item WRAP recall list.' },
    ],
    weeklyTimeline: [
      { block: 'Container & Cold-Start', duration: '0:00–5:00', protocol: 'Start H2.4 Focus Timer (45→60 min) + Cold-Start Glyph Flash (all 4 glyphs in 15s)' },
      { block: 'Core Glyph Compression', duration: '5:00–20:00', protocol: '5 Timed Glyph Pipelines (20–30s each) on real choices + 2-line outcome log' },
      { block: 'Executive Load Lab', duration: '20:00–35:00', protocol: 'Mon/Wed: H5.1 Tower of Hanoi · Tue/Thu: H5.3 Mock Schedule · Fri: H5.2 Chess Reflection' },
      { block: 'P3 Learning Integration', duration: '35:00–45:00', protocol: 'Apply WEB + PRISM to compress a Living Knowledge Map or run H3.1 Active Recall' },
      { block: 'P1–P2 Maintenance', duration: '45:00–50:00', protocol: 'Speed Thinking (1–250) + Bathroom Palace sweep + Full 8-Step Verbal Chain (1×/wk audit)' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'H2.4 + Cold-Start Glyph Flash', coreBlock: '5 Timed Glyph Pipelines + H5.1 Tower of Hanoi (5 disks)', finisher: 'P3 Integration + P1/P2 Maint' },
      { day: 'Tuesday', warmup: 'H2.4 + Cold-Start Glyph Flash', coreBlock: '5 Timed Glyph Pipelines + H5.3 Mock Schedule', finisher: 'P3 Integration + P1/P2 Maint' },
      { day: 'Wednesday', warmup: 'H2.4 + Cold-Start Glyph Flash', coreBlock: '5 Timed Glyph Pipelines + H5.1 Tower of Hanoi (5 disks)', finisher: 'P3 Integration + P1/P2 Maint' },
      { day: 'Thursday', warmup: 'H2.4 + Cold-Start Glyph Flash', coreBlock: '5 Timed Glyph Pipelines + H5.3 Mock Schedule', finisher: 'P3 Integration + P1/P2 Maint' },
      { day: 'Friday', warmup: 'H2.4 + Cold-Start Glyph Flash', coreBlock: '5 Timed Glyph Pipelines + H5.2 Chess Reflection (10+0)', finisher: 'Full 8-Step Verbal Audit' },
    ],
    nonNegotiableRule: 'A glyph is a compression algorithm, not a decorative label. A glyph that only works when rested and warmed up is half-trained—achieve cold-start stability before Phase 5.',
  },
  {
    id: 'phase-5',
    numberLabel: 'Phase 5',
    title: 'Stress-Proof Mastery',
    months: 'Months 23–26',
    colorToken: 'amber',
    chapterId: 'part-3b-phase-5',
    kidSummary: 'Stay calm and accurate under physical movement, time pressure, and emotion.',
    neuroFocus: 'Top-down vmPFC inhibition of amygdala under high physiological arousal; dual-task gating.',
    keyExitGatesSummary: 'H6.1 Walk + Arithmetic 5 min clean; H5.4 Cooking Questions zero error; Stage 4 Scribe under stress.',
    dailyCommitment: '40–50 min/day · 5 days/week + Weekend Lab',
    powerBars: [
      { label: 'Stress-Resilient Executive Control', delta: 'BIG UP', mechanism: 'Top-down vmPFC inhibition keeps emotional activation ≤5/10' },
      { label: 'Cognitive-Motor Dual-Tasking', delta: 'BIG UP', mechanism: 'Basal ganglia holds gait cadence, freeing dlPFC for pure reasoning' },
      { label: 'Cognitive Flexibility', delta: 'BIG UP', mechanism: 'SST→PV interneuron disinhibition unlocks rapid perspective shifting' },
    ],
    brainMap: [
      { protocol: 'Top-Down Emotional Gating', structures: 'vmPFC → Amygdala', adaptation: 'Rapid affect labeling and Mental Incineration Closet keep threat systems from taking dlPFC offline.' },
      { protocol: 'Motor-Cognitive Segregation', structures: 'Basal Ganglia (Motor Loops) vs. dlPFC', adaptation: 'Automates brisk walking cadence subcortically so backward 7s and glyphs run cleanly without stride pauses.' },
      { protocol: 'Disinhibition & Set-Shifting', structures: 'PFC SST & PV Interneurons', adaptation: 'SST interneurons transiently suppress PV clamping, enabling clean frame switches in Perspective Carousel & Dice Oracle.' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'H3.4 Upgraded Reverse-Inhibition (1.5× / 1-leg)', coreBlock: 'H6.1 Walk + Mental Arithmetic (10 min) + 2 Stress Glyphs', finisher: 'Speed Thinking (1–250) + Bathroom Palace' },
      { day: 'Tuesday', warmup: 'H6.2 Physical Rhythm + Verbal Fluency (3 min)', coreBlock: 'H4.4 Stage 4 Stress Scribe (60s sprint/cold → 10 labels)', finisher: 'Perspective Carousel on live friction' },
      { day: 'Wednesday', warmup: 'H3.4 Upgraded Reverse-Inhibition (3 × 2-min)', coreBlock: 'H6.1 Walk + Arithmetic (Level 2–3 / reverse palace)', finisher: 'H3.1 Active Recall + Knowledge Map review' },
      { day: 'Thursday', warmup: 'Mental Incineration Closet (3-min clear)', coreBlock: 'H6.3 Typing/Writing + Listening (10-min unpaused)', finisher: '3 Timed Glyph Runs under countdown pressure' },
      { day: 'Friday', warmup: 'H6.2 Physical Rhythm + Fluency (12+/min)', coreBlock: 'H6.1 Walk + Arithmetic (5-min clean audit)', finisher: 'H2.4 Focus (60m) or Chunking + Recording audit' },
      { day: 'Sat / Sun', warmup: 'H5.4 Cooking Questions (live recipe + 5 questions)', coreBlock: 'High-Stakes Real Decision Mission (Closet → Glyphs → Oracle)', finisher: 'H6.4 Ecological Dual-Task (3–5 errands/wk)' },
    ],
    nonNegotiableRule: 'Multi-palace expansion works much better once 1 starter palace feels steady under distraction—not because of unrelated speed or N-Back gates. Use this phase to stress-test the habits you actually rely on.',
  },
  {
    id: 'phase-6',
    numberLabel: 'Phase 6',
    title: '5-Palace Architecture',
    months: 'Months 27–34',
    colorToken: 'amber',
    chapterId: 'part-3c-phase-6',
    kidSummary: 'Expand from 1 bathroom palace to 5 linked palaces + outdoor Landscape routes (150–250 items).',
    neuroFocus: 'Multi-map hippocampal expansion, sub-zone indexing, and cross-palace retrieval networks.',
    keyExitGatesSummary: '5 palaces walkable; 150–250 items at 90%+ next-day recall; cross-palace sweep <5 min.',
    dailyCommitment: '25–40 min/day · 5 days/week + H6.4 commute sweeps',
    powerBars: [
      { label: 'Spatial Storage Capacity', delta: '150–250 ITEMS', mechanism: '5 dedicated palaces + Sub-Zones triple loci density' },
      { label: 'Cross-Palace Retrieval', delta: '<5 MIN SWEEP', mechanism: 'Entorhinal grid cells stitch 5 rooms via vivid transit corridors' },
    ],
    brainMap: [
      { protocol: '5-Palace Multi-Map', structures: 'Hippocampal Place Cells + Entorhinal Grid Cells', adaptation: 'Generates distinct spatial contexts per domain while stitching all 5 into one navigable megastructure.' },
      { protocol: 'Landscape Memory', structures: 'Parahippocampal Place Area (PPA)', adaptation: 'Physical walking triggers continuous path integration, firing retrieval cues automatically.' },
      { protocol: 'Sub-Zone Indexing', structures: 'Hierarchical Spatial Coordinates', adaptation: 'Top/Middle/Bottom coordinates at one locus triple capacity with a mandatory 24-hour spacing rule.' },
    ],
    weeklyTimeline: [
      { block: 'Warm-Up', duration: '0:00–5:00', protocol: 'H4.1 Corsi (6×6 grid, 7–9 cells) OR H1.6 Card Exposure (8/20 cards in 3s)' },
      { block: 'Spatial Primer', duration: '5:00–13:00', protocol: 'H4.2 Draw-from-Memory (8s floor-plan layout, 2 rounds)' },
      { block: 'Main Build / Walk', duration: '13:00–35:00', protocol: 'Active Palace Stage 1–3 build, Sub-Zone installation, Landscape route, or Cross-Palace Sweep' },
      { block: 'H-Lab Close', duration: '35:00–40:00', protocol: 'H4.3 Visual Sequence Recall (Landscape days) OR H2.3 Spot-the-Difference (Fri)' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'H4.1 Corsi (6×6 grid)', coreBlock: 'Current Palace Construction (Stage 1–3)', finisher: 'H6.1 Triple-Load Walk (10 min)' },
      { day: 'Tuesday', warmup: 'H1.6 Card Exposure (3s)', coreBlock: 'Full Palace Walk & Direct-Access Jump Drill', finisher: 'H4.3 Visual Sequence Recall (5 min)' },
      { day: 'Wednesday', warmup: 'H4.1 Corsi (6×6 grid)', coreBlock: 'Landscape Memory encoding / route walk', finisher: 'H6.1 Triple-Load Walk (10 min)' },
      { day: 'Thursday', warmup: 'H4.2 Draw-from-Memory', coreBlock: 'Sub-Zone Construction (24h gap rule)', finisher: 'H6.3 Typing/Listening at 1.25× (15 min)' },
      { day: 'Friday', warmup: 'H1.6 Card Exposure (3s)', coreBlock: 'Cross-Palace Sweep (P1→P5 <5 min)', finisher: 'H2.3 Spot-the-Difference (3 min)' },
      { day: 'Sat / Sun', warmup: 'H5.4 Cooking Questions L3–4', coreBlock: 'Audit all consolidated palaces + Sunday Boss Test', finisher: 'H6.4 Commute Landscape Walk' },
    ],
    nonNegotiableRule: 'Never build two palaces simultaneously, and always enforce a strict 24-hour spacing gap between adding sub-zones to the same spot.',
  },
  {
    id: 'phase-7',
    numberLabel: 'Phase 7',
    title: 'Pattern Library & Brain Shower',
    months: 'Months 35–38',
    colorToken: 'rose',
    chapterId: 'part-4-phase-7',
    kidSummary: 'Build a catalog of 850+ life/decision patterns + weekly Brain Shower ritual.',
    neuroFocus: 'Corticostriatal pattern recognition, metacognitive bias auditing, cross-hemispheric timing.',
    keyExitGatesSummary: '850+ patterns logged & auto-recognized; 8 consecutive weeks of Brain Shower ritual.',
    dailyCommitment: '35–45 min Sunday Brain Shower + 10+ patterns/week',
    powerBars: [
      { label: 'Expert Pattern Intuition', delta: '850+ PATTERNS', mechanism: 'Corticostriatal routing matches live situations instantaneously' },
      { label: 'Bias Immunity', delta: 'HIGH', mechanism: 'Weekly H7.1 Blindspot Hunt + "If-Then" countermeasures' },
    ],
    brainMap: [
      { protocol: '850+ Pattern Library (H7.2)', structures: 'Basal Ganglia MSNs + Distributed Cortex + Palace 5', adaptation: 'Repeated scenario-to-glyph pairing builds somatic instant recognition ("I have seen this exact setup before").' },
      { protocol: 'Metacognitive Audit (H7.1)', structures: 'Anterior Cingulate Cortex + dlPFC', adaptation: 'Weekly forensic post-mortems calibrate internal error detection against Sunk-Cost and Optimism traps.' },
      { protocol: 'NeuroMotor Lab', structures: 'Cerebellum + Vestibular System + Corpus Callosum', adaptation: 'Bear crawls and backward walking with dual-tasking sharpen predictive timing and inter-hemispheric synchrony.' },
    ],
    weeklyMatrix: [
      { day: 'Mon / Wed / Fri', warmup: 'NeuroMotor Lab (5–10m Bear Crawl / Backward Walk + Bilateral Write)', coreBlock: 'H7.2 Pattern Extraction (2–3 patterns/day anchored in Palace 5)', finisher: 'H7.1 Category Fluency (No-Last-Letter) / H7.2 Sudoku' },
      { day: 'Tue / Thu', warmup: 'H6.1 Walk + Arithmetic + Pattern Naming', coreBlock: '20–30s Glyphs on live choices + Palace 5 Retrieval Review', finisher: 'H3.1 / H3.3 Learning Integration' },
      { day: 'Sunday Ritual', warmup: 'Stage 1–2: Speed & WM Flush (13 min)', coreBlock: 'Stage 3–4: 5-Palace Sweep (<5m) + Glyph Gauntlet (15 min)', finisher: 'Stage 5: Pattern Log + H7.1 Blindspot Hunt (10 min)' },
    ],
    nonNegotiableRule: 'Patterns must not remain abstract notes—anchor high-leverage patterns onto loci inside Palace 5 and audit biases weekly with concrete "If-Then" rules.',
  },
  {
    id: 'phase-8',
    numberLabel: 'Phase 8',
    title: 'Full System Integration',
    months: 'Months 39–42+',
    colorToken: 'rose',
    chapterId: 'part-4-phase-8',
    kidSummary: 'Unconscious competence (99% automaticity) maintained on 15–20 min/day for life.',
    neuroFocus: 'Anti-pruning synaptic maintenance across all 8 neural circuits.',
    keyExitGatesSummary: 'H8.1 Full Stack cleared; H8.2 Teach Novice completed; 15-min daily anchor live.',
    dailyCommitment: '15–20 min/day Daily Brain Shower + 3×/wk 10-min H6.1 Walk',
    powerBars: [
      { label: 'System Automaticity', delta: '~99%', mechanism: 'All 8 neural circuits fire seamlessly without cognitive friction' },
      { label: 'Anti-Pruning Protection', delta: 'LIFELONG', mechanism: '15–20 min Daily Anchor sends continuous "do not delete" trophic signal' },
    ],
    brainMap: [
      { protocol: 'H8.1 Full Stack Gauntlet', structures: 'Whole-Brain Synchrony', adaptation: 'Seamless transitions from Incinerator → Focus Block → Speed Read/WRAP → Map/Feynman → Glyphs → 5-Palace storage.' },
      { protocol: 'H8.3 Daily Minimum Anchor', structures: 'All 8 Circuits', adaptation: 'Prevents activity-dependent synaptic pruning of myelinated tracts on minimal daily maintenance.' },
    ],
    weeklyMatrix: [
      { day: 'Monday', warmup: 'Block 1 (5m): Speed 1–250 + Palace 1 Walk', coreBlock: 'Block 2 (5m): 1–3 Glyph Runs · Block 3 (5m): Active Recall', finisher: 'Block 4 (5m): Flame Seed + Optional H6.1 Walk (10m)' },
      { day: 'Tuesday', warmup: 'Block 1 (5m): Speed 1–250 + Palace 2 Walk', coreBlock: 'Block 2 (5m): 1–3 Glyph Runs · Block 3 (5m): <3m Feynman', finisher: 'Block 4 (5m): Spirit Zone / Inner Symphony' },
      { day: 'Wednesday', warmup: 'Block 1 (5m): Speed 1–250 + Palace 3 Walk', coreBlock: 'Block 2 (5m): 1–3 Glyph Runs · Block 3 (5m): Knowledge Map', finisher: 'Block 4 (5m): H3.4 Reverse / NeuroMotor + H6.1 Walk (10m)' },
      { day: 'Thursday', warmup: 'Block 1 (5m): Speed 1–250 + Palace 4 Walk', coreBlock: 'Block 2 (5m): 1–3 Glyph Runs · Block 3 (5m): Active Recall', finisher: 'Block 4 (5m): H7.1 Category Fluency' },
      { day: 'Friday', warmup: 'Block 1 (5m): Speed 1–250 + Palace 5 Walk', coreBlock: 'Block 2 (5m): 1–3 Glyph Runs · Block 3 (5m): <3m Feynman', finisher: 'Block 4 (5m): Closet / Pattern Log + H6.1 Walk (10m)' },
      { day: 'Weekend (Optional)', warmup: 'Hero Mode (1–2×/wk)', coreBlock: 'New Sub-Zone Wing or Hard Logic Grid (H7.2)', finisher: 'Deep H7.1 Metacognitive Audit + Pattern Logging' },
    ],
    nonNegotiableRule: 'Even heavily myelinated circuits gradually prune if abandoned. Hero Mode is optional; the 15–20 minute Daily Anchor is non-negotiable for life.',
  },
];

export const EXIT_GATES: ExitGateDefinition[] = [
  // Phase 1
  { id: 'p1-speed', phaseId: 'phase-1', category: 'core', title: 'Speed Thinking (1–250)', target: '~40s Embodied (~48–58s Silent), 90%+ accuracy, zero rhythm gaps', crewHint: 'Numbers feel like they fall out of your mouth smoothly like a song.', neuroRationale: 'Basal ganglia myelination and cerebellar cadence locked.' },
  { id: 'p1-chunk', phaseId: 'phase-1', category: 'core', title: 'Chunking (7-Digit 3–4 Split)', target: '9/10 (90%) accurate recall automatically', crewHint: 'You snap 7 loose marbles into 2 solid Lego blocks automatically.', neuroRationale: 'Parietal working memory slot compression stabilized.' },
  { id: 'p1-palace', phaseId: 'phase-1', category: 'core', title: 'Bathroom Memory Palace (15 Spots)', target: 'All 15 spots & items at ~98% same-day accuracy; smooth eyes-closed walk', crewHint: 'Walk your bathroom with eyes closed with zero teleporting.', neuroRationale: 'Hippocampal place cells anchored to fixed architectural loci.' },
  { id: 'p1-record', phaseId: 'phase-1', category: 'core', title: 'Recording (100-Word Exact Replay)', target: '100-word passage replayed at ~90% exact-word accuracy', crewHint: 'Act like a studio microphone, not a lazy summary machine.', neuroRationale: 'Phonological loop preserves verbatim traces without semantic decay.' },
  { id: 'p1-wrap', phaseId: 'phase-1', category: 'hlab', title: 'H1.1 WRAP Encoding', target: '8/10 items at 80%+ exact-word accuracy after 30-min delay', crewHint: 'Write, Repeat, Articulate, Picture locks facts in.', neuroRationale: 'Multi-modal elaborative rehearsal bridges short-term to neocortex.' },
  { id: 'p1-flame', phaseId: 'phase-1', category: 'hlab', title: 'Flame Seed Visualization', target: '3 blue flames held for 60s at 7/10 clarity and stability', crewHint: 'Keep 3 calm blue candle flames steady without flickering away.', neuroRationale: 'Sustained visual imagery network control without drift.' },
  { id: 'p1-bubble', phaseId: 'phase-1', category: 'hlab', title: 'Spirit Zone Bubble', target: 'Silent counting 1–100 while maintaining arm-length bubble at 7/10 stability', crewHint: 'Hold your breathing bubble while counting silently.', neuroRationale: 'Background visual stability alongside foreground cognitive load.' },
  { id: 'p1-h34', phaseId: 'phase-1', category: 'hlab', title: 'H3.4 Reverse-Inhibition', target: '100→2 by 7s in <90s error-free AND Z→A in <45s error-free', crewHint: 'Beat the forward counting habit by going cleanly backward.', neuroRationale: 'D2 indirect pathway and PFC inhibitory gating.' },
  { id: 'p1-h41', phaseId: 'phase-1', category: 'hlab', title: 'H4.1 Corsi Grid Recall', target: '6-cell sequences on a 5×5 grid replicated reliably', crewHint: 'Remember and tap back 6 flashing squares in order.', neuroRationale: 'Visuospatial sketchpad sequencing capacity.' },
  { id: 'p1-h44', phaseId: 'phase-1', category: 'hlab', title: 'H4.4 Inner Scribe', target: 'Stage 2 passed (10 three-letter words/session, zero collapse × 3 sessions)', crewHint: 'Write words stroke-by-stroke on your mental chalkboard.', neuroRationale: 'Motor-visual-fusiform tri-region synchrony.' },
  { id: 'p1-h22', phaseId: 'phase-1', category: 'hlab', title: 'H2.2 Trail-Making', target: 'Level 2 (1–13 / A–M / 20 distractors) in <90s with zero errors', crewHint: 'Connect 1-A-2-B fast while ignoring distracting shapes.', neuroRationale: 'Set-switching and salience distractor filtering.' },
  { id: 'p1-h71', phaseId: 'phase-1', category: 'hlab', title: 'H7.1 Category Fluency Baseline', target: '60-second baseline score logged', crewHint: 'Measure how fast your brain pulls words out of a category.', neuroRationale: 'Baseline semantic retrieval velocity benchmark.' },

  // Phase 2
  { id: 'p2-mem', phaseId: 'phase-2', category: 'core', title: '8-Step Sequence Memory', target: 'Name P-H-I-S-L-C-S-B in exact order from memory with zero prompting', crewHint: 'Know all 8 thinking filters by heart without peeking.', neuroRationale: 'Declarative sequence locked prior to proceduralization.' },
  { id: 'p2-speed', phaseId: 'phase-2', category: 'core', title: 'Full Chain Speed (Version A)', target: 'Execute all 8 steps (none skipped) in <2–3 minutes on a real dilemma', crewHint: 'Run all 8 steps smoothly without getting stuck overthinking.', neuroRationale: 'dlPFC executive sequencing under cerebellar pacing.' },
  { id: 'p2-comp', phaseId: 'phase-2', category: 'core', title: 'Compression Signal (Version B)', target: 'Quick Chain compresses toward 20–30s on familiar low-stakes choices', crewHint: 'Feel the steps click automatically in under 30 seconds.', neuroRationale: 'Early striatal chunking of executive steps.' },
  { id: 'p2-log', phaseId: 'phase-2', category: 'core', title: 'Real-World Decision Log', target: 'Minimum 10 real-life entries logged (Decision → Choice → First Action → Outcome)', crewHint: 'Test your thinking machine on 10 real life choices.', neuroRationale: 'Ecological dopaminergic feedback calibration.' },
  { id: 'p2-nback', phaseId: 'phase-2', category: 'hlab', title: 'Dual N-Back (H2.2)', target: 'Sustained 3-Back at >75% accuracy', crewHint: 'Match both visual spots and spoken letters 3 steps back.', neuroRationale: 'NMDA-mediated working memory updating expansion.' },
  { id: 'p2-labs', phaseId: 'phase-2', category: 'hlab', title: 'Support Lab Mastery', target: 'Bilateral Writing zero errors · Perspective Carousel · Dice Oracle · Closet <5/10 in 5m', crewHint: 'Both hands write cleanly, gut check works, and Closet cools panic.', neuroRationale: 'Corpus callosum gating + vmPFC-amygdala control.' },
  { id: 'p2-maint', phaseId: 'phase-2', category: 'maintenance', title: 'Phase 1 Maintenance', target: 'Speed Thinking (1–250), Chunking (90%), Palace (98%), Recording (90%) all GREEN', crewHint: 'Keep your Phase 1 engine sharp while adding decision software.', neuroRationale: 'Prevents synaptic pruning of foundational white matter tracts.' },

  // Month 12 Buffer
  { id: 'b12-green', phaseId: 'buffer-12', category: 'maintenance', title: '4-Week Optional Consolidation Check-In', target: 'Review any Phase 1 & Phase 2 skill gates you want to polish across 4 steady weeks', crewHint: 'An optional tune-up month whenever you want extra steadiness—never a blocker on Phase 3.', neuroRationale: 'Optional basal ganglia consolidation check-in without blocking Learning Loops.' },

  // Phase 3
  { id: 'p3-recall', phaseId: 'phase-3', category: 'core', title: 'Active Recall Rate (H3.1)', target: '70%+ accuracy consistently across subjects, including week-later retests', crewHint: 'Quiz yourself first and score 70%+ even a week later.', neuroRationale: 'Hippocampal CA3→CA1 pattern completion LTP.' },
  { id: 'p3-feynman', phaseId: 'phase-3', category: 'core', title: 'Feynman Calibration (H3.2)', target: 'Explain any studied topic aloud in plain language <3 min without notes (max 3 cycles)', crewHint: 'Explain it simply enough for a curious 10-year-old with zero jargon.', neuroRationale: 'ACC/PFC conflict detection eliminates shallow illusion of competence.' },
  { id: 'p3-maps', phaseId: 'phase-3', category: 'core', title: 'Knowledge Map Navigation (H3.3)', target: '1+ live Knowledge Map per main subject; navigate any node + 2–3 links from memory', crewHint: 'Close your eyes, land on any map bubble, and trace its neighbors.', neuroRationale: '2D spatial concept topology integrated into hippocampal maps.' },
  { id: 'p3-read', phaseId: 'phase-3', category: 'core', title: 'Speed Reading Throughput (H3.4)', target: '7-min phrase-chunking blocks at 300+ WPM and 7/10+ comprehension', crewHint: 'Glide eyes over 3–4 word phrases without saying every word in your throat.', neuroRationale: 'Visual Word Form Area saccadic widening with suppressed subvocalization.' },
  { id: 'p3-symphony', phaseId: 'phase-3', category: 'hlab', title: 'Inner Symphony Stability', target: 'Hold mental song or pure tone for ~3 min before & during reading with fast recovery', crewHint: 'Keep a quiet song humming inside your mind to occupy your inner voice.', neuroRationale: 'Phonological loop occupation preventing subvocal bottleneck.' },
  { id: 'p3-focus', phaseId: 'phase-3', category: 'hlab', title: 'Focus Endurance (H2.4)', target: 'Time-to-first-drift reaches 45 minutes consistently across 5 consecutive sessions', crewHint: 'Hold single-task laser focus for 45 straight minutes.', neuroRationale: 'Frontoparietal sustained attention stability.' },
  { id: 'p3-wrap14', phaseId: 'phase-3', category: 'hlab', title: 'WRAP Passage Precision (H1.4)', target: '8+ specific details recalled per passage after a 30-minute delay', crewHint: 'Pull 8+ exact details cleanly 30 minutes after reading.', neuroRationale: 'Delayed neocortical consolidation fidelity.' },
  { id: 'p3-draw', phaseId: 'phase-3', category: 'hlab', title: 'Spatial Diagram Accuracy (H4.2)', target: '7/10 spatial accuracy on complex diagrams reproduced from memory', crewHint: 'See a complex diagram for 20s and redraw its layout cleanly.', neuroRationale: 'High-resolution visuospatial geometric encoding.' },
  { id: 'p3-maint', phaseId: 'phase-3', category: 'maintenance', title: 'P1–P2 Maintenance Check', target: 'All Phase 1 hardware + 8-Step Chain (<2m full / 20–30s compressed) remain GREEN', crewHint: 'Keep earlier gears spinning smoothly.', neuroRationale: 'Sustained activity-dependent maintenance.' },

  // Phase 4
  { id: 'p4-spark', phaseId: 'phase-4', category: 'core', title: 'SPARK Glyph Speed', target: 'Summons within 5–10s with 5 clear need-dots and radiating option lines', crewHint: 'Flash lightning + 5 colored dots + green option rays instantly.', neuroRationale: 'Striatal visual-to-PFC State/Needs/Options routing.' },
  { id: 'p4-web', phaseId: 'phase-4', category: 'core', title: 'WEB Glyph Speed', target: '2×2 SWOT grid + 3 future paths legible simultaneously in 5–10s', crewHint: 'See all 4 SWOT squares and 3 future roads at once.', neuroRationale: 'Parallel spatial quadrant activation.' },
  { id: 'p4-prism', phaseId: 'phase-4', category: 'core', title: 'PRISM Glyph Speed', target: 'Cuts competing beams to 1 somatically felt winning beam within 5s', crewHint: 'Crystal prism blocks weak choices and shoots 1 winning beam.', neuroRationale: 'Rapid value-based pruning and regret filtering.' },
  { id: 'p4-bloom', phaseId: 'phase-4', category: 'core', title: 'BLOOM Combo Pipeline', target: 'Full SPARK→WEB→PRISM→BLOOM in 20–30s with <5-min external first action', crewHint: '6-petal flower spins, golden petal lands on your clock, and you act.', neuroRationale: 'Complete basal ganglia decision reflex with motor action lock.' },
  { id: 'p4-cold', phaseId: 'phase-4', category: 'core', title: 'Cold-Start Visual Stability', target: 'All 4 glyphs remain sharp without needing Flame Seed warm-up first', crewHint: 'Summon crystal-clear glyphs even when caught off-guard.', neuroRationale: 'Autonomous striatal visual stability under zero priming.' },
  { id: 'p4-focus', phaseId: 'phase-4', category: 'hlab', title: 'Focus Endurance (H2.4)', target: '60-minute clean focus window achieved consistently', crewHint: 'One full hour of unbroken single-task focus.', neuroRationale: 'Extended attentional endurance substrate.' },
  { id: 'p4-hanoi', phaseId: 'phase-4', category: 'hlab', title: 'Tower of Hanoi Dual-Load (H5.1)', target: '5-disk puzzle solved in minimum 31 moves while retaining 5-item WRAP list', crewHint: 'Solve the 5-disk puzzle cleanly while holding 5 secret words.', neuroRationale: 'Recursive PFC planning under partial working memory load.' },
  { id: 'p4-maint', phaseId: 'phase-4', category: 'maintenance', title: 'Core Track Check-In (Optional)', target: 'Check your written 8-Step Chain & starter Palace fluency alongside Glyphs', crewHint: 'Verify the core skills supporting fast Glyphs stay crisp.', neuroRationale: 'Targeted maintenance for directly linked circuits.' },

  // Phase 5
  { id: 'p5-h61', phaseId: 'phase-5', category: 'core', title: 'Dual-Task Fluidity (H6.1)', target: '5-min clean Walk + Backward 7s (zero gait pauses, zero math errors; 80%+ 10-min)', crewHint: 'Never slow your feet even when subtracting backward by 7s.', neuroRationale: 'Basal ganglia motor segregation from dlPFC arithmetic.' },
  { id: 'p5-h62', phaseId: 'phase-5', category: 'core', title: 'Rhythmic Fluency (H6.2)', target: 'Unbroken 2-beat physical rhythm while producing 12+ category items/min', crewHint: 'Keep your beat steady while naming 12+ items per minute.', neuroRationale: 'Arousal-resilient semantic retrieval under motor pacing.' },
  { id: 'p5-h54', phaseId: 'phase-5', category: 'hlab', title: 'Ecological Precision (H5.4)', target: 'Live cooking session with 4/5 (80%+) analytical questions correct & zero cooking errors', crewHint: 'Answer tough questions cleanly without burning dinner.', neuroRationale: 'Live task-switching under real-world temporal stakes.' },
  { id: 'p5-h63', phaseId: 'phase-5', category: 'hlab', title: 'Audio Synthesis (H6.3)', target: '10-min unpaused listening + notes yielding 7+ key points & 80%+ summary accuracy', crewHint: 'Capture 7+ key points live without ever hitting pause.', neuroRationale: 'Real-time phonological capture and structural compression.' },
  { id: 'p5-h44', phaseId: 'phase-5', category: 'hlab', title: 'Scribe Stability Under Stress (H4.4)', target: '10/10 (100%) recall after 30-min delay on Stage 4 inscription post-sprint/cold stress', crewHint: 'Write labels in your palace after a sprint and remember 10/10.', neuroRationale: 'Catecholamine-resistant motor-visual-fusiform inscription.' },
  { id: 'p5-h34', phaseId: 'phase-5', category: 'hlab', title: 'Upgraded Inhibition (H3.4)', target: 'Zero errors across 3 consecutive 2-min blocks at 1.5× speed or one-leg balance', crewHint: 'Count backward flawlessly at 1.5× speed or balancing on one foot.', neuroRationale: 'D2 indirect gating under vestibular/speed stress.' },
  { id: 'p5-glyphs', phaseId: 'phase-5', category: 'core', title: 'Stress-Proof Glyphs & Regulation', target: '20–30s glyphs on high-stakes situations matching calm baseline (1–2 variance) + Closet ≤5/10', crewHint: 'Cool your Alarm Bell below 5/10 and fire crisp glyphs under pressure.', neuroRationale: 'vmPFC→amygdala inhibition preserving striatal glyph routing.' },
  { id: 'p5-maint', phaseId: 'phase-5', category: 'maintenance', title: 'Core Track Check-In (Optional)', target: 'Confirm your starter Palace & written 8-Step Chain stay steady under light distraction', crewHint: 'Keep your core palace and decision habits steady before expanding.', neuroRationale: 'Targeted readiness check prior to Phase 6 multi-palace expansion.' },

  // Phase 6
  { id: 'p6-palaces', phaseId: 'phase-6', category: 'architecture', title: '5 Palaces Solid', target: 'All 5 palace routes walkable from memory without physical cues or prompts', crewHint: 'Walk all 5 houses smoothly with your eyes closed.', neuroRationale: 'Five distinct hippocampal spatial context maps.' },
  { id: 'p6-cap', phaseId: 'phase-6', category: 'architecture', title: 'Item Capacity (150–250 Items)', target: '150+ items stored & retrieved at 95%+ same-day and 90%+ next-day recall', crewHint: 'Hold 150–250 vivid items across your 5 houses without fading.', neuroRationale: 'Systems consolidation across multi-palace neocortical archives.' },
  { id: 'p6-subzones', phaseId: 'phase-6', category: 'architecture', title: 'Sub-Zones Active', target: 'Sub-zones loaded in 2+ palaces; Top/Middle/Bottom fire independently in <3s', crewHint: 'Pull Top, Middle, or Bottom items from a single spot in under 3 seconds.', neuroRationale: 'Hierarchical spatial sub-coordinates in hippocampal space.' },
  { id: 'p6-landscape', phaseId: 'phase-6', category: 'architecture', title: 'Landscape Memory', target: '1–2 active outdoor routes (10+ landmarks each) at 90%+ walk retrieval', crewHint: 'Turn your daily walk outside into an automatic memory road.', neuroRationale: 'PPA path integration during physical locomotion.' },
  { id: 'p6-rebuild', phaseId: 'phase-6', category: 'architecture', title: 'No-Cue Rebuild', target: 'Any palace mentally rebuilt cleanly after 7 days without review', crewHint: 'Skip a palace for a week and still walk every spot cleanly.', neuroRationale: 'Durable neocortical spatial storage.' },
  { id: 'p6-sweep', phaseId: 'phase-6', category: 'architecture', title: 'Cross-Palace Sweep', target: 'Complete P1 → P2 → P3 → P4 → P5 mental sweep in under 5 minutes', crewHint: 'Glide through all 5 palaces via skybridges/portals in <5 minutes.', neuroRationale: 'Entorhinal grid cell stitching across discrete maps.' },
  { id: 'p6-domain', phaseId: 'phase-6', category: 'architecture', title: 'Domain Integrity', target: 'Each palace stores strictly its assigned domain with zero cross-contamination', crewHint: 'Keep each house strictly for its own topic.', neuroRationale: 'Context-gated retrieval prevents interference.' },
  { id: 'p6-labs', phaseId: 'phase-6', category: 'hlab', title: 'Visuospatial & Triple-Load Labs', target: 'H4.1 (6×6 7–9 cells), H4.2 (8–10/10 in 8s), H4.3 (7–8/8), H1.6 (8/8 in 3s), H6.1 Triple-Load GREEN', crewHint: 'Ace the ceiling-level spatial labs and 3-part walking math.', neuroRationale: 'High-capacity visuospatial and triple-load gating.' },
  { id: 'p6-maint', phaseId: 'phase-6', category: 'maintenance', title: 'P1–P5 Maintenance Check', target: 'All P1–P5 core circuits remain GREEN', crewHint: 'No decay in speed, chunking, glyphs, or focus.', neuroRationale: 'Baseline circuit protection.' },

  // Phase 7
  { id: 'p7-patterns', phaseId: 'phase-7', category: 'core', title: 'Pattern Library Depth (H7.2)', target: '~850 cumulative patterns logged & auto-recognized (10+ new/week)', crewHint: 'Spot life’s repeating traps and blueprints in real time.', neuroRationale: 'Corticostriatal pattern routing anchored in Palace 5.' },
  { id: 'p7-meta', phaseId: 'phase-7', category: 'core', title: 'Metacognitive Insight (H7.1)', target: 'Weekly personal bias audit with documented "If-Then" countermeasures', crewHint: 'Catch your own sneaky excuses and write If-Then shields.', neuroRationale: 'ACC/dlPFC error-monitoring calibration.' },
  { id: 'p7-shower', phaseId: 'phase-7', category: 'core', title: 'Brain Shower Adherence (H7.3)', target: '8 consecutive weeks of complete Sunday Brain Shower with zero skipped weeks', crewHint: 'Eight clean Sunday sweeps across every brain muscle.', neuroRationale: 'Multi-circuit weekly anti-pruning maintenance.' },
  { id: 'p7-logic', phaseId: 'phase-7', category: 'hlab', title: 'Retrieval & Logic Speed (H7.1 & H7.2)', target: 'Category Fluency 15+ items/min; Medium Logic Grid/Sudoku <12 min zero errors', crewHint: 'Fast word retrieval and clean zero-error logic puzzles.', neuroRationale: 'Semantic retrieval + constraint propagation velocity.' },
  { id: 'p7-maint', phaseId: 'phase-7', category: 'maintenance', title: 'P1–P6 Architecture Intact', target: 'All 5 Palaces, <5m sweep, 20–30s Glyphs, Recall, Feynman, Maps & H6.1 GREEN', crewHint: 'Everything built in Phases 1–6 works smoothly together.', neuroRationale: 'Pre-integration structural integrity.' },

  // Phase 8
  { id: 'p8-h81', phaseId: 'phase-8', category: 'core', title: 'Full Stack Challenge (H8.1)', target: 'Complex novel problem solved end-to-end with fluid transitions across every COS layer', crewHint: 'Run the whole Super Brain stack seamlessly on a big real challenge.', neuroRationale: 'Whole-brain cross-network orchestration.' },
  { id: 'p8-h82', phaseId: 'phase-8', category: 'core', title: 'Instructional Competence (H8.2)', target: 'Novice successfully trained in P1–P2 fundamentals and verified on live drills', crewHint: 'Teach someone else the system until they can actually use it.', neuroRationale: 'Generative pedagogical mastery.' },
  { id: 'p8-h83', phaseId: 'phase-8', category: 'maintenance', title: 'Lifelong Maintenance Anchor (H8.3)', target: '15–20 min Daily Brain Shower + 3×/wk H6.1 walk established as unbroken habit', crewHint: 'Keep your 15–20 minute daily tune-up alive for life.', neuroRationale: 'Lifelong trophic protection against synaptic pruning.' },
];

export interface TrackReadinessRecommendation {
  /** Short advisory copy explaining the true structural dependency (never a hard lock). */
  reason: string;
  /** Gate IDs recommended to verify first inside this track. */
  recommendedGateIds: string[];
}

/**
 * Modular skill-track readiness advisor (soft recommendations only).
 * Day-1 tracks (Learning Loops / phase-3, Guided Decisions / phase-2 & Forge Tower,
 * starter Palace / phase-1, and optional Month 12 Buffer) NEVER return a prerequisite warning.
 * Only genuine structural progressions return a gentle "Recommended first" notice.
 */
export function getRecommendedPrerequisite(
  phaseId: string,
  verifiedGates: Record<string, string>
): TrackReadinessRecommendation | null {
  const unmet = (ids: string[]) => ids.filter((id) => !verifiedGates[id]);

  if (phaseId === 'phase-4') {
    const missing = unmet(['p2-mem', 'p2-speed']);
    if (missing.length > 0) {
      return {
        reason:
          'Recommended first: practice the written 8-Step Chain (Phase 2) before compressing it into 20–30s Glyphs. Optional fluency drills (Speed Thinking, Dual N-Back) are not required.',
        recommendedGateIds: missing,
      };
    }
  }

  if (phaseId === 'phase-6') {
    const missing = unmet(['p1-palace']);
    if (missing.length > 0) {
      return {
        reason:
          'Recommended first: lock 1 steady 15-spot starter Palace (Phase 1) before expanding into 5 Palaces and Sub-Zones. Unrelated speed or N-Back gates are not required.',
        recommendedGateIds: missing,
      };
    }
  }

  if (phaseId === 'phase-7' || phaseId === 'phase-8') {
    const missing = unmet(['p1-palace', 'p2-speed']);
    if (missing.length > 0) {
      return {
        reason:
          'Recommended first: steady your starter 15-spot Palace and written 8-Step Chain before integrating full-stack mastery drills.',
        recommendedGateIds: missing,
      };
    }
  }

  return null;
}

