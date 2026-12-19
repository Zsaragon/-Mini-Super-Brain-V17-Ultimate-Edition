import type { DomainColor } from './visualSemantics';

export interface DeepDiveCausalChain {
  before: string;
  shift: string;
  after: string;
}

export interface DeepDiveEntry {
  id: string;
  title: string;
  emoji: string;
  color: DomainColor;
  category: string;
  tldr: string;
  causalChain?: DeepDiveCausalChain;
  whyNaiveFails?: string;
  crewMembers?: string[];
  phases?: string[];
  relatedIds?: string[];
  step1Trigger: string;
  crewSteps: string[];
  neuroSteps: string[];
  intuitiveExample: string;
  step3Payoff: string;
  trapAvoided: string;
}

export const CORE_DEEP_DIVE_ENTRIES: Record<string, DeepDiveEntry> = {
  /* ------------------------------------------------------------------------ */
  /* CORE RULES & BIOLOGICAL PILLARS                                          */
  /* ------------------------------------------------------------------------ */
  'rule-consistency': {
    id: 'rule-consistency',
    title: 'Absolute Consistency (4–5×/Week)',
    emoji: '🔁',
    color: 'rose',
    category: 'Unbreakable Rule',
    tldr: 'Short frequent reps build fast permanent wiring; skipping days tells your brain to tear unfinished roads back down.',
    step1Trigger:
      'Run 4–5 scheduled sessions per week (30–40 min). Whenever sick, traveling, or slammed, immediately swap to a 10-minute 🔸 Mini Session instead of taking a zero day.',
    crewSteps: [
      'Every morning rep sends a “keep paving this highway!” work order to your brain builders.',
      'Even a tiny 10-minute Mini Session keeps the work-order light turned ON so builders stay on site.',
      'When you skip 3+ days in a row, the cleanup crew assumes the road isn’t needed and clears the materials away.',
      'Five steady small sessions beat one giant 3-hour Sunday cram because your brain only lays down new insulation overnight in small batches.',
    ],
    neuroSteps: [
      'Repeated action potentials across specific white-matter tracts stimulate local adenosine and BDNF release around oligodendrocyte precursor cells (OPCs).',
      'OPCs differentiate and wrap active axons in thicker lipid myelin sheaths gradually across days—not inside a single marathon session.',
      'Simultaneously, spike-timing-dependent plasticity (STDP) requires regular reactivation within 24–48h windows to stabilize newly formed dendritic spines.',
      'Multi-day inactivity shifts microglia toward synaptic pruning, dismantling unreinforced transient connections.',
    ],
    intuitiveExample:
      'Think of watering a garden: 10 minutes of water every other day grows deep roots, whereas dumping 50 gallons once a month just floods the dirt and dries out.',
    step3Payoff:
      'Zero reset-to-square-one sluggishness and smooth, compounding gains across all 42 months.',
    trapAvoided:
      'All-or-nothing perfectionism (“I missed Tuesday so I blew the week”) and exhausting weekend catch-up cramming.',
  },
  'rule-gates': {
    id: 'rule-gates',
    title: 'Exit Gate Readiness (Track-Based Self-Checks)',
    emoji: '⛩️',
    color: 'rose',
    category: 'Readiness Rule',
    tldr: 'Exit Gates measure fluency inside each skill track—never locking unrelated Day-1 tools like Learning Loops, Guided Forge Tower, or your starter Palace.',
    step1Trigger:
      'Use each Exit Gate as a calm self-check before stacking a harder skill directly on top of it (e.g., 1 steady Palace before 5 Palaces, written 8-Step Chain before 20–30s Glyphs).',
    crewSteps: [
      'Start Learning Loops, Guided Forge Tower, and your first 15-spot Palace immediately on Day 1.',
      'Only stack true dependencies once the simpler habit beneath them feels steady (written 8-Step before fast Glyphs; 1 Palace before 5).',
      'Optional fluency tracks (Speed Thinking, Dual N-Back, Bilateral Writing, 100-word Recording) boost sharpness without blocking practical tools.',
      'Treat each Green gate as a personal readiness badge for that specific skill track.',
    ],
    neuroSteps: [
      'True stacked tasks (compressed Phase 4 Glyphs, multi-palace Phase 6 archives) draw on the exact underlying circuit installed by their prerequisite skill.',
      'Independent workflows (Phase 3 retrieval practice, written Forge Tower decisions, starter single Palace) use external scaffolds and low working-memory load from Day 1.',
      'Optional speed and updating drills expand fluency without acting as biological prerequisites for structured learning or calm decision-making.',
      'Track-scoped Exit Gates preserve objective standards while eliminating unnecessary waiting.',
    ],
    intuitiveExample:
      'You do not need to jog a fast mile before learning to read a map—just steady your balance on one bike before riding no-handed.',
    step3Payoff:
      'Immediate real-world results from Day 1 while building deep mastery inside every track at an honest pace.',
    trapAvoided:
      'Delaying useful Learning Loops or Guided Decisions for months while waiting on unrelated speed or N-Back drills.',
  },
  'rule-sleep': {
    id: 'rule-sleep',
    title: '8.5h Sleep & Biological Fuel Rule',
    emoji: '🛌',
    color: 'rose',
    category: 'Unbreakable Rule',
    tldr: 'Daytime drills only place the construction order; overnight deep sleep and daily movement actually build the physical upgrades.',
    step1Trigger:
      'Protect 8.5 hours of sleep, enforce a 90-minute pre-bed screen curfew, and log 20+ minutes of aerobic movement daily.',
    crewSteps: [
      'Drills during the day tag which brain connections need upgrading—like placing sticky notes on walls to repaint.',
      'Turning off bright screens 90 minutes before bed lets melatonin rise so deep sleep starts cleanly on schedule.',
      'During deep sleep, The Palace Builder replays your daytime memories at lightning speed and welds them onto permanent shelves.',
      'Daily brisk movement pumps fresh BDNF “brain fertilizer” into the bloodstream so those new wires grow thick and healthy.',
    ],
    neuroSteps: [
      'Daytime practice encodes fragile, temporary hippocampal CA3→CA1 traces.',
      'Screen blue light and dopamine stimulation suppress pineal melatonin and delay Slow-Wave Sleep (SWS) onset.',
      'During intact SWS, 140–200Hz sharp-wave ripples couple with 12–16Hz thalamocortical spindles to transfer traces into permanent neocortical networks.',
      'Aerobic exercise elevates systemic Brain-Derived Neurotrophic Factor (BDNF), accelerating oligodendrocyte myelination and dentate gyrus neurogenesis.',
    ],
    intuitiveExample:
      'Lifting weights at the gym only creates tiny signals—your muscles actually grow back stronger while you sleep that night.',
    step3Payoff:
      'Doubles next-day recall and clears sudden “brain fog plateaus” overnight.',
    trapAvoided:
      'Blaming drills or willpower when late-night phone scrolling silently erased half of yesterday’s consolidation.',
  },
  'rule-pain-stop': {
    id: 'rule-pain-stop',
    title: '15-Minute Limit & No-Pain Stop',
    emoji: '🛑',
    color: 'amber',
    category: 'Safety Boundary',
    tldr: 'Stop immediately if headache, eye strain, or sharp mental fog hits—grinding while fried wires messy mistakes.',
    step1Trigger:
      'Whenever a single intense drill hits 15 minutes, or the moment you notice tension headache, dizziness, or foggy frustration.',
    crewSteps: [
      'Clean, sharp signals teach your brain builders the exact right pattern to wire.',
      'When your brain runs hot and tired, signals turn fuzzy and your crew starts taking sloppy shortcuts.',
      'Pushing through pain forces builders to pave those sloppy shortcuts permanently.',
      'Stopping early, drinking water, and cooling down lets you return fresh so every logged rep is clean gold.',
    ],
    neuroSteps: [
      'Sustained cognitive overload depletes local metabolic substrates and elevates extracellular cortisol and glutamate.',
      'Signal-to-noise ratio in dorsolateral PFC drops sharply, triggering imprecise firing and error-prone compensatory recruitment.',
      'Because STDP strengthens whatever fires together—even sloppy workarounds—training past fatigue degrades precision.',
      'Immediate cessation preserves clean firing fidelity and protects long-term motivation.',
    ],
    intuitiveExample:
      'If a pianist keeps practicing fast scales with cramped, clumsy fingers, they end up memorizing wrong notes.',
    step3Payoff:
      'Higher accuracy per minute spent and zero training burnout.',
    trapAvoided:
      'Mistaking painful grinding for productive neuroplasticity.',
  },

  /* ------------------------------------------------------------------------ */
  /* NEUROSCIENCE & CORE CONCEPTS                                             */
  /* ------------------------------------------------------------------------ */
  myelination: {
    id: 'myelination',
    title: 'Myelination (High-Speed Brain Wiring)',
    emoji: '⚡',
    color: 'sky',
    category: 'Brain Hardware',
    tldr: 'Wrapping active brain wires in fatty insulation makes mental signals jump up to 50× faster.',
    step1Trigger:
      'Triggered when you run clean high-speed bursts (like 1–250 Turbo Counting) repeatedly across weeks.',
    crewSteps: [
      'Unpracticed thoughts travel along bare, bumpy dirt paths—each signal leaks energy and arrives slowly.',
      'When you push fast, accurate counting or recall bursts day after day, helper cells notice the heavy traffic.',
      'Those helper cells wrap the busy cable in thick white rubber-like insulation called myelin.',
      'Now signals don’t crawl inch by inch—they leap cleanly from gap to gap at lightning speed.',
    ],
    neuroSteps: [
      'High-frequency action potentials down an axon release glutamate and ATP along the axonal membrane.',
      'Neighboring oligodendrocytes detect this sustained firing and wrap concentric lipid-rich myelin layers around the axon.',
      'Myelin prevents current leakage across the membrane, forcing voltage to jump rapidly between uninsulated Nodes of Ranvier.',
      'This saltatory conduction boosts axonal transmission velocity up to 50–100× and synchronizes arrival timing across brain regions.',
    ],
    intuitiveExample:
      'Like upgrading a bare copper wire in water to a shielded fiber-optic internet cable—data arrives instantly with zero lag.',
    step3Payoff:
      'Eliminates sluggish hesitation during math, speaking, reading, and recall.',
    trapAvoided:
      'Expecting overnight speed magic—myelin builds steadily across 4–12 weeks of clean daily bursts.',
  },
  stdp: {
    id: 'stdp',
    title: 'STDP (Precision Timing Wiring)',
    emoji: '⏱️',
    color: 'sky',
    category: 'Brain Mechanism',
    tldr: 'Neurons that fire within milliseconds of each other lock together permanently into a tight reflex.',
    step1Trigger:
      'Triggered during tight rhythm drills, immediate error correction, and rapid Glyph cue-to-action loops.',
    crewSteps: [
      'Your brain watches the stopwatch between Cue A and Action B.',
      'If Action B fires tightly right after Cue A (inside ~20–40 milliseconds), the bridge between them gets super-glued stronger.',
      'If you hesitate, drift, or fire out of order, the connection weakens instead.',
      'Tight timed practice therefore welds multi-step sequences into one single instant click.',
    ],
    neuroSteps: [
      'Spike-Timing-Dependent Plasticity (STDP) is an asymmetric Hebbian learning rule sensitive to millisecond spike order.',
      'When a presynaptic spike arrives 10–40ms *before* a postsynaptic spike, NMDA receptors open cleanly for Ca2+ influx, triggering Long-Term Potentiation (LTP).',
      'When firing order reverses or lags unpredictably, Long-Term Depression (LTD) weakens the synapse.',
      'Consistent timed drills compress cortical chains into ultra-fast subcortical reflexes.',
    ],
    intuitiveExample:
      'Like catching a basketball pass in stride—tight timing makes the play seamless; a 2-second fumble breaks the rhythm.',
    step3Payoff:
      'Turns slow step-by-step checklists into instant automatic execution.',
    trapAvoided:
      'Sloppy, untimed distracted practice that blurs neural timing.',
  },
  hippocampus: {
    id: 'hippocampus',
    title: 'Hippocampus & Place Cells (Palace Builder)',
    emoji: '🏰',
    color: 'violet',
    category: 'Brain Crew',
    tldr: 'Humans evolved unstoppable 3D room memory—attaching facts to real places hijacks that superpower.',
    step1Trigger:
      'Triggered whenever you mentally walk a familiar room and pin a vivid SASEB picture onto an exact spot.',
    crewSteps: [
      'Think about your bathroom right now—you instantly see the sink, mirror, shower, and doorknob without studying them.',
      'That’s because your Palace Builder (Hippocampus) already dedicated millions of GPS map cells to familiar places.',
      'Dry abstract words have no GPS hook, so they slide right out of memory.',
      'By dropping a wild 3D picture onto the sink, your unbreakable room memory carries the abstract fact for free.',
    ],
    neuroSteps: [
      'Hippocampal place cells (CA3/CA1) and entorhinal grid cells continuously map 3D spatial layouts with minimal conscious effort.',
      'Binding arbitrary semantic data to a fixed physical locus routes it through the trisynaptic loop (EC → Dentate Gyrus → CA3 → CA1).',
      'Dentate Gyrus pattern separation keeps Spot 4 distinct from Spot 5, preventing list-order mix-ups.',
      'During sleep, spatial replay automatically carries the attached concepts into long-term neocortical storage.',
    ],
    intuitiveExample:
      'Remembering 15 random grocery items feels hard—but walking through your kitchen in your mind and seeing a giant melting butter stick surfing on your toaster is impossible to miss.',
    step3Payoff:
      'Lifts long-term recall accuracy from ~35% rote cramming to 90%+ effortless retrieval.',
    trapAvoided:
      'Trying to force plain words into memory via boring repetition alone.',
  },
  'basal-ganglia': {
    id: 'basal-ganglia',
    title: 'Basal Ganglia (The Habit Engine)',
    emoji: '🎮',
    color: 'emerald',
    category: 'Brain Crew',
    tldr: 'Transfers hard, effortful thinking out of your tired front desk into effortless autopilot routines.',
    step1Trigger:
      'Engaged after 100+ consistent repetitions of Chunking, Glyphs, or Forge sequences.',
    crewSteps: [
      'Day 1 of learning a skill, The Boss (front brain) has to painfully micromanage every tiny step.',
      'Once you repeat the exact same clean sequence dozens of times, The Habit Engine records it as one macro button.',
      'Soon, pressing one trigger fires the whole routine smoothly with almost zero mental sweat.',
      'Now The Boss is completely free to watch the big picture while your reflexes handle the mechanics.',
    ],
    neuroSteps: [
      'Early learning relies on slow, metabolically expensive dorsolateral PFC loops.',
      'Repeated rewarded execution triggers phasic dopamine bursts onto striatal D1 (Go) and D2 (No-Go) medium spiny neurons.',
      'The striatum chunks the start-to-finish cortical motor/cognitive pattern into a single automated basal ganglia macro (“task-bracketing”).',
      'Once chunked, execution speed jumps dramatically while prefrontal working memory load drops near zero.',
    ],
    intuitiveExample:
      'Remember how exhausting driving was on Day 1 (mirrors, blinker, pedal, wheel)? Six months later, your hands drive while you chat effortlessly.',
    step3Payoff:
      'Lets complex frameworks like the 4 Glyphs fire in under 30 seconds during real-life pressure.',
    trapAvoided:
      'Giving up during Week 2 when skills still feel clunky—clunkiness just means the transfer to autopilot hasn’t finished yet.',
  },
  cerebellum: {
    id: 'cerebellum',
    title: 'Cerebellum (The Timing Wizard)',
    emoji: '⏱️',
    color: 'sky',
    category: 'Brain Crew',
    tldr: 'Your internal metronome keeping speech, walking, counting, and quick decisions smooth and synchronized.',
    step1Trigger:
      'Activated whenever you keep steady rhythm, tap tempos, walk while thinking, or run timed countdowns.',
    crewSteps: [
      'A band without a drummer rushes and stumbles whenever the song speeds up.',
      'The Timing Wizard sets a rock-solid internal beat so counting, breathing, and speaking stay in lockstep.',
      'Training steady tempo alongside thinking builds clean coordination between body rhythm and mind.',
      'Under tight clocks, your thoughts flow smoothly instead of jamming up.',
    ],
    neuroSteps: [
      'Cerebellar cortex Purkinje cells encode sub-second interval prediction and continuous motor-cognitive error correction.',
      'Via cerebello-thalamo-cortical loops, the cerebellum paces not only physical movement but also rapid verbal rehearsal and attention shifts.',
      'Rhythmic multimodal drills sharpen temporal prediction windows and smooth sequencing transitions.',
    ],
    intuitiveExample:
      'Like an internal metronome helping a sprinter hit every hurdle cleanly at full speed without breaking stride.',
    step3Payoff:
      'Steady poise under countdown timers, live Q&A, and walking dual-tasks.',
    trapAvoided:
      'Frantic rushing where speed causes verbal stumbles and skipped steps.',
  },
  pfc: {
    id: 'pfc',
    title: 'Prefrontal Cortex (The Boss)',
    emoji: '🎯',
    color: 'sky',
    category: 'Brain Crew',
    tldr: 'Your executive CEO for planning ahead, holding numbers on your mental desk, and hitting the emotional brakes.',
    step1Trigger:
      'Engaged whenever you manipulate numbers mentally, resist an impulse, or plan multi-step moves.',
    crewSteps: [
      'The Boss sits behind your forehead running the mental workbench and keeping everyone focused on the real goal.',
      'When shiny distractions flash, The Boss locks the door so The Spotlight stays on target.',
      'When fear or anger flares up, The Boss steps in to calm The Alarm Bell before you say something foolish.',
      'Chunking and autopilot habits protect The Boss from getting overloaded.',
    ],
    neuroSteps: [
      'Dorsolateral PFC (dlPFC) sustains persistent NMDA-mediated firing to hold and manipulate working memory items.',
      'Right inferior frontal gyrus (rIFG) supplies top-down behavioral inhibition during Go/No-Go and Reverse-Inhibition drills.',
      'Ventromedial PFC (vmPFC) projects down to amygdala intercalated GABAergic neurons to quiet limbic threat overreaction.',
    ],
    intuitiveExample:
      'Like an air-traffic controller keeping planes sorted cleanly in the sky—calm, orderly, and overriding panic.',
    step3Payoff:
      'Stronger willpower, clearer multi-step reasoning, and calm emotional leadership.',
    trapAvoided:
      'Trying to do 10 unchunked things in your head at once and crashing The Boss’s workbench.',
  },
  amygdala: {
    id: 'amygdala',
    title: 'Amygdala (The Alarm Bell)',
    emoji: '🚨',
    color: 'amber',
    category: 'Brain Crew',
    tldr: 'Your brain’s smoke alarm—vital for dodging real danger, destructive if it hijacks thinking during everyday choices.',
    step1Trigger:
      'Fires whenever fear, embarrassment, urgency, or anger pushes emotional heat above 5/10.',
    crewSteps: [
      'The Alarm Bell’s job is survival—if something feels threatening, it rings at maximum volume immediately.',
      'Once heat climbs above 5/10, that siren drowns out The Boss’s quiet logical voice.',
      'Trying to argue with a screaming siren makes it louder; instead, you name the exact emotion and run the Incineration Closet.',
      'Naming the feeling specifically switches the brakes back on and drops the volume below 5/10.',
    ],
    neuroSteps: [
      'Amygdala threat detection floods noradrenaline and cortisol across frontoparietal networks during high arousal (>5/10).',
      'Excess catecholamines open K+ channels in dlPFC spines, rapidly taking deliberate working memory offline.',
      'Explicit affect labeling (“Ashamed” rather than vague agitation) shifts blood flow from amygdala to vmPFC/rIFG inhibitory circuits.',
      'Once vmPFC inhibits central amygdala output, executive reasoning restores within ~60–90 seconds.',
    ],
    intuitiveExample:
      'If a kitchen smoke detector starts blaring while you’re reading a recipe, you fan the smoke and reset the alarm FIRST—you don’t try reading tiny print with ears ringing.',
    step3Payoff:
      'Spot emotional hijack early and cool down cleanly before big conversations or choices.',
    trapAvoided:
      'Making permanent life, relationship, or money moves while temporarily hijacked.',
  },
  'corpus-callosum': {
    id: 'corpus-callosum',
    title: 'Corpus Callosum (Left-Right Bridge)',
    emoji: '🔗',
    color: 'violet',
    category: 'Brain Crew',
    tldr: 'The dense cable highway connecting your analytical left brain and spatial/creative right brain.',
    step1Trigger:
      'Trained during bilateral tasks (two hands moving differently) and pairing exact words with 3D spatial pictures.',
    crewSteps: [
      'Your left brain loves sequences, labels, and grammar; your right brain loves big pictures, maps, and spatial layout.',
      'Without a strong bridge, words and pictures struggle to work together smoothly.',
      'Drills that force both hands or combine chalkboard writing with weird 3D palace pictures send heavy traffic across the bridge.',
      'That traffic widens the cable so logic and creativity start working like one unified team.',
    ],
    neuroSteps: [
      'The corpus callosum contains ~200+ million commissural axons linking homotopic and heterotopic regions across both hemispheres.',
      'Bilateral non-identical motor tasks (like writing numbers with one hand and letters with the other) require active callosal inhibitory gating.',
      'Combined Inner Scribe + SASEB encoding couples left-hemisphere lexical areas with right-hemisphere visuospatial parietal maps.',
    ],
    intuitiveExample:
      'Like opening a wide highway bridge between an engineering team and a visual design studio so ideas cross instantly.',
    step3Payoff:
      'Faster creative problem-solving and crisp recall that blends exact words with vivid pictures.',
    trapAvoided:
      'Relying purely on dry left-brain text notes while starving spatial right-brain power.',
  },
  chunking: {
    id: 'chunking',
    title: 'Chunking (3–4 & 4–4–4 Compression)',
    emoji: '🧱',
    color: 'sky',
    category: 'Core Skill',
    tldr: 'Snapping 7–12 loose digits into 2–3 unified blocks tricks working memory into carrying triple the load.',
    step1Trigger:
      'Anytime you encounter a 7-digit or 12-digit number, confirmation code, ID, or multi-step list.',
    crewSteps: [
      'Your brain’s active desk only has ~4 open handholds for loose items.',
      'If someone reads 7 separate digits (`4-8-2-9-1-0-5`), items 5, 6, and 7 knock items 1 and 2 off the table.',
      'By rhythmically snapping them into 2 solid blocks (`482 · 9105`), you only hold 2 items on the desk instead of 7!',
      'Scaling to `4-4-4` lets that exact same 4-slot desk hold 12 digits comfortably.',
    ],
    neuroSteps: [
      'Human dlPFC/parietal working memory is constrained to roughly 3–4 independent representational slots.',
      'Prosodic/rhythmic grouping (`3–4` or `4–4–4`) binds adjacent digits into single hierarchical compressed pointers.',
      'Each chunk occupies just 1 working-memory slot while pointing to a packed 3- or 4-digit temporal pattern.',
      'This expands effective storage capacity 2–3× without violating biological slot limits.',
    ],
    intuitiveExample:
      'Try carrying 12 loose eggs in your hands vs. carrying 1 cardboard carton of 12 eggs—same eggs, totally different effort.',
    step3Payoff:
      'Memorize phone numbers, prices, and multi-digit figures in a single glance without paper.',
    trapAvoided:
      'Trying to brute-force memorize long strings digit-by-digit.',
  },
  wrap: {
    id: 'wrap',
    title: 'WRAP Encoding (Write · Repeat · Articulate · Picture)',
    emoji: '📝',
    color: 'emerald',
    category: 'H1 Backbone',
    tldr: 'Four quick moves that lock any fact through four independent brain doors instead of one fragile thread.',
    step1Trigger:
      'Use anytime you must permanently learn vocabulary, names, technical steps, or dense facts.',
    crewSteps: [
      'Step 1 (Write): Writing engages motor hand memory so your body pays attention.',
      'Step 2 (Repeat): Saying/hearing it activates your sound loop instead of silent skimming.',
      'Step 3 (Articulate): Explaining what it means in your own words checks that you truly get it.',
      'Step 4 (Picture): Turning it into a wild 3D Palace movie anchors it onto permanent hippocampal GPS.',
    ],
    neuroSteps: [
      'Passive reading lights up only shallow visual word-form recognition, which decays rapidly.',
      'WRAP systematically recruits motor cortex (Write), phonological loop (Repeat), semantic PFC retrieval (Articulate), and ventral visual + hippocampal place cells (Picture).',
      'Four redundant orthogonal neural traces dramatically raise retrieval probability even if one cue fades.',
    ],
    intuitiveExample:
      'Saving a critical file on your laptop, an external drive, and two cloud folders—if one fails, the others pull it right back.',
    step3Payoff:
      'Replaces frustrating rereading with ≥9/12 delayed free recall.',
    trapAvoided:
      'Highlighting textbooks or reading notes 5 times while mistaking familiarity for memory.',
  },
  feynman: {
    id: 'feynman',
    title: 'Feynman Learning Loop (<3-Min Plain Talk)',
    emoji: '🎓',
    color: 'emerald',
    category: 'H3 Study Engine',
    tldr: 'Explaining an idea simply in under 3 minutes acts like an instant X-ray exposing hidden fog.',
    step1Trigger:
      'Immediately after reading or watching a lesson, close your notes and teach the mechanism aloud in plain words.',
    crewSteps: [
      'Big fancy buzzwords often hide the fact that we don’t actually understand how step A causes step B.',
      'Forcing yourself to explain it in plain everyday English strips away every buzzword crutch.',
      'The exact second you pause and think “wait… why does that happen?”, you just located the exact hole in your map!',
      'You reopen the source strictly to patch that 1 hole, then re-teach smoothly in under 3 minutes.',
    ],
    neuroSteps: [
      'Recognition (“that sounds familiar”) relies on weak familiarity signals in perirhinal cortex, not causal mastery.',
      'Generative plain-language teaching demands active prefrontal causal sequencing across stored semantic schemas.',
      'Whenever causal links break, prediction-error signals pinpoint missing nodes for targeted reconsolidation.',
    ],
    intuitiveExample:
      'You only discover you don’t know how a bicycle chain works the moment a 10-year-old asks “how do the pedals make the back wheel spin?”',
    step3Payoff:
      'Deep, unshakeable understanding you can apply creatively to brand-new problems.',
    trapAvoided:
      'Illusion of competence—feeling smart while nodding along to someone else’s explanation.',
  },
  'knowledge-map': {
    id: 'knowledge-map',
    title: '2D Knowledge Map (Structures + Links)',
    emoji: '🗺️',
    color: 'violet',
    category: 'H3 Study Engine',
    tldr: 'Drawing concepts and arrows in 2D space matches how your spatial brain naturally stores big topics.',
    step1Trigger:
      'When tackling any subject with 10+ connected parts (biology, coding systems, economics, law).',
    crewSteps: [
      'Linear notes bury page 1 under page 10 so you can’t see how ideas connect at a glance.',
      'Placing concepts as 2D shapes on a single canvas with labeled cause arrows turns text into a neighborhood map.',
      'Your visual brain instantly spots clusters, bottlenecks, and missing arrows.',
      'Flagging unclear nodes with “?” tells your Feynman loop exactly what to clear up next.',
    ],
    neuroSteps: [
      'Linear prose taxes sequential verbal working memory and conceals non-linear feedback loops.',
      '2D node-link diagrams recruit entorhinal grid cells and parietal spatial schemas, compressing dozens of relations into one mental vista.',
      'Distinguishing Structures (solid) from Processes (rounded) mirrors declarative vs procedural memory organization.',
    ],
    intuitiveExample:
      'Using a single subway map instead of reading 40 paragraphs describing every train stop in alphabetical order.',
    step3Payoff:
      'Recall whole subjects visually from top down and spot missing logic immediately.',
    trapAvoided:
      'Taking 20 pages of neat linear notes you never understand as a connected system.',
  },
  'inner-scribe': {
    id: 'inner-scribe',
    title: 'Inner Scribe (Chalkboard Inscription)',
    emoji: '✏️',
    color: 'violet',
    category: 'H4 Spatial Lab',
    tldr: 'Mentally writing exact words stroke-by-stroke onto a palace surface glues precise labels onto weird images.',
    step1Trigger:
      'Before dropping a wild SASEB movie onto a spot, mentally chalk the exact word or number directly onto that surface.',
    crewSteps: [
      'Weird pictures are awesome for ideas, but sometimes you need the *exact* spelling, drug name, or date.',
      'If you only picture a glowing flame, you might later wonder “was that ‘inflammation’ or ‘ignition’?”',
      'Mentally grabbing bright white chalk and feeling every letter stroke written onto the real doorknob locks exact spelling.',
      'Then your wild SASEB picture crashes into the chalk writing so word + meaning stay inseparable.',
    ],
    neuroSteps: [
      'Mental stroke-by-stroke handwriting recruits premotor writing areas alongside the visuospatial sketchpad.',
      'Linking written letterforms to the left fusiform Visual Word Form Area (VWFA) anchors orthography directly onto hippocampal place coordinates.',
      'Combining orthographic inscription first with SASEB imagery second resolves picture-to-word decoding ambiguity.',
    ],
    intuitiveExample:
      'Carving the street sign name directly into the bench *before* putting a giant neon flamingo on it—now you know both the joke and the exact name.',
    step3Payoff:
      'Photographic-level precision for formulas, technical terms, foreign spelling, and numbers.',
    trapAvoided:
      'Remembering the silly palace picture perfectly while blanking on what exact word it stood for.',
  },
  'inner-symphony': {
    id: 'inner-symphony',
    title: 'Inner Symphony (Silencing Inner Speech)',
    emoji: '🎵',
    color: 'amber',
    category: 'Speed Reading',
    tldr: 'Holding a quiet background melody occupies your inner voice so your eyes can read whole phrases 2× faster.',
    step1Trigger:
      'While reading fast prose, hold a steady mental tone or simple instrumental hum while sweeping eyes across 3–5 word chunks.',
    crewSteps: [
      'Most readers silently whisper every single word inside their throat—which traps reading speed at talking speed (~200 WPM).',
      'Trying to “just stop talking in your head” usually fails because the voice box sits idle waiting for words.',
      'Giving your inner voice a gentle, steady background note keeps it happily busy.',
      'With the mouth narrator occupied, your eyes send 4-word phrase snapshots straight to visual understanding at 400+ WPM.',
    ],
    neuroSteps: [
      'Subvocalization bottlenecks reading speed via slow motor/phonological rehearsal in Broca’s area and superior temporal gyrus.',
      'Holding a steady non-verbal internal tone creates controlled articulatory suppression, occupying the phonological loop.',
      'Bypassing phonological recoding shifts text intake to the faster direct ventral visual-semantic lexical route.',
    ],
    intuitiveExample:
      'You don’t pronounce the letters S-T-O-P out loud when you see a red octagon sign—your eyes understand the meaning in a single flash.',
    step3Payoff:
      'Doubles reading speed while holding 80%+ comprehension.',
    trapAvoided:
      'Skimming too fast without comprehension—always verify with quick recall checks.',
  },
  'mental-incineration-closet': {
    id: 'mental-incineration-closet',
    title: 'Mental Incineration Closet (6-Step Cool-Down)',
    emoji: '🔥',
    color: 'amber',
    category: 'Heat Control',
    tldr: 'Gives loud panic or anger a physical iron furnace to burn inside so logical thinking comes back in 60 seconds.',
    step1Trigger:
      'Run anytime emotional heat sits at 6–7/10 before a tough drill, exam, hard talk, or Forge Tower climb.',
    crewSteps: [
      'Step 1–2 (Isolate & Load): Name the exact loudest feeling (“Ashamed”, “Furious”) and pack it into a real iron closet.',
      'Step 3–4 (Ignite & Burn): Light the furnace and watch the heavy emotion burn all the way down into weightless gray ash.',
      'Step 5 (Vent): Open the ceiling chimney and watch every bit of smoke clear out into fresh air.',
      'Step 6 (Reclaim): Feel your shoulders drop and breath steady—now The Boss owns the room again.',
    ],
    neuroSteps: [
      'Vague rumination feeds self-reinforcing amygdala-default-mode-network loops.',
      'Concrete affect labeling engages right ventrolateral PFC, initiating top-down limbic damping.',
      'Guided visuospatial objectification + slow exhale shifts autonomic balance from sympathetic fight/flight toward parasympathetic vagal tone.',
      'Heat drops ≤5/10 within 60–90 seconds, restoring dlPFC working memory bandwidth.',
    ],
    intuitiveExample:
      'Instead of letting muddy water swirl through your kitchen sink, you pull the drain plug, rinse the basin clean, and start cooking with fresh water.',
    step3Payoff:
      'Consistent calm composure within 90 seconds under real-world pressure.',
    trapAvoided:
      'Trying to suppress feelings by snapping “just calm down!”, which usually rebounds harder.',
  },
  'flame-seed': {
    id: 'flame-seed',
    title: 'Flame Seed (Mental Imagery Stabilizer)',
    emoji: '🕯️',
    color: 'amber',
    category: 'Attention Anchor',
    tldr: 'Holding 1–3 steady candle flames in your mind sharpens your visual projector so palace scenes stay vivid.',
    step1Trigger:
      'Run for 60 seconds as a quiet warm-up or anytime mental pictures feel dim, blurry, or jittery.',
    crewSteps: [
      'Mental pictures vanish quickly if your mind’s eye keeps drifting away every two seconds.',
      'Picture one bright, warm candle flame floating gently against dark velvet for 60 seconds.',
      'Whenever it flickers or drifts off-center, calmly guide it right back to center without strain.',
      'Steadying a simple flame warms up your mental screen so big 3D palace scenes render in HD.',
    ],
    neuroSteps: [
      'Endogenous visual imagery requires sustained top-down frontoparietal drive back down to early visual cortex (V1–V4).',
      'Holding a minimal single target removes semantic distraction and exposes micro-lapses in visual maintenance.',
      'Repeated 60s steady-hold reps strengthen top-down visual gain control and imagery vividness.',
    ],
    intuitiveExample:
      'Focusing a camera lens on one bright candle before trying to shoot a complex action movie.',
    step3Payoff:
      'Brighter, longer-lasting Memory Palace movies with zero fading.',
    trapAvoided:
      'Jumping straight into complex 15-spot palaces with a foggy, untrained visual buffer.',
  },
  'spirit-zone': {
    id: 'spirit-zone',
    title: 'Spirit Zone Bubble (Split-Channel Anchor)',
    emoji: '🫧',
    color: 'sky',
    category: 'Dual-Task Stability',
    tldr: 'Practicing a calm expanding breath bubble while counting teaches your nervous system to stay grounded while working.',
    step1Trigger:
      'Hold a gentle expanding/contracting calm bubble around you while steadily counting 1–100.',
    crewSteps: [
      'Usually when your brain does math or counts, your breath freezes and your chest gets tight.',
      'Spirit Zone trains a calm protective breathing bubble in the background while counting runs cleanly in front.',
      'Two separate lanes run peacefully side by side without crashing.',
      'Soon your body stays automatically relaxed even while solving hard problems fast.',
    ],
    neuroSteps: [
      'Coordinates cingulo-opercular tonic alertness/interoceptive stability in parallel with frontoparietal foreground counting.',
      'Prevents stress-induced breath holding and sympathetic creep during cognitive load.',
    ],
    intuitiveExample:
      'Cruising smoothly in a quiet cabin while the engine hums cleanly under the hood.',
    step3Payoff:
      'Calm steady voice and relaxed posture during hard work and high-pressure talks.',
    trapAvoided:
      'Holding your breath and tensing shoulders whenever a problem gets tough.',
  },
  'dual-modality': {
    id: 'dual-modality',
    title: 'Embodied vs Silent Modality',
    emoji: '🗣️',
    color: 'emerald',
    category: 'Training Mode',
    tldr: 'Train out loud with movement at home to wire fast, then switch to invisible Silent ninja mode anywhere in public.',
    step1Trigger:
      'Use Embodied when installing brand-new drills; toggle Silent when training on transit, at a desk, or in quiet spaces.',
    crewSteps: [
      'Embodied mode (voice, hand taps, pacing) recruits extra body sensors so new habits wire twice as fast.',
      'Silent mode removes physical motion and moves the exact same rhythm inside your mind.',
      'Practicing both means your brain never becomes dependent on talking out loud to think clearly.',
      'Result: zero missed sessions even in libraries, flights, or meetings.',
    ],
    neuroSteps: [
      'Embodied execution boosts sensorimotor and auditory reafference, accelerating early plasticity.',
      'Silent covert execution strips external motor scaffolding, forcing pure internal cortical-basal loop self-pacing.',
    ],
    intuitiveExample:
      'Training wheels help you learn balance quickly; riding without them lets you ride anywhere.',
    step3Payoff:
      '100% portable cognitive mastery you can run silently in any room on earth.',
    trapAvoided:
      'Skipping training days whenever you don’t have a private room to speak aloud.',
  },
  'brain-shower': {
    id: 'brain-shower',
    title: 'Sunday Brain Shower (H7.3 Full Rinse)',
    emoji: '🚿',
    color: 'rose',
    category: 'Full-Circuit Sweep',
    tldr: 'A single crisp sweep touching every trained brain circuit at once so zero pathways ever get rusty.',
    step1Trigger:
      'Run weekly for 35–45m in Phase 7, or compact into your 15–20m Daily Anchor in Phase 8+.',
    crewSteps: [
      'First, wake up Speed + Brakes (Turbo Counting + Reverse-Inhibition).',
      'Second, jog briskly through all 5 Palaces so every memory hallway stays swept clean.',
      'Third, fire a 26-second 4-Glyph decision rep plus 1 fresh Pattern check.',
      'In one compact rinse, all 8 Crew members stay warmed up and synced.',
    ],
    neuroSteps: [
      'Multi-network sequential activation touches myelinated speed tracts, rIFG inhibition, hippocampal place maps, and striatal Glyph triggers in one session.',
      'Brief regular co-activation sustains long-term myelin maintenance and prevents selective disuse decay.',
    ],
    intuitiveExample:
      'Running every faucet and flushing every pipe in a house once a week so nothing ever clogs or rusts.',
    step3Payoff:
      'Maintains ~99% multi-circuit peak fitness for decades in 15–20m/day.',
    trapAvoided:
      'Letting early Phase 1–3 skills fade away once you get busy in Year 3.',
  },
  saseb: {
    id: 'saseb',
    title: 'SASEB Image Filter (Size · Action · Senses · Emotion · Bizarre)',
    emoji: '🎬',
    color: 'violet',
    category: 'Memory Rule',
    tldr: 'Boring pictures evaporate in minutes; giant, moving, weird, sensory scenes stick effortlessly for years.',
    step1Trigger:
      'Check all 5 SASEB letters every time you attach an image to a Memory Palace spot.',
    crewSteps: [
      'Your brain throws away 99% of ordinary sights (“an apple on a table”) to save space.',
      'Size + Action + Senses: Make it a 10-foot exploding apple splashing freezing sticky juice onto the doorknob.',
      'Emotion + Bizarre: Make the doorknob scream and sneeze in outrage!',
      'Now your Palace Builder flags the scene as unforgettable breaking news and locks it down tight.',
    ],
    neuroSteps: [
      'High novelty, multi-sensory richness, and emotional charge trigger noradrenergic (locus coeruleus) and dopaminergic (VTA) salience signals.',
      'These neuromodulators tag the hippocampal CA3→CA1 synapse for priority protein synthesis and late-phase LTP consolidation.',
    ],
    intuitiveExample:
      'You forget what you ate for lunch last Tuesday—but if a giraffe had burst through the cafe ceiling and stolen your sandwich, you’d remember it forever.',
    step3Payoff:
      'Instant stickiness with far fewer dull flashcard reviews.',
    trapAvoided:
      'Static, tiny, silent images (“I’ll just picture a small book sitting there”) that fade within hours.',
  },
  'sub-zones': {
    id: 'sub-zones',
    title: 'Palace Sub-Zones (Top / Middle / Bottom)',
    emoji: '🪜',
    color: 'violet',
    category: 'Capacity Multiplier',
    tldr: 'Splitting one spot into 3 vertical shelves with a 24-hour gap triples storage without smearing memories together.',
    step1Trigger:
      'Wait 24 hours after anchoring a base spot, then stack additional items cleanly on Top, Middle, or Bottom.',
    crewSteps: [
      'Dumping 3 different scenes onto the exact same cushion all at once turns them into one blurry soup.',
      'Step 1: Let today’s main scene bake overnight during sleep so it sets like dry concrete.',
      'Step 2: Tomorrow, cleanly assign shelf heights (Top ledge, Middle surface, Bottom floor) to separate each item.',
      'Now 15 spots cleanly hold 45 distinct items with zero collision.',
    ],
    neuroSteps: [
      'Adding competing items to the same locus before sleep consolidation causes acute proactive interference inside CA3.',
      'A 24-hour sleep gap allows initial synaptic tagging and spindle stabilization first.',
      'Vertical spatial subdivisions (`Top / Middle / Bottom`) give Dentate Gyrus distinct coordinate vectors for crisp separation.',
    ],
    intuitiveExample:
      'Waiting for coat #1 of paint to dry before painting neat upper, middle, and lower stripes—no muddy color mixing.',
    step3Payoff:
      'Cleanly scales 50–75 palace spots up to 150–250+ razor-sharp items.',
    trapAvoided:
      'Cramming 5 items onto one spot in the same afternoon and watching all 5 blur together.',
  },
  recording: {
    id: 'recording',
    title: 'Recording (Verbatim Listening ≥90%)',
    emoji: '🎙️',
    color: 'sky',
    category: 'Core Skill',
    tldr: 'Upgrades fuzzy “I kinda got the gist” hearing into crisp word-for-word auditory playback.',
    step1Trigger:
      'Listen once to a dense short dispatch without taking notes, hold 5 seconds, then reconstruct verbatim.',
    crewSteps: [
      'Most people only catch the general vibe of what was said and accidentally guess or invent the exact numbers and dates.',
      'Recording forces The Spotlight to hold the raw sound tape in your mind’s ear without rewriting it early.',
      'Replaying it back word-for-word and grading every missed word trains pinpoint listening.',
      'Within weeks, names, numbers, and instructions replay cleanly in your head.',
    ],
    neuroSteps: [
      'Challenges the auditory-phonological loop between superior temporal gyrus and Broca’s/vlPFC rehearsal circuits.',
      'Suppressing premature gist-paraphrasing increases verbatim temporal sequence fidelity and catches high-value numbers/proper nouns.',
    ],
    intuitiveExample:
      'Like upgrading a muffled voicemail into a studio condenser mic—every exact digit and name lands clearly.',
    step3Payoff:
      'Fewer costly mistakes in meetings, instructions, names, and complex briefings.',
    trapAvoided:
      'Confidently misremembering what someone said because you guessed the gist.',
  },

  /* ------------------------------------------------------------------------ */
  /* THE 4 GLYPHS                                                             */
  /* ------------------------------------------------------------------------ */
  'glyph-SPARK': {
    id: 'glyph-SPARK',
    title: 'Glyph 1 · SPARK (State, 5 Needs & Options)',
    emoji: '⚡',
    color: 'amber',
    category: 'Phase 4 Glyph',
    tldr: 'Fires Steps 1–3 of the Decision Machine in 5 seconds: check heat, spotlight your true Need, and spark 5+ paths.',
    step1Trigger:
      'Fire SPARK first the moment any choice, dilemma, or conflict lands in front of you.',
    crewSteps: [
      'Flash 1 (Water Check): Sense your chest/belly heat—if >5/10, cool down before choosing.',
      'Flash 2 (5 Need Dots): Light up Safety, Connection, Growth, Freedom, Meaning—see which one truly hurts.',
      'Flash 3 (Green Rays): Shoot 3–5 real option rays outward so you never trap yourself in “only 1 choice.”',
    ],
    neuroSteps: [
      'Striatal cueing triggers rapid interoceptive check (insula), explicit value salience weighting (vmPFC), and divergent PFC option search in ~5–8s.',
      'Replaces 60 seconds of slow written prompts with a single compressed visual schema.',
    ],
    intuitiveExample:
      'Clicking one smartphone icon that automatically checks weather, battery, and opens 5 route options in one second.',
    step3Payoff:
      'Prevents panic-blind tunnel vision in under 8 seconds.',
    trapAvoided:
      'Jumping straight at the very first reactive option when stakes are high.',
  },
  'glyph-WEB': {
    id: 'glyph-WEB',
    title: 'Glyph 2 · WEB (Pros/Cons & 3 Time Horizons)',
    emoji: '🕸️',
    color: 'sky',
    category: 'Phase 4 Glyph',
    tldr: 'Expands a 2×2 pros/cons grid across 3 Months, 1 Year, and 3 Years in ~7 seconds.',
    step1Trigger:
      'Fire WEB right after SPARK to compare your top candidate paths across time.',
    crewSteps: [
      'Snap open a glowing 2×2 grid: quick upside vs hidden downside.',
      'Trace 3 bright threads forward: how does this choice feel in 3 Months, 1 Year, and 3 Years?',
      'Options that feel yummy tonight but rot in 1 Year turn bright red immediately.',
    ],
    neuroSteps: [
      'Recruits anterior PFC and hippocampal episodic future simulation across three compressed temporal anchors.',
      'Counters hyperbolic discounting—where the brain overvalues immediate comfort and underweights delayed costs.',
    ],
    intuitiveExample:
      'Looking at a chess move not just for the free pawn right now, but seeing whether it walks into checkmate 3 moves later.',
    step3Payoff:
      'Spots hidden long-term traps before you commit.',
    trapAvoided:
      'Choosing short-term relief that creates 1-year regret.',
  },
  'glyph-PRISM': {
    id: 'glyph-PRISM',
    title: 'Glyph 3 · PRISM (Filter & Pick 1 Winner)',
    emoji: '💎',
    color: 'violet',
    category: 'Phase 4 Glyph',
    tldr: 'Cuts away noisy maybes through a crystal prism so only ONE strongest beam exits.',
    step1Trigger:
      'Fire PRISM when 3–5 decent options compete and you need a decisive single choice.',
    crewSteps: [
      'Pour all competing options into one side of a clear crystal triangle.',
      'Weak, fear-driven, or off-mission paths bounce off the glass and vanish.',
      'Only the single laser beam aligned with your #1 Root Need shoots cleanly out the other side.',
    ],
    neuroSteps: [
      'Drives striatal winner-take-all lateral inhibition across competing action values in basal ganglia.',
      'Resolves multi-option ambiguity into high-confidence single-action selection without lingering rumination.',
    ],
    intuitiveExample:
      'Like using a coffee filter—grounds stay behind and only one clean cup pours through.',
    step3Payoff:
      'Clean conviction that ends endless second-guessing.',
    trapAvoided:
      'Staying stuck spinning between “Option A vs Option B” all week.',
  },
  'glyph-BLOOM': {
    id: 'glyph-BLOOM',
    title: 'Glyph 4 · BLOOM (6 Angles & Clock Lock)',
    emoji: '🌸',
    color: 'emerald',
    category: 'Phase 4 Glyph',
    tldr: 'Spins through all 6 thinking angles in 8 seconds and locks your first tiny step onto a real clock time.',
    step1Trigger:
      'Fire BLOOM last to audit your winning choice for blindspots and pin the exact start time.',
    crewSteps: [
      'Six flower petals flash open fast: Facts, Gut, Risk, Upside, Wild Backup, Final Control.',
      'If any petal screams “hidden trap!”, fix it right now.',
      'Drop one golden petal onto a real clock face (`Today 4:15 PM · send 1 text`) and do it inside 5 minutes.',
    ],
    neuroSteps: [
      'Rapidly runs multi-angle validation before binding an implementation intention (`when + where + exact first motor action`).',
      'Prospective memory cues shift action initiation from vague willpower to automatic clock-time triggering.',
    ],
    intuitiveExample:
      'An airplane pilot running a quick 6-point pre-flight sweep, then immediately pushing the throttle at the scheduled takeoff minute.',
    step3Payoff:
      'Decisions actually turn into real-world movement today—not “someday.”',
    trapAvoided:
      'Making a smart plan that quietly sits in a notebook and never starts.',
  },

  /* ------------------------------------------------------------------------ */
  /* PHASES 1–8 OVERVIEW                                                      */
  /* ------------------------------------------------------------------------ */
  'phase-1': {
    id: 'phase-1',
    title: 'Phase 1 · Engine Build (Months 1–6)',
    emoji: '⚡',
    color: 'sky',
    category: 'Training Phase',
    tldr: 'Upgrades raw brain speed, 7-digit RAM chunking, your first 15-spot Palace, and verbatim listening before fancy tactics.',
    step1Trigger:
      'Start your 15-spot starter Palace right on Day 1. Treat Speed Thinking (1–250) and 100-word Recording as optional fluency boosters alongside Learning Loops and Guided Decisions.',
    crewSteps: [
      'Step 1 (Turbo Speed): Pave bumpy mental dirt roads into fast highways so thoughts click fast.',
      'Step 2 (Chunking): Snap loose digits into solid Lego blocks so Mental Workspaces carries double the data.',
      'Step 3 (Bathroom Palace): Hang vivid SASEB scenes in 15 familiar room spots for instant recall.',
      'Step 4 (Recording): Train your ears to catch exact wording rather than sloppy guesses.',
    ],
    neuroSteps: [
      'Drives foundational axonal myelination across speech-numerical counting loops.',
      'Establishes parietal working-memory compression slots (3–4 chunking split).',
      'Installs reliable hippocampal place-cell encoding in a single familiar spatial locus.',
      'Strengthens auditory-phonological buffering while sleep and BDNF fuel structural growth.',
    ],
    intuitiveExample:
      'You upgrade a computer’s CPU, RAM, and SSD first—installing heavy video-editing apps comes AFTER the hardware is fast.',
    step3Payoff:
      'A noticeably faster, sharper mind that handles Phase 2–8 tools with ease.',
    trapAvoided:
      'Skipping fundamentals to play with advanced Phase 6 palaces that collapse without Phase 1 clarity.',
  },
  'phase-2': {
    id: 'phase-2',
    title: 'Phase 2 · Steering System (Months 7–12)',
    emoji: '⚖️',
    color: 'sky',
    category: 'Training Phase',
    tldr: 'Installs the calm 8-step Decision Machine and emotion-cooling labs on top of your fast Phase 1 engine.',
    step1Trigger:
      'Start guided written Forge Tower & 8-Step Chain decisions anytime once your calm ≤5/10 check passes; treat Dual N-Back and Bilateral Writing as optional focus boosters.',
    crewSteps: [
      'Fast cars without steering wheels crash fast—Phase 2 installs brakes and steering.',
      'First, Flame Seed and Mental Incineration Closet teach you how to cool emotional storms below 5/10.',
      'Second, you walk every big choice slowly through 8 deliberate checkpoints until each step feels natural.',
      'Month 12 acts as a pit-stop month locking everything rock solid before Year 2.',
    ],
    neuroSteps: [
      'Trains vmPFC→amygdala top-down inhibition to stabilize arousal before reasoning.',
      'Builds explicit dorsolateral PFC deliberative evaluation across needs, time horizons, and Six Hats perspectives.',
      'Accumulating 150+ deliberate reps lays the structural groundwork for Phase 4 striatal compression.',
    ],
    intuitiveExample:
      'Learning every step of a martial arts form slowly and cleanly before ever trying to throw it at full speed.',
    step3Payoff:
      'Steady, wise choices under pressure with far fewer emotional regrets.',
    trapAvoided:
      'Trying to memorize the 4 shortcut Glyphs before truly knowing the 8 full steps underneath them.',
  },
  'buffer-12': {
    id: 'buffer-12',
    title: 'Month 12 · Pit-Stop Consolidation Buffer',
    emoji: '🛡️',
    color: 'slate',
    category: 'Training Phase',
    tldr: 'An optional 4-week consolidation check-in to polish your speed, decision, and palace habits at your own pace.',
    step1Trigger:
      'Month 12 (or anytime you want a calm tune-up—never a hard lock on Phase 3 Learning Loops).',
    crewSteps: [
      'Zero brand-new drills get added during this check-in—your only job is polishing habits you already use.',
      'Weak spots (like a flickering palace item or 100-wall stumble) get calm extra care.',
      'Your brain builders catch up on finishing half-built myelin roads.',
      'Use Phase 3 Learning Loops whenever you like alongside this optional tune-up.',
    ],
    neuroSteps: [
      'Eliminates novel-task interference while slow oligodendrocyte maturation and neocortical replay finish Year 1 stabilization.',
      'Recovers allostatic reserve and locks Phase 1–2 skills securely into basal ganglia automation.',
    ],
    intuitiveExample:
      'A race car pitting mid-race for fresh tires and tight bolts so it finishes the final 40 laps faster.',
    step3Payoff:
      'Smooth, confident launch into Year 2 Study Systems.',
    trapAvoided:
      'Piling heavy study drills onto tired Year 1 wiring.',
  },
  'phase-3': {
    id: 'phase-3',
    title: 'Phase 3 · High-Speed Study Engine (Months 13–18)',
    emoji: '📚',
    color: 'emerald',
    category: 'Training Phase',
    tldr: 'Replaces slow passive reading with Active Recall quizzes, <3-minute Feynman teaching, 2D maps, and phrase reading.',
    step1Trigger:
      'Months 13–18: Point your upgraded mental hardware at real books, school, code, or career skills.',
    crewSteps: [
      'Step 1 (Active Recall): Close the book and quiz yourself—struggling to remember is what actually builds memory.',
      'Step 2 (Feynman Loop): Teach it out loud simply in <3m to spot and fix fuzzy gaps instantly.',
      'Step 3 (Knowledge Maps): Draw big ideas in 2D space so connections jump off the page.',
      'Step 4 (Speed Reading + Tone): Silence inner throat speech to read phrases 2× faster at ≥80% recall.',
    ],
    neuroSteps: [
      'Exploits retrieval-practice testing effects to multiply synaptic consolidation over passive rereading.',
      'Pairs spatial entorhinal mapping (2D Knowledge Maps) with causal semantic verification (Feynman).',
      'Uses Inner Symphony articulatory suppression to shift reading onto rapid visuo-semantic lexical pathways.',
    ],
    intuitiveExample:
      'Instead of watching someone else lift weights (rereading), you actually pick up the bar (active recall + teaching) and double your strength in half the hours.',
    step3Payoff:
      'Learn complex topics dramatically faster and actually remember them months later.',
    trapAvoided:
      'Endless highlighting and passive rereading that evaporates right after the test.',
  },
  'phase-4': {
    id: 'phase-4',
    title: 'Phase 4 · 4-Glyph Reflexes (Months 19–22)',
    emoji: '🧩',
    color: 'emerald',
    category: 'Training Phase',
    tldr: 'Compresses your slow 2.5-minute 8-step checklist into 4 instant visual symbols firing in under 30 seconds.',
    step1Trigger:
      'Months 19–22: Only enter after logging ~150 deliberate Phase 2 chains.',
    crewSteps: [
      'At first you had to check 8 separate steps like typing a long computer command line.',
      'In Phase 4, you bundle those 8 steps into 4 big instant icons: ⚡ SPARK → 🕸️ WEB → 💎 PRISM → 🌸 BLOOM.',
      'You drill them in Slow-Mo first, then speed up until all 4 fire smoothly in 20–30 seconds.',
      'Now smart, calm analysis fits inside live conversations and fast meetings.',
    ],
    neuroSteps: [
      'Converts sequential prefrontal deliberation into rapid striatal basal ganglia cue-response chunks.',
      'Visual glyph icons serve as multimodal compression pointers evoking full evaluative sub-routines automatically.',
    ],
    intuitiveExample:
      'Keyboard shortcuts (`Ctrl+C`, `Ctrl+V`) instead of opening 4 nested menus every time you want to copy something.',
    step3Payoff:
      'Live wise decisions in 26 seconds without freezing or rushing.',
    trapAvoided:
      'Knowing smart principles on Sunday night while still reacting impulsively on Monday morning.',
  },
  'phase-5': {
    id: 'phase-5',
    title: 'Phase 5 · Stress-Proofing & Pressure Armor (Months 23–26)',
    emoji: '🔥',
    color: 'amber',
    category: 'Training Phase',
    tldr: 'Trains every mental skill inside motion, countdown stress, and distractions so real life cannot rattle your logic.',
    step1Trigger:
      'Months 23–26: Add brisk walking, countdown clocks, and competing sound streams onto active math and recall.',
    crewSteps: [
      'Anyone can look calm sitting on a quiet couch—skills break when heart rate jumps and three people talk at once.',
      'Phase 5 deliberately adds movement (walking backward-7s), time pressure, and live noise while your brain works.',
      'Each session teaches The Timing Wizard and The Boss to stay cool side-by-side.',
      'Soon, chaos outside no longer scrambles clarity inside.',
    ],
    neuroSteps: [
      'Stress-inoculation dual-tasking stabilizes frontoparietal executive control during elevated catecholamine arousal.',
      'Trains cerebellar motor execution alongside dlPFC working memory manipulation without cross-channel collapse.',
    ],
    intuitiveExample:
      'Firefighters practicing hose drills in thick smoke with alarms ringing—so on a real fire, their hands move smoothly without panic.',
    step3Payoff:
      'Rock-steady focus during exams, tough negotiations, and emergencies.',
    trapAvoided:
      'Building “couch-only” brain skills that evaporate the moment stakes rise.',
  },
  'phase-6': {
    id: 'phase-6',
    title: 'Phase 6 · 5-Palace Architecture (Months 27–34)',
    emoji: '🏰',
    color: 'amber',
    category: 'Training Phase',
    tldr: 'Scales from 1 starter room into 5 distinct Memory Palaces plus outdoor walking routes holding 150–250+ items.',
    step1Trigger:
      'Months 27–34: Build Palaces 2–5, connect transit corridors, and add Sub-Zones after 24h sleeps.',
    crewSteps: [
      'Putting every topic inside one bathroom eventually crowds the walls.',
      'You recruit 5 distinct houses/routes (Home, School/Office, Park Walk, Study Hall, Pattern Citadel)—one domain per building.',
      'Walking mental hallways between doors chains whole books together seamlessly.',
      'Top/Middle/Bottom Sub-Zones triple storage without letting old and new memories smear.',
    ],
    neuroSteps: [
      'Segregating knowledge domains into separate spatial buildings prevents hippocampal proactive interference.',
      'Outdoor Landscape Memory exploits entorhinal grid-cell path integration for near-effortless sequence retrieval.',
    ],
    intuitiveExample:
      'Moving from a messy 1-room studio into a tidy 5-building university campus where Math, People, Projects, and Playbooks each have their own spotless building.',
    step3Payoff:
      'Hold entire curricula, playbooks, and presentations cleanly at 90%+ recall.',
    trapAvoided:
      'Overcrowding Palace 1 until scenes overlap and vanish.',
  },
  'phase-7': {
    id: 'phase-7',
    title: 'Phase 7 · Pattern Library & Brain Showers (Months 35–38)',
    emoji: '🚿',
    color: 'rose',
    category: 'Training Phase',
    tldr: 'Anchors 850+ life and strategic patterns inside Palace 5 so you spot traps weeks early and flush circuits weekly.',
    step1Trigger:
      'Months 35–38: Catalog recurring causal patterns + If-Then countermeasures and run Sunday Brain Showers.',
    crewSteps: [
      'Life repeats the same traps, negotiation tricks, and personal blindspots over and over with new paint.',
      'Capturing each pattern in Palace 5 + pairing it with a clear If-Then counter-move creates instant street-smart wisdom.',
      'Weekly Blindspot Audits catch hidden errors before they repeat.',
      'Sunday Brain Showers rinse all 8 brain circuits in one 40-minute sweep.',
    ],
    neuroSteps: [
      'Links hippocampal structural pattern schemas directly to pre-compiled basal ganglia If-Then countermeasure scripts.',
      'Whole-COS weekly co-activation strengthens cross-network integration across memory, executive control, and foresight.',
    ],
    intuitiveExample:
      'A chess master recognizing a classic trap setup in 1 glance instead of falling into it for the 5th time.',
    step3Payoff:
      'Quiet foresight—dodging drama, bad deals, and repeat mistakes effortlessly.',
    trapAvoided:
      'Learning the exact same painful life lesson three times because it was never named and indexed.',
  },
  'phase-8': {
    id: 'phase-8',
    title: 'Phase 8 · Lifelong Flow Forever (Months 39–42+)',
    emoji: '🌊',
    color: 'rose',
    category: 'Training Phase',
    tldr: 'Maintains ~99% automatic peak brain sharpness permanently with one brisk 15–20 minute daily anchor.',
    step1Trigger:
      'Month 39 onward: Transition cleanly from heavy building into joyful lifelong maintenance.',
    crewSteps: [
      'You already paved the highways, built all 5 Palaces, and automated the 4 Glyphs.',
      'Keeping a finished skyscraper clean takes 15 minutes a day—not 2 hours of heavy construction.',
      'Each morning’s compact Anchor runs a tiny speed burst, 1 palace sweep, 1 glyph rep, and 1 fresh curiosity.',
      'Your brain stays crisp, fast, calm, and adaptable for decades.',
    ],
    neuroSteps: [
      'Brief daily multi-circuit sweeps sustain myelin sheath thickness, BDNF expression, and synaptic density against age- or stress-related decline.',
      'Preserves lifelong neuroplastic reserve and seamless prefrontal-basal-hippocampal synchrony.',
    ],
    intuitiveExample:
      'Brushing your teeth for 3 minutes daily to keep healthy teeth forever—tiny maintenance protects massive value.',
    step3Payoff:
      'Permanent speed, memory, calm, and clarity woven naturally into daily life.',
    trapAvoided:
      'Quitting cold turkey after Month 42 and letting world-class circuits slowly detrain.',
  },
};
