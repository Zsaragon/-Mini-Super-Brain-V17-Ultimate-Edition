/**
 * Fool Mode (Plain English) Coaching Library
 * Inspired by Silvanus P. Thompson's "Calculus Made Easy"
 *
 * Strictly preserves every phase (1-8 + Month 12 Buffer), H-Lab protocol (H1.1-H8.3),
 * Appendix A tool (1-9), numerical target, timeline, Exit Gate, and troubleshooting fix.
 * Nothing is cut, simplified away, or weakened—only translated into warm, clear English
 * with deep neurobiology tucked neatly into collapsible Science Notes.
 */

export const FOOL_MODE_CORE = {
  quote: 'What one fool can do, another can.',
  quoteAttribution: 'Inspired by Silvanus P. Thompson’s Calculus Made Easy',
  oneRuleTitle: 'The One Simple Trick Behind All 42 Months',
  oneRuleBody:
    'Separate the job into small pieces, shrink each piece until it is easy, and repeat it until your brain stops noticing the effort.',
  welcomeHeadline: 'Take a slow breath—this is far friendlier than it looks.',
  welcomeBody:
    'Those big phase numbers and brain words are only names for very ordinary habits. Every single drill here is just the same small trick practiced calmly at a slightly higher speed. You do not need to be a genius to begin, and you do not have to rush a single week. Keep the exact targets, go one step at a time, and let curiosity live inside the optional Science Notes whenever you want to peek under the hood.',
  appendixIntro:
    'Nothing in this section is required to run your daily session. Think of it as the workshop manual in the back drawer: open it when you are curious about the wiring, or when something feels stuck and you want to see which gear needs a drop of oil.',
  scienceNotesLabel: 'For the Curious (Science Notes)',
  scienceNotesHint: 'Optional — peek inside anytime you want the brain wiring behind this card.',
  gatesWhy:
    'A checkpoint is not a scolding exam. It is simply a friendly look in the mirror before adding heavier weight, so you never build next month’s habit on top of a wobbly floor.',
  forgeIntro:
    'When a decision feels tangled, you do not have a weak mind—you just have too many thoughts shouting at once. These 8 calm stops take them out one by one, lay them on the table, and help you pick a sensible next move you can actually live with.',
  drillsIntro:
    'Every simulator here is just a small sandbox for the same trick: separate, shrink, repeat. Pick one drill, keep the score honest, and remember that a slow clean rep beats a fast sloppy one every single time.',
  palacesIntro:
    'Your brain already remembers your kitchen, your hallway, and your walk outside without any effort. A Memory Palace simply pins new facts onto places you already know well, so you stop hunting in empty air.',
  scorecardIntro:
    'Think of this logbook like a simple kitchen scale—no drama, no guilt. Three steady ticks (Full, Mini, Rest) keep the wheels turning and show you gently when to speed up, hold steady, or take a breather.',
};

/**
 * Calm replacements for intimidating words when Fool Mode is ON.
 * Never used in Standard Mode.
 */
export const CALM_LABEL_MAP: Record<string, string> = {
  'Non-Negotiable Rule': 'Steady Ground Rule',
  'NON-NEGOTIABLE': 'STEADY GROUND RULE',
  'Non-Negotiable Rule: Absolute system constraints':
    'Steady Ground Rule: Practical habits that keep the whole plan standing',
  'Mandatory Checkpoint · Rule 2': 'Friendly Check-In (Before Moving On)',
  'Phase Exit Gates': 'Checkpoint List',
  'Hard Rules & Gates': 'Ground Rules & Check-Ins',
  'Four Non-Negotiable Directives': 'Four Steady Ground Rules',
  '1.3 Non-Negotiables': '1.3 Three Steady Ground Rules',
  '1.1 Four Non-Negotiable Directives': '1.1 Four Steady Ground Rules',
  'Ch. 1–2 · Neurobiology, 3 Unbreakable Rules, Brain Crew & Auto-Adjust':
    'Ch. 1–2 · How It Works, 3 Steady Ground Rules, Brain Crew & Auto-Adjust',
  'Ch. 11 Microcircuits, Diagnostic Matrix, Glossary, FAQ & Manifesto':
    'Ch. 11 Optional Science Notes, Fixes, Glossary, FAQ & Oath',
  'Neuro-Appendix': 'For the Curious (Brain Wiring Notes)',
};

/**
 * Plain-English replacements for every Phase Power Bar mechanism string.
 * Original clinical strings remain intact inside each phase's Science Notes drawer.
 */
