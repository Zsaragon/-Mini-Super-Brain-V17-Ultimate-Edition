import type { DeepDiveEntry } from './deepDiveCoreData';

export const LAB_AND_FORGE_DEEP_DIVE_ENTRIES: Record<string, DeepDiveEntry> = {
  /* ------------------------------------------------------------------------ */
  /* ALL 24 INTERACTIVE DRILLS & MASTERY LABS                                 */
  /* ------------------------------------------------------------------------ */
  'drill-speed': {
    id: 'drill-speed',
    title: 'Turbo Speed Thinking (1–250)',
    emoji: '⚡',
    color: 'sky',
    category: 'Core Drill',
    tldr: 'Sprinting clean numbers 1–250 pushes brain wiring to insulate faster so every mental task speeds up.',
    step1Trigger:
      'Run crisp 1–250 bursts at your fastest clean pace without mumbling or skipping past the 100-wall.',
    crewSteps: [
      'Step 1: Rapid counting forces your speech, number, and timing crew to pass signals back-to-back with zero gaps.',
      'Step 2: Around number 100 (“the 100-wall”), people usually stumble because 2-digit rhythm switches to 3-digit rhythm.',
      'Step 3: Pushing cleanly through that stumble signals myelin builders to wrap those sluggish road junctions in thick insulation.',
      'Step 4: Faster clock speed spills over into reading, mental math, and snap recall.',
    ],
    neuroSteps: [
      'High-frequency counting drives maximal firing bursts across left inferior frontal (speech motor), parietal (number line), and cerebellar timing loops.',
      'Sustained frequency recruits oligodendrocytes to thicken myelin sheaths along high-traffic white-matter tracts.',
      'Clearing the 100-wall automates three-syllable articulatory transitions inside basal ganglia loops.',
    ],
    intuitiveExample:
      'Like upgrading a computer’s CPU clock speed from 2.0 GHz to 4.5 GHz—every single app on the machine suddenly opens snappier.',
    step3Payoff:
      'Hits ~40s speed targets and clears daily mental sluggishness.',
    trapAvoided:
      'Slurring words together just to beat the stopwatch—clean pronunciation is what forces real myelin precision.',
  },
  'drill-chunking': {
    id: 'drill-chunking',
    title: 'Number Chunking (7–12 Digits)',
    emoji: '🧱',
    color: 'sky',
    category: 'Core Drill',
    tldr: 'Snaps 7–12 loose digits into 2–3 rhythmic blocks so a 4-slot brain desk carries 3× more numbers.',
    step1Trigger:
      'Flash a 7- or 12-digit string briefly, group it aloud or silently (`3–4` or `4–4–4`), then type back blind.',
    crewSteps: [
      'Step 1: Unchunked digits act like 7 loose marbles rolling around Mental Workspaces—you drop half of them.',
      'Step 2: Adding a rhythmic pause (`482 · 9105`) welds 3–4 digits into 1 solid Lego brick.',
      'Step 3: Now your 4-slot desk only has to hold 2 or 3 Lego bricks instead of 12 marbles.',
      'Step 4: Soon your eyes automatically snap any confirmation code or phone number into chunks on sight.',
    ],
    neuroSteps: [
      'Exploits human working memory’s ~4-slot limit by binding isolated digits into single compressed pointers in parietal cortex.',
      'Temporal prosody separates chunk boundaries cleanly, reducing intra-list interference inside dlPFC.',
    ],
    intuitiveExample:
      'Why everyone remembers `800-555-0199` easily, yet instantly forgets `8005550199` written as one flat blob.',
    step3Payoff:
      'Hold 7–12 digit numbers, prices, and codes accurately in one glance.',
    trapAvoided:
      'Trying to repeat single digits frantically one by one (`4, 8, 2, 9...`) until the start falls out.',
  },
  'drill-recording': {
    id: 'drill-recording',
    title: 'Verbatim Recording (90%+ Exact)',
    emoji: '🎙️',
    color: 'sky',
    category: 'Core Drill',
    tldr: 'Trains your ears to hold exact words, names, and figures intact instead of guessing a fuzzy summary.',
    step1Trigger:
      'Listen once to the dispatch without scribbling, pause briefly, then type back the exact wording.',
    crewSteps: [
      'Step 1: Normally, listeners half-hear a sentence and instantly rewrite it into sloppy shorthand.',
      'Step 2: Rewriting early throws away exact numbers, dates, and names.',
      'Step 3: Recording keeps the raw audio tape spinning cleanly in your inner ear while blocking distractions.',
      'Step 4: Checking red/green diff highlights teaches The Spotlight to catch every single exact detail next round.',
    ],
    neuroSteps: [
      'Strengthens echoic-to-phonological loop persistence across superior temporal gyrus and ventrolateral PFC.',
      'Immediate word-by-word error feedback sharpens attention toward high-entropy tokens (numbers, names, modifiers).',
    ],
    intuitiveExample:
      'Like pausing a live radio announcement and replaying the exact voice clip inside your head before writing it down.',
    step3Payoff:
      '90%+ exact capture of instructions, names, and numbers the first time anyone speaks.',
    trapAvoided:
      'Confidently recalling the wrong time or number because your brain filled in blanks from memory.',
  },
  'drill-viz': {
    id: 'drill-viz',
    title: 'Flame Seed · Spirit Zone · Closet Clear',
    emoji: '🕯️',
    color: 'amber',
    category: 'Imagery & Calm Lab',
    tldr: 'Three visual drills that sharpen your mind’s eye, train split-channel calm, and dump emotional heat fast.',
    step1Trigger:
      'Use Flame Seed to sharpen focus, Spirit Zone to keep calm breathing while counting, or Closet to burn off stress.',
    crewSteps: [
      'Flame Seed clears camera blur in your mind’s eye so palace images render bright and solid.',
      'Spirit Zone trains two lanes at once: steady belly breathing inside a calm bubble while counting foreground numbers.',
      'Incineration Closet gives angry or anxious feelings a concrete iron stove to burn to ash in 60s.',
      'Together they guarantee your mental screen is sharp and calm before heavy thinking.',
    ],
    neuroSteps: [
      'Trains frontoparietal endogenous visual gain (V1–V4), cingulo-opercular autonomic steadiness, and vmPFC→amygdala down-regulation.',
      'Prepares substrate stability before spatial memory encoding or decision climbs.',
    ],
    intuitiveExample:
      'Cleaning the windshield, tuning the engine idle, and clearing fog before pulling onto a highway.',
    step3Payoff:
      'Vivid mental imagery and composure on demand.',
    trapAvoided:
      'Trying to memorize palaces or make big calls while stressed and mentally foggy.',
  },
  'drill-wrap': {
    id: 'drill-wrap',
    title: 'H1.1–1.5 WRAP & Story Recall',
    emoji: '📝',
    color: 'emerald',
    category: 'H1 Memory Lab',
    tldr: 'Locks facts through Write → Repeat → Articulate → Picture plus spaced delays so memories survive weeks.',
    step1Trigger:
      'Encode 12 words or a detailed dispatch using all 4 WRAP steps, wait through delay, then test blind recall.',
    crewSteps: [
      'Step 1: Writing + Saying activates hand and ear channels immediately.',
      'Step 2: Explaining + Picturing forces your Palace Builder to attach real meaning and wild visuals.',
      'Step 3: Waiting a few minutes before testing forces your brain to actually dig the file back up—NOT just read off temporary RAM.',
      'Step 4: Weaning off prompts proves the memory stands completely on its own.',
    ],
    neuroSteps: [
      'Multimodal dual-coding builds parallel motor, phonological, semantic, and hippocampal spatial traces.',
      'Delayed free recall forces active CA3→CA1 pattern completion rather than short-term sensory buffer echo.',
    ],
    intuitiveExample:
      'Instead of taping a poster with one weak strip of masking tape, you bolt all four corners into concrete.',
    step3Payoff:
      '≥9/12 delayed free recall and 80%+ verbatim story detail.',
    trapAvoided:
      'Testing yourself 2 seconds after reading and assuming you “learned it” because short-term memory echoed it back.',
  },
  'drill-cards': {
    id: 'drill-cards',
    title: 'H1.6 Card Exposure Flash',
    emoji: '🃏',
    color: 'emerald',
    category: 'H1 Speed Memory',
    tldr: 'Forces instant visual snapshot encoding under 1–3 second flashes where slow talking cannot keep up.',
    step1Trigger:
      'Flash 6–10 playing cards under strict timers, convert each instantly into a SASEB picture, then pick back.',
    crewSteps: [
      'Step 1: At 1.5 seconds per card, your slow inner voice simply runs out of time to mutter “King of Hearts, Queen of Spades…”',
      'Step 2: That time squeeze forces your brain to bypass words and snap pure instant visual movies straight onto spots.',
      'Step 3: Even 5 rounds dramatically accelerates how fast you turn raw sights into memorable scenes.',
    ],
    neuroSteps: [
      'Time pressure creates a deliberate bottleneck preventing verbal rehearsal, forcing direct ventral-stream to hippocampal visual binding.',
      'Accelerates rapid object-to-locus conversion speed.',
    ],
    intuitiveExample:
      'Switching from typing descriptions of a vacation photo to snapping a crisp instant camera shot.',
    step3Payoff:
      'Lightning-fast visual capture of slides, faces, and live demos.',
    trapAvoided:
      'Falling back into slow silent word repetition during rapid visual events.',
  },
  'drill-auditory': {
    id: 'drill-auditory',
    title: 'H2.1/6.3 Selective Auditory Stream',
    emoji: '🎧',
    color: 'amber',
    category: 'H2 Attention Lab',
    tldr: 'Builds internal noise-canceling headphones so The Spotlight locks onto one target signal inside noisy chatter.',
    step1Trigger:
      'Track only the target rule/channel cues while decoy voices or conflicting letters fire right alongside.',
    crewSteps: [
      'Step 1: Real life rarely offers library silence—phones buzz, coworkers talk, traffic hums.',
      'Step 2: Here, decoy cues intentionally try to pull The Spotlight off course.',
      'Step 3: Actively ignoring decoys while catching every target hit trains your thalamus gatekeeper to mute noise at the door.',
    ],
    neuroSteps: [
      'Strengthens thalamic reticular nucleus and dorsal attention network top-down auditory gating.',
      'Reduces attentional capture by competing irrelevant auditory distractors.',
    ],
    intuitiveExample:
      'Hearing your friend clearly across a crowded restaurant because your brain tunes out 40 other conversations.',
    step3Payoff:
      'Laser focus in noisy open offices, cafes, and busy meetings.',
    trapAvoided:
      'Losing your entire train of thought whenever someone drops a cup or talks nearby.',
  },
  'drill-trail': {
    id: 'drill-trail',
    title: 'H2.2 Alternating Trail-Making',
    emoji: '🔀',
    color: 'amber',
    category: 'H2 Switching Lab',
    tldr: 'Trains The Boss to jump cleanly back and forth between two active rule sets (`1 → A → 2 → B`) without freezing.',
    step1Trigger:
      'Tap alternating numbers and letters in strict ascending order as fast as possible with zero errors.',
    crewSteps: [
      'Step 1: Counting `1, 2, 3` is easy; reciting `A, B, C` is easy—mixing `1 → A → 2 → B` forces constant rule switching.',
      'Step 2: Every switch costs mental time (“switch cost”) unless trained.',
      'Step 3: Rapid alternation oils the gearbox inside The Boss so changing priorities never stalls your momentum.',
    ],
    neuroSteps: [
      'Exercises dorsolateral PFC task-set reconfiguration and anterior cingulate conflict resolution.',
      'Reduces cognitive switching latency between competing symbolic sequences.',
    ],
    intuitiveExample:
      'An emergency dispatcher smoothly toggling between a map screen and a radio log every 3 seconds without mixing up addresses.',
    step3Payoff:
      'Zero mental freeze when juggling interruptions and fast task switches.',
    trapAvoided:
      'Forgetting what you were doing every time you switch windows or answer a quick question.',
  },
  'drill-nback': {
    id: 'drill-nback',
    title: 'H2.2 Dual N-Back Updater',
    emoji: '🔁',
    color: 'amber',
    category: 'H2 Working Memory',
    tldr: 'Continuously overwrites old items with new ones across sight and sound at once—maximizing working-memory control.',
    step1Trigger:
      'Watch grid flashes and listen to letters simultaneously; tap match whenever current cue matches N steps ago.',
    crewSteps: [
      'Step 1: Unlike static lists, Dual N-Back acts like a moving conveyor belt—you must drop step N-3 and load step N every 2 seconds.',
      'Step 2: Tracking both visual position AND spoken sound stretches both sides of Mental Workspaces.',
      'Step 3: That continuous refresh keeps old distractions from jamming fresh reasoning.',
    ],
    neuroSteps: [
      'Heavily recruits bilateral dlPFC and posterior parietal working-memory updating gates.',
      'Improves resistance to proactive interference (old traces colliding with active variables).',
    ],
    intuitiveExample:
      'A short-order cook keeping 3 changing grill timers in their head while calling out new orders without mixing tickets.',
    step3Payoff:
      'Higher fluid problem-solving stamina for multi-variable work.',
    trapAvoided:
      'Letting an earlier mistake or old detail clutter your thinking on the current problem.',
  },
  'drill-focus': {
    id: 'drill-focus',
    title: 'H2.4 Distraction-Proof Focus Block',
    emoji: '⏱️',
    color: 'amber',
    category: 'H2 Endurance Lab',
    tldr: 'Catches and logs attention drift the second it happens so deep single-task focus stretches longer every week.',
    step1Trigger:
      'Start a timer on one single task and press “Caught Drift” whenever an urge to check notifications or daydream strikes.',
    crewSteps: [
      'Step 1: Mind-wandering wins because we drift for 10 minutes before even noticing we drifted.',
      'Step 2: Pressing “Caught Drift” immediately flags the slip and snaps The Spotlight right back onto the runway.',
      'Step 3: Every caught-and-returned rep acts like a bicep curl for sustained attention endurance.',
    ],
    neuroSteps: [
      'Trains anterior insula and dorsal anterior cingulate meta-awareness of Default Mode Network (DMN) intrusion.',
      'Accelerates rapid re-engagement of the Dorsal Attention Network without emotional self-criticism.',
    ],
    intuitiveExample:
      'Training a puppy to stay on its mat: calmly guiding it back 15 times teaches steadiness far faster than yelling.',
    step3Payoff:
      'Long stretches of uninterrupted deep work without phone-checking reflexes.',
    trapAvoided:
      'Fragmenting a 30-minute task across 18 tabs and finishing exhausted with nothing shipped.',
  },
  'drill-wm': {
    id: 'drill-wm',
    title: 'H3.1–3.3 Chains & Digit Span',
    emoji: '🔢',
    color: 'amber',
    category: 'H3 Workspace Lab',
    tldr: 'Expands how many active numbers you can hold, flip backward, and calculate strictly inside your head.',
    step1Trigger:
      'Reconstruct forward/backward digit spans or run chained arithmetic operations without scratch paper.',
    crewSteps: [
      'Step 1: Forward span tests basic storage capacity; backward span forces you to hold AND rearrange items mid-air.',
      'Step 2: Chained math (`+14 → ×2 → -9`) forces The Boss to update live totals while remembering the next rule.',
      'Step 3: Expanding this active workbench makes tough logic and mental math feel effortless.',
    ],
    neuroSteps: [
      'Differentiates passive phonological maintenance (forward span) from active dlPFC manipulation (backward span & arithmetic chains).',
      'Strengthens persistent Layer III pyramidal recurrent firing across frontoparietal loops.',
    ],
    intuitiveExample:
      'Upgrading from a cramped 12-inch cutting board to a spacious chef’s prep table where nothing slides onto the floor.',
    step3Payoff:
      'Do multi-step math, estimates, and logic cleanly in your head.',
    trapAvoided:
      'Losing track halfway through a sentence or simple calculation.',
  },
  'drill-study': {
    id: 'drill-study',
    title: 'H3.1–3.2 Recall & Feynman Lab',
    emoji: '🎓',
    color: 'emerald',
    category: 'H3 Study Engine',
    tldr: 'Combines blind quiz recall with a 3-minute plain-English teaching timer to turn passive notes into real mastery.',
    step1Trigger:
      'Recall key concepts from blank memory, score hits, then explain the mechanism cleanly in under 3 minutes.',
    crewSteps: [
      'Step 1: Pulling answers out of blind memory strengthens the retrieval road far more than staring at highlighted pages.',
      'Step 2: Switching into <3m Feynman mode exposes any spot where you relied on memorized jargon.',
      'Step 3: Fixing just those exact gaps builds crystal-clear mastery in half the total study hours.',
    ],
    neuroSteps: [
      'Leverages testing-effect retrieval consolidation paired with generative semantic schema verification.',
      'Pinpoints missing causal bridges for immediate targeted reconsolidation.',
    ],
    intuitiveExample:
      'Learning to swim by getting in the pool (active recall + teaching) instead of reading 3 books about swimming strokes.',
    step3Payoff:
      'Retain studied material deeply and explain complex ideas clearly under questioning.',
    trapAvoided:
      'Spending 4 hours “studying” only to go completely blank on exam or demo day.',
  },
  'drill-speedread': {
    id: 'drill-speedread',
    title: 'H3.4 Speed Read + Inner Symphony',
    emoji: '📖',
    color: 'amber',
    category: 'H3 Reading Lab',
    tldr: 'Pairs phrase-chunk pacing with a quiet background tone so eyes stop crawling word-by-word.',
    step1Trigger:
      'Enable the Inner Symphony tone cue, track flashing 3–5 word phrase blocks, then pass comprehension checks.',
    crewSteps: [
      'Step 1: Normally your eyes pause on every single word while your inner throat speaks ~200 words/min.',
      'Step 2: Holding a soft background tone keeps your inner mouth busy so it stops pronouncing every word.',
      'Step 3: Phrase pacing trains your eyes to grab 4-word meaning snapshots cleanly at 400+ WPM.',
      'Step 4: Mandatory comprehension checks guarantee you actually understood ≥80% instead of blindly skimming.',
    ],
    neuroSteps: [
      'Articulatory suppression frees reading speed from motor-phonological bottlenecks.',
      'Wider perceptual span grabs multi-word syntactic chunks directly into ventral semantic networks.',
    ],
    intuitiveExample:
      'Reading a street sign (`NO LEFT TURN`) as one single idea instead of sounding out `N-O... L-E-F-T... T-U-R-N`.',
    step3Payoff:
      'Double reading throughput on books, specs, and briefings while keeping strong comprehension.',
    trapAvoided:
      'Fake “speed reading” where eyes race down the page while zero meaning registers.',
  },
  'drill-reverse': {
    id: 'drill-reverse',
    title: 'H3.4 Reverse-Inhibition Drill',
    emoji: '🔄',
    color: 'amber',
    category: 'Inhibition Warm-Up',
    tldr: 'Forces deliberate opposite answers to train your mental brake pedal before impulsive mistakes happen.',
    step1Trigger:
      'Respond strictly according to the inverted rule—never the flashy automatic trap—under tight beat pacing.',
    crewSteps: [
      'Step 1: Automatic habits want to fire instantly on sight (like reading the printed word instead of its ink color).',
      'Step 2: Reverse-Inhibition forces The Boss to slam the brakes on that knee-jerk reflex and choose the deliberate rule.',
      'Step 3: Practicing that pause-and-override builds rock-solid self-control.',
    ],
    neuroSteps: [
      'Activates right inferior frontal gyrus (rIFG) and subthalamic / basal ganglia D2 No-Go suppression pathways.',
      'Strengthens top-down override over prepotent habit responses.',
    ],
    intuitiveExample:
      'Playing Simon Says at high speed—training your hand NOT to flinch unless the exact real rule allows it.',
    step3Payoff:
      'Fewer snap mistakes, blurted regrets, and premature clicks.',
    trapAvoided:
      'Reacting automatically to surface bait before checking context.',
  },
  'drill-corsi': {
    id: 'drill-corsi',
    title: 'H4.1 Corsi Spatial Grid',
    emoji: '🟦',
    color: 'violet',
    category: 'H4 Spatial Lab',
    tldr: 'Replays flashing spatial tile paths forward or backward to enlarge your visual-spatial sketchpad.',
    step1Trigger:
      'Watch tiles light in sequence, wait for lights out, then tap the exact spatial path (or reverse order).',
    crewSteps: [
      'Step 1: No words or labels—strictly pure 2D visual location and movement sequence.',
      'Step 2: Holding 5–7 lit tiles in your mind’s eye exercises Mental Workspaces’ geometric blueprint camera.',
      'Step 3: Stronger spatial blueprints make Memory Palaces, diagrams, and maps noticeably crisper.',
    ],
    neuroSteps: [
      'Directly loads right-hemisphere posterior parietal and dorsal premotor visuospatial working memory.',
      'Reverse-order Corsi adds prefrontal spatial transformation onto pure maintenance.',
    ],
    intuitiveExample:
      'Remembering the exact path a laser pointer tapped across 7 ceiling tiles after the room goes dark.',
    step3Payoff:
      'Clearer palace rooms, faster diagram recall, and stronger spatial intuition.',
    trapAvoided:
      'Trying to cheat visual memory by converting tiles into verbal numbers (`top-left, 2, 5...`).',
  },
  'drill-visualdiff': {
    id: 'drill-visualdiff',
    title: 'H2.3/4.3 Spot-Difference & Desk Sweep',
    emoji: '🔍',
    color: 'violet',
    category: 'H4 Observation Lab',
    tldr: 'Replaces random eye wandering with fast grid radar sweeps so subtle visual shifts jump out instantly.',
    step1Trigger:
      'Catch shuffled symbols or recall exact object positions on a desk after a brief 3-second glimpse.',
    crewSteps: [
      'Step 1: Untrained eyes bounce randomly around a scene and miss obvious changes right in the corner.',
      'Step 2: Training quadrant-by-quadrant sweeps turns your vision into organized radar.',
      'Step 3: Remembering where items sat on a desk after 3 seconds locks instant visual snapshots.',
    ],
    neuroSteps: [
      'Refines frontal eye field (FEF) saccadic scan patterns and visual working-memory change detection.',
    ],
    intuitiveExample:
      'Walking into a room for 3 seconds and noticing instantly that a picture frame tilted and a notebook moved.',
    step3Payoff:
      'Spot subtle UI bugs, spreadsheet typos, and body-language shifts effortlessly.',
    trapAvoided:
      'Staring straight at an error for 60 seconds without seeing it.',
  },
  'drill-drawscribe': {
    id: 'drill-drawscribe',
    title: 'H4.2/4.4 Mirror Draw & Inner Scribe',
    emoji: '✏️',
    color: 'violet',
    category: 'H4 Bilateral Lab',
    tldr: 'Couples bilateral hand coordination with stroke-by-stroke chalkboard writing for crisp labels inside palaces.',
    step1Trigger:
      'Trace mirrored paths smoothly or practice stroke-by-stroke mental chalkboard writing onto palace objects.',
    crewSteps: [
      'Step 1: Mirror drawing teaches both sides of your brain to cooperate across the Left-Right Bridge instead of fighting.',
      'Step 2: Inner Scribe slows down just enough to feel bright chalk trace every letter onto a palace surface.',
      'Step 3: Words + pictures fuse together permanently.',
    ],
    neuroSteps: [
      'Strengthens callosal sensorimotor gating and couples motor imagery with fusiform Visual Word Form Area anchoring.',
    ],
    intuitiveExample:
      'Writing your phone number on a foggy shower mirror with your finger—feeling every stroke makes it way easier to picture.',
    step3Payoff:
      'Never forget exact names, formulas, or labels anchored in a palace.',
    trapAvoided:
      'Having vivid weird pictures in your palace but forgetting what exact word they represent.',
  },
  'drill-hanoi': {
    id: 'drill-hanoi',
    title: 'H5.1 Tower of Hanoi Planning',
    emoji: '🗼',
    color: 'rose',
    category: 'H5 Strategy Lab',
    tldr: 'Trains deep recursive look-ahead—forcing you to clear blockers 4–6 moves ahead before touching disk one.',
    step1Trigger:
      'Transfer all stacked disks cleanly in minimal `2^n - 1` moves without ever placing a larger disk onto a smaller one.',
    crewSteps: [
      'Step 1: Moving disks blindly by trial-and-error puts you straight into dead ends.',
      'Step 2: To move Disk 4, you first realize “I must stack Disks 1–3 onto the helper peg first!”',
      'Step 3: That habit of working backward from goal → sub-goal → first move trains master strategic planning.',
    ],
    neuroSteps: [
      'Recruits anterior and dorsolateral PFC goal-subgoal hierarchy trees and inhibitory suppression of greedy dead-end moves.',
    ],
    intuitiveExample:
      'Clearing the kitchen counter BEFORE pulling out a giant baking tray instead of holding a hot pan with nowhere to set it.',
    step3Payoff:
      'Cleaner project planning and far fewer frustrating rework loops.',
    trapAvoided:
      'Diving into step 1 blindly without spotting what blockers must move first.',
  },
  'drill-schedule': {
    id: 'drill-schedule',
    title: 'H5.3/5.5 Schedule Triage & Sequencing',
    emoji: '📅',
    color: 'rose',
    category: 'H5 Executive Lab',
    tldr: 'Teaches rapid sorting of deadlines, dependencies, and buffers so chaotic days snap into clean order.',
    step1Trigger:
      'Untangle overlapping appointments, strict prerequisites, and travel buffers under a countdown clock.',
    crewSteps: [
      'Step 1: When 6 urgent requests hit at once, panic tries to work on whoever yelled loudest.',
      'Step 2: Schedule triage checks hard deadlines, prerequisite order (“can’t do B before A”), and realistic buffers.',
      'Step 3: Sorting on a ticking clock makes calm prioritization automatic at work.',
    ],
    neuroSteps: [
      'Trains PFC constraint-satisfaction sorting, prospective time estimation, and stress-resilient triage.',
    ],
    intuitiveExample:
      'An ER triage nurse calmly sorting patients by real urgency in 20 seconds instead of treating minor scrapes first.',
    step3Payoff:
      'Zero missed deadlines and calm control on slammed days.',
    trapAvoided:
      'Starting small easy busywork while a high-dependency bottleneck expires.',
  },
  'drill-dualtask': {
    id: 'drill-dualtask',
    title: 'H5.2/5.4/6.2 Dual-Task Pressure Drill',
    emoji: '🚶',
    color: 'rose',
    category: 'H5/H6 Load Lab',
    tldr: 'Pairs rhythmic walking/tapping with backward-7s subtraction and live cues so stress stops scrambling thought.',
    step1Trigger:
      'Keep physical cadence steady while subtracting backward by 7s and catching live incoming audio/visual cues.',
    crewSteps: [
      'Step 1: Walking steadily belongs to The Timing Wizard; subtracting by 7s belongs to The Boss.',
      'Step 2: Normally, hard math makes people freeze mid-step like a statue.',
      'Step 3: Practicing both simultaneously separates their lanes so your body stays smooth while your brain computes live.',
    ],
    neuroSteps: [
      'De-conflicts cerebellar locomotor rhythms from dlPFC working-memory arithmetic under elevated arousal.',
    ],
    intuitiveExample:
      'Walking briskly beside a client while answering tricky budget math cleanly without stopping mid-sidewalk.',
    step3Payoff:
      'Composed, sharp reasoning during live presentations, movement, and stress.',
    trapAvoided:
      'Freezing up mentally whenever you have to move, speak, and think at once.',
  },
  'drill-sudoku': {
    id: 'drill-sudoku',
    title: 'H7.2 Timed Constraint Sudoku',
    emoji: '🧩',
    color: 'sky',
    category: 'H7 Logic Lab',
    tldr: 'Sharpens pure deductive elimination across multiple overlapping constraints under a light clock.',
    step1Trigger:
      'Fill constrained cells strictly by logical proof—scanning row, column, and box intersections without guessing.',
    crewSteps: [
      'Step 1: Every blank cell sits under 3 simultaneous rules (its row, its column, and its box).',
      'Step 2: Eliminating impossible candidates teaches fast clean deductive logic.',
      'Step 3: Doing a brisk 5-minute grid keeps analytical razor edges crisp in Phase 7–8.',
    ],
    neuroSteps: [
      'Engages frontoparietal relational integration and hypothesis-elimination without relying on verbal memory.',
    ],
    intuitiveExample:
      'A detective eliminating suspects by checking three overlapping alibis until only one answer fits.',
    step3Payoff:
      'Faster debugging, troubleshooting, and logical elimination in real work.',
    trapAvoided:
      'Wild guessing when careful 5-second elimination proves the exact answer.',
  },
  'drill-fluency': {
    id: 'drill-fluency',
    title: 'H7.1 Rapid Category Fluency',
    emoji: '💬',
    color: 'sky',
    category: 'H7 Retrieval Lab',
    tldr: 'Clears cobwebs out of your word warehouse under a 60-second sprint so sharp ideas flow fast in conversation.',
    step1Trigger:
      'Generate as many unique valid items fitting a strict category or starting rule inside 60 seconds.',
    crewSteps: [
      'Step 1: You already know thousands of words—the bottleneck is *retrieval speed* when you need one right now.',
      'Step 2: Hunting across subcategories under a 60-second clock clears fast pathways across your vocabulary map.',
      'Step 3: Words and examples show up smoothly when speaking or writing.',
    ],
    neuroSteps: [
      'Exercises left inferior frontal semantic search and temporal-lobe lexical switching clusters.',
    ],
    intuitiveExample:
      'Warming up a warehouse search index so the right box pops onto the counter in half a second.',
    step3Payoff:
      'Articulate speech, faster brainstorming, and fewer “tip of the tongue” stalls.',
    trapAvoided:
      'Blanking out for examples during live brainstorming or interviews.',
  },
  'drill-rituals': {
    id: 'drill-rituals',
    title: 'Carousel · Walk · Shower · Daily Anchor',
    emoji: '🚿',
    color: 'sky',
    category: 'H7/H8 Maintenance',
    tldr: 'Guided multi-stage timers that sweep all 5 Palaces and 8 brain circuits in one clean session.',
    step1Trigger:
      'Pick your active phase ritual (Palace Carousel, Landscape Walk, Brain Shower, or 15m Daily Anchor) and follow the clock.',
    crewSteps: [
      'Step 1: Guided pacing prevents spending 25 minutes on one favorite drill while forgetting the rest.',
      'Step 2: Each timed block touches Speed, Inhibition, Palaces, Glyphs, and Patterns in clean sequence.',
      'Step 3: Press complete and every circuit stays bright with zero guesswork.',
    ],
    neuroSteps: [
      'Structured multi-domain cycling ensures broad cross-network reactivation and myelin maintenance.',
    ],
    intuitiveExample:
      'A guided 15-minute full-body stretch routine hitting neck, shoulders, back, and hips in order so nothing tightens up.',
    step3Payoff:
      'Total brain maintenance without decision fatigue over “what should I train today?”',
    trapAvoided:
      'Only drilling what feels easy while letting harder circuits quietly rust.',
  },
  'drill-decision': {
    id: 'drill-decision',
    title: '8-Step Chain · 4 Glyphs · Dice Oracle',
    emoji: '🎲',
    color: 'amber',
    category: 'Decision Lab',
    tldr: 'Trains deliberate 8-step analysis, 26-second 4-Glyph reflexes, and Dice Oracle tiebreakers in one arena.',
    step1Trigger:
      'Drill 8-Step when building Phase 2 wiring, 4-Glyphs in Phase 4+, or Dice Oracle when trapped in a 50/50 tie.',
    crewSteps: [
      'Step 1 (8-Step): Walks calmly through every detail until your brain knows the full road cold.',
      'Step 2 (4-Glyphs): Compresses those 8 steps into 4 lightning symbols (`SPARK → WEB → PRISM → BLOOM`) in 26 seconds.',
      'Step 3 (Dice Oracle): When two decent options tie 50/50, rolling a die reveals your true gut reaction the instant it lands!',
    ],
    neuroSteps: [
      'Bridges slow dlPFC deliberation (Phase 2) into rapid basal ganglia cue compression (Phase 4).',
      'Dice Oracle exploits somatic marker prediction error: your immediate relief or disappointment at the roll exposes hidden preference.',
    ],
    intuitiveExample:
      'Flipping a coin between Pizza and Tacos—the split-second it lands on Pizza and you feel slightly bummed, you just discovered you truly wanted Tacos.',
    step3Payoff:
      'Clean decisions in seconds and instant escape from 50/50 paralysis.',
    trapAvoided:
      'Spending 45 minutes agonizing over two nearly equal choices.',
  },

  /* ------------------------------------------------------------------------ */
  /* FORGE TOWER v2.1 (LAYERS, STATIONS 0–7 & DIAGNOSTICS)                    */
  /* ------------------------------------------------------------------------ */
  'forge-layer-1': {
    id: 'forge-layer-1',
    title: 'Layer 1 · Substrate (Clean Brain First)',
    emoji: '🪨',
    color: 'amber',
    category: 'Forge Tower Floor 1',
    tldr: 'Cools emotional heat to ≤5/10 and burns surface feelings BEFORE you ever try analyzing the problem.',
    step1Trigger:
      'Starts at the heavy stone door whenever stakes feel high, scary, urgent, or personal.',
    crewSteps: [
      'Step 1: High emotion tricks smart people into writing brilliant arguments for dumb reactive choices.',
      'Step 2: Layer 1 acts like an airlock—measuring heat (Gate ≤5/10) and burning the loudest feeling in the Incineration Closet.',
      'Step 3: Only once your nervous system drops back into calm water are you allowed upstairs to think.',
    ],
    neuroSteps: [
      'Enforces pre-decision autonomic screening so elevated amygdala sympathetic arousal cannot hijack dlPFC reasoning.',
      'Recruits vmPFC affect-labeling and somatic cooling before Layer 2 goal anchoring.',
    ],
    intuitiveExample:
      'Never grocery shop starving and never send critical texts angry—Layer 1 feeds calm first.',
    step3Payoff:
      'Protects high-stakes choices from adrenaline and pride.',
    trapAvoided:
      'Building an elaborate “logical plan” strictly to justify panicking or getting revenge.',
  },
  'forge-layer-2': {
    id: 'forge-layer-2',
    title: 'Layer 2 · Anchor (True North Need)',
    emoji: '⚓',
    color: 'sky',
    category: 'Forge Tower Floor 2',
    tldr: 'Verifies mental clarity in the Mirror, then locks ONE spoken Root Need before shopping for answers.',
    step1Trigger:
      'Entered right after cooling heat ≤5/10 in Layer 1.',
    crewSteps: [
      'Step 1 (Room 2 Mirror): Checks whether subtle hidden fog is still clouding your gut.',
      'Step 2 (Room 3 Compass): Stops you from chasing shiny wrong goals by forcing you to name ONE primary Root Need.',
      'Step 3: Speaking that need aloud pins a heavy anchor so downstream options get judged cleanly against what actually matters.',
    ],
    neuroSteps: [
      'Combines metacognitive clarity gating (Room 2) with explicit phonological value-goal binding in vmPFC (Room 3).',
      'Prevents downstream option generation from drifting toward ego defense or short-term comfort.',
    ],
    intuitiveExample:
      'Deciding whether you actually need *faster speed* or *peace of mind* before comparing cars at a dealership.',
    step3Payoff:
      'Solves the real root problem instead of optimizing the wrong target.',
    trapAvoided:
      'Choosing a flashy “win” that violates what you actually care about.',
  },
  'forge-layer-3': {
    id: 'forge-layer-3',
    title: 'Layer 3 · Action (Forge & Lock)',
    emoji: '🏛️',
    color: 'emerald',
    category: 'Forge Tower Floor 3',
    tldr: 'Separates wild ideas, fear checks, 6 council perspectives, and a real clock-pinned start into four clean rooms.',
    step1Trigger:
      'Entered upstairs only with a Clear Mirror and a locked Root Need.',
    crewSteps: [
      'Usually inside our head, “wild ideas”, “scared critic”, “optimist”, and “calendar” all shout over each other at the exact same second.',
      'Layer 3 gives each voice its own quiet room: Room 4 (ACT/STOP/WAIT), Room 5 (Time & Double Fears), Room 6 (Six Chairs), Room 7 (Lock Wall).',
      'Because each room does ONE job cleanly, you walk out in <5 minutes with zero blindspots and a real first move.',
    ],
    neuroSteps: [
      'Serial spatial compartmentalization eliminates cross-interference between divergent search (Room 4), temporal regret simulation (Room 5), multi-angle critique (Room 6), and motor commitment (Room 7).',
    ],
    intuitiveExample:
      'Instead of letting 6 department heads yell across one noisy room, each gets 45 calm seconds at the whiteboard in order.',
    step3Payoff:
      'Turns messy high-stakes dilemmas into calm, immediate execution.',
    trapAvoided:
      'Circular overthinking where fear shoots down every idea before you even finish brainstorming.',
  },
  'forge-station-0': {
    id: 'forge-station-0',
    title: 'Binary Entry Gate (Heat ≤5/10)',
    emoji: '🚧',
    color: 'amber',
    category: 'Forge Checkpoint',
    tldr: 'An honest 1–10 temperature check standing guard outside the Tower—refusing entry above 5/10 heat.',
    step1Trigger:
      'Rate honest body/emotional heat from 1 (zen calm) to 10 (panic/rage) before entering Station 1.',
    crewSteps: [
      'If heat is 1–5: Step right inside Station 1 cleanly.',
      'If heat is 6–7: Run a full Incineration Closet OUTSIDE the heavy stone door until heat drops ≤5/10.',
      'If heat is >7: Hard stop! Walk, breathe, sleep—no complex decision should ever happen above 7/10.',
    ],
    neuroSteps: [
      'Above 5–7/10 arousal, amygdala noradrenergic flooding impairs dlPFC working memory accuracy.',
      'Binary gating blocks impaired executive execution at the door.',
    ],
    intuitiveExample:
      'A pilot refusing takeoff during severe engine overheating—you cool the engine on the tarmac first.',
    step3Payoff:
      'Eliminates catastrophic panic decisions.',
    trapAvoided:
      '“I’m furious right now, so let me just quickly fire off this life-changing email.”',
  },
  'forge-station-1': {
    id: 'forge-station-1',
    title: 'Station 1 · Mental Incineration Closet',
    emoji: '🔥',
    color: 'amber',
    category: 'Forge Room 1',
    tldr: 'Puts your #1 loudest emotion inside an iron furnace and burns it down to weightless ash.',
    step1Trigger:
      'Name the specific loudest emotion (e.g., “Ashamed”, “Scared of rejection”), load it in, and run the 6-step burn.',
    crewSteps: [
      'Step 1: Vague stress (“I just feel awful”) bounces everywhere; naming ONE exact word pins it down.',
      'Step 2: Shoving it into a heavy iron furnace separates “me” from “this temporary emotion.”',
      'Step 3: Watching it burn down to gray ash and vent out the chimney clears your chest so heat drops fast.',
    ],
    neuroSteps: [
      'Specific affect labeling engages right vlPFC to damp amygdala limbic resonance.',
      'Visuospatial objectification + slow venting breath restores parasympathetic heart-rate variability.',
    ],
    intuitiveExample:
      'Instead of letting steam fog up the whole bathroom, you flip the exhaust fan on and watch the mirror clear in 60 seconds.',
    step3Payoff:
      'Cleanly drops emotional heat 2–4 points so you reach Station 2 clear-headed.',
    trapAvoided:
      'Pretending you aren’t mad/scared while it silently steers all your upstairs logic.',
  },
  'forge-station-2': {
    id: 'forge-station-2',
    title: 'Station 2 · The Mirror (Clear vs Clouded)',
    emoji: '🪞',
    color: 'sky',
    category: 'Forge Room 2',
    tldr: 'Diagnostic clarity checkpoint: if lingering fog has no clear name, halt cleanly instead of pushing blind.',
    step1Trigger:
      'Look honestly into Room 2’s Mirror: is mental vision crisp (Clear) or still weirdly foggy (Clouded)?',
    crewSteps: [
      'Clear: Your mind feels sharp and neutral—step straight into Station 3 Compass.',
      'Clouded (Nameable): You spot a second hidden feeling (“Actually I’m also proud”)—burn that one in Station 1 too.',
      'Clouded (Unnameable): Fog won’t lift and has no clear name. Trigger Mandatory Halt—sleep or move first!',
    ],
    neuroSteps: [
      'Metacognitive audit catches pre-conscious priming, blood-sugar crash, or sleep-debt impairment before value anchoring.',
      'Enforces strategic delay when unnameable interoceptive noise signals impaired judgment.',
    ],
    intuitiveExample:
      'Checking your glasses for smudges before reading a legal contract—if water keeps fogging them, step out of the rain first.',
    step3Payoff:
      'Saves you from pushing ahead on “weirdly off” days when blindspots dominate.',
    trapAvoided:
      'Forcing a major decision just to check a box while feeling foggy inside.',
  },
  'forge-station-3': {
    id: 'forge-station-3',
    title: 'Station 3 · ROOT Compass (Single Need Lock)',
    emoji: '🧭',
    color: 'sky',
    category: 'Forge Room 3',
    tldr: 'Scores 5 human needs and locks ONE spoken North Star (`My real need is...`) for the rest of the climb.',
    step1Trigger:
      'Rate Safety, Connection, Growth, Freedom, and Meaning (1–10), break ties by necessity, then speak the lock aloud.',
    crewSteps: [
      'Step 1: Almost every tangled dilemma is actually two good needs fighting (e.g., Connection vs Freedom).',
      'Step 2: Rating all 5 honestly reveals which deep root is truly at stake today.',
      'Step 3: Speaking ONE winner aloud (“My true North here is Freedom”) snaps the compass needle solid.',
    ],
    neuroSteps: [
      'Forces explicit prioritization among competing motivational value streams in vmPFC.',
      'Phonological spoken declaration activates auditory-motor self-binding to anchor downstream scoring.',
    ],
    intuitiveExample:
      'Realizing you aren’t actually mad about a $15 dinner split—your *Respect / Freedom* boundary is what got stepped on.',
    step3Payoff:
      'Instant clarity on what kind of solution will actually feel right.',
    trapAvoided:
      'Solving the surface symptom while leaving the real root need starving.',
  },
  'forge-station-4': {
    id: 'forge-station-4',
    title: 'Station 4 · Three Walls (ACT / STOP / WAIT)',
    emoji: '🧱',
    color: 'emerald',
    category: 'Forge Room 4',
    tldr: 'Pins options onto three clean walls (Do, Quit, Pause) so stopping a bad habit stands out as clearly as adding effort.',
    step1Trigger:
      'List candidate moves across ACT (start/do), STOP (quit/cut), and WAIT (delay/gather info), then capture one convergence insight.',
    crewSteps: [
      'Step 1: Usually people only brainstorm “more things to DO”, burying themselves under chores.',
      'Step 2: Dedicated STOP and WAIT walls force your brain to ask “what dumb noise should I simply quit or pause?”',
      'Step 3: Stepping back to view all three walls together often sparks one crisp “Aha!” convergence move.',
    ],
    neuroSteps: [
      'Spatial tri-partitioning offloads working memory and counters additive cognitive bias (preferring subtraction equally alongside addition).',
    ],
    intuitiveExample:
      'Realizing the fastest way to fix a sluggish afternoon isn’t buying 3 energy drinks (ACT)—it’s quitting noon doomscrolling (STOP).',
    step3Payoff:
      'Uncovers high-leverage subtractive and timing moves you’d normally overlook.',
    trapAvoided:
      'Adding 5 complicated new habits on top of an unstopped leak.',
  },
  'forge-station-5': {
    id: 'forge-station-5',
    title: 'Station 5 · Time Horizon & Double-Fear Test',
    emoji: '⏳',
    color: 'emerald',
    category: 'Forge Room 5',
    tldr: 'Tests BOTH fears—fear of acting AND silent fear of staying stuck—across 3 Months, 1 Year, and 3 Years.',
    step1Trigger:
      'Name Fear 1 (if I act), pause 3s to surface hidden Fear 2 (if I stay passive), then trace Commit / Hold / Exit across 3 horizons.',
    crewSteps: [
      'Step 1: Our brains scream loudly about Fear 1 (“If I speak up, it’ll feel awkward tonight!”).',
      'Step 2: Waiting 3 calm seconds reveals silent Fear 2 (“If I stay quiet, I’ll resent this for 3 years and shrink my life”).',
      'Step 3: Weighing Commit, Hold, and Exit across 3M, 1Y, and 3Y lets future-you cast the deciding vote.',
    ],
    neuroSteps: [
      'Neutralizes status-quo and omission biases by pairing symmetric counterfactual regret across insula and anterior PFC.',
    ],
    intuitiveExample:
      'Dreading a 5-minute awkward boundary talk tonight vs. picturing yourself still quietly frustrated 24 months from now.',
    step3Payoff:
      'Quiet courage grounded in long-term truth rather than tonight’s comfort.',
    trapAvoided:
      'Defaulting to “do nothing” purely because inaction hides its cost until later.',
  },
  'forge-station-6': {
    id: 'forge-station-6',
    title: 'Station 6 · Six Chairs (Full 360° Council)',
    emoji: '🪑',
    color: 'emerald',
    category: 'Forge Room 6',
    tldr: 'Walks your chosen plan through 6 distinct viewpoints (Facts, Gut, Risk, Benefit, Creative, Control) so blindspots can’t hide.',
    step1Trigger:
      'Give each of the 6 colored chairs (White, Red, Black, Yellow, Green, Blue) one honest sentence before locking.',
    crewSteps: [
      'White (Facts) checks real numbers; Red (Gut) checks honest body feel.',
      'Black (Risk) hunts what could backfire; Yellow (Upside) checks best-case value.',
      'Green (Creative) invents one clever Plan B; Blue (Captain) pulls the final verdict together.',
      'Forcing both Black Risk and Yellow Upside into separate chairs stops optimists from skipping risk and pessimists from quitting early.',
    ],
    neuroSteps: [
      'Enforces structured neural perspective switching across semantic facts, insular interoception, threat anticipation, reward appraisal, and divergent flexibility.',
    ],
    intuitiveExample:
      'Having an accountant, trusted friend, cautious lawyer, optimist, inventor, and project manager each give one crisp 10-second check before launch.',
    step3Payoff:
      'Bulletproof plan with a ready fallback before a single bridge is crossed.',
    trapAvoided:
      'Falling in love with a plan and refusing to check the 1 obvious flaw.',
  },
  'forge-station-7': {
    id: 'forge-station-7',
    title: 'Station 7 · Lock Wall (<5-Min Action + Clock Time)',
    emoji: '🔒',
    color: 'emerald',
    category: 'Forge Room 7',
    tldr: 'Binds your decision to an exact clock time and a tiny <5-minute opening step while all 6 brain areas fire together.',
    step1Trigger:
      'Write the chosen option, exact clock time (`Today 5:30 PM`), tiny <5-minute step, and verify calm body readiness.',
    crewSteps: [
      'Step 1: Big vague promises (“I’ll fix my finances this month”) almost always fade out by Tuesday.',
      'Step 2: Shrinking the first move under 5 minutes removes all scary friction (`send 1 short text`, `open account tab`).',
      'Step 3: Tying it to a specific clock time + place hooks it to real-world triggers so it actually fires automatically.',
      'Step 4: Your final calm body check confirms conviction without tension.',
    ],
    neuroSteps: [
      'Engages Hippocampus, vmPFC, Motor Cortex, Broca’s Area, Basal Ganglia, and Insula together via integrated multi-channel encoding.',
      'Encoding a concrete `when + where + tiny motor action` implementation intention triples real follow-through rates.',
    ],
    intuitiveExample:
      '“I’ll get in shape soon” dies; “At 5:15 PM right after shutting my laptop, I put on sneakers by the door and walk 5 minutes” happens.',
    step3Payoff:
      'High real-world follow-through and calm 30-day satisfaction.',
    trapAvoided:
      'Feeling proud after a deep thinking session yet taking zero real action afterward.',
  },
  'forge-bypass': {
    id: 'forge-bypass',
    title: 'Fast Bypass Shaft (Small Choice Escape)',
    emoji: '🚪',
    color: 'slate',
    category: 'Forge Guardrail',
    tldr: 'An emergency slide skipping all 7 rooms whenever you catch yourself over-engineering a tiny low-stakes choice.',
    step1Trigger:
      'Pull anytime mid-climb if you notice the choice is cheap, easily reversible, or you were arguing the wrong question.',
    crewSteps: [
      'Step 1: Forge Tower is heavy surgical equipment built for high-stakes crossroads.',
      'Step 2: Using 7 rooms on “which restaurant or keyboard should I buy?” wastes mental battery.',
      'Step 3: Pulling the Bypass Shaft lets you admit “tiny stakes!”, settle it in 10 seconds with Dice Oracle, and walk free.',
    ],
    neuroSteps: [
      'Protects scarce metabolic and dlPFC executive resources from hyper-deliberation on low-consequence ambiguity.',
    ],
    intuitiveExample:
      'Using a chainsaw to cut cardboard vs. using scissors—knowing when to pull the slide saves huge energy.',
    step3Payoff:
      'Saves willpower strictly for decisions that genuinely move your life.',
    trapAvoided:
      'Perfectionist over-analysis on trivial daily picks.',
  },

  /* ------------------------------------------------------------------------ */
  /* PALACES, PATTERNS & SCORECARD                                            */
  /* ------------------------------------------------------------------------ */
  'palace-5-system': {
    id: 'palace-5-system',
    title: '5-Palace Architecture (Domain Separation)',
    emoji: '🏰',
    color: 'violet',
    category: 'Spatial System',
    tldr: 'Separating distinct topics across 5 separate buildings stops old and new memories from cross-contaminating.',
    step1Trigger:
      'Keep Palace 1 strictly for Starter/Core, then assign distinct domains across Palaces 2–5 and Landscape Routes.',
    crewSteps: [
      'Step 1: Cramming biology, tax rules, and life lessons into one bathroom creates messy overlaps.',
      'Step 2: Assigning each subject its own real building gives your Palace Builder completely clean, separate neighborhoods.',
      'Step 3: Walking familiar transit routes between doors links 150–250+ items cleanly.',
    ],
    neuroSteps: [
      'Distinct spatial macro-contexts minimize hippocampal CA3 pattern collision and proactive interference across domains.',
    ],
    intuitiveExample:
      'Storing kitchen spices, garage tools, and bathroom soap in their own rooms instead of piling all three into one drawer.',
    step3Payoff:
      '90%+ crisp domain retrieval even across hundreds of anchored concepts.',
    trapAvoided:
      'Overstuffing one room until scenes overlap and erase each other.',
  },
  'pattern-catalog': {
    id: 'pattern-catalog',
    title: 'Pattern Library & Blindspot Audits (Palace 5)',
    emoji: '🧩',
    color: 'violet',
    category: 'Phase 7 System',
    tldr: 'Names recurring life traps and anchors an instant If-Then counter-move inside Palace 5 so traps stop working twice.',
    step1Trigger:
      'Whenever you spot a recurring mistake, persuasion trap, or blindspot, log its Pattern + Countermeasure in Palace 5.',
    crewSteps: [
      'Step 1: Most people feel “something felt weird” after falling into the same trap again—but never name the pattern.',
      'Step 2: Giving the pattern a crisp name + 1-line rule makes it visible the moment it starts forming next time.',
      'Step 3: Attaching an If-Then counter-move + a Glyph hands your Habit Engine the exact comeback reflex automatically.',
    ],
    neuroSteps: [
      'Couples hippocampal declarative pattern indexing (Palace 5) with pre-compiled basal ganglia If-Then countermeasure implementation rules.',
    ],
    intuitiveExample:
      'Learning the “false urgency sales timer” pattern once—next time a countdown flashes, you instantly spot the trick and wait 24 hours.',
    step3Payoff:
      'Rapid pattern intuition and steady freedom from repeat mistakes.',
    trapAvoided:
      'Vowing “I’ll try to be smarter next time” without naming the exact trigger or counter-move.',
  },
  'mental-models': {
    id: 'mental-models',
    title: 'Cross-Domain Mental Models',
    emoji: '🧠',
    color: 'violet',
    category: 'Synthesis Engine',
    tldr: 'Extracts universal rules (Feedback Loops, Thresholds, Trade-Offs) so learning 1 field automatically unlocks 5 others.',
    step1Trigger:
      'Identify the core structural Archetype of a principle and explicitly link 2+ completely unrelated real-world examples.',
    crewSteps: [
      'Step 1: Memorizing isolated trivia helps only in one narrow class.',
      'Step 2: Recognizing a universal rule—like Compounding Feedback Loops—lets you understand biology, finance, habits, and coding with ONE key.',
      'Step 3: Linking examples from totally different domains teaches your brain to spot deep structure beneath surface paint.',
    ],
    neuroSteps: [
      'Builds abstract structural schemas in anterior temporal lobe and rostrolateral PFC supporting fast analogical transfer.',
    ],
    intuitiveExample:
      'Once you deeply understand “bottlenecks” in traffic flow, you instantly understand computer memory bottlenecks and assembly-line delays.',
    step3Payoff:
      'Learn brand-new industries and complex problems dramatically faster.',
    trapAvoided:
      'Collecting disconnected facts that never transfer outside one narrow textbook.',
  },
  'boss-test': {
    id: 'boss-test',
    title: 'Sunday Boss Test & Automated Pacing',
    emoji: '⚔️',
    color: 'rose',
    category: 'Scorecard Audit',
    tldr: 'Turns subjective guesswork (“do I feel smart today?”) into clear Green / Yellow / Red dashboard rules.',
    step1Trigger:
      'Every Sunday, benchmark your timed drill metrics against your active phase targets and pick Green, Yellow, or Red.',
    crewSteps: [
      'Step 1: Feelings lie—some weeks sleep debt makes easy drills feel hard, or overconfidence tempts you to skip gates.',
      'Step 2: Objective numbers (seconds, accuracy %, recall %) tell the plain truth without drama.',
      'Step 3: Automated pacing rules protect you automatically: 2 Reds trigger gentle Light Track recovery; 2 Greens unlock stretch challenges.',
    ],
    neuroSteps: [
      'Closed-loop error-driven regulation prevents chronic allostatic overload while enforcing progressive overload strictly when ready.',
    ],
    intuitiveExample:
      'Checking a car’s temperature and oil gauges every week instead of guessing under the hood by vibes.',
    step3Payoff:
      'Consistent multi-year progression with zero surprise plateaus or burnout.',
    trapAvoided:
      'Quitting during a normal tired week instead of simply flipping to Light Track recovery.',
  },
  'boss-green': {
    id: 'boss-green',
    title: '🟢 GREEN Week (Targets Met)',
    emoji: '🟢',
    color: 'emerald',
    category: 'Traffic Band',
    tldr: 'All active phase benchmarks passed cleanly—two consecutive Greens clear you to push higher stretch reps.',
    step1Trigger:
      'Select GREEN when your Sunday test hits every speed and ≥90% accuracy benchmark cleanly.',
    crewSteps: [
      'Step 1: One Green means your wiring held solid all week.',
      'Step 2: Two Greens in a row confirm stability—not just a lucky morning.',
      'Step 3: Now you can safely push harder inside your current phase (more digits, faster flash, denser palace load) until every Exit Gate turns Green.',
    ],
    neuroSteps: [
      'Demonstrates stable high signal-to-noise consolidation across repeated trials, signaling readiness for higher stimulus load.',
    ],
    intuitiveExample:
      'Hitting your target gym weight cleanly for two straight workouts—now it’s finally safe to add 5 more pounds.',
    step3Payoff:
      'Earned confidence and steady progress toward Exit Gate unlock.',
    trapAvoided:
      'Bumping difficulty on the very first lucky rep before wiring stabilizes.',
  },
  'boss-yellow': {
    id: 'boss-yellow',
    title: '🟡 YELLOW Week (Hold & Polish)',
    emoji: '🟡',
    color: 'amber',
    category: 'Traffic Band',
    tldr: 'Almost there with 1–2 gaps—hold your current phase steady, and swap Embodied ↔ Silent if you hit 3+ Yellows.',
    step1Trigger:
      'Select YELLOW when most targets feel strong but 1–2 specific benchmarks slipped slightly.',
    crewSteps: [
      'Step 1: Yellow is NOT bad news—it simply means “stay right here and let this concrete finish hardening.”',
      'Step 2: Look at the 1–2 missing pieces (e.g., sleep dipped to 6.5h or 100-wall wobbled) and target just those.',
      'Step 3: If 3+ Yellows stack up, flipping Embodied ↔ Silent wakes up fresh neural routes and breaks the plateau.',
    ],
    neuroSteps: [
      'Signals incomplete subcortical automation or mild plateau; modality switching recruits fresh cortical sensory paths to re-spark STDP.',
    ],
    intuitiveExample:
      'A loaf of bread that’s golden on top but still soft in the middle—give it 10 more steady minutes instead of cranking the heat.',
    step3Payoff:
      'Turns near-misses into effortless Greens without frustration.',
    trapAvoided:
      'Forcing ahead on shaky 75% skills or panicking when growth pauses briefly.',
  },
  'boss-red': {
    id: 'boss-red',
    title: '🔴 RED Week (Reset & Recover)',
    emoji: '🔴',
    color: 'rose',
    category: 'Traffic Band',
    tldr: 'Multiple targets missed or heavy strain—two Reds automatically activate gentle Light Track so your brain heals stronger.',
    step1Trigger:
      'Select RED honestly whenever illness, stress overload, or severe sleep debt dragged scores down.',
    crewSteps: [
      'Step 1: Red is a smart safety light, NOT a grade of shame.',
      'Step 2: Two Reds in a row trigger Light Track: cut drill reps in HALF, double Flame Seed/Spirit Zone calm warm-ups, and protect 8.5h sleep.',
      'Step 3: Giving tired circuits breathing room lets consolidation catch up cleanly within 1–2 weeks.',
    ],
    neuroSteps: [
      'Allostatic stress and sleep loss sharply impair hippocampal LTP and PFC control; deloading clears cortisol while preserving anti-pruning rhythm.',
    ],
    intuitiveExample:
      'Taking a light recovery jog week after pulling a hamstring instead of sprinting harder until it snaps.',
    step3Payoff:
      'Fast bounce-back without quitting your 42-month build.',
    trapAvoided:
      'Brute-forcing double reps on an exhausted brain and burning out completely.',
  },
  'drill-wakefulrest': {
    id: 'drill-wakefulrest',
    title: 'H1.7 Wakeful Rest Protocol (5–15m Consolidation)',
    emoji: '❄️',
    color: 'emerald',
    category: 'H1 Consolidation Lab',
    tldr: '5–15 minutes of eyes-closed quiet drift right after heavy encoding lets your hippocampus lock memories before new screens erase them.',
    step1Trigger:
      'Close books and screens the exact second a study or palace block ends, sit quietly with eyes closed for 5–15m, then do a 60s silent seal check.',
    crewSteps: [
      'Step 1: Learning pours wet concrete into your Palace Builder’s floor.',
      'Step 2: Checking texts or videos right away walks muddy footprints straight across wet concrete.',
      'Step 3: Letting your eyes rest passively for 5–15 minutes gives your brain zero interference so ripples seal the floor rock-hard.',
    ],
    neuroSteps: [
      'During eyes-closed zero-input wakeful rest, hippocampal CA3→CA1 sharp-wave ripples fire compressed replay of recently encoded ensembles without waiting for slow-wave sleep.',
      'Immediate phone or video exposure creates retroactive interference that competes directly with early synaptic tagging.',
    ],
    intuitiveExample:
      'Stepping back from fresh wet cement behind caution tape for 10 minutes instead of marching across it right after pouring.',
    step3Payoff:
      'Higher recall accuracy on the exact same study time with zero extra flashcards.',
    trapAvoided:
      'Rewarding a 30-minute study sprint by immediately scrolling a social feed and washing half the session away.',
  },
  'drill-namesfaces': {
    id: 'drill-namesfaces',
    title: 'H1.8 Names & Faces Rapid Lock (5-Step Bridge)',
    emoji: '👤',
    color: 'emerald',
    category: 'H1 Social Memory Lab',
    tldr: 'Connects a person’s permanent facial landmark to a bizarre sound-alike object in 5 seconds so new names stick 24+ hours.',
    step1Trigger:
      'Echo the name aloud within 3s, spot one permanent facial feature, turn the name into an object (Alan → Allen wrench), and fuse them with SASEB.',
    crewSteps: [
      'Step 1: Saying the name right back forces The Spotlight to actually hear it instead of nodding politely on autopilot.',
      'Step 2: Spot a feature that won’t vanish tomorrow (brow ridge, dimple, cleft chin—never glasses or shirt).',
      'Step 3: Smash an absurd toy object matching the sound right onto that feature (Allen wrench tapping Alan’s eyebrow).',
    ],
    neuroSteps: [
      'Links Fusiform Face Area (FFA) identity encoding with hippocampal associative hubs via a multimodal phonetic-visuospatial bridge.',
    ],
    intuitiveExample:
      'Seeing a silver Allen wrench clinking gently off Alan’s arched eyebrow the moment you shake hands, then saying “Nice talking, Alan.”',
    step3Payoff:
      '8/10+ 24-hour recall of real names met in classes, work, and networking.',
    trapAvoided:
      'Picking temporary clothes as your hook or blanking out 4 seconds after hearing a name.',
  },
  'drill-spacedcards': {
    id: 'drill-spacedcards',
    title: 'H3.5 Spaced Repetition & Handwritten Loop',
    emoji: '🔁',
    color: 'sky',
    category: 'H3 Retention Engine',
    tldr: 'Expanding Day 1 → 2 → 4 → 7 → 14 boxes plus mandatory handwritten blind recall before flipping beat passive digital tapping.',
    step1Trigger:
      'Read the front question, write or speak the answer strictly blind BEFORE flipping, and rewrite misses once by hand.',
    crewSteps: [
      'Step 1: Your brain deletes idle facts unless you prove you still use them right before forgetting.',
      'Step 2: Writing the answer by hand recruits motor muscle memory that tapping “Show Answer” skips.',
      'Step 3: Rewriting any miss once repairs the exact broken step cleanly.',
    ],
    neuroSteps: [
      'Combines expanding-interval retrieval spacing with primary motor cortex + fusiform handwriting synchrony (mirroring H4.4 Inner Scribe) to flatten multi-week forgetting curves.',
    ],
    intuitiveExample:
      'Checking out a trail five spaced times over two weeks and drawing the turns by hand rather than staring at a map.',
    step3Payoff:
      '70%+ accuracy on unannounced Day 7 and Day 14 card sweeps.',
    trapAvoided:
      'Flipping cards too fast, nodding “oh yeah I knew that,” and fooling yourself with recognition.',
  },
  'drill-interleaved': {
    id: 'drill-interleaved',
    title: 'H3.6 Interleaved Practice (2-Item Cap + 3s Call)',
    emoji: '🔀',
    color: 'amber',
    category: 'H3/H7 Discrimination Lab',
    tldr: 'Caps same-type problems at 2 in a row and forces a 3-second strategy call before solving so you spot which rule applies in real life.',
    step1Trigger:
      'Cycle mixed unlabeled categories (A → B → C → A) with a mandatory 3-second “which rule applies & why” call before solving.',
    crewSteps: [
      'Step 1: Solving 20 identical problems feels smooth only because short-term RAM holds the formula on autopilot.',
      'Step 2: Real exams and work emergencies never announce what chapter they came from.',
      'Step 3: Mixing types every 1–2 problems trains The Boss to diagnose the pattern first.',
    ],
    neuroSteps: [
      'Disrupts blocked working-memory priming and enforces continuous SST→PV interneuron reconfiguration so PFC re-selects the proper causal schema on every trial.',
    ],
    intuitiveExample:
      'A baseball batter practicing random fastballs, sliders, and curveballs instead of swinging at 50 straight fastballs.',
    step3Payoff:
      '80%+ accurate first-pass strategy selection on unlabeled problems.',
    trapAvoided:
      'Crushing textbook homework sets smoothly yet blanking on mixed tests or live decisions.',
  },
  'drill-majorsystem': {
    id: 'drill-majorsystem',
    title: 'H4.5 The Major System (0–9 · 00–99 Bank & Optional PAO)',
    emoji: '🔢',
    color: 'violet',
    category: 'H4 Number-Image Lab',
    tldr: 'Stage 1 turns digits 0–9 into physical objects (<15s); Stage 2 upgrades to a pre-locked 00–99 bank (<1s per pair) plus optional PAO Turbo Mode (6 digits per 1 palace spot).',
    step1Trigger:
      'Stage 1: Pair digits (14 · 92) and build SASEB scenes in <15s. Stage 2: Lock 1 permanent noun per 00–99 pair (<1s recognition) or fuse Person (#1) + Action (#2) + Object (#3) onto 1 spot.',
    crewSteps: [
      'Step 1 (Stage 1): Raw numbers slide off palace walls—consonants turn 14 into TiRe and 92 into PeN.',
      'Step 2 (Stage 2 Pre-Locked 00–99 Bank): Instead of translating consonants live every time, permanently lock 100 concrete nouns (00=sauce, 01=suit, 42=rain) until each 2-digit flash triggers in <1 second.',
      'Step 3 (Optional PAO Turbo): For extreme numeric density (timelines, constants, cards), lock a Person, Action, and Object per pair so 19-42-88 fuses into ONE vivid 6-digit scene on a single spot.',
    ],
    neuroSteps: [
      'Stage 1 relies on deliberate phonemic conversion; Stage 2 basal ganglia proceduralization shifts 00–99 pairs to sub-second direct visual retrieval, while PAO binds 6 digits into a single episodic CA3 chunk.',
    ],
    intuitiveExample:
      'Stage 1 spells out phone numbers letter by letter; Stage 2 recognizes every 2-digit pair like a friend’s face—and PAO packs 6 digits ("Person 19 doing Action 42 to Object 88") onto one spot.',
    step3Payoff:
      'Stage 1: 6 digits <15s · Stage 2: <1s per 2-digit pair · PAO: 6 digits per 1 palace locus.',
    trapAvoided:
      'Slow live consonant translation under clock pressure or using abstract fuzzy words.',
  },
  'drill-academic': {
    id: 'drill-academic',
    title: 'Appendix A · Specialized & Academic Toolkit',
    emoji: '🎓',
    color: 'violet',
    category: 'Optional Plug-In',
    tldr: '9 optional academic & technical plug-in tools (Cornell notes, Elaborative Interrogation, Keyword, Pegs, Binary, Formula Symbol Lexicon) kept outside Core COS unless needed.',
    step1Trigger:
      'Toggle Academic Mode on whenever a degree, language goal, or heavy STEM/math/physics exam benefits from specialized study scaffolding.',
    crewSteps: [
      'Step 1 (Rule 2 Discipline): The core 42-month COS stays clean and universal without classroom clutter.',
      'Step 2: When studying a foreign language, engineering/physics exam, or coding spec, snap in just the exact Appendix A tool needed (including the Formula & Equation Symbol Lexicon).',
      'Step 3: Pair with the Monday–Friday Academic Plug-In Schedule so Cornell Notes feed directly into H3.5 cards and H1.7 Wakeful Rest.',
    ],
    neuroSteps: [
      'Preserves minimal core habit friction (42-month sustainability) while supplying domain-specific encoders (phonetic keywords, peg anchors, binary clusters, permanent operator/Greek symbols) anchored to Palaces 2 and 3.',
    ],
    intuitiveExample:
      'Keeping snow tires and a roof rack in the garage until ski season—never hauling extra drag year-round when you don’t need it.',
    step3Payoff:
      'Full academic, language, and STEM mastery plugged cleanly onto your core COS engine.',
    trapAvoided:
      'Cramming 25 specialized techniques into Week 1 and abandoning the core training loop.',
  },
};