export const FOOL_POWER_BAR_PLAIN: Record<string, string> = {
  'Driven by basal ganglia automaticity': 'Calm daily reps hand this move over to quiet autopilot',
  'Driven by 3–4 chunked slot compression': 'Bundling loose items into small groups frees up space',
  'Driven by hippocampal spatial encoding': 'Pinning facts to familiar places helps them stick longer',
  'Imagery networks + Inner Scribe loop primed': 'Steadies your mental picture so images stop fading',
  '8 sequential filters eliminate blind spots and rumination':
    '8 simple questions in a row keep you from spinning in circles',
  'Mental Incineration Closet & vmPFC inhibition keep heat ≤5/10':
    'Cooling loud feelings first keeps choices calm (≤5/10 heat)',
  'H2.1 Number Grouping (12 digits), H2.2 Dual N-Back, Bilateral Writing':
    'Bigger number groups, two-track tracking, and both-hand writing',
  'Transfers P1 & P2 into effortless subcortical reflexes':
    'Lets Phase 1 & 2 habits settle onto smooth autopilot',
  'Eliminates subtle gist-paraphrasing or step-skipping':
    'Sweeps away tiny shortcuts so your steps stay crisp',
  'Rises from ~20% passive reading to 70%+ active recall retention':
    'Closing the page beats highlighting (~20% → 70%+ recall)',
  'Driven by 50–100 Mental Models & Living Knowledge Maps':
    'Linking 50–100 simple rules onto one tidy map helps ideas transfer',
  'Scales clean, drift-free concentration from 15 min to 45 min':
    'Gently stretches single-task focus from 15 min up to 45 min',
  'Collapses 2–10 min verbal chain into parallel visual symbols':
    'Shrinks the 8-step checklist into 4 quick visual reminders',
  'Shifts load from sequential verbal WM to low-energy striatal pattern routing':
    'Replaces wordy overthinking with fast, familiar picture cues',
  'Top-down vmPFC inhibition keeps emotional activation ≤5/10':
    'Keeps your calm brake pedal working even under pressure (≤5/10)',
  'Basal ganglia holds gait cadence, freeing dlPFC for pure reasoning':
    'Walking stays on autopilot so your thinking stays clear',
  'SST→PV interneuron disinhibition unlocks rapid perspective shifting':
    'Helps you hop cleanly from one viewpoint to another without getting stuck',
  '5 dedicated palaces + Sub-Zones triple loci density':
    '5 familiar rooms plus stacked shelves hold far more facts cleanly',
  'Entorhinal grid cells stitch 5 rooms via vivid transit corridors':
    'Short doorway bridges let you walk all 5 rooms in under 5 minutes',
  'Corticostriatal routing matches live situations instantaneously':
    'Saved lessons help new problems feel familiar right away',
  'Weekly H7.1 Blindspot Hunt + "If-Then" countermeasures':
    'A quick weekly gap check pairs blind spots with simple "If-Then" habits',
  'All 8 neural circuits fire seamlessly without cognitive friction':
    'All your daily habits run together calmly with very little effort',
  '15–20 min Daily Anchor sends continuous "do not delete" trophic signal':
    'A gentle 15–20 min tune-up keeps well-paved paths swept clear for life',
};

export interface JargonTranslation {
  term: string;
  plain: string;
  shortLabel: string;
}

export const JARGON_PLAIN_MAP: Record<string, JargonTranslation> = {
  myelination: {
    term: 'Myelination',
    plain:
      'Making a bumpy dirt path into a smooth paved road simply by walking it calmly every day—so the thought glides across without friction.',
    shortLabel: 'paving a thought-path through calm repetition',
  },
  stdp: {
    term: 'STDP (Spike-Timing-Dependent Plasticity)',
    plain:
      'When two thoughts fire right in order again and again, the bridge between them gets faster and easier to cross.',
    shortLabel: 'strengthening steps that fire in clean order',
  },
  'basal-ganglia': {
    term: 'Basal Ganglia Proceduralization',
    plain:
      'Handing a skill over to quiet autopilot once you have practiced it enough, the way you tie your shoes without reciting the steps.',
    shortLabel: 'handing a practiced move over to autopilot',
  },
  hippocampus: {
    term: 'Hippocampal Consolidation',
    plain:
      'Your brain’s overnight librarian filing today’s loose notes into neat, permanent shelves while you rest and sleep.',
    shortLabel: 'filing today’s notes into long-term storage',
  },
  pfc: {
    term: 'Prefrontal Cortex (dlPFC / vmPFC)',
    plain:
      'The calm front manager of your brain that holds today’s plan, checks facts, and keeps loud feelings steady.',
    shortLabel: 'your calm front-of-brain manager',
  },
  amygdala: {
    term: 'vmPFC → Amygdala Inhibition',
    plain:
      'A calm front-of-brain brake pedal that gently turns down the alarm bell when you put an exact, honest name on a strong feeling.',
    shortLabel: 'your calm brake pedal for loud feelings',
  },
  'rule-sleep': {
    term: 'BDNF & Sleep Consolidation',
    plain:
      'Natural repair glue released by a short walk and a full night’s sleep that makes everything you practiced actually stick.',
    shortLabel: 'sleep & movement glue that locks practice in',
  },
  'corpus-callosum': {
    term: 'Corpus Callosum',
    plain:
      'The busy footbridge connecting the left and right halves of your brain so words and pictures can work together cleanly.',
    shortLabel: 'the bridge linking your left and right brain',
  },
  chunking: {
    term: 'Chunking',
    plain:
      'Bundling loose pebbles into a couple of neat handfuls so your mind carries far more without dropping anything.',
    shortLabel: 'bundling loose pieces into easy handfuls',
  },
  cerebellum: {
    term: 'Cerebellum',
    plain:
      'Your quiet inner metronome that keeps timing smooth so each step happens in rhythm instead of rushing or stalling.',
    shortLabel: 'your inner timing metronome',
  },
};

export interface FoolPhaseGuide {
  reassurance: string;
  whyHeadache: string;
  reusesWin: string;
  dayOneSummary: string;
  calmGroundRule: string;
  scienceLeadIn: string;
}

export const FOOL_PHASE_GUIDES: Record<string, FoolPhaseGuide> = {
  'phase-1': {
    reassurance:
      'This is where everyone starts—no fancy background needed. What one fool can do with a notebook and a timer, another can.',
    whyHeadache:
      'Fixes the everyday frustration of forgetting a sentence you just read, losing a phone number halfway across the room, or getting stuck overthinking instead of picking one clear thought.',
    reusesWin:
      'This is the starting toolbox. Every later phase (even the fancy ones in Year 3) simply reuses these exact Phase 1 habits—grouping, reading once, picturing steadily, and talking calmly—just stacked a little higher.',
    dayOneSummary:
      'Practice five gentle daily basics: think briskly for 1 minute without stalling, bundle long numbers into tiny groups, read one short passage cleanly without looking back, hold one calm picture in your mind, and protect 8–9 hours of sleep.',
    calmGroundRule:
      'Think of your daily targets (30–40 min Full, 15–20 min Mini, or a clean Rest day) like steady watering rather than a flood. We pause before Phase 2 until your checkpoints turn green—not to slow you down, just to make sure the floor underneath you is solid.',
    scienceLeadIn:
      'The table below names the brain wiring that responds as you practice these simple habits. You never need to memorize these names to succeed.',
  },
  'phase-2': {
    reassurance:
      'You already passed the hard part—getting started. Now we are only arranging the tools you already own into a neat 8-step pocket checklist.',
    whyHeadache:
      'Fixes the everyday tangle of agonizing over small choices, spinning in circles during a heated moment, or freezing when life hands you three options at once.',
    reusesWin:
      'Uses Phase 1’s Recording skill to catch the cold facts first, your calm Flame/Bubble steadiness to cool feelings down to 5/10 or lower, and Phase 1 Chunking to keep 3 clear choices in view at the same time.',
    dayOneSummary:
      'Run the 8-step decision checklist slowly at first (about 2 minutes) on ordinary everyday choices, until the order feels as familiar as making morning coffee.',
    calmGroundRule:
      'Always cool your feelings to 5/10 or lower before making a real decision, and never let the checklist stay inside your head—finish every run with one concrete action inside 24 hours.',
    scienceLeadIn:
      'Curious why naming a feeling turns down its volume, or why writing the first tiny step beats pure willpower? Open this drawer to see the wiring.',
  },
  'buffer-12': {
    reassurance:
      'A quiet month is not falling behind—it is how wise builders let the mortar set before putting up the second story.',
    whyHeadache:
      'Prevents the classic trap of stacking new study habits on top of half-remembered basics until everything wobbles at once.',
    reusesWin:
      'Nothing brand new here! You simply walk back through your Phase 1 and Phase 2 favorites—no new rules, just smoothing out the rough spots you noticed along the way.',
    dayOneSummary:
      'Spend Month 12 gently practicing what you already learned (20–30 minutes a day), clearing any lingering yellow checkpoints, and letting your habits feel comfortably boring.',
    calmGroundRule:
      'Treat this month as protective space—do not rush ahead into Phase 3 early. A calm consolidation month now saves several frustrated months later.',
    scienceLeadIn:
      'This explains why resting between heavy learning blocks actually speeds up long-term recall instead of slowing you down.',
  },
  'phase-3': {
    reassurance:
      'Big books and dense topics only look scary until you slice them into paragraphs. Once you see that, studying feels surprisingly calm.',
    whyHeadache:
      'Fixes the frustrating habit of highlighting an entire page, re-reading it three times, and still drawing a blank when someone asks, "Wait—what did that actually mean?"',
    reusesWin:
      'This is simply Phase 1 Chunking applied to ideas instead of digits, paired with Phase 1’s single-pass reading habit—plus a quick check where you explain the idea in plain words as if teaching a friend.',
    dayOneSummary:
      'Take one short chunk of real material, close the page, write what you remember, explain any fuzzy sentence simply out loud, and drop one clean line onto your Knowledge Map.',
    calmGroundRule:
      'Always close the page before testing yourself—peeking feels comfortable but teaches very little. Keep your 8-item recall checkpoints honest before moving into Phase 4.',
    scienceLeadIn:
      'Open this note if you want to see how closing the book and drawing a tiny concept map wire new facts into durable memory shelves.',
  },
  'phase-4': {
    reassurance:
      'Four little icons sound mystical at first—they are not. They are just shorthand labels for the exact same 8 steps you already practiced in Phase 2.',
    whyHeadache:
      'Fixes the slowness of running a long checklist when you are tired or busy in real time, and lets you look at a tough choice cleanly in 20–30 seconds.',
    reusesWin:
      'Directly shrinks your Phase 2 8-step chain into 4 quick visual reminders: SPARK (cool + name problem + 3 paths), WEB (pros/cons + futures), PRISM (regret + gut check), and BLOOM (next step inside 24 hours).',
    dayOneSummary:
      'Trace one icon at a time while saying the familiar Phase 2 words underneath, then gradually speed up from 60 seconds down to a crisp 20–30 second glance—with the exact same clarity.',
    calmGroundRule:
      'Keep every icon tied to real action: a BLOOM run only counts once you lock in a real clock time and a tiny physical step under 5 minutes.',
    scienceLeadIn:
      'Curious how a single mental sketch can trigger an entire multi-step routine almost automatically? Here are the brain notes.',
  },
  'phase-5': {
    reassurance:
      'Doing two things calmly under mild noise looks impressive from the outside, yet it is built strictly by warming up one piece at a time first.',
    whyHeadache:
      'Fixes the blank-mind feeling when someone interrupts you mid-sentence, when a clock is ticking, or when you have to keep a number in mind while walking across a busy room.',
    reusesWin:
      'Takes the same Phase 1 and Phase 2 calm habits—steady picture, clear steps, slow exhale—and simply adds mild everyday distractions (a timer, a steady walk, or background chatter) one notch at a time.',
    dayOneSummary:
      'Start easy with gentle dual tasks (like walking calmly while counting down by 3s), keep your voice or breathing steady, and stop the instant form gets sloppy—rest and try again cleanly.',
    calmGroundRule:
      'Never push stress past the point where your basic technique falls apart. Build up gently from calm room → mild noise → real-life interruptions, keeping your safety heat-gauge rule at ≤5/10.',
    scienceLeadIn:
      'Open this note to see how adding gentle, manageable pressure keeps the calm front of your brain connected even when your pulse speeds up.',
  },
  'phase-6': {
    reassurance:
      'A Memory Palace is nothing more than putting sticky notes in rooms you already know by heart—your bathroom, your bedroom, your kitchen, and your walk outside.',
    whyHeadache:
      'Fixes the endless hunt for facts, vocabulary words, formulas, and project notes that seem to drift away the moment you need them.',
    reusesWin:
      'Reuses your Phase 1 steady picture skill and simple vivid stories—just pinning each picture onto a real corner of your home instead of letting it float in empty space.',
    dayOneSummary:
      'Walk one familiar room slowly with eyes open, pick 15–20 fixed spots in order, place one loud vivid picture on each spot, and check you can jump straight to any spot in under 3 seconds. For temporary Palace 1 lists, use the 3-step Ghost-Image Clearing protocol (wait 3–7 days, 30-second scrub walk, and B&W/rain filter tag).',
    calmGroundRule:
      'Give each palace one clear job so topics never mix, wait a full 24 hours before stacking Sub-Zones on top of a spot, and keep your permanent Palaces 2–5 in bright daylight while tagging temporary lists differently.',
    scienceLeadIn:
      'Want to know why your brain remembers rooms effortlessly while forgetting bare bullet lists? Peek inside these Science Notes.',
  },
  'phase-7': {
    reassurance:
      'Spotting patterns is not a rare talent—it is simply saving the useful lessons you have already bumped into so you recognize them faster next time.',
    whyHeadache:
      'Fixes making the same mistake twice, staring at an unfamiliar problem without a starting clue, or keeping clever insights scattered across random notebooks.',
    reusesWin:
      'Pairs Phase 3’s plain-English summaries with Phase 6’s Palace 5 shelves, turning loose facts into a tidy, searchable deck of "Aha!" patterns you can pull out on demand.',
    dayOneSummary:
      'Do a short timed category brainstorm, solve one crisp logic grid or pattern card, and run the friendly Weekly Brain Shower to sort out what genuinely mattered this week.',
    calmGroundRule:
      'Favor clear, real-world patterns you actually understand over chasing big counts—every saved pattern should carry one simple rule and one concrete example from your own life.',
    scienceLeadIn:
      'Here is how sorting your lessons into named patterns helps your mind spot shortcuts without guessing blindly.',
  },
  'phase-8': {
    reassurance:
      'You built a genuinely useful set of everyday habits. From here on out, life stays light—no marathons required.',
    whyHeadache:
      'Prevents all the hard-won clarity from quietly rusting away after the novelty wears off, while keeping your daily schedule comfortably short.',
    reusesWin:
      'Simply blends your favorite 15–20 minute Phase 1–7 moves into one easy maintenance rhythm—one short walk, one quick recall, one calm check-in.',
    dayOneSummary:
      'Run the Full Stack once in a while for fun, explain one concept plainly to a beginner, and keep the gentle 15–20 minute Daily Anchor alive as a relaxed lifetime habit.',
    calmGroundRule:
      'Big "hero days" are completely optional. That quiet 15–20 minute daily anchor is the real habit worth keeping so your paths stay swept clean year after year.',
    scienceLeadIn:
      'Open this note to understand why short, steady tune-ups keep well-paved brain circuits sharp with very little time investment.',
  },
};

export interface FoolHLabGuide {
  whyHeadache: string;
  reusesWin: string;
  plainSummary: string;
}

export const FOOL_HLAB_GUIDES: Record<string, FoolHLabGuide> = {
  // H1 — Encoding & Memory
  'H1.1': {
    whyHeadache: 'Stops new facts from sliding in one ear and right back out before supper.',
    reusesWin: 'This is the foundation habit itself—separate a fact, shrink it to your own words, repeat it aloud, and picture it.',
    plainSummary: 'Four easy steps: Write it simply, Repeat it spaced out, say it Aloud clearly, and Picture something unforgettable.',
  },
  'H1.2': {
    whyHeadache: 'Shows you what actually stuck 30 minutes later—not just what felt familiar two seconds after reading.',
    reusesWin: 'Reuses H1.1 WRAP, just adding a 20–30 minute ordinary break before testing yourself.',
    plainSummary: 'Learn 10–15 items calmly, go do something totally unrelated, then see how many you still remember cleanly.',
  },
  'H1.3': {
    whyHeadache: 'Saves you from realizing at the checkout counter that you forgot the exact item you went in for.',
    reusesWin: 'Puts H1.1 WRAP straight to work on a real grocery or errand list, dropping the paper backup slowly.',
    plainSummary: 'Use your real errand list as gentle practice, keeping a pocket backup at first until you no longer need it.',
  },
  'H1.4': {
    whyHeadache: 'Stops you from finishing two dense paragraphs and realizing you have no idea what they just said.',
    reusesWin: 'Reuses H1.1 WRAP on just 5–7 important details pulled from a short passage instead of trying to memorize every comma.',
    plainSummary: 'Read once calmly, pick out the handful of key details, close the page, and write back what you remember.',
  },
  'H1.5': {
    whyHeadache: 'Keeps names, dates, and exact numbers from blurring into a vague "something about Tuesday."',
    reusesWin: 'Runs the same H1.1 WRAP habit on a short story or clip, aiming specifically for concrete details.',
    plainSummary: 'Listen once, pull out the exact who/when/where numbers, and rebuild the details clearly on paper.',
  },
  'H1.6': {
    whyHeadache: 'Trains your eye to grab a sharp mental snapshot in a few seconds instead of hesitating.',
    reusesWin: 'Simple practice for the picturing step of H1.1 WRAP before you ever build a Memory Palace.',
    plainSummary: 'Glance at a small handful of cards for 3–5 seconds, tuck them into a bigger pile, and spot them cleanly.',
  },
  'H1.7': {
    whyHeadache: 'Stops scrolling your phone right after learning from accidentally wiping out what you just worked hard to remember.',
    reusesWin: 'Pairs with every Phase 1–8 session—simply pause in quiet stillness instead of immediately opening a new screen.',
    plainSummary: 'Close your books and sit quietly with your eyes shut for 5–10 minutes (15 after big sessions) so the fresh notes can settle like wet concrete.',
  },
  'H1.8': {
    whyHeadache: 'Saves you from that awkward blank moment two seconds after shaking someone’s hand.',
    reusesWin: 'Shrinks H1.1 WRAP down to 3 seconds: say the name aloud, spot one feature, and hook a playful sound-alike image onto it.',
    plainSummary: 'Echo their name right away, notice one permanent feature, and snap a silly sound-alike picture onto it.',
  },

  // H2 — Attention & Inhibition
  'H2.1': {
    whyHeadache: 'Helps you stay with one voice or one task when the room around you gets noisy.',
    reusesWin: 'Same trick as single-pass reading, just using your ears instead of your eyes.',
    plainSummary: 'Listen calmly for one exact clue amidst background chatter without losing the thread.',
  },
  'H2.2': {
    whyHeadache: 'Stops your mind from losing track when you have to switch smoothly between two rules at once.',
    reusesWin: 'Reuses Phase 1 grouping and steadiness, now asking you to track two simple trails without rushing.',
    plainSummary: 'Alternate cleanly between two patterns (numbers/letters or spot/sound) at a steady pace—accuracy always beats frantic speed.',
  },
  'H2.3': {
    whyHeadache: 'Sharpens ordinary noticing so small changes on a desk, form, or room stop slipping past you.',
    reusesWin: 'Turns your calm card-snapshot eye (H1.6) toward everyday spaces and details.',
    plainSummary: 'Study a scene calmly for a moment, look away, and spot cleanly what moved or changed.',
  },
  'H2.4': {
    whyHeadache: 'Rebuilds the ability to finish one clear block of work without checking tabs every two minutes.',
    reusesWin: 'Same calm stillness as H1.7 Wakeful Rest, now applied to a single chosen task.',
    plainSummary: 'Pick one job, silence distractions, and stay politely with it—gently walking your focus back each time it drifts.',
  },

  // H3 — Working Memory & Speed
  'H3.1': {
    whyHeadache: 'Stops simple facts and short codes from slipping out of your mind before you can write them down.',
    reusesWin: 'Directly builds on Phase 1 Chunking—bundle letters and digits into neat little handles instead of juggling loose pieces.',
    plainSummary: 'Hold short chains and test yourself closed-book, marking each item honestly with ✓, ~, or ✗.',
  },
  'H3.2': {
    whyHeadache: 'Exposes the exact gap where you "thought" you understood an idea until you tried to say it simply.',
    reusesWin: 'Reuses Phase 1 mental arithmetic and plain-English speaking—zero jargon allowed.',
    plainSummary: 'Work a short chain in your head, then explain one idea in under 3 minutes as simply as you would to a curious neighbor.',
  },
  'H3.3': {
    whyHeadache: 'Turns a messy pile of separate facts into one clean picture you can scan in two seconds.',
    reusesWin: 'Bundles Phase 3 active-recall chunks into linked boxes with plain 1-verb arrows.',
    plainSummary: 'Reproduce short sequences cleanly and keep a tidy, uncluttered map with short 1–3 word labels.',
  },
  'H3.4': {
    whyHeadache: 'Stops the knee-jerk habit of reading slowly word-by-word or reciting patterns purely on autopilot.',
    reusesWin: 'Runs Phase 1 chains and sequences *backward*, and gives your inner voice a steady background hum so your eyes glide faster.',
    plainSummary: 'Count or recite backward gently to wake up conscious control, and glide your eyes over 3–4 word groups during speed reading.',
  },
  'H3.5': {
    whyHeadache: 'Stops you from wasting hours re-studying cards you already know while forgetting the few tricky ones.',
    reusesWin: 'Automates H1.1 WRAP’s spaced repeats into simple Day-1, Day-3, Day-7, and Day-21 review boxes.',
    plainSummary: 'Write short cards by hand and review tricky ones sooner while giving easy ones a longer holiday.',
  },
  'H3.6': {
    whyHeadache: 'Fixes the false comfort of acing 20 identical practice problems in a row and then blanking on a mixed test.',
    reusesWin: 'Mixes familiar Phase 1–3 drills together gently instead of repeating just one easy track.',
    plainSummary: 'Alternate between 2 or 3 different skills in one sitting so your brain learns to *choose* the right tool, not just repeat it.',
  },

  // H4 — Visuospatial & Palace
  'H4.1': {
    whyHeadache: 'Steadies your mental picture of locations in order—crucial for following routes and walking Memory Palaces.',
    reusesWin: 'Runs the same sequence skill as H3.1, just using visual grid spots instead of spoken digits.',
    plainSummary: 'Watch a short path of lit squares and tap them back cleanly—growing one square at a time.',
  },
  'H4.2': {
    whyHeadache: 'Catches fuzzy spots in diagrams, maps, and layouts that pure reading quietly glosses over.',
    reusesWin: 'Pairs Phase 1’s honest closed-book check with a quick pencil sketch.',
    plainSummary: 'Close the reference, sketch the layout from memory, then compare and fix only the missing lines.',
  },
  'H4.3': {
    whyHeadache: 'Stops visual clutter from muddling your memory of what goes where.',
    reusesWin: 'Scales up H2.3’s careful looking into ordered visual strings.',
    plainSummary: 'Look briefly at a tidy row of objects, cover them, and place them back in exact order.',
  },
  'H4.4': {
    whyHeadache: 'Gives vague, slippery words a solid physical home so they stop evaporating off your palace spots.',
    reusesWin: 'Upgrades H1.1’s Picture step by mentally writing the word right onto the surface before adding your scene.',
    plainSummary: 'Mentally trace each word stroke-by-stroke onto a real surface first, then park your vivid scene right on top of it.',
  },
  'H4.5': {
    whyHeadache: 'Turns slippery numbers like dates, pin codes, and measurements into concrete pictures your memory actually likes.',
    reusesWin: 'Classic Separate → Shrink → Repeat: learn 10 tiny consonant sounds once, lock a 00–99 picture bank, and optionally combine 3 into one PAO scene.',
    plainSummary: 'Stage 1 swaps single digits for easy consonant sounds; Stage 2 locks permanent 00–99 pictures (<1s); optional PAO Turbo packs 6 digits into 1 single palace spot.',
  },

  // H5 — Executive Planning
  'H5.1': {
    whyHeadache: 'Helps you think two or three moves ahead without losing track of your main point.',
    reusesWin: 'Layers Phase 1’s short word recall gently on top of a simple step-by-step puzzle.',
    plainSummary: 'Solve the 5-disk stack in clean moves while softly keeping 5 words intact in the back of your mind.',
  },
  'H5.2': {
    whyHeadache: 'Stops you from repeating the same hurried blunder across decisions, games, or projects.',
    reusesWin: 'Applies Phase 2’s calm post-decision check to one quick strategy game.',
    plainSummary: 'Play one brisk 10-minute match, then jot down the single moment a choice slipped and what calm clue you missed.',
  },
  'H5.3': {
    whyHeadache: 'Untangles messy calendars where deadlines and errands collide.',
    reusesWin: 'Uses Phase 1 Chunking and Phase 2 clear prioritizing on a mock day’s schedule.',
    plainSummary: 'Sort 6–8 tangled blocks into one tidy, overlap-free plan in under 12 minutes.',
  },
  'H5.4': {
    whyHeadache: 'Builds real-life composure for thinking clearly while your hands are busy doing ordinary chores.',
    reusesWin: 'The gentlest possible step from quiet desk drills into everyday kitchen multitasking.',
    plainSummary: 'Answer simple, calm recall questions while keeping your hands steadily busy chopping, stirring, or tidying.',
  },
  'H5.5': {
    whyHeadache: 'Prevents stalling halfway through a multi-step errand or project because you skipped Step 2.',
    reusesWin: 'Puts Phase 2’s tidy step-ordering into plain everyday tasks.',
    plainSummary: 'Lay out every step of a multi-part task in clean order before starting, checking dependencies once.',
  },
  'H5.6': {
    whyHeadache: 'Breaks rigid tunnel vision by helping you switch viewpoints smoothly under a gentle clock.',
    reusesWin: 'Runs the same playful flexibility as the Perspective Carousel inside a quick 90-second story.',
    plainSummary: 'Build a short Setup → Twist → Ending story from 3 random prompts in 90 seconds—no perfection required.',
  },

  // H6 — Dual-Task & Stress
  'H6.1': {
    whyHeadache: 'Stops your thinking from freezing the moment you walk into a meeting or move around the room.',
    reusesWin: 'Takes Phase 1 simple math and pairs it with an easy natural walking stride.',
    plainSummary: 'Keep a relaxed, even walk while calmly counting or doing small sums without stopping your feet.',
  },
  'H6.2': {
    whyHeadache: 'Keeps your words flowing smoothly even while your hands or body keep a steady beat.',
    reusesWin: 'Pairs the calm pacing of your inner metronome with simple word recall.',
    plainSummary: 'Tap or step a steady rhythm while naming items in a chosen category cleanly.',
  },
  'H6.3': {
    whyHeadache: 'Fixes missing half a speaker’s sentence the moment your pen hits the paper.',
    reusesWin: 'Combines H1.4 key-detail picking with calm note-taking.',
    plainSummary: 'Listen for the real point first, jot short clean cues, and check afterward what you accurately caught.',
  },
  'H6.4': {
    whyHeadache: 'Brings practice off the desk and into your actual commute and errands without adding extra hours.',
    reusesWin: 'Quietly reuses H1.3 list recall, H6.1 walking sums, or Landmark spots during trips you were taking anyway.',
    plainSummary: 'Turn ordinary waiting lines or short walks into low-pressure 5-minute practice runs.',
  },

  // H7 — Retrieval & Patterns
  'H7.1': {
    whyHeadache: 'Helps you find the exact blind spot where your knowledge thins out—so you study smarter, not longer.',
    reusesWin: 'Uses Phase 3’s honest closed-book check to list everything you know fast under a short timer.',
    plainSummary: 'Pick one topic, set a short timer, list every real item you know, and circle the gaps calmly.',
  },
  'H7.2': {
    whyHeadache: 'Stops unfamiliar puzzles and work problems from feeling brand new every single time.',
    reusesWin: 'Saves your clearest lessons from Phases 3–6 into neat, reusable pattern cards.',
    plainSummary: 'Run one timed logic grid or Sudoku and keep your pattern cards tidy so recurring structures jump right out.',
  },
  'H7.3': {
    whyHeadache: 'Clears the mental clutter that piles up quietly across a busy week.',
    reusesWin: 'Like tidying your desk every Friday—one gentle review using Phase 2 calm and Phase 3 sorting.',
    plainSummary: 'Spend one calm weekly sit-down rinsing out loose worries, locking key wins, and resetting for Monday.',
  },

  // H8 — System Integration
  'H8.1': {
    whyHeadache: 'Lets you see—calmly and honestly—how all your familiar small pieces fit together in one smooth run.',
    reusesWin: 'Nothing brand new here! Just runs your trusted Phase 1–7 habits back-to-back as one clean tune-up.',
    plainSummary: 'Walk through the combined challenge steadily like a dress rehearsal, pausing wherever a seam feels stiff.',
  },
  'H8.2': {
    whyHeadache: 'Confirms you truly own a skill—if you can explain it warmly to a beginner, you really understand it.',
    reusesWin: 'Upgrades Phase 3’s Feynman check into a full friendly walkthrough with zero jargon.',
    plainSummary: 'Teach one concept or skill calmly in plain everyday language until a newcomer nods "Oh, that makes sense!"',
  },
  'H8.3': {
    whyHeadache: 'Protects everything you built on busy, tired, or travel days without asking for an hour of your life.',
    reusesWin: 'Distills the entire 42-month toolbox down to one friendly 15–20 minute daily tune-up.',
    plainSummary: 'Just 15–20 calm minutes a day—small enough to keep for years, strong enough to keep every path swept clear.',
  },
};

export const FOOL_APPENDIX_A_GUIDES: Record<
  string,
  { whyHeadache: string; reusesWin: string }
> = {
  cornell: {
    whyHeadache: 'Stops pages of messy lecture notes from becoming unreadable walls of text two weeks later.',
    reusesWin: 'Splits your page cleanly into cues, notes, and one summary line so H3.1 self-testing works instantly.',
  },
  elaborative: {
    whyHeadache: 'Fixes facts that feel shallow and vanish right before an exam.',
    reusesWin: 'Just two plain questions ("Why is this true?" and "What does this remind me of?") feeding H1.1 WRAP.',
  },
  'story-link': {
    whyHeadache: 'Turns dry, unrelated shopping or study lists into one silly, sticky tale.',
    reusesWin: 'Reuses the playful picture-linking you already practiced in Phase 1.',
  },
  keyword: {
    whyHeadache: 'Stops foreign words from bouncing right off your memory after five minutes.',
    reusesWin: 'Same sound-alike picture hook as H1.8 Names & Faces, just parked inside Palace 2.',
  },
  'number-pegs': {
    whyHeadache: 'Gives you a quick disposable 1–10 notepad in your head without crowding your permanent palaces.',
    reusesWin: 'Simpler cousin of H4.5 Major System—simple rhymes (1=gun, 2=shoe...) locked once.',
  },
  'binary-systems': {
    whyHeadache: 'Stops strings of 1s and 0s from looking like identical visual static.',
    reusesWin: 'Applies H4.5’s chunk-into-image trick to 3-digit binary groups.',
  },
  'memory-town': {
    whyHeadache: 'Gives big encyclopedic subjects breathing room when 5 palaces start feeling cozy.',
    reusesWin: 'Simply scales Phase 6’s familiar rooms up to a neighborhood of buildings.',
  },
  'auditory-musical': {
    whyHeadache: 'Rescues stubborn exact wordings or quotes that just refuse to turn into pictures.',
    reusesWin: 'Borrows your steady background tune (Inner Symphony) so rhythm carries the words smoothly.',
  },
  'symbol-lexicon': {
    whyHeadache: 'Stops math symbols like ∫, ∑, √, or π from looking like vague squiggles inside your palace.',
    reusesWin: 'Just like H4.5 gives every digit pair a fixed picture, this gives every symbol one permanent prop—plus Ceiling/Floor spots for fractions.',
  },
};

export const FOOL_FORGE_STATION_PLAIN: Record<number, { why: string; cue: string }> = {
  0: {
    why: 'Trying to solve a tough choice while agitated is like reading a map during a windstorm.',
    cue: 'Check your heat from 0 to 10 first. If it is above 5, cool down for two minutes before moving on.',
  },
  1: {
    why: 'Vague feelings ("I feel kinda bad") stay noisy until you pin an honest word on them.',
    cue: 'Pick one plain, exact emotion word and let it settle out in the open.',
  },
  2: {
    why: 'Separates what actually happened on camera from the scary story running in your head.',
    cue: 'Write just the cold, neutral facts—no guessing motives yet.',
  },
  3: {
    why: 'Most tough dilemmas hide one simple need that feels threatened.',
    cue: 'Circle the one core need sitting underneath (Safety, Connection, Growth, Freedom, or Meaning).',
  },
  4: {
    why: 'Listing only two options often creates a false trap.',
    cue: 'Calmly put at least three real options on the table—even one playful wildcard.',
  },
  5: {
    why: 'Short-term comfort and long-term peace often disagree.',
    cue: 'Peek gently down the road: what happens in 10 minutes, 10 months, and 3 years?',
  },
  6: {
    why: 'Checks the choice from more than one chair so you do not miss a blind spot.',
    cue: 'Listen calmly to facts, feelings, risks, and upside—then pick your best honest finalist.',
  },
  7: {
    why: 'A decision kept purely in your head dissolves by tomorrow morning.',
    cue: 'Write one tiny physical step under 5 minutes and lock an exact clock time inside 24 hours.',
  },
};

export interface FoolSimpleWhyGuide {
  whyHeadache: string;
  reusesWin: string;
}

/**
 * Plain-English "Why do this?" & "Reuses earlier win" cards for every Drill Bench simulator.
 * Displayed cleanly above each drill when Fool Mode is ON.
 */
export const FOOL_DRILL_GUIDES: Record<string, FoolSimpleWhyGuide> = {
  speed: {
    whyHeadache: 'Gets your thoughts warmed up quickly so your mind stops feeling sluggish when you sit down to work.',
    reusesWin: 'Same tiny trick every time: keep each step small and steady, then let speed grow naturally.',
  },
  chunking: {
    whyHeadache: 'Long strings of digits slip right out of your head when treated as separate loose pieces.',
    reusesWin: 'Bundles digits into 3–4 small friendly groups—the core habit reused across reading and planning.',
  },
  recording: {
    whyHeadache: 'Most people skim a page and forget 80% of it before dinner.',
    reusesWin: 'Applies the chunking habit to sentences: group the idea, say it aloud, and recall it closed-book.',
  },
  wrap: {
    whyHeadache: 'Dry facts slide right off your memory unless you give them a shape, picture, or short story.',
    reusesWin: 'Reuses your Phase 1 imagery and chunking to turn flat lists into lively scenes that stick.',
  },
  cards: {
    whyHeadache: 'Sharpens how fast your eye can catch a crisp image before the mental picture fades.',
    reusesWin: 'Same slow-then-steady rhythm as Speed Thinking, applied to quick visual flashes.',
  },
  wakefulrest: {
    whyHeadache: 'Checking your phone right after learning wipes fresh notes before they can settle.',
    reusesWin: 'Gives your brain the quiet pause it needs so Phase 1 recall work actually locks in.',
  },
  namesfaces: {
    whyHeadache: 'Prevents that awkward moment when a brand-new name vanishes two seconds after a handshake.',
    reusesWin: 'Reuses WRAP imagery: pin one playful sound-alike picture onto one real feature of the face.',
  },
  auditory: {
    whyHeadache: 'Helps you follow spoken numbers, directions, and conversations without asking people to repeat.',
    reusesWin: 'Runs your Phase 1 Chunking habit through your ears instead of your eyes.',
  },
  trail: {
    whyHeadache: 'Stops your mind from losing its place when jumping cleanly between two tracks (numbers and letters).',
    reusesWin: 'Builds on Speed Thinking rhythm while adding a gentle switching cue.',
  },
  visualdiff: {
    whyHeadache: 'Trains your eye to catch tiny details you would normally skim right past.',
    reusesWin: 'Pairs your calm visual steadiness from Card Flash with slow, honest checking.',
  },
  wm: {
    whyHeadache: 'Helps you hold a few moving numbers or steps in mind without reaching for a scratchpad every time.',
    reusesWin: 'Runs your Phase 1 3–4 item grouping habit one small link at a time.',
  },
  spacedcards: {
    whyHeadache: 'Stops you from re-studying facts you already know while forgetting the tricky ones right before you need them.',
    reusesWin: 'Turns Phase 3 closed-book recall into a calm 5-box schedule so nothing slips away.',
  },
  interleaved: {
    whyHeadache: 'Practicing one identical problem ten times makes you feel ready—then a mixed real-life problem throws you off.',
    reusesWin: 'Shuffles drills you already know so you practice spotting WHICH tool fits first.',
  },
  corsi: {
    whyHeadache: 'Steadies your mental map so you can replay a sequence of spots in exact order without losing the thread.',
    reusesWin: 'Reuses the same calm spot-by-spot tracking you practiced in your Bathroom Palace.',
  },
  drawscribe: {
    whyHeadache: 'Keeps blurry mental pictures sharp enough to turn around, rearrange, and sketch cleanly.',
    reusesWin: 'Builds straight on Phase 1 mental imagery—one clean line or corner at a time.',
  },
  majorsystem: {
    whyHeadache: 'Raw digits like PINs, dates, and measurements have no hooks, so they vanish overnight.',
    reusesWin: 'Reuses your familiar palace spots by turning digit pairs into vivid everyday objects.',
  },
  nback: {
    whyHeadache: 'Helps you keep track of what just happened while still paying attention to what is happening right now.',
    reusesWin: 'Stretches the same small working-memory bench you trained with Chunking—slowly and calmly.',
  },
  reverse: {
    whyHeadache: 'Builds a calm mental brake so knee-jerk habits do not hijack your focus when you switch rules.',
    reusesWin: 'Takes your familiar Speed Thinking sequence and simply walks it backward.',
  },
  viz: {
    whyHeadache: 'Racing thoughts, foggy focus, or heated feelings can stall any session before it even starts.',
    reusesWin: 'Gives you three calm 1-minute resets—hold a steady picture, guard your bubble, or cool off heat first.',
  },
  study: {
    whyHeadache: 'Passive rereading feels productive while quietly leaving very little in your head.',
    reusesWin: 'Reuses Phase 1 Recording: read one slice, close the page, and explain it like you are teaching a friend.',
  },
  speedread: {
    whyHeadache: 'Stops you from reading one word at a time and re-reading the same line over and over.',
    reusesWin: 'Applies Phase 1 Chunking to whole phrases so your eyes glide calmly in small thought groups.',
  },
  focus: {
    whyHeadache: 'Gentle phone glances and micro-drifts break deep work into scattered five-minute scraps.',
    reusesWin: 'Uses the same steady calm pace from earlier drills—just held cleanly for a longer single block.',
  },
  hanoi: {
    whyHeadache: 'Helps you plan several moves ahead without dropping the simple reminder you are holding in mind.',
    reusesWin: 'Combines Phase 1 verbal grouping with calm step-by-step look-ahead planning.',
  },
  schedule: {
    whyHeadache: 'Prevents overlapping commitments and messy calendars from draining your energy all day.',
    reusesWin: 'Lays moving blocks out side by side using the same chunk-and-check habit from Phase 2.',
  },
  dualtask: {
    whyHeadache: 'Real life asks you to think clearly while walking, talking, or dealing with noise around you.',
    reusesWin: 'Lets your well-practiced movement run on quiet autopilot so your front mind stays clear.',
  },
  sudoku: {
    whyHeadache: 'Eliminates rushing and guessing under a clock—two habits that cause easy avoidable errors.',
    reusesWin: 'Trains clean rule-checking at a steady tempo, just like your calm Exit Gate reviews.',
  },
  fluency: {
    whyHeadache: 'Opens up faster word and idea recall when you feel stuck searching for the right example.',
    reusesWin: 'Reuses Phase 1 speed flow while grouping answers into neat mini-categories.',
  },
  rituals: {
    whyHeadache: 'Gives you reliable short routines to shift perspectives, sweep your palaces, and keep rusty skills fresh.',
    reusesWin: 'Bundles your favorite Phase 1–6 habits into quick timed walks you can run anytime.',
  },
  decision: {
    whyHeadache: 'Stops tough choices from looping in your head for hours or turning into tired 50/50 deadlocks.',
    reusesWin: 'Runs the same 8 calm steps from Phase 2—or compresses them into 4 quick visual reminders once familiar.',
  },
};

export const FOOL_PALACE_TAB_GUIDES: Record<string, FoolSimpleWhyGuide> = {
  palaces: {
    whyHeadache: 'Trying to memorize long lists in empty air leads to blanks and frustration.',
    reusesWin: 'Reuses rooms you already know by heart—pin one vivid object to one exact spot.',
  },
  patterns: {
    whyHeadache: 'Solving the exact same kind of mistake twice wastes time and energy.',
    reusesWin: 'Turns every lesson learned into a simple reusable "If this happens, try this" note.',
  },
  knowledge: {
    whyHeadache: 'Loose notes scattered across chapters never connect into one big picture.',
    reusesWin: 'Links ideas onto one tidy map the way doorways link rooms across your palaces.',
  },
  models: {
    whyHeadache: 'Memorizing a hundred separate trivia facts feels heavy when one simple rule explains them all.',
    reusesWin: 'Reuses Phase 3 chunking to compress big topics down into a handful of plain-English rules.',
  },
};

export const FOOL_SCORECARD_TAB_GUIDES: Record<string, FoolSimpleWhyGuide> = {
  scorecard: {
    whyHeadache: 'Guessing whether to push harder or take a breather usually leads to burnout or stalling.',
    reusesWin: 'Uses three tiny ticks (Full, Mini, Rest) and one honest Sunday check-in to guide your pace calmly.',
  },
  gates: {
    whyHeadache: 'Moving ahead on shaky basics causes avoidable stalls a few months down the road.',
    reusesWin: 'Reuses the same friendly check-in habit at every phase boundary so each new step feels sturdy.',
  },
  logbook: {
    whyHeadache: 'It is easy to forget how far you have come or lose months of notes on a single browser reset.',
    reusesWin: 'Keeps every session and backup in one tidy drawer you can review or save in seconds.',
  },
};

/**
 * Helper: Safely softens intimidating UI labels when Fool Mode is active.
 * Always returns the exact original label in Standard Mode.
 */
export function softenLabel(label: string, isFoolMode: boolean): string {
  if (!isFoolMode) return label;
  return CALM_LABEL_MAP[label] ?? label;
}
