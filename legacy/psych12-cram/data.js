// ===== CONTENT: 72 concepts across 4 chapters =====
const CH = {
  m: { n: 1, name: "Methodology" },
  b: { n: 2, name: "Biology of Mind & Consciousness" },
  d: { n: 3, name: "Developing Through the Life Span" },
  s: { n: 12, name: "Social Psychology" }
};

// id, term, definition, example, memory trick
const C = [
// ---------- CHAPTER 1 ----------
{id:"m1",t:"Psychology",d:"The science of behavior and mental processes. Behavior is anything you can observe. Mental processes are internal experiences like thoughts, feelings, and memories.",e:"Studying why students cram, how memory works, and why people go along with a group all fall under psychology.",k:"Two parts: Behavior (what you DO) + Mental processes (what you THINK and FEEL)."},
{id:"m2",t:"Biopsychosocial approach",d:"An integrated approach that explains behavior using three levels of analysis: biological, psychological, and social-cultural.",e:"Explaining a teen's depression through genes and brain chemistry (bio), negative thinking habits (psycho), and loneliness or cultural pressure (social).",k:"Bio-Psycho-Social = Body, Mind, World."},
{id:"m3",t:"Hindsight bias",d:"The tendency to believe, after learning an outcome, that you would have predicted it. The 'I knew it all along' phenomenon.",e:"After a team loses, fans say 'I knew that strategy would fail,' even though they cheered for it before the game.",k:"HINDsight = looking BEHIND you. It happens AFTER you know the outcome."},
{id:"m4",t:"Overconfidence",d:"The tendency to think we know more than we do, or to be more certain of our judgments than we should be.",e:"A student is sure an essay will take 2 hours. It takes 6.",k:"Overconfidence = too sure about NOW or the FUTURE. Hindsight bias = too sure about the PAST."},
{id:"m5",t:"Case study",d:"A descriptive method where one individual or group is studied in depth, hoping to reveal universal principles.",e:"Doctors studied Phineas Gage in detail after an iron rod passed through his frontal lobe and changed his personality.",k:"One CASE file, lots of detail. Weakness: one person may not represent everyone."},
{id:"m6",t:"Naturalistic observation",d:"Watching and recording behavior in its natural setting without trying to change or control the situation.",e:"Researchers record how often students check their phones in the cafeteria without interacting with anyone.",k:"Natural setting + no interference. It DESCRIBES behavior but cannot EXPLAIN its cause."},
{id:"m7",t:"Survey",d:"A descriptive method for collecting self-reported attitudes or behaviors from a group, usually by questioning a representative, random sample. Results are sensitive to wording effects.",e:"Asking 1,000 randomly chosen Grade 12 students how many hours they sleep on school nights.",k:"Survey = ASK people. Watch out: small changes in wording change the answers."},
{id:"m8",t:"Sampling",d:"Choosing the people to study. A random sample gives every member of the population an equal chance of being picked, so the sample fairly represents the population.",e:"Drawing 200 names at random from the full school list instead of only surveying your friends.",k:"Random sample = fair picture. A huge biased sample is still biased."},
{id:"m9",t:"Positive and negative correlation",d:"A correlation shows how strongly two factors vary together (from -1.00 to +1.00). Positive: both rise or fall together. Negative: as one rises, the other falls. Correlation does NOT prove causation.",e:"Positive: more study hours, higher grades. Negative: more screen time before bed, fewer hours of sleep.",k:"Positive = same direction. Negative = opposite directions. 'Negative' does not mean weak. -0.85 is stronger than +0.30."},
{id:"m10",t:"Experiment",d:"A research method where the researcher manipulates one or more factors (independent variables) to observe their effect on a behavior or mental process (dependent variable), using random assignment to control other factors.",e:"Randomly assigning students to study with music or in silence, then comparing their test scores.",k:"Only an EXPERIMENT shows cause and effect, because the researcher MANIPULATES something and RANDOMLY ASSIGNS people."},
{id:"m11",t:"Independent and dependent variables",d:"Independent variable (IV): the factor the experimenter manipulates. Dependent variable (DV): the outcome that gets measured, which may change because of the IV.",e:"Testing whether caffeine affects reaction time: caffeine amount = IV, reaction time = DV.",k:"IV = I change it. DV = it Depends on the IV (it's the Data you collect)."},
{id:"m12",t:"Controls",d:"Ways researchers keep everything equal except the independent variable. Includes the control group (no treatment, used for comparison), random assignment to groups, and identical conditions.",e:"In a drug trial, the control group gets a sugar pill while the experimental group gets the real drug. Everything else stays the same.",k:"Experimental group = gets the treatment. Control group = the comparison baseline."},
{id:"m13",t:"Confounding variables",d:"A factor other than the independent variable that might produce an effect in a study, making it unclear what caused the result.",e:"Testing if music helps studying, but the music group studies in the morning and the silent group studies late at night. Time of day is a confound.",k:"CONfound = CONfuses the results. Ask: 'What ELSE was different between the groups?'"},
{id:"m14",t:"Placebo",d:"An inactive substance or condition (like a sugar pill) given in place of the real treatment. The placebo effect is any result caused only by a person's expectations.",e:"Students given 'focus pills' that are candy report feeling more focused.",k:"Belief does the work, not the pill. Double-blind studies rule out the placebo effect."},
{id:"m15",t:"Debriefing",d:"The explanation given to participants AFTER a study, including its true purpose and any deception used.",e:"After a study that used a fake purpose, the researcher explains the real goal and why the deception was needed.",k:"DE-brief = at the END. Informed consent = at the START."},
{id:"m16",t:"Informed consent",d:"Giving potential participants enough information about a study to decide whether to take part, including the risks and their right to withdraw at any time.",e:"Before a sleep study, participants learn what they will do, the risks, and that they can quit anytime. Then they sign a form.",k:"INFORMED (told what will happen) + CONSENT (agree to it) = before the study begins."},
{id:"m17",t:"Validity",d:"The extent to which a test or study measures or predicts what it is supposed to. (Reliability is different: it means consistent results.)",e:"A 'driving skill' test that only asks about car colours has no validity.",k:"VALID = measures what it CLAIMS to measure. A test can be reliable (consistent) but still not valid."},
// ---------- CHAPTER 2 ----------
{id:"b1",t:"Neurons",d:"Nerve cells, the basic building blocks of the nervous system. Dendrites receive messages, the cell body (soma) processes them, the axon sends them, and the myelin sheath insulates the axon to speed up signals.",e:"When you touch a hot pan, neurons carry the signal to your spinal cord and brain in milliseconds.",k:"Dendrites Detect (receive). Axons send Away. Myelin = insulation that speeds things up."},
{id:"b2",t:"Threshold",d:"The level of stimulation required to trigger a neural impulse. If excitatory signals minus inhibitory signals pass the threshold, the neuron fires.",e:"A feather's touch may not make a neuron fire, but a firmer press crosses the threshold.",k:"Threshold = the doorway. Below it: nothing. At or above it: the neuron fires fully."},
{id:"b3",t:"Synapses",d:"The junction between the axon tip of a sending neuron and the dendrite or cell body of the receiving neuron. The tiny gap is the synaptic gap. Neurotransmitters cross it to pass the message on.",e:"Antidepressants like SSRIs work at the synapse by blocking the reuptake of serotonin so more stays in the gap.",k:"Synapse = the gap where neurons 'talk' using chemical messengers (neurotransmitters)."},
{id:"b4",t:"Sensory and motor neurons",d:"Sensory (afferent) neurons carry messages from the body's receptors INWARD to the brain and spinal cord. Motor (efferent) neurons carry instructions OUTWARD from the brain and spinal cord to muscles and glands. Interneurons connect them.",e:"You step on a tack: sensory neurons send 'pain' to the spinal cord, then motor neurons tell your leg to pull away.",k:"SAME: Sensory = Afferent, Motor = Efferent. Afferent Arrives. Efferent Exits."},
{id:"b5",t:"Reticular formation",d:"A nerve network running through the brainstem into the thalamus. It controls arousal (alertness and wakefulness) and filters incoming stimuli.",e:"Stimulating a sleeping cat's reticular formation woke it instantly. Cutting it left the cat in a coma.",k:"Reticular formation = the 'rouser.' It keeps you awake and alert."},
{id:"b6",t:"Cerebellum",d:"The 'little brain' at the back of the brainstem. It coordinates voluntary movement and balance, and helps with nonverbal learning and memory (like riding a bike).",e:"Police sobriety tests (walk a straight line, touch your nose) check the cerebellum, which alcohol impairs.",k:"CereBELLum: think of a BALLerina. Balance and coordination."},
{id:"b7",t:"Hippocampus",d:"A seahorse-shaped structure in the limbic system that helps process explicit (conscious) memories of facts and events for storage.",e:"Patient H.M. had his hippocampus removed. He could no longer form new memories of facts or people, but he could still learn new motor skills.",k:"Hippo-CAMPUS: new memories go to 'campus' to get processed and saved."},
{id:"b8",t:"Parietal lobes",d:"The part of the cerebral cortex at the top and toward the back of the head. It holds the somatosensory cortex, which processes touch and body position, and helps with spatial reasoning.",e:"Feeling a tap on your shoulder and knowing exactly where it was uses your parietal lobes.",k:"PARietal = Pressure And Reach: touch and body position. Sits on top of your head."},
{id:"b9",t:"Occipital lobes",d:"The part of the cerebral cortex at the back of the head. It contains the visual cortex, which receives information from the visual fields.",e:"A hard hit to the back of the head can make you 'see stars' because it disrupts the occipital lobes.",k:"OCCipital = OCular (eyes). Vision is processed at the BACK of the brain."},
{id:"b10",t:"Frontal lobes",d:"The part of the cerebral cortex behind the forehead. Handles planning, judgment, decision-making, and impulse control. Contains the motor cortex (voluntary movement) and Broca's area (speech production).",e:"Phineas Gage's frontal lobe damage made him impulsive and rude, but his memory stayed intact.",k:"FRONTal = in FRONT: planning ahead, decisions, impulse control, and movement."},
{id:"b11",t:"Corpus callosum",d:"A large band of neural fibers connecting the two brain hemispheres and carrying messages between them.",e:"Surgeons sometimes cut the corpus callosum in severe epilepsy to stop seizures spreading between hemispheres.",k:"Corpus callosum = the bridge between the left and right brain."},
{id:"b12",t:"Split brain research (Gazzaniga)",d:"Michael Gazzaniga (with Roger Sperry) studied patients whose corpus callosum was cut. Information from the LEFT visual field goes to the RIGHT hemisphere, and vice versa. Since the left hemisphere usually controls speech, patients could name only what appeared in the right visual field.",e:"'HE·ART' was flashed with 'HE' on the left and 'ART' on the right. Patients SAID 'art' (left hemisphere) but POINTED to 'he' with their left hand (right hemisphere).",k:"Wiring is crossed. Left visual field → right hemisphere. The LEFT hemisphere TALKS."},
{id:"b13",t:"Consciousness",d:"Our awareness of ourselves and our environment. It shifts between states like focused attention, daydreaming, sleep, and dreaming.",e:"Noticing that you're tired right now and deciding to keep studying is consciousness at work.",k:"Consciousness = awareness of SELF + SURROUNDINGS."},
{id:"b14",t:"Selective attention",d:"Focusing conscious awareness on one particular stimulus while ignoring others. Related effects: the cocktail party effect, inattentional blindness, and change blindness.",e:"In the famous 'gorilla' video, about half the people counting basketball passes miss a person in a gorilla suit walking through.",k:"Your attention is a spotlight. Anything outside the spotlight goes unnoticed."},
{id:"b15",t:"Circadian rhythm",d:"The body's internal biological clock: regular bodily rhythms (body temperature, alertness) on a roughly 24-hour cycle. Light is the main cue that resets it.",e:"Jet lag is a circadian rhythm problem. Teens' rhythms also shift later during puberty, so they feel alert late at night.",k:"Circa = about, dies = day. An 'about a day' rhythm."},
{id:"b16",t:"REM sleep",d:"Rapid eye movement sleep: a recurring sleep stage when vivid dreams usually happen. The brain is highly active but the muscles are relaxed and nearly paralyzed, so it's called paradoxical sleep.",e:"After missing REM sleep, people spend extra time in REM the next night. This is REM rebound.",k:"REM = Rapid Eye Movement = dReaMs. Busy brain, still body."},
{id:"b17",t:"Insomnia",d:"Recurring problems falling asleep or staying asleep.",e:"A student lies awake for two hours most nights for a month, worrying about school.",k:"IN-somnia = can't get INto sleep (or stay in it). Sleeping pills often make it worse long-term."},
{id:"b18",t:"Sleep deprivation",d:"Not getting enough sleep. Effects include poor concentration and memory, irritability, depression risk, a weaker immune system, weight gain, slower reactions, and more accidents.",e:"Teens need about 8 to 10 hours. Drowsy drivers cause many crashes.",k:"Less sleep = worse memory, mood, immunity, and reaction time. All-nighters hurt recall."},
{id:"b19",t:"Neural activation",d:"How a neuron fires. When stimulation passes the threshold, an electrical impulse (action potential) travels down the axon. Firing is all-or-none: every impulse has the same strength. Stronger stimuli make more neurons fire, and fire more often.",e:"A light squeeze and a hard squeeze trigger equally strong impulses. The hard squeeze activates more neurons, more often.",k:"All-or-none: a neuron fires at full strength or not at all. Intensity = how MANY fire and how OFTEN."},
// ---------- CHAPTER 3 ----------
{id:"d1",t:"Developmental psychology",d:"The branch of psychology that studies physical, cognitive, and social change throughout the life span.",e:"Studying how a child's thinking changes from age 2 to 12, or how memory changes in old age.",k:"Womb to tomb. Three areas: physical, cognitive, social."},
{id:"d2",t:"Teratogens",d:"Agents, such as chemicals and viruses, that can reach the embryo or fetus during prenatal development and cause harm.",e:"Alcohol is a teratogen. Heavy drinking during pregnancy can cause fetal alcohol syndrome (FAS).",k:"Teratogens = harmful outside agents that cross the placenta."},
{id:"d3",t:"Embryo / zygote / fetus",d:"Prenatal stages in order. Zygote: the fertilized egg, first 2 weeks of rapid cell division. Embryo: about 2 weeks through the 2nd month, when organs begin to form. Fetus: from 9 weeks after conception until birth.",e:"At 5 weeks, the developing human is an embryo. At 20 weeks, it's a fetus.",k:"'Zebras Eat Fruit': Zygote → Embryo → Fetus."},
{id:"d4",t:"Maturation",d:"Biological growth processes that enable orderly changes in behavior, relatively uninfluenced by experience. It follows a built-in genetic timetable.",e:"Babies everywhere sit, crawl, and walk in the same order, whether or not anyone teaches them.",k:"Maturation = nature's timetable. Practice can't make a baby walk before the body is ready."},
{id:"d5",t:"Assimilation",d:"Interpreting new experiences in terms of your existing schemas (mental frameworks). From Piaget.",e:"A toddler who knows 'doggy' sees a cat and calls it 'doggy.' She fits the new animal into her old schema.",k:"ASSIMILATE = make it SIMILAR. Squeeze new info into an old box."},
{id:"d6",t:"Accommodation",d:"Adapting your current schemas to fit new information. From Piaget.",e:"After learning that cats meow and don't fetch, the toddler creates a new 'kitty' schema separate from 'doggy.'",k:"ACCOMMODATE = make room. Build a new box or change the old one."},
{id:"d7",t:"Object permanence",d:"The awareness that things continue to exist even when you can't see them. Develops around 8 months, in Piaget's sensorimotor stage.",e:"Peekaboo delights young babies because, to them, your face disappears and reappears.",k:"Out of sight is no longer out of mind."},
{id:"d8",t:"Egocentrism",d:"In Piaget's theory, the preoperational child's difficulty taking another person's point of view (about ages 2 to 7).",e:"A 3-year-old 'hides' by covering her own eyes, thinking that if she can't see you, you can't see her.",k:"EGO-centric = me-centred. 'Everyone sees what I see.'"},
{id:"d9",t:"Secure attachment",d:"A strong emotional bond where an infant feels safe: explores comfortably while the caregiver is present, is upset when they leave, and seeks contact when they return. Measured in Ainsworth's Strange Situation.",e:"A securely attached 1-year-old plays happily, cries when mom leaves, then runs to her and calms down when she returns.",k:"Secure = 'safe base': explore, miss, reunite."},
{id:"d10",t:"Harlow's monkey studies",d:"Harry Harlow raised infant monkeys with two artificial mothers: a wire one that gave milk and a soft cloth one that didn't. The monkeys clung to the cloth mother, showing that contact comfort, not food, drives attachment.",e:"When frightened, the monkeys ran to the cloth mother for comfort, even though the wire mother fed them.",k:"Harlow: hugs over food. Comfort beats milk."},
{id:"d11",t:"Authoritative parenting",d:"Parents are both demanding and responsive. They set clear rules and enforce them, but explain their reasons and encourage open discussion. Linked to the highest self-esteem, self-reliance, and social competence.",e:"'Curfew is 11 because you need sleep for school. For a special event, let's talk about it.'",k:"authoriTATive = TALKative. Rules + reasons + warmth."},
{id:"d12",t:"Authoritarian parenting",d:"Parents impose rules and expect obedience without explanation or discussion.",e:"'You'll be home by 9. No discussion. Because I said so.'",k:"authoriTARIAN = TYRANT. Strict rules, no reasons."},
{id:"d13",t:"Permissive parenting",d:"Parents give in to their children's desires. They make few demands, set few rules, and use little punishment.",e:"A parent lets their 13-year-old stay up as late as they want because they don't want to upset them.",k:"PERMISSIVE = PERMISSION for everything. Warm but few limits."},
{id:"d14",t:"Puberty",d:"The period of sexual maturation, when a person becomes capable of reproducing. Includes a growth spurt and the development of primary sex characteristics (reproductive organs) and secondary sex characteristics (breasts, deeper voice, body hair).",e:"Voice deepening, a growth spurt, and body hair are all signs of puberty.",k:"Primary = reproductive organs. Secondary = the visible extras (voice, hair, breasts)."},
{id:"d15",t:"Kohlberg's 3 stages of moral development",d:"Lawrence Kohlberg's three levels of moral reasoning. 1. Preconventional: follow rules to avoid punishment or gain rewards. 2. Conventional: follow laws and rules to gain approval or keep social order. 3. Postconventional: act on basic rights and self-chosen ethical principles, even if that breaks a law.",e:"'Should Heinz steal a drug to save his dying wife?' Pre: 'No, he'll go to jail.' Conventional: 'No, stealing is against the law.' Post: 'Yes, a life matters more than property.'",k:"Pre = ME (punishment/reward). Conventional = SOCIETY (rules/approval). Post = PRINCIPLES. The REASON decides the stage, not the yes or no."},
{id:"d16",t:"Role confusion",d:"In Erikson's theory, the negative outcome of adolescence: an unclear, confused sense of who you are, what you value, and where your life is going.",e:"A 17-year-old keeps switching friend groups, styles, and goals and says, 'I honestly don't know who I am.'",k:"Role confusion = no clear identity. 'Which role is the real me?'"},
{id:"d17",t:"Erikson's adolescence stage",d:"Identity vs. role confusion (teens into early 20s). The task is to form a sense of self by testing different roles and combining them into one identity.",e:"Trying out clubs, values, and career ideas, then settling on 'I'm a future engineer who values family and creativity.'",k:"Teens: IDENTITY vs. ROLE CONFUSION. The question is 'Who am I?'"},
{id:"d18",t:"Physical changes in adulthood",d:"Muscle strength, reaction time, sensory sharpness, and heart output peak in the mid-twenties, then decline slowly. Women go through menopause (end of menstruation) around age 50. Men decline more gradually. In late adulthood, neural processing slows and senses and immunity weaken. Exercise slows these changes.",e:"A 45-year-old runner is slower than at 25 but may still beat an inactive 25-year-old.",k:"Peak in the mid-20s, then slow decline. Menopause about 50. Use it or lose it."},
{id:"d19",t:"Social clock",d:"The culturally preferred timing of social events such as marriage, parenthood, and retirement.",e:"Feeling pressure to finish school, start a career, and marry by a certain age because 'that's when people do it.'",k:"Social CLOCK = society's schedule for life events. It changes across cultures and generations."},
{id:"d20",t:"Erikson's integrity",d:"Integrity vs. despair (late adulthood). A person who looks back and feels life was meaningful achieves integrity. One who feels regret and failure experiences despair.",e:"An 80-year-old says, 'I made mistakes, but I raised a loving family and I'm proud of my life.' That's integrity.",k:"Integrity = elders look BACK with satisfaction. Despair = looking back with regret."},
// ---------- CHAPTER 12 ----------
{id:"s1",t:"Fundamental attribution error",d:"When explaining someone else's behavior, the tendency to overestimate their personality and underestimate the situation.",e:"Someone cuts you off in traffic and you think 'What a jerk,' instead of 'Maybe they're rushing to the hospital.'",k:"FAE: blame the PERSON, forget the SITUATION. (We do the opposite for ourselves.)"},
{id:"s2",t:"Foot-in-the-door phenomenon",d:"The tendency for people who agree to a small request to later agree to a larger one.",e:"A friend borrows a pencil, then later asks to borrow $20. You're more likely to say yes because you already agreed once.",k:"Get a foot in the door (small yes), then push it open (big yes)."},
{id:"s3",t:"Roles",d:"A set of expectations (norms) about a social position, defining how people in that position should behave. Acting out a role tends to change your attitudes.",e:"A new teacher feels awkward at first, but after weeks of acting like a teacher, the role feels natural.",k:"Role = the script for a position (student, coach, guard)."},
{id:"s4",t:"Zimbardo's experiment",d:"The Stanford Prison Experiment (1971). Philip Zimbardo randomly assigned male college students to be guards or prisoners in a mock prison. Guards became cruel and prisoners became distressed, so the study was stopped after 6 days. It showed the power of roles and situations. It's also heavily criticized for ethical problems.",e:"Ordinary, healthy students began humiliating 'prisoners' within days simply because of the role they were given.",k:"Zimbardo = Prison = power of ROLES and the SITUATION."},
{id:"s5",t:"Cognitive dissonance",d:"Leon Festinger's theory that we act to reduce the discomfort (dissonance) we feel when two thoughts are inconsistent, or when our actions don't match our beliefs. Often we change our beliefs to match what we did.",e:"A student who values honesty cheats on a quiz, then tells herself, 'It was a pointless quiz and everyone cheats.'",k:"Dissonance = mental discomfort. The usual fix: change the BELIEF to match the action."},
{id:"s6",t:"Conformity",d:"Adjusting your behavior or thinking to match a group standard. In Asch's line study, people gave obviously wrong answers about a third of the time when the group did.",e:"You thought a movie was boring, but when all your friends say it was amazing, you say you liked it too.",k:"Conformity = going along with the group. Asch = lines. Strongest when the group is unanimous and you answer publicly."},
{id:"s7",t:"Norms",d:"Understood rules for accepted and expected behavior in a group or culture.",e:"Facing the doors in an elevator, staying quiet during an exam, thanking the bus driver.",k:"Norms = unwritten rules for EVERYONE. Roles = expectations for ONE position."},
{id:"s8",t:"Social facilitation",d:"Improved performance on simple or well-learned tasks when others are present. On hard or new tasks, an audience tends to make performance worse.",e:"A skilled basketball player shoots better in front of a crowd, while a beginner misses more.",k:"An audience boosts what you're good at and hurts what you're still learning."},
{id:"s9",t:"Deindividuation",d:"The loss of self-awareness and self-restraint in group situations that create arousal and anonymity.",e:"Fans at a riot, or people writing cruel comments under anonymous usernames, do things they'd never do alone.",k:"De-INDIVIDUAL-ation: you stop feeling like an individual. Group + anonymous + excited = no restraint."},
{id:"s10",t:"Social loafing",d:"The tendency for people in a group to put in less effort when working toward a shared goal than when they're individually accountable.",e:"In a group project, one member does almost nothing, knowing the group grade will cover them.",k:"LOAFING = slacking in groups when no one can tell who did what."},
{id:"s11",t:"Prejudice",d:"An unjustifiable and usually negative attitude toward a group and its members. It combines stereotyped beliefs, negative feelings, and a tendency to discriminate.",e:"Assuming a new classmate is bad at English because of their ethnicity, and avoiding them because of it.",k:"PRE-judge. Stereotype = belief. Prejudice = attitude/feeling. Discrimination = behavior."},
{id:"s12",t:"Just-world phenomenon",d:"The tendency to believe the world is fair, so people get what they deserve and deserve what they get. Often leads to blaming victims.",e:"Hearing someone was robbed and thinking, 'They shouldn't have been walking there at night.'",k:"Just-world = 'They must have deserved it.'"},
{id:"s13",t:"Modeling",d:"Observing and imitating a specific behavior. In Bandura's Bobo doll study, children who watched an adult hit a doll later copied the aggression. Models can be prosocial (helpful) or antisocial.",e:"A younger brother starts saying 'please' and 'thank you' after watching his older sister do it.",k:"Modeling = watch, then copy. Bandura's Bobo doll."},
{id:"s14",t:"Mere exposure effect",d:"Repeated exposure to new stimuli increases how much we like them.",e:"A song you didn't like at first grows on you after hearing it ten times.",k:"Familiar = likable. The more you see it, the more you like it."},
{id:"s15",t:"Attraction",d:"The study of why we like or love others. Three key factors: proximity (being physically near), physical attractiveness, and similarity (shared attitudes, interests, background).",e:"Many friendships start with the person who sits next to you (proximity) and last because you share interests (similarity).",k:"P-P-S: Proximity, Physical attractiveness, Similarity. Similar people attract more than opposites do."},
{id:"s16",t:"Companionate and passionate love",d:"Passionate love: an aroused state of intense positive absorption in another person, usually at the start of a relationship. Companionate love: deep, affectionate attachment to someone whose life is intertwined with yours. Equity and self-disclosure help love last.",e:"A new couple who can't stop thinking about each other = passionate. Grandparents married 50 years who are best friends = companionate.",k:"Passionate = hot and early. Companionate = companion, warm and lasting."}
];

// ===== MULTIPLE CHOICE =====
// types: def = definition→term, term = term→definition, scn = scenario, app = application, cmp = tell apart
// options: first option is correct (shuffled at runtime). w = reasons for the 3 distractors, in order.
const QM = [];
function mc(c, ty, q, o, why, w) { QM.push({ c, ty, q, o, why, w: w || [] }); }

// --- m1 Psychology
mc("m1","term","Which definition best describes psychology today?",["The science of behavior and mental processes","The study of the conscious mind through introspection","The study and treatment of mental illness","The study of observable behavior only"],
"Modern psychology studies both what people do (behavior) and what goes on inside (mental processes), using scientific methods.",
["Introspection was the method of early psychology in the 1800s. It isn't today's definition.","Treating mental illness is one branch (clinical psychology), not the whole field.","That was the strict behaviorist view of the early 1900s. Today's definition includes mental processes too."]);
mc("m1","app","Psychology studies 'mental processes.' Which of these is a mental process?",["Remembering a friend's phone number","Running to catch a bus","Shivering in the cold","Waving goodbye to a friend"],
"Mental processes are internal experiences you can't directly see, like remembering, thinking, and feeling.",
["Running is an observable behavior.","Shivering is an observable physical behavior.","Waving is an observable behavior."]);

// --- m2 Biopsychosocial
mc("m2","scn","A counselor explains a teen's anxiety by looking at a family history of anxiety, the teen's habit of expecting the worst, and pressure from social media. This counselor is using the:",["Biopsychosocial approach","Case study method","Hindsight bias","Naturalistic observation"],
"The counselor uses all three levels: biological (family history), psychological (thinking habits), and social-cultural (social media pressure).",
["A case study is a research method for studying one person in depth. The question is about the explanation's three levels.","Hindsight bias is believing you predicted an outcome after it happened.","Naturalistic observation means watching behavior in a natural setting without interfering."]);
mc("m2","app","In the biopsychosocial approach, 'cultural expectations about getting high grades' belongs to which level of analysis?",["Social-cultural","Psychological","Biological","Dispositional"],
"Expectations that come from family, peers, and culture are social-cultural influences.",
["The psychological level covers a person's own thoughts, emotions, and learning, like self-esteem or study habits.","The biological level covers genes, brain structure, and hormones.","'Dispositional' refers to personality traits. It's not one of the three levels."]);

// --- m3 Hindsight bias
mc("m3","scn","After her friends break up, Maya says, 'I always knew they wouldn't last.' Before the breakup, she called them the perfect couple. This shows:",["Hindsight bias","Overconfidence","Fundamental attribution error","Just-world phenomenon"],
"Maya only 'knew' after learning the outcome. That 'I knew it all along' feeling is hindsight bias.",
["Overconfidence is being too sure of current knowledge or future predictions, not rewriting the past.","The FAE is blaming someone's personality instead of the situation.","The just-world phenomenon is believing people get what they deserve."]);
mc("m3","cmp","What is the key difference between hindsight bias and overconfidence?",["Hindsight bias distorts how predictable the past seems. Overconfidence inflates how much we think we know now.","Hindsight bias is about other people. Overconfidence is about ourselves.","Hindsight bias happens only in experiments. Overconfidence happens in daily life.","They are the same bias with different names."],
"Hindsight bias looks backward ('I knew it would happen'). Overconfidence is about current judgments and predictions ('I'm sure I'm right').",
["Both biases are about our own judgments.","Both happen everywhere in daily life.","They are two separate biases that both show why we need science instead of intuition."]);
mc("m3","app","Why does hindsight bias make people think psychology findings are 'just common sense'?",["Once people hear a result, it seems obvious, even if they wouldn't have predicted it","Psychology findings are usually obvious","People forget results right after hearing them","People always predict research results correctly"],
"When students are told a finding (or its opposite), most say 'I could have guessed that.' Knowing the outcome makes it feel obvious.",
["Many psychology findings surprise people before they hear the result.","Hindsight bias isn't about forgetting. It's about feeling you knew it all along.","People often predict results wrongly. They just feel they would have known."]);

// --- m4 Overconfidence
mc("m4","scn","Students who were sure they'd solve a set of word puzzles in 3 minutes took about 10. Researchers call this:",["Overconfidence","Hindsight bias","Placebo effect","Selective attention"],
"Being more certain than your actual ability justifies is overconfidence.",
["Hindsight bias happens after the outcome is known.","The placebo effect is improvement caused only by expectations of a treatment.","Selective attention is focusing on one stimulus while ignoring others."]);
mc("m4","app","Why do psychologists say overconfidence is one reason we need the scientific method?",["Our intuition feels certain even when it's wrong, so we need careful testing","Scientists are never overconfident","Overconfidence only affects people without training","The scientific method relies on gut feelings"],
"Feeling sure doesn't make you right. The scientific method checks beliefs against evidence.",
["Scientists are human and can be overconfident too. That's why they use controls and peer review.","Everyone is prone to overconfidence, even experts.","Science exists to test gut feelings, not rely on them."]);

// --- m5 Case study
mc("m5","scn","A psychologist spends two years interviewing, testing, and observing one child who was raised in extreme isolation. This method is a:",["Case study","Naturalistic observation","Survey","Experiment"],
"An in-depth study of one individual is a case study.",
["Naturalistic observation means watching behavior in a natural setting without interacting. This includes interviews and tests.","A survey asks many people questions.","Nothing is manipulated and there are no groups, so it isn't an experiment."]);
mc("m5","app","What is the biggest weakness of a case study?",["Findings from one individual may not apply to other people","It can't gather detailed information","It always requires deceiving participants","It shows cause and effect too strongly"],
"One person may be unusual, so the results may not generalize.",
["Detail is a case study's main strength.","Case studies don't require deception.","Case studies cannot show cause and effect at all."]);

// --- m6 Naturalistic observation
mc("m6","scn","A researcher sits in a park and records how often parents praise their children, without interacting with anyone. What method is this?",["Naturalistic observation","Case study","Experiment","Survey"],
"Watching and recording behavior in a natural setting without interfering is naturalistic observation.",
["A case study goes deep on one person or group.","Nothing is manipulated, so it isn't an experiment.","Nobody is asked questions, so it isn't a survey."]);
mc("m6","app","Why can't naturalistic observation prove cause and effect?",["The researcher doesn't manipulate any variables or control other factors","It only studies animals","Its samples are too large","Participants always know they're being watched"],
"Without manipulating a variable and controlling others, you can only describe behavior, not explain its cause.",
["It studies humans and animals.","Sample size isn't the issue. The lack of control is.","Ideally, people don't know they're being observed."]);

// --- m7 Survey
mc("m7","scn","A school asks 500 randomly selected students to fill out a questionnaire about their stress levels. This method is a:",["Survey","Case study","Naturalistic observation","Experiment"],
"Asking a sample of people to self-report their attitudes or behaviors is a survey.",
["A case study focuses on one individual in depth.","Observation means watching behavior, not asking about it.","No variable is manipulated, so it isn't an experiment."]);
mc("m7","app","One poll asks, 'Should the government forbid hate speech?' Another asks, 'Should the government limit free speech?' They get very different results. This shows which survey problem?",["Wording effects","Sampling bias","Hindsight bias","Placebo effect"],
"Small changes in a question's wording can change people's answers. This is a major weakness of surveys.",
["Sampling bias is about WHO is asked, not HOW the question is phrased.","Hindsight bias is the 'I knew it all along' effect.","The placebo effect is about expectations of a treatment."]);

// --- m8 Sampling
mc("m8","scn","A researcher wants to know what all Canadian teens think about social media but only surveys one private school's coding club. The main problem is:",["The sample doesn't represent the population","The sample is too random","There is no independent variable","The survey has no placebo"],
"A small, specific group can't speak for all Canadian teens. A random sample from the whole population is needed.",
["The problem is that it's NOT random.","Surveys don't need an independent variable.","Placebos are for experiments testing treatments, not surveys."]);
mc("m8","term","What makes a sample random?",["Every person in the population has an equal chance of being selected","The researcher picks whoever is easiest to reach","Participants volunteer by answering an online ad","The sample is as large as possible"],
"Randomness is about equal chance of selection, which makes the sample representative.",
["Picking whoever is convenient creates bias.","Volunteers differ from non-volunteers, so this is biased.","A large biased sample is still biased. Size doesn't make it random."]);

// --- m9 Correlation
mc("m9","scn","As the hours students work at part-time jobs go up, their GPA tends to go down. This is a:",["Negative correlation","Positive correlation","Zero correlation","Proven causal relationship"],
"The two variables move in opposite directions, so the correlation is negative.",
["Positive means both rise or fall together.","Zero means no relationship. Here there is a clear pattern.","A correlation alone can't prove that work causes lower grades."]);
mc("m9","app","Which correlation coefficient shows the STRONGEST relationship?",["-0.85","+0.60","+0.10","0.00"],
"Strength is how close the number is to 1, ignoring the sign. -0.85 is closest. The minus sign only shows direction.",
["+0.60 is moderate, but weaker than -0.85.","+0.10 is very weak.","0.00 means no relationship at all."]);
mc("m9","cmp","A study finds that teens who eat breakfast get higher grades. A headline says 'Breakfast makes you smarter!' What's wrong with this?",["Correlation doesn't prove causation. A third factor, like a stable home routine, could explain both.","The correlation is negative, not positive","Breakfast and grades can't be correlated","Nothing. A strong correlation proves causation."],
"Correlational data can't show cause. A third variable could cause both, or the direction could be reversed.",
["Breakfast and higher grades go together, which is positive.","Any two measurable variables can be correlated.","No correlation, however strong, proves causation. Only an experiment can."]);
mc("m9","app","Ice cream sales and drowning deaths are positively correlated. The best explanation is:",["A third variable, hot weather, increases both","Eating ice cream causes drowning","Drowning causes people to buy ice cream","The correlation must be negative"],
"Hot weather means more ice cream AND more swimming. This third variable creates the correlation.",
["There's no causal link from ice cream to drowning.","This reverses the direction and still makes no sense.","Both rise together, so the correlation is positive."]);
mc("m9","scn","Researchers find that the more hours teens spend sleeping, the fewer colds they catch. This is a:",["Negative correlation","Positive correlation","Experiment","Confounding variable"],
"More sleep goes with fewer colds. Opposite directions = negative correlation.",
["Positive would mean more sleep goes with MORE colds.","Nothing was manipulated, so it's correlational, not an experiment.","A confound is an extra factor in a study, not the relationship itself."]);

// --- m10 Experiment
mc("m10","term","Which research method is the ONLY one that can establish cause and effect?",["Experiment","Correlational study","Naturalistic observation","Survey"],
"Experiments manipulate a variable and randomly assign participants, which lets researchers conclude cause and effect.",
["Correlation shows a relationship, not a cause.","Observation describes behavior without manipulating anything.","Surveys collect self-reports. They can't show causes."]);
mc("m10","scn","Researchers randomly assign 100 students to sleep either 4 hours or 8 hours, then give everyone the same memory test. This study is:",["An experiment, because sleep was manipulated and participants were randomly assigned","A correlational study, because it measures sleep and memory","Naturalistic observation, because sleep happens naturally","A case study, because it focuses on memory"],
"The researchers controlled how much people slept (manipulation) and used random assignment. That makes it an experiment.",
["In a correlational study, researchers only measure existing levels. Here they set the sleep amounts.","Researchers interfered with sleep, so it isn't naturalistic.","Case studies focus on one person. This used 100 people in groups."]);
mc("m10","cmp","A researcher compares the grades of students who chose to take music lessons with those who didn't. Why is this NOT a true experiment?",["Participants weren't randomly assigned. They chose their own group.","Grades can't be a dependent variable","There were two groups instead of one","Music can't be studied scientifically"],
"Without random assignment, the groups may differ in other ways (family income, motivation). That makes it correlational.",
["Grades are a common dependent variable.","Experiments usually have two or more groups.","Music can be studied scientifically."]);

// --- m11 IV / DV
mc("m11","scn","A researcher gives one group of students energy drinks and another group water, then counts how many math problems they solve in 10 minutes. The independent variable is:",["Whether students drank an energy drink or water","The number of math problems solved","The 10-minute time limit","The students' math ability"],
"The IV is what the researcher changes between groups: the type of drink.",
["The number of problems solved is what's measured, so it's the DV.","The time limit is kept the same for everyone. It's a controlled condition.","Math ability isn't manipulated. If groups differ in it, it could be a confound."]);
mc("m11","scn","Kids play either a violent or a non-violent video game, then researchers count their aggressive acts on the playground. The dependent variable is:",["The number of aggressive acts on the playground","The type of video game played","The children's age","The playground"],
"The DV is the outcome measured after the manipulation: aggressive acts.",
["The game type is manipulated, so it's the IV.","Age wasn't manipulated or measured as the outcome.","The playground is just the setting."]);
mc("m11","app","In a study on whether room temperature affects test performance, the test scores are the:",["Dependent variable","Independent variable","Confounding variable","Control group"],
"Test scores are measured to see if they depend on temperature, so they're the DV.",
["Room temperature is the IV.","A confound is an unplanned extra factor.","The control group is a group of participants, not a measurement."]);
mc("m11","app","A study tests whether classroom colour (blue vs. red) affects students' mood ratings. Identify the IV and DV.",["IV: classroom colour. DV: mood ratings.","IV: mood ratings. DV: classroom colour.","IV: the students. DV: the classroom.","IV: classroom colour. DV: number of students."],
"The researcher changes the colour (IV) and measures mood (DV).",
["This is reversed. Mood is the outcome, not the thing being changed.","Participants aren't variables.","The number of students isn't what's being measured."]);
mc("m11","scn","To test if praise improves effort, a coach praises half of her randomly assigned athletes and says nothing to the other half, then times how long each athlete practises. What is the DV?",["How long each athlete practises","Whether athletes are praised","Random assignment","The coach"],
"Practice time is the measured outcome, so it's the DV. Praise is the IV.",
["Praise is what's manipulated, so it's the IV.","Random assignment is a control procedure, not a variable.","The coach is part of the setting."]);

// --- m12 Controls
mc("m12","scn","In an experiment on a new study app, one group uses the app and another group studies normally. The group that studies normally is the:",["Control group","Experimental group","Random sample","Dependent variable"],
"The control group doesn't receive the treatment. It's the baseline for comparison.",
["The experimental group gets the treatment (the app).","A random sample is about how people are chosen from the population.","The DV is the measured outcome, not a group."]);
mc("m12","cmp","Random sampling and random assignment are often confused. Random ASSIGNMENT means:",["Placing participants into experimental and control groups by chance","Choosing participants from the population by chance","Letting participants choose their group","Giving the hardest tasks to the strongest participants"],
"Random assignment puts people into groups by chance so the groups start out equal.",
["That's random sampling, which makes results generalizable.","Self-selection creates groups that differ in other ways.","That would create unequal groups."]);
mc("m12","app","Why do researchers use random assignment?",["To make groups similar at the start, so later differences are likely caused by the IV","To make the sample represent the whole population","So participants can pick the condition they prefer","To increase the number of participants"],
"Random assignment evens out differences like motivation and ability between groups.",
["That's what random sampling does.","Letting people choose ruins random assignment.","It doesn't change the number of participants."]);

// --- m13 Confounding variables
mc("m13","scn","A new teaching method is tested. The new-method class has an award-winning teacher. The regular class has a first-year teacher. The teacher's experience is a:",["Confounding variable","Dependent variable","Independent variable","Placebo"],
"Teacher experience differs between groups and could explain the results. It confuses the effect of the teaching method.",
["The DV would be the students' scores.","The IV is the teaching method.","A placebo is a fake treatment."]);
mc("m13","app","How does random assignment help with confounding variables?",["It spreads unknown differences between people evenly across groups","It removes the need for a control group","It makes sure every participant gets the treatment","It tells participants which group they're in"],
"By chance, things like motivation or sleep habits end up balanced between groups.",
["You still need a control group to compare against.","Only the experimental group gets the treatment.","Telling participants their group could create placebo effects."]);
mc("m13","scn","A study finds a music group scored higher on a memory test. But the music group was tested at 10 a.m. and the silent group at 4 p.m., after a full school day. What is the main problem?",["Time of day is a confounding variable","Music is the dependent variable","The sample is too random","There is no independent variable"],
"Tiredness from the time of day could explain the difference, so we can't tell if music caused it.",
["Music is the IV. Memory score is the DV.","Randomness isn't the problem. The uneven testing time is.","Music vs. silence is the IV."]);

// --- m14 Placebo
mc("m14","scn","In a pain-relief study, people who receive sugar pills report less pain than before. This is best explained by:",["The placebo effect","Hindsight bias","Social facilitation","Sampling bias"],
"The sugar pill has no active ingredient. Improvement caused by expectations is the placebo effect.",
["Hindsight bias is the 'I knew it all along' effect.","Social facilitation is better performance in front of others.","Sampling bias is about who is chosen to participate."]);
mc("m14","term","In a double-blind study:",["Neither the participants nor the researchers collecting data know who got the real treatment","Participants know their group but researchers don't","Researchers know but participants don't","There are two placebo groups and no treatment group"],
"Double-blind controls for both participant expectations (placebo effect) and researcher bias.",
["That's backwards and doesn't protect against the placebo effect.","That's a single-blind study.","A double-blind study still has a real treatment group."]);
mc("m14","app","Why do drug trials include a placebo group?",["To separate the drug's real effect from the effect of people's expectations","To give participants a break from the drug","Because placebos are cheaper","To make sure every participant improves"],
"If the drug group improves more than the placebo group, the drug itself is having an effect.",
["Placebo groups never get the drug.","Cost isn't the reason.","The goal is a fair comparison, not guaranteed improvement."]);

// --- m15 Debriefing
mc("m15","def","At the end of a study that misled participants about its purpose, the researcher explains the real purpose and answers questions. This is:",["Debriefing","Informed consent","Random assignment","Validity"],
"Explaining a study after it ends, including any deception, is debriefing.",
["Informed consent happens BEFORE the study.","Random assignment is how people are placed into groups.","Validity is whether a study measures what it claims to."]);
mc("m15","cmp","Which order is correct for an ethical study?",["Informed consent first, debriefing last","Debriefing first, informed consent last","Informed consent only if no deception is used","Debriefing replaces the need for consent"],
"Consent comes before participation. Debriefing comes after.",
["This is reversed.","Informed consent is always required, deception or not.","Both are required. One doesn't replace the other."]);

// --- m16 Informed consent
mc("m16","def","Before a study begins, participants read what they will do, the possible risks, and that they may quit at any time. Then they sign a form. This is:",["Informed consent","Debriefing","Random sampling","A placebo"],
"Telling people what to expect and getting their agreement before the study is informed consent.",
["Debriefing happens after the study.","Random sampling is how participants are selected.","A placebo is a fake treatment."]);
mc("m16","scn","A researcher secretly records students' private conversations for a study and never tells them they took part. Which ethical principles are most clearly violated?",["Informed consent and debriefing","Random assignment and validity","Placebo and control","Sampling and correlation"],
"Participants never agreed to take part (no consent) and were never told afterward (no debriefing).",
["These are research design issues, not ethics.","These relate to experimental design.","These are methods concepts, not ethical principles."]);

// --- m17 Validity
mc("m17","app","A 'math ability' test that mostly measures reading speed has poor:",["Validity","Reliability","Sampling","Correlation"],
"The test doesn't measure what it claims to measure, so it lacks validity.",
["Reliability means consistent results. The test could give consistent reading scores and still be invalid.","Sampling is about who takes part in a study.","Correlation is about how two variables relate."]);
mc("m17","app","Which change would most improve the validity of a study on whether exercise reduces stress?",["Measuring stress with a well-tested stress scale instead of asking 'Are you okay?'","Using only the researcher's friends as participants","Letting participants decide whether to exercise","Telling participants the hypothesis first"],
"A proper stress measure makes sure the study measures stress accurately, which improves validity.",
["This creates sampling bias.","This removes random assignment and adds confounds.","This could create expectation effects."]);

// --- b1 Neurons
mc("b1","term","Which part of a neuron receives messages from other neurons?",["Dendrites","Axon","Myelin sheath","Terminal branches"],
"Dendrites are the branching fibers that receive incoming messages.",
["The axon sends messages away from the cell body.","Myelin insulates the axon and speeds up signals.","Terminal branches release neurotransmitters to the next neuron."]);
mc("b1","app","Multiple sclerosis damages the myelin sheath. What is the most likely result?",["Neural signals slow down, causing problems with muscle control","Dendrites stop receiving messages","Neurons produce extra neurotransmitters","The corpus callosum disappears"],
"Myelin speeds up signals. Without it, messages slow, which affects movement and sensation.",
["Myelin covers the axon, not the dendrites.","Myelin damage doesn't increase neurotransmitters.","MS affects myelin, not the existence of the corpus callosum."]);
mc("b1","term","What is the job of the axon?",["To carry messages away from the cell body toward other neurons, muscles, or glands","To receive messages from other neurons","To insulate the neuron","To fill the synaptic gap"],
"The axon is the long fiber that sends messages outward.",
["Receiving messages is the dendrites' job.","Insulation is the myelin sheath's job.","Neurotransmitters cross the synaptic gap, not the axon."]);

// --- b2 Threshold
mc("b2","def","A neuron fires only when incoming excitatory signals outweigh inhibitory signals by a certain amount. That amount is the:",["Threshold","Synapse","Myelin sheath","Reuptake"],
"The threshold is the minimum stimulation needed to trigger a neural impulse.",
["The synapse is the gap between neurons.","Myelin speeds signals but doesn't decide when a neuron fires.","Reuptake is when the sending neuron reabsorbs neurotransmitters."]);
mc("b2","app","What happens when stimulation stays BELOW a neuron's threshold?",["The neuron doesn't fire","The neuron fires a weaker impulse","The neuron fires half an impulse","The neuron fires backward"],
"Below threshold, nothing happens. Neurons don't fire partial impulses.",
["Firing is all-or-none. There's no weak version.","There's no such thing as half an impulse.","Impulses only travel one way, down the axon."]);

// --- b3 Synapses
mc("b3","def","The tiny gap between a sending neuron and a receiving neuron is called the:",["Synapse","Axon","Threshold","Myelin sheath"],
"The synapse (synaptic gap) is where one neuron communicates with the next.",
["The axon is part of a single neuron.","Threshold is a level of stimulation, not a location.","Myelin is insulation around the axon."]);
mc("b3","app","What crosses the synapse to carry a message to the next neuron?",["Neurotransmitters","The action potential itself","Hormones from the bloodstream","Myelin"],
"At the axon tip, the electrical signal triggers the release of chemical messengers (neurotransmitters) that cross the gap.",
["The electrical impulse can't jump the gap. It's converted into a chemical signal.","Hormones travel in the blood, a slower system.","Myelin stays on the axon."]);

// --- b4 Sensory and motor
mc("b4","scn","You touch a hot stove and pull your hand away. Which neurons carry the command that moves your arm muscles?",["Motor neurons","Sensory neurons","Neurons in the occipital lobe","Neurons in the hippocampus"],
"Motor (efferent) neurons carry commands OUT to muscles.",
["Sensory neurons carried the 'hot' message IN.","The occipital lobe handles vision.","The hippocampus handles memory."]);
mc("b4","term","Sensory neurons carry information:",["From the body's receptors to the brain and spinal cord","From the brain to the muscles","Only between neurons inside the brain","From the spinal cord to the glands"],
"Sensory (afferent) neurons carry information inward.",
["That's motor neurons.","That's interneurons.","That's motor neurons (they also serve glands)."]);
mc("b4","cmp","Which pairing is correct?",["Sensory = afferent (inward). Motor = efferent (outward).","Sensory = efferent (outward). Motor = afferent (inward).","Both sensory and motor neurons are afferent","Both sensory and motor neurons are efferent"],
"Afferent Arrives at the brain. Efferent Exits the brain. Remember SAME: Sensory Afferent, Motor Efferent.",
["This is reversed.","Motor neurons carry signals outward.","Sensory neurons carry signals inward."]);

// --- b5 Reticular formation
mc("b5","app","Damage to which brain structure would most likely cause a person to fall into a coma?",["Reticular formation","Cerebellum","Occipital lobe","Hippocampus"],
"The reticular formation controls arousal. Severe damage can cause a coma.",
["Cerebellum damage affects balance and coordination.","Occipital damage affects vision.","Hippocampus damage affects forming new memories."]);
mc("b5","scn","You're studying in a noisy café. Your brain tunes out the background noise, but you still notice when your phone buzzes. Which structure helps filter incoming stimuli and keep you alert?",["Reticular formation","Corpus callosum","Cerebellum","Parietal lobe"],
"The reticular formation filters incoming stimuli and controls arousal.",
["The corpus callosum connects the hemispheres.","The cerebellum coordinates movement.","The parietal lobe processes touch and body position."]);

// --- b6 Cerebellum
mc("b6","app","A gymnast with cerebellum damage would most likely have trouble with:",["Balance and coordinated movement","Recognizing faces","Forming new memories of facts","Understanding speech"],
"The cerebellum coordinates voluntary movement and balance.",
["Face recognition involves the temporal lobes.","Forming new fact memories is the hippocampus.","Language comprehension is the temporal lobe (Wernicke's area)."]);
mc("b6","scn","Why do police sobriety tests ask drivers to walk a straight line?",["Alcohol impairs the cerebellum, which coordinates balance and movement","Alcohol damages the occipital lobe, which controls walking","Walking tests the hippocampus","It checks whether the corpus callosum is working"],
"Alcohol affects the cerebellum early, causing stumbling and poor coordination.",
["The occipital lobe handles vision, not walking.","The hippocampus processes memories.","The corpus callosum connects the hemispheres."]);

// --- b7 Hippocampus
mc("b7","scn","After brain surgery, a man remembers his childhood but can't remember people he met yesterday. Which structure was most likely damaged?",["Hippocampus","Cerebellum","Occipital lobe","Reticular formation"],
"The hippocampus processes NEW explicit memories. Old memories stored elsewhere stay intact.",
["The cerebellum handles movement and skill memory.","The occipital lobe handles vision.","Reticular formation damage affects alertness."]);
mc("b7","cmp","A patient can't remember practising juggling yesterday, but he juggles better every day. His ____ is damaged, while his ____ is working.",["hippocampus; cerebellum","cerebellum; hippocampus","occipital lobe; frontal lobe","corpus callosum; reticular formation"],
"Conscious memory of the practice needs the hippocampus. Improving the skill uses the cerebellum (implicit memory). This was true of patient H.M.",
["Reversed. He's learning the motor skill, so the cerebellum works.","These lobes handle vision and planning.","These structures handle hemisphere communication and arousal."]);

// --- b8 Parietal
mc("b8","term","The somatosensory cortex, which processes touch and body sensations, is located in the:",["Parietal lobes","Frontal lobes","Occipital lobes","Cerebellum"],
"The somatosensory cortex runs across the front of the parietal lobes.",
["The frontal lobes hold the motor cortex, right next door.","The occipital lobes process vision.","The cerebellum coordinates movement."]);
mc("b8","scn","After a stroke, a woman can't feel touch on her left hand, although she can still move it. Which area was most likely damaged?",["Right parietal lobe","Left parietal lobe","Right occipital lobe","Left frontal lobe"],
"Touch is processed in the parietal lobe, and each hemisphere handles the opposite side of the body. Left hand → right parietal lobe.",
["The left parietal lobe handles the RIGHT side of the body.","The occipital lobe handles vision.","The frontal lobe handles movement, and she can still move."]);

// --- b9 Occipital
mc("b9","scn","After a hit to the back of the head, a man loses part of his vision even though his eyes are healthy. Which lobe was damaged?",["Occipital lobe","Parietal lobe","Frontal lobe","Temporal lobe"],
"The visual cortex is in the occipital lobes at the back of the brain.",
["The parietal lobe processes touch and body position.","The frontal lobe handles planning and movement.","The temporal lobe mainly processes hearing."]);
mc("b9","term","Which lobe first receives and processes visual information from the eyes?",["Occipital","Parietal","Frontal","Temporal"],
"Visual signals travel from the eyes to the visual cortex in the occipital lobes.",
["Parietal handles touch and spatial reasoning.","Frontal handles planning and movement.","Temporal handles hearing."]);

// --- b10 Frontal
mc("b10","scn","After an iron rod damaged his ____, Phineas Gage became impulsive, rude, and unable to plan.",["Frontal lobe","Occipital lobe","Cerebellum","Hippocampus"],
"The frontal lobes handle judgment, planning, and impulse control.",
["The occipital lobe handles vision.","The cerebellum handles balance and coordination.","The hippocampus handles new memories. Gage's memory was fine."]);
mc("b10","app","Which brain area is still developing in teenagers, helping explain why teens sometimes make impulsive decisions?",["Frontal lobes","Occipital lobes","Cerebellum","Reticular formation"],
"The frontal lobes (especially the prefrontal cortex) keep maturing into the mid-20s.",
["The occipital lobes handle vision.","The cerebellum handles coordination.","The reticular formation controls arousal."]);
mc("b10","cmp","Match the lobe to the activity: planning tomorrow's schedule, feeling a tap on your arm, seeing a red light.",["Frontal, parietal, occipital","Parietal, frontal, occipital","Occipital, parietal, frontal","Frontal, occipital, parietal"],
"Planning = frontal. Touch = parietal. Vision = occipital.",
["Planning isn't parietal, and touch isn't frontal.","Planning isn't occipital, and vision isn't frontal.","Touch isn't occipital, and vision isn't parietal."]);
mc("b10","term","The motor cortex, which controls voluntary movement, is located at the back of the:",["Frontal lobes","Parietal lobes","Occipital lobes","Cerebellum"],
"The motor cortex sits at the rear of the frontal lobes, right next to the somatosensory cortex in the parietal lobes.",
["The parietal lobes hold the somatosensory (touch) cortex.","The occipital lobes handle vision.","The cerebellum coordinates movement but isn't the motor cortex."]);

// --- b11 Corpus callosum
mc("b11","term","What is the main job of the corpus callosum?",["Carrying messages between the left and right hemispheres","Controlling balance and coordination","Filtering stimuli to control arousal","Storing explicit memories"],
"The corpus callosum is the band of fibers connecting the two hemispheres.",
["That's the cerebellum.","That's the reticular formation.","That's the hippocampus's role."]);
mc("b11","app","Why did surgeons cut the corpus callosum in some patients with severe epilepsy?",["To stop seizures from spreading from one hemisphere to the other","To improve their memory","To increase communication between hemispheres","To remove a tumour in the occipital lobe"],
"Cutting the connection kept seizures from spreading across the brain.",
["It wasn't meant to improve memory.","It actually DECREASES communication between hemispheres.","It had nothing to do with tumours."]);

// --- b12 Split brain
mc("b12","scn","A split-brain patient sees the word 'KEY' flashed in their LEFT visual field. What happens?",["They can't say the word, but their left hand can pick out a key","They say 'key' out loud","Their right hand picks out a key","They see nothing because the information reaches neither hemisphere"],
"Left visual field → right hemisphere. The right hemisphere can't speak but controls the left hand, so the left hand picks the key.",
["Speech is usually in the left hemisphere, which never got the information.","The right hand is controlled by the left hemisphere, which didn't see the word.","The right hemisphere receives it. It just can't share it with the left."]);
mc("b12","app","In Gazzaniga's experiments, why could split-brain patients name objects shown in their RIGHT visual field?",["Right visual field information goes to the left hemisphere, which controls speech in most people","The right hemisphere controls speech","Their corpus callosum was still intact","Both hemispheres received the same information"],
"Crossed wiring sends right-field info to the left hemisphere, home of language.",
["Speech is usually in the left hemisphere.","The corpus callosum had been cut.","With the corpus callosum cut, each hemisphere received different information."]);
mc("b12","term","Split-brain research mainly showed that:",["The two hemispheres have specialized functions and can work independently when disconnected","The brain has no specialized areas","Cutting the corpus callosum destroys consciousness","The right hemisphere controls the right side of the body"],
"Each hemisphere has strengths (left: language. right: spatial and face processing) and can act separately.",
["The research showed clear specialization.","Patients stayed conscious and functioned well in daily life.","Each hemisphere controls the OPPOSITE side of the body."]);

// --- b13 Consciousness
mc("b13","term","Psychologists define consciousness as:",["Our awareness of ourselves and our environment","The brain's control of automatic functions like breathing","Only the state of being fully awake","The ability to remember past events"],
"Consciousness is awareness of yourself and your surroundings, which shifts across states like sleep and focus.",
["Automatic functions like breathing happen without awareness.","Dreaming and daydreaming are also states of consciousness.","Memory is a separate mental process."]);
mc("b13","app","Which is an example of an altered state of consciousness?",["Dreaming during REM sleep","Your heart beating","Your pupils reacting to light","Neurons firing in your spinal cord"],
"Dreaming is a different state of awareness from normal waking consciousness.",
["Heartbeat is automatic, without awareness.","Pupil reflexes are automatic.","Spinal neurons fire without conscious awareness."]);

// --- b14 Selective attention
mc("b14","scn","At a loud party, you're focused on your friend, but you suddenly notice someone across the room say your name. This is:",["Selective attention (the cocktail party effect)","Circadian rhythm","Mere exposure effect","Neural threshold"],
"You attend to one conversation, but your brain still picks up personally important sounds, like your name.",
["Circadian rhythm is your 24-hour body clock.","Mere exposure is liking things more with repetition.","Threshold is about when single neurons fire."]);
mc("b14","app","Drivers talking on phones often miss a pedestrian even while looking at the road. This best shows:",["Inattentional blindness, a result of selective attention","Sleep deprivation","Social facilitation","Hindsight bias"],
"Attention is limited. When focused on the call, drivers fail to notice things right in front of them.",
["The driver isn't necessarily tired.","Social facilitation is about performance in front of others.","Hindsight bias is the 'I knew it all along' effect."]);

// --- b15 Circadian
mc("b15","scn","After flying from Vancouver to Tokyo, you feel wide awake at 3 a.m. local time. This is a disruption of your:",["Circadian rhythm","REM sleep","Reticular formation","Selective attention"],
"Your 24-hour body clock is still set to Vancouver time. This is jet lag.",
["REM is a sleep stage, not your daily clock.","The reticular formation controls arousal but isn't the 24-hour clock.","Selective attention is about focus."]);
mc("b15","term","What is the main environmental cue that resets your circadian rhythm?",["Light","Food","Noise","Room temperature"],
"Light hitting the eyes signals the brain's internal clock (the suprachiasmatic nucleus) to adjust. That's why screens at night can delay sleep.",
["Food can have small effects, but light is the main cue.","Noise doesn't reset the body clock.","Temperature isn't the main cue."]);

// --- b16 REM
mc("b16","term","Why is REM sleep called 'paradoxical sleep'?",["The brain is very active but the body's muscles are nearly paralyzed","The body moves a lot but the brain is quiet","It happens only once per night","It's the deepest sleep and hardest to wake from"],
"During REM, brain activity looks almost awake, but the body is still.",
["It's the reverse.","REM happens several times a night, about every 90 minutes.","The deepest sleep is NREM-3, not REM."]);
mc("b16","app","During which sleep stage do vivid, story-like dreams most often happen?",["REM sleep","Light sleep as you drift off (NREM-1)","Deep sleep (NREM-3)","Any stage equally"],
"Most vivid dreams happen during REM sleep.",
["NREM-1 can bring brief images, not full dreams.","Deep sleep has slow brain waves and little vivid dreaming.","Vivid dreams are concentrated in REM."]);
mc("b16","scn","A student pulls an all-nighter, then sleeps 12 hours. She spends more time than usual in REM sleep. This is called:",["REM rebound","Insomnia","A circadian shift","Sleep apnea"],
"After REM deprivation, the body makes up for it with extra REM sleep.",
["Insomnia is trouble falling or staying asleep.","A circadian shift changes your daily timing, not REM amount.","Sleep apnea is stopping breathing during sleep."]);

// --- b17 Insomnia
mc("b17","scn","For two months, Jordan regularly lies awake for hours before falling asleep and wakes at 3 a.m. unable to get back to sleep. Jordan most likely has:",["Insomnia","Narcolepsy","Sleep apnea","REM rebound"],
"Recurring trouble falling or staying asleep is insomnia.",
["Narcolepsy is sudden, uncontrollable sleep attacks.","Sleep apnea is repeated pauses in breathing during sleep.","REM rebound is extra REM after missing it."]);
mc("b17","app","Which is a recommended natural way to manage insomnia?",["Keep a regular sleep schedule and avoid screens and caffeine before bed","Take sleeping pills every night","Nap for several hours in the late afternoon","Exercise hard right before bed"],
"Regular schedules and avoiding stimulants help the body clock work properly.",
["Sleeping pills can lead to tolerance and worse sleep long-term.","Long late naps make it harder to sleep at night.","Exercise helps, but not right before bed, since it raises arousal."]);

// --- b18 Sleep deprivation
mc("b18","term","Which is a known effect of sleep deprivation?",["A weaker immune system and slower reaction time","Better long-term memory","Improved concentration","Less appetite and weight loss"],
"Lack of sleep suppresses the immune system and slows reactions.",
["Sleep deprivation HURTS memory.","Concentration gets worse.","Sleep loss increases hunger and is linked to weight GAIN."]);
mc("b18","app","A student plans to skip sleep tonight to study more. Why is this risky?",["Sleep helps lock in new memories, so skipping it can hurt recall on the test","Sleep has no effect on memory","Sleep loss only affects physical health","The brain stores memories best while sleep-deprived"],
"During sleep, the brain consolidates what you learned. Sleep loss also hurts focus during the test.",
["Sleep strongly affects memory.","It affects thinking, mood, and memory too.","The opposite is true."]);

// --- b19 Neural activation
mc("b19","app","A punch and a gentle tap both make neurons fire. Since firing is all-or-none, how does the brain know the punch is stronger?",["More neurons fire, and they fire more often","Each impulse is bigger for the punch","The neuron's threshold is permanently lowered","The impulse travels backward"],
"Each impulse has the same strength. Intensity is coded by how many neurons fire and how often.",
["Impulse strength never changes. That's the all-or-none principle.","Thresholds don't permanently change from one stimulus.","Impulses only travel one direction."]);
mc("b19","term","The brief electrical impulse that travels down a neuron's axon when it fires is called:",["An action potential","A synapse","A threshold","A neurotransmitter"],
"The action potential is the neural impulse.",
["A synapse is the gap between neurons.","The threshold is the level needed to trigger it.","Neurotransmitters are chemicals released at the synapse."]);
mc("b19","term","The 'all-or-none' response means:",["A neuron either fires at full strength or doesn't fire at all","All neurons fire at the same time","A neuron fires at whatever strength the stimulus is","The whole brain activates or none of it does"],
"Once threshold is reached, the neuron fires completely. There's no partial firing.",
["Different neurons fire at different times.","Impulse strength doesn't match stimulus strength.","It describes single neurons, not the whole brain."]);

// --- d1 Developmental psychology
mc("d1","def","A psychologist tracks how the same people's friendships, thinking, and physical health change from age 5 to age 75. Which field is this?",["Developmental psychology","Social psychology","Biological psychology","Clinical psychology"],
"Studying physical, cognitive, and social change across the life span is developmental psychology.",
["Social psychology studies how people influence each other.","Biological psychology studies brain-behavior links.","Clinical psychology treats psychological disorders."]);
mc("d1","term","Developmental psychologists study three major areas of change. Which set is correct?",["Physical, cognitive, and social","Biological, spiritual, and financial","Childhood, adolescence, and adulthood only","Conscious, unconscious, and preconscious"],
"Development covers changes in the body, thinking, and relationships.",
["Spiritual and financial aren't the three areas.","Those are life stages, not areas of change, and development continues into old age.","Those are Freudian levels of the mind."]);

// --- d2 Teratogens
mc("d2","term","Which of the following is an example of a teratogen?",["Alcohol consumed during pregnancy","A gene inherited from the father","The placenta","Folic acid supplements"],
"Teratogens are harmful outside agents that reach the embryo or fetus. Alcohol is the classic example.",
["Genes are inherited, not outside agents.","The placenta nourishes the fetus.","Folic acid helps PREVENT birth defects."]);
mc("d2","app","Fetal alcohol syndrome (FAS) is caused by:",["A teratogen (alcohol) crossing the placenta during prenatal development","Poor parenting after birth","A gene inherited from both parents","Slow maturation in adolescence"],
"Alcohol passes through the placenta and can damage the developing brain and body.",
["FAS starts before birth.","FAS isn't genetic.","FAS develops prenatally, not in adolescence."]);

// --- d3 Zygote/embryo/fetus
mc("d3","term","What is the correct order of prenatal development?",["Zygote → embryo → fetus","Embryo → zygote → fetus","Fetus → embryo → zygote","Zygote → fetus → embryo"],
"Fertilized egg (zygote), then embryo (2 weeks to 2 months), then fetus (9 weeks to birth). Zebras Eat Fruit.",
["The zygote comes first.","This is backwards.","The embryo stage comes before the fetal stage."]);
mc("d3","def","A developing human at 6 weeks after conception, whose major organs are just starting to form, is called a(n):",["Embryo","Zygote","Fetus","Newborn"],
"From about 2 weeks through the 2nd month, the developing human is an embryo.",
["The zygote stage lasts only the first 2 weeks.","The fetal stage starts at 9 weeks.","A newborn has already been born."]);
mc("d3","def","The fertilized egg, during its first two weeks of rapid cell division, is called a:",["Zygote","Embryo","Fetus","Teratogen"],
"The zygote is the fertilized egg in its first 2 weeks.",
["The embryo stage starts after 2 weeks.","The fetus stage starts at 9 weeks.","A teratogen is a harmful agent."]);

// --- d4 Maturation
mc("d4","scn","Parents practise walking with their 6-month-old every day, but she doesn't walk until 12 months, about the same age as other babies. This shows the role of:",["Maturation","Assimilation","Secure attachment","Accommodation"],
"Walking depends on a biological timetable. Practice can't speed it up much.",
["Assimilation is fitting new info into existing schemas.","Attachment is an emotional bond.","Accommodation is changing schemas."]);
mc("d4","term","Which statement about maturation is TRUE?",["It follows a biological timetable and is relatively unaffected by experience","It depends mostly on how much parents teach a child","It only happens in adolescence","It means adapting schemas to new information"],
"Maturation is biological growth on a genetic schedule.",
["Experience matters for many skills, but maturation sets the basic timing.","Maturation happens throughout life.","That's accommodation."]);

// --- d5 Assimilation
mc("d5","scn","A toddler sees a horse for the first time and calls it a 'big doggy.' According to Piaget, this is:",["Assimilation","Accommodation","Object permanence","Egocentrism"],
"The child fits the horse into her existing 'doggy' schema.",
["Accommodation would mean creating a new 'horse' schema.","Object permanence is knowing things exist when unseen.","Egocentrism is not taking others' perspectives."]);
mc("d5","cmp","What is the difference between assimilation and accommodation?",["Assimilation fits new info into existing schemas. Accommodation changes schemas to fit new info.","Assimilation changes schemas. Accommodation fits new info into old schemas.","Assimilation happens in adults. Accommodation happens in children.","Both mean forgetting old information."],
"Assimilate = make it similar (use the old box). Accommodate = make room (change the box).",
["This is reversed.","Both happen at all ages.","Neither involves forgetting."]);

// --- d6 Accommodation
mc("d6","scn","After learning that a whale is a mammal, not a fish, a child changes their idea of what a 'fish' is. This is:",["Accommodation","Assimilation","Maturation","Egocentrism"],
"The child adjusts an existing schema to fit new information.",
["Assimilation would mean still calling the whale a fish.","Maturation is biological growth.","Egocentrism is not seeing others' perspectives."]);
mc("d6","scn","A new student assumes all teachers give homework every night. When her new teacher rarely does, she changes her belief to 'only some teachers give nightly homework.' This is:",["Accommodation","Assimilation","Hindsight bias","Egocentrism"],
"She revised her schema to fit the new experience.",
["Assimilation would mean ignoring or bending the new info to fit her old belief.","Hindsight bias is 'I knew it all along.'","Egocentrism is a preoperational child's limitation."]);

// --- d7 Object permanence
mc("d7","scn","A 4-month-old stops looking for a toy as soon as it's covered by a blanket. According to Piaget, the baby lacks:",["Object permanence","Secure attachment","Assimilation","Egocentrism"],
"Without object permanence, out of sight means out of mind.",
["Attachment is about the bond with a caregiver.","Assimilation is fitting info into schemas.","Egocentrism describes preschoolers, and it's not something a baby 'lacks.'"]);
mc("d7","term","Object permanence first develops during which of Piaget's stages?",["Sensorimotor","Preoperational","Concrete operational","Formal operational"],
"It appears around 8 months, in the sensorimotor stage (birth to about 2).",
["Preoperational (2 to 7) is known for egocentrism.","Concrete operational (7 to 11) is known for conservation.","Formal operational (12+) is known for abstract thinking."]);

// --- d8 Egocentrism
mc("d8","scn","A 4-year-old buys his mom a toy truck for her birthday because HE loves trucks. This shows:",["Egocentrism","Object permanence","Accommodation","Role confusion"],
"He assumes others want what he wants. He can't take her perspective.",
["Object permanence is knowing things exist when unseen.","Accommodation is changing schemas.","Role confusion is Erikson's adolescent identity problem."]);
mc("d8","app","On the phone, a 3-year-old nods 'yes' when Grandma asks her a question. This illustrates which feature of the preoperational stage?",["Egocentrism","Object permanence","Abstract reasoning","Assimilation"],
"She doesn't realize Grandma can't see her nod. She assumes others see what she sees.",
["Object permanence develops earlier and isn't the issue.","Abstract reasoning comes in the formal operational stage.","Assimilation is fitting new info into schemas."]);

// --- d9 Secure attachment
mc("d9","scn","In Ainsworth's Strange Situation, a baby explores happily when mom is present, cries when she leaves, and is quickly comforted when she returns. This baby shows:",["Secure attachment","Insecure attachment","Egocentrism","Object permanence"],
"Exploring from a safe base, missing the caregiver, and being comforted on return is secure attachment.",
["Insecurely attached infants cling anxiously or ignore the caregiver's return.","Egocentrism is about perspective-taking.","Object permanence is about knowing objects exist."]);
mc("d9","app","Which caregiver behavior is most linked to secure attachment?",["Responding sensitively and consistently to the baby's needs","Feeding on a strict schedule regardless of cues","Ignoring crying so the baby learns independence","Limiting physical contact to avoid spoiling"],
"Sensitive, responsive care builds trust, which leads to secure attachment.",
["Ignoring cues reduces trust.","Ignoring needs is linked to insecure attachment.","Contact comfort is central to attachment (see Harlow)."]);

// --- d10 Harlow
mc("d10","term","Harlow's monkeys preferred a soft cloth mother over a wire mother that gave food. This showed that attachment is based mainly on:",["Contact comfort","Nourishment","Maturation","Imprinting"],
"The monkeys chose comfort over food, so attachment isn't just about being fed.",
["The wire mother gave food, but the monkeys didn't bond with her.","Maturation is biological growth.","Imprinting (Lorenz's geese) is a different concept."]);
mc("d10","app","Which conclusion about human infants is best supported by Harlow's research?",["Physical comfort and touch are central to forming attachment","Babies attach to whoever feeds them","Attachment is unrelated to early experience","Babies prefer strict caregivers"],
"Harlow's work suggested touch and comfort matter more than food for bonding.",
["The monkeys did NOT attach to the food source.","Early experience strongly shapes attachment.","Strictness wasn't part of the study."]);

// --- d11 Authoritative
mc("d11","scn","Sam's parents have clear homework rules but explain why they matter and listen when Sam disagrees. This style is:",["Authoritative","Authoritarian","Permissive","Neglectful"],
"Rules + explanations + responsiveness = authoritative.",
["Authoritarian parents don't explain or discuss.","Permissive parents set few rules.","Neglectful parents are uninvolved."]);
mc("d11","app","Which parenting style is most linked to children with high self-esteem, self-reliance, and social competence?",["Authoritative","Authoritarian","Permissive","Neglectful"],
"Research links authoritative parenting to the best outcomes. Remember it's correlational, so it doesn't prove cause.",
["Authoritarian is linked to lower social skills and self-esteem.","Permissive is linked to more aggression and immaturity.","Neglectful is linked to the poorest outcomes."]);

// --- d12 Authoritarian
mc("d12","def","'Don't ask why. Just do it because I said so.' This is typical of which parenting style?",["Authoritarian","Authoritative","Permissive","Neglectful"],
"Demanding obedience without explanation is authoritarian.",
["Authoritative parents explain their rules.","Permissive parents rarely set firm rules.","Neglectful parents are uninvolved."]);
mc("d12","cmp","What is the KEY difference between authoritative and authoritarian parents?",["Both set rules, but authoritative parents explain them and are responsive, while authoritarian parents demand obedience","Authoritative parents set no rules","Authoritarian parents are warmer and more responsive","There's no difference"],
"Authoritative = rules + reasons + warmth. Authoritarian = rules + 'because I said so.'",
["Authoritative parents DO set rules.","Authoritarian parents are less responsive.","They are opposite styles despite similar names."]);

// --- d13 Permissive
mc("d13","scn","Riley's parents rarely set rules, let her choose her own bedtime, and almost never discipline her. This is:",["Permissive parenting","Authoritative parenting","Authoritarian parenting","Secure attachment"],
"Few demands, few rules, little punishment = permissive.",
["Authoritative parents set clear rules.","Authoritarian parents set strict rules.","Secure attachment is an infant's bond, not a parenting style."]);
mc("d13","def","A parent who is warm and loving but rarely says no or enforces rules is using which style?",["Permissive","Authoritarian","Authoritative","Egocentric"],
"Warmth without limits is permissive parenting.",
["Authoritarian is strict, not lenient.","Authoritative combines warmth WITH firm rules.","Egocentrism is a Piaget concept, not a parenting style."]);

// --- d14 Puberty
mc("d14","def","The period of sexual maturation, when a person becomes able to reproduce, is called:",["Puberty","Adolescence","Maturation","Menopause"],
"Puberty is the biological process of sexual maturation.",
["Adolescence is the broader life stage from puberty to independence.","Maturation is biological growth in general.","Menopause is the end of menstruation in midlife."]);
mc("d14","app","Which is a SECONDARY sex characteristic that develops during puberty?",["Deepening of the voice","Development of the ovaries","Development of the testes","Formation of the zygote"],
"Secondary sex characteristics are non-reproductive traits like voice, body hair, and breasts.",
["Ovaries are primary (reproductive organs).","Testes are primary (reproductive organs).","The zygote is a fertilized egg."]);

// --- d15 Kohlberg
mc("d15","scn","A child says, 'I won't hit my brother because I'll get a timeout.' Which of Kohlberg's levels is this?",["Preconventional","Conventional","Postconventional","Formal operational"],
"Reasoning based on avoiding punishment is preconventional.",
["Conventional reasoning is about rules and approval.","Postconventional reasoning is about universal principles.","Formal operational is a Piaget stage."]);
mc("d15","scn","A teen says, 'You shouldn't cheat because it's against school rules, and good students follow the rules.' Which level?",["Conventional","Preconventional","Postconventional","Egocentric"],
"Following rules to keep order and be seen as good is conventional.",
["Preconventional is about personal punishment or reward.","Postconventional is about principles beyond the rules.","Egocentrism is a Piaget concept."]);
mc("d15","scn","A protester breaks an unjust law because she believes all people deserve equal rights. Which level?",["Postconventional","Conventional","Preconventional","Authoritarian"],
"Acting on universal ethical principles, even against the law, is postconventional.",
["Conventional reasoning would say 'obey the law.'","Preconventional is about self-interest.","Authoritarian is a parenting style."]);
mc("d15","cmp","In Kohlberg's research, what determines a person's moral level?",["The reasoning behind their answer, not whether they say yes or no","Whether they choose to obey the law","Their age alone","Whether their answer matches the researcher's opinion"],
"Two people can give the same answer at different levels. The 'why' decides the level.",
["Obeying or disobeying can happen at any level.","Age is related but doesn't determine the level.","Kohlberg scored reasoning, not agreement."]);

// --- d16 Role confusion
mc("d16","scn","Erikson would say a teen who feels lost, keeps changing who they act like, and has no clear sense of self is experiencing:",["Role confusion","Integrity","Egocentrism","Deindividuation"],
"Failing to form a clear identity in adolescence is role confusion.",
["Integrity is a positive late-adulthood outcome.","Egocentrism is a preschooler's limitation.","Deindividuation is losing self-awareness in a crowd."]);
mc("d16","term","In Erikson's theory, role confusion happens when an adolescent:",["Fails to form a clear, stable identity","Lacks object permanence","Is too attached to caregivers","Reaches puberty early"],
"Role confusion is the negative outcome of the identity stage.",
["Object permanence is an infant milestone.","Attachment relates to infancy.","Puberty timing isn't the definition."]);

// --- d17 Erikson adolescence
mc("d17","term","According to Erikson, the main task of adolescence is:",["Identity vs. role confusion","Integrity vs. despair","Trust vs. mistrust","Intimacy vs. isolation"],
"Teens work on answering 'Who am I?'",
["Integrity vs. despair is late adulthood.","Trust vs. mistrust is infancy.","Intimacy vs. isolation is young adulthood."]);
mc("d17","scn","A Grade 12 student tries out different clubs, questions some of her family's values, and develops a clear sense of who she is. Erikson would say she has:",["Successfully resolved identity vs. role confusion","Achieved integrity","Developed object permanence","Shown egocentrism"],
"Testing roles and combining them into one identity is the positive outcome of the adolescent stage.",
["Integrity is a late-adulthood outcome.","Object permanence is infant development.","Egocentrism is a preschooler limitation."]);

// --- d18 Physical changes in adulthood
mc("d18","term","At about what age do physical abilities like muscle strength and reaction time usually peak?",["Mid-twenties","Mid-teens","Mid-forties","Early sixties"],
"Most physical abilities peak in the mid-20s, then decline slowly.",
["Teens are still developing.","By the 40s, decline has begun.","By the 60s, decline is more noticeable."]);
mc("d18","app","Which statement about physical changes in adulthood is TRUE?",["Regular exercise helps slow physical and mental decline","Physical decline begins in the teen years","Men go through menopause around age 50","Older adults have faster reaction times"],
"Exercise strengthens muscles, heart, and even brain function as we age.",
["Peak comes in the mid-20s.","Menopause is the end of menstruation, which only women experience. Men decline gradually.","Reaction time slows with age."]);
mc("d18","term","Menopause refers to:",["The end of menstruation, usually around age 50","The start of sexual maturity","A sudden drop in men's testosterone at 40","Memory loss in late adulthood"],
"Menopause is when menstruation stops, typically around 50.",
["That's puberty.","Men's hormone decline is gradual, not sudden.","Menopause isn't about memory."]);

// --- d19 Social clock
mc("d19","scn","Priya's relatives keep asking when she'll get married because 'everyone gets married by 28.' They're referring to the:",["Social clock","Circadian rhythm","Maturation","Foot-in-the-door phenomenon"],
"The social clock is the culturally preferred timing for life events like marriage.",
["Circadian rhythm is the body's 24-hour cycle.","Maturation is biological growth.","Foot-in-the-door is about small requests leading to larger ones."]);
mc("d19","app","Which statement about the social clock is TRUE?",["It varies across cultures and has changed over time","It's biologically set and the same everywhere","It refers to the body's 24-hour sleep cycle","It only applies to childhood milestones"],
"The social clock is cultural. For example, people now tend to marry later than past generations.",
["It's cultural, not biological.","That's the circadian rhythm.","It mostly covers adult events like marriage, parenthood, and retirement."]);

// --- d20 Integrity
mc("d20","scn","An elderly man looks back on his life with satisfaction and feels it was meaningful. Erikson calls this:",["Integrity","Identity","Generativity","Intimacy"],
"Integrity is the positive outcome of late adulthood.",
["Identity is the adolescent task.","Generativity is the middle-adulthood task (contributing to the next generation).","Intimacy is the young-adulthood task."]);
mc("d20","term","Integrity vs. despair is the psychosocial stage of:",["Late adulthood","Adolescence","Middle adulthood","Infancy"],
"In late adulthood, people reflect on their lives.",
["Adolescence is identity vs. role confusion.","Middle adulthood is generativity vs. stagnation.","Infancy is trust vs. mistrust."]);

// --- s1 FAE
mc("s1","scn","Your classmate arrives late and you think, 'She's so irresponsible,' without considering that her bus broke down. This is the:",["Fundamental attribution error","Hindsight bias","Just-world phenomenon","Cognitive dissonance"],
"You blamed her personality and ignored the situation.",
["Hindsight bias is 'I knew it all along.'","Just-world is believing people deserve what they get.","Dissonance is discomfort when beliefs and actions conflict."]);
mc("s1","term","The fundamental attribution error involves:",["Overestimating personality and underestimating the situation when explaining others' behavior","Overestimating the situation and underestimating personality","Believing people get what they deserve","Feeling discomfort when actions and beliefs conflict"],
"We tend to explain others' actions by who they are, not what they're dealing with.",
["This is reversed.","That's the just-world phenomenon.","That's cognitive dissonance."]);
mc("s1","app","A teacher sees a quiet student in class and decides he's shy. At lunch with friends, he's loud and outgoing. The teacher's mistake is:",["The fundamental attribution error","Social facilitation","Mere exposure effect","Deindividuation"],
"The teacher assumed a personality trait from one situation (class), ignoring how the setting shapes behavior.",
["Social facilitation is improved performance with an audience.","Mere exposure is liking things more with repetition.","Deindividuation is losing self-awareness in a crowd."]);

// --- s2 FITD
mc("s2","scn","A charity asks you to wear a small pin, then a week later asks you to volunteer for 10 hours. You agree. This is the:",["Foot-in-the-door phenomenon","Mere exposure effect","Social facilitation","Conformity"],
"Agreeing to a small request made you more likely to agree to a bigger one.",
["Mere exposure is about repeated exposure increasing liking.","Social facilitation is about performance in front of others.","Conformity is matching group behavior."]);
mc("s2","app","Why does the foot-in-the-door phenomenon work?",["Small actions shape our attitudes, so we start seeing ourselves as helpful and say yes again","People don't notice the second request","Large requests are always easier to accept","It only works when others are watching"],
"Our actions change our attitudes. After a small yes, saying yes again fits how we now see ourselves.",
["People notice. They just feel more committed.","Large requests are harder, which is why the small one comes first.","It works in private too."]);

// --- s3 Roles
mc("s3","scn","A new store manager starts acting strict and serious after a few weeks, even though she used to be laid-back. This best shows the power of:",["Roles","Mere exposure","Social loafing","Egocentrism"],
"Taking on a role, with its expectations, changed her behavior and attitudes.",
["Mere exposure is about liking familiar things.","Social loafing is slacking in groups.","Egocentrism is a preschooler limitation."]);
mc("s3","term","In social psychology, a role is:",["A set of expectations about how someone in a social position should behave","A person's inborn personality","An unspoken rule for everyone in a society","A negative belief about a group"],
"Roles are expectations tied to a POSITION, like student, coach, or guard.",
["Roles are learned and situational, not inborn.","That's a norm, which applies to everyone.","That's a stereotype or prejudice."]);

// --- s4 Zimbardo
mc("s4","term","Zimbardo's Stanford Prison Experiment is most often used to show:",["The power of roles and situations to shape behavior","That only cruel people become guards","The effect of contact comfort on attachment","That groups always work harder than individuals"],
"Ordinary students became abusive or distressed simply because of their assigned roles.",
["Guards were randomly assigned ordinary students, not chosen for cruelty.","Contact comfort is Harlow's research.","That's unrelated, and groups often loaf."]);
mc("s4","app","Why is Zimbardo's study considered ethically problematic?",["Participants suffered serious distress and weren't protected from harm","Participants weren't randomly assigned","It used too many participants","It lasted only a few hours"],
"Prisoners experienced severe stress and humiliation. The study should have been stopped sooner.",
["Roles WERE randomly assigned.","Sample size isn't the ethical issue.","It ran for 6 days (planned for 14)."]);
mc("s4","term","In Zimbardo's study, how were participants placed into the guard and prisoner groups?",["Randomly, by coin flip","By personality tests showing aggression","Participants chose their own roles","By their criminal records"],
"Random assignment meant the guards weren't 'bad people' to begin with. The role and situation changed them.",
["Participants were screened to be psychologically healthy, not aggressive.","Self-selection would ruin the comparison.","Participants were college students with no criminal records."]);

// --- s5 Cognitive dissonance
mc("s5","scn","Jake believes smoking is harmful but smokes anyway. He feels uneasy and tells himself, 'My grandpa smoked and lived to 90.' Jake is reducing:",["Cognitive dissonance","Social loafing","Deindividuation","Conformity"],
"Jake's belief and behavior clash, so he changes his thinking to ease the discomfort.",
["Social loafing is less effort in groups.","Deindividuation is losing self-awareness in crowds.","Conformity is matching a group."]);
mc("s5","term","According to cognitive dissonance theory, when our actions conflict with our beliefs, we often:",["Change our beliefs to match our actions","Forget the action happened","Feel no discomfort","Always change our actions to match our beliefs"],
"Since we can't undo actions, we usually adjust our beliefs to reduce the discomfort.",
["We remember. That's why we feel discomfort.","The theory is built on that discomfort.","Changing actions is possible, but changing beliefs is more common."]);

// --- s6 Conformity
mc("s6","scn","In Asch's study, participants judged which line matched a standard line. When all the confederates gave the wrong answer, many participants did too. This shows:",["Conformity","Social facilitation","Cognitive dissonance","Modeling"],
"Participants changed their answers to match the group.",
["Social facilitation is performance in front of others.","Dissonance is discomfort from inconsistency.","Modeling is imitating a specific behavior you observed."]);
mc("s6","app","When is a person MOST likely to conform?",["The group is unanimous and the person has to answer publicly","The person answers privately and anonymously","At least one group member disagrees","The person feels very confident and competent"],
"Unanimity and public responses increase conformity.",
["Private answers reduce conformity.","One dissenter sharply reduces conformity.","Confidence makes people less likely to conform."]);

// --- s7 Norms
mc("s7","def","On a crowded bus, everyone avoids staring and keeps their voice down. These unwritten rules are called:",["Norms","Roles","Prejudices","Attributions"],
"Norms are understood rules for expected behavior.",
["Roles are expectations for a specific position.","Prejudice is a negative attitude toward a group.","Attributions are explanations for behavior."]);
mc("s7","cmp","What is the difference between norms and roles?",["Norms are rules for everyone in a group. Roles are expectations for a specific position.","Norms are expectations for a position. Roles are rules for everyone.","Norms are written laws. Roles are personality traits.","There is no difference"],
"Everyone follows norms. Roles depend on your position (teacher, captain).",
["This is reversed.","Norms are usually unwritten, and roles aren't traits.","They are related but different."]);

// --- s8 Social facilitation
mc("s8","scn","An experienced pianist plays better than ever in front of a large audience. This shows:",["Social facilitation","Social loafing","Deindividuation","Conformity"],
"An audience improves performance on well-practised tasks.",
["Social loafing is LESS effort in groups.","Deindividuation is losing self-restraint in crowds.","Conformity is matching a group."]);
mc("s8","app","A student just learning to juggle drops the balls more when classmates watch. Social facilitation research predicts this because:",["An audience strengthens your most likely response, and on a new task that's mistakes","Audiences always improve performance","People loaf when others are present","The student is experiencing deindividuation"],
"Being watched raises arousal, which helps easy tasks and hurts hard or new ones.",
["Audiences hurt performance on difficult tasks.","Loafing happens when individual effort is hidden, not when you're being watched.","Deindividuation involves anonymity, but this student is being watched."]);

// --- s9 Deindividuation
mc("s9","scn","After a big win, a normally calm student joins a crowd vandalizing cars. Which concept best explains this?",["Deindividuation","Social facilitation","Social loafing","Foot-in-the-door phenomenon"],
"Excitement plus anonymity in the crowd lowered his self-awareness and restraint.",
["Social facilitation is about performance on tasks.","Social loafing is about less effort.","Foot-in-the-door is about escalating requests."]);
mc("s9","app","Which two conditions most increase deindividuation?",["Group arousal and anonymity","Being alone and identifiable","Small groups and name tags","Personal accountability and calm settings"],
"Excitement and feeling anonymous reduce self-awareness.",
["These increase self-awareness.","Name tags make people identifiable.","Accountability reduces deindividuation."]);

// --- s10 Social loafing
mc("s10","scn","In a four-person project with one shared grade, two members contribute very little. This is:",["Social loafing","Social facilitation","Deindividuation","Conformity"],
"Less effort when individual work isn't tracked is social loafing.",
["Social facilitation improves performance.","Deindividuation involves arousal and anonymity in crowds.","Conformity is matching group behavior."]);
mc("s10","cmp","What's the main difference between social loafing and social facilitation?",["Loafing: less effort when your work isn't measured. Facilitation: better performance on easy tasks when others watch.","Loafing: better performance when watched. Facilitation: less effort in groups.","Both mean working harder in groups","Loafing happens with strangers, facilitation with friends"],
"Loafing is about hidden effort in a group. Facilitation is about being observed.",
["This is reversed.","Loafing means working LESS.","Neither depends on knowing the people."]);
mc("s10","app","Which would best reduce social loafing in a group project?",["Grading each member's individual contribution","Making the group bigger","Giving one shared group grade","Keeping all work anonymous"],
"When people know their own effort is measured, they work harder.",
["Bigger groups increase loafing.","A shared grade hides individual effort.","Anonymity increases loafing."]);

// --- s11 Prejudice
mc("s11","term","An unjustifiable, usually negative attitude toward a group and its members is called:",["Prejudice","Discrimination","Stereotype","Conformity"],
"Prejudice is the ATTITUDE (feelings + beliefs + tendency to act).",
["Discrimination is the BEHAVIOR.","A stereotype is the generalized BELIEF.","Conformity is going along with a group."]);
mc("s11","cmp","Refusing to hire someone because of their religion is best described as:",["Discrimination, the behavior that can result from prejudice","A stereotype only","Mere exposure","Social facilitation"],
"Prejudice is the attitude. Discrimination is acting on it.",
["A stereotype is only a belief, not an action.","Mere exposure is about liking familiar things.","Social facilitation is about performing in front of others."]);

// --- s12 Just-world
mc("s12","scn","After hearing that a family lost their home, someone says, 'They must have made bad choices to end up like that.' This reflects the:",["Just-world phenomenon","Mere exposure effect","Social facilitation","Cognitive dissonance"],
"Assuming people deserve their misfortune is the just-world phenomenon.",
["Mere exposure is about liking familiar things.","Social facilitation is about performance.","Dissonance is about conflicting beliefs and actions."]);
mc("s12","cmp","What's the difference between the fundamental attribution error and the just-world phenomenon?",["FAE blames personality instead of the situation. Just-world assumes people deserve what happens to them.","FAE assumes people deserve their fate. Just-world blames the situation.","They're the same thing","FAE is about groups. Just-world is about individuals."],
"FAE is about explaining behavior (person vs. situation). Just-world is about outcomes being 'deserved.'",
["This is reversed.","They're related but different.","Both can apply to individuals or groups."]);

// --- s13 Modeling
mc("s13","scn","Children who watched an adult punch an inflatable Bobo doll later hit the doll themselves. This shows:",["Modeling","Conformity","Social facilitation","Deindividuation"],
"Bandura showed children imitate behaviors they observe.",
["Conformity is matching group pressure, not copying one model.","Social facilitation is performance in front of others.","Deindividuation needs a crowd and anonymity."]);
mc("s13","app","A teen starts volunteering after watching her older brother help at a food bank. This is an example of:",["Prosocial modeling","Social loafing","Mere exposure","Cognitive dissonance"],
"She imitated a helpful behavior she observed.",
["Social loafing is less effort in groups.","Mere exposure is about liking familiar things.","Dissonance involves inconsistent beliefs and actions."]);

// --- s14 Mere exposure
mc("s14","scn","You didn't care about a new classmate at first, but after seeing them every day for weeks, you start to like them. This best shows the:",["Mere exposure effect","Foot-in-the-door phenomenon","Just-world phenomenon","Social facilitation"],
"Repeated exposure increased liking.",
["Foot-in-the-door is about requests.","Just-world is about deserved outcomes.","Social facilitation is about performance."]);
mc("s14","app","Why do companies show the same ad over and over?",["Repeated exposure tends to increase liking of the product","Repetition causes deindividuation","Viewers conform to the ad's norms","Repetition creates cognitive dissonance"],
"Familiar things feel safer and more likable.",
["Deindividuation happens in crowds.","Conformity is about group pressure.","Dissonance comes from conflicting beliefs and actions."]);

// --- s15 Attraction
mc("s15","term","Which factor does research most strongly support as a predictor of friendship and attraction?",["Similarity in attitudes and interests","Opposite personalities that balance each other","Playing hard to get","Meeting rarely to stay mysterious"],
"Similar people attract. 'Opposites attract' is mostly a myth.",
["Research doesn't support opposites attracting.","Playing hard to get isn't a major factor.","Proximity (seeing each other often) increases attraction."]);
mc("s15","def","You're most likely to become friends with people who live in your building or sit near you in class. This attraction factor is:",["Proximity","Similarity","Physical attractiveness","Social facilitation"],
"Being physically near creates chances to interact, and mere exposure increases liking.",
["Similarity is about shared interests and attitudes.","Physical attractiveness is about looks.","Social facilitation is about performance."]);

// --- s16 Love
mc("s16","scn","A couple married for 40 years describe each other as best friends and feel deep, steady affection. This is:",["Companionate love","Passionate love","Mere exposure","Proximity"],
"Deep, lasting affection between intertwined lives is companionate love.",
["Passionate love is intense and early.","Mere exposure is about liking familiar things.","Proximity is about physical closeness."]);
mc("s16","scn","Two people who just started dating can't stop thinking about each other and feel butterflies whenever they meet. This is:",["Passionate love","Companionate love","Conformity","Deindividuation"],
"Intense arousal and absorption early in a relationship is passionate love.",
["Companionate love is calmer and develops over time.","Conformity is going along with a group.","Deindividuation happens in crowds."]);
mc("s16","app","According to research, which two factors help companionate love last?",["Equity and self-disclosure","Proximity and anonymity","Physical attractiveness and conformity","Passion and jealousy"],
"Equity (both give and receive fairly) and self-disclosure (sharing personal thoughts) build lasting love.",
["Anonymity doesn't build relationships.","Neither is a key to lasting love.","Passion fades, and jealousy hurts relationships."]);

// ===== WRITTEN / ASSIGNMENT ANALYSIS =====
const QW = [
{id:"w1",cs:["m10","m11","m12","m13","m8"],q:"Research analysis: A researcher wants to know if classical music improves memory. She asks 40 volunteers from her psychology class to study a list of 30 words. The first 20 students to arrive study with classical music. The last 20 study in silence. Then everyone writes down as many words as they remember.\n\na) Identify the IV and DV.\nb) Identify the control group.\nc) Identify two problems or confounding variables.\nd) Suggest one improvement.",
a:"a) IV: whether students study with classical music or in silence. DV: the number of words recalled.\nb) The control group is the silence group.\nc) No random assignment: students who arrive early may be more organized or motivated. The sample is volunteers from one psychology class, so it doesn't represent the population.\nd) Randomly assign participants to the music or silence group, and draw a random sample from a wider population.",
p:["IV = music vs. silence","DV = number of words recalled","Control group = silence group","Arrival order / no random assignment as a confound","Sample isn't random or representative","A fix such as random assignment"]},
{id:"w2",cs:["m9","m10"],q:"A study finds a strong positive correlation (+0.70) between hours of social media use and anxiety in teens.\n\na) Explain what this correlation means.\nb) A headline says 'Social media causes anxiety.' Explain why this isn't justified, with two other possible explanations.\nc) How could a researcher test whether social media causes anxiety?",
a:"a) Teens who use more social media tend to report more anxiety. +0.70 is a fairly strong relationship.\nb) Correlation doesn't prove causation. Reverse direction: anxious teens may use social media more to cope. Third variable: poor sleep or loneliness could cause both.\nc) Run an experiment: randomly assign teens to limit social media or use it normally for several weeks, then compare anxiety scores.",
p:["Both rise together (positive)","+0.70 is fairly strong","Correlation does not prove causation","Reverse causation explanation","Third variable explanation","Experiment with random assignment"]},
{id:"w3",cs:["m14","m12","m15","m16"],q:"A company tests a 'focus' supplement. Group A gets the supplement. Group B gets an identical-looking sugar pill. Neither the participants nor the people scoring their tests know who got which.\n\na) What is the purpose of Group B?\nb) What is this design called, and why is it used?\nc) Name two ethical steps the researchers must take.",
a:"a) Group B is the placebo control group. It shows how much improvement comes from expectations alone, so researchers can see the supplement's real effect.\nb) A double-blind study. It prevents participant expectations (the placebo effect) and researcher bias from affecting the results.\nc) Get informed consent before the study (explain what happens, the risks, and the right to quit). Debrief participants afterward (explain the placebo and the real purpose).",
p:["Group B = placebo / control group","Separates real effect from expectations","Names it double-blind","Explains why (placebo effect + researcher bias)","Informed consent","Debriefing"]},
{id:"w4",cs:["m5","m6","m7"],q:"For each study, name the research method and one limitation.\n\na) A psychologist studies one man with a rare memory disorder for 5 years.\nb) Researchers watch how toddlers share toys at a daycare without interacting.\nc) 2,000 randomly chosen Canadians answer questions about their sleep habits.",
a:"a) Case study. Limitation: one person may not represent others, so results may not generalize.\nb) Naturalistic observation. Limitation: it describes behavior but can't explain the cause, since nothing is controlled.\nc) Survey. Limitation: people may answer inaccurately (self-report bias), and wording can change the answers.",
p:["a) Case study","Case study limit: can't generalize","b) Naturalistic observation","Observation limit: no cause and effect","c) Survey","Survey limit: self-report or wording effects"]},
{id:"w5",cs:["b10","b8","b9","b6"],q:"A 45-year-old has a stroke. Afterward, she struggles to plan her day and control her temper, can't feel touch on her RIGHT arm, and has blind spots in her vision. Her balance is fine.\n\nWhich brain areas were most likely affected? Explain each.",
a:"Frontal lobe: handles planning, judgment, and impulse control.\nLeft parietal lobe: processes touch (somatosensory cortex). Each hemisphere handles the opposite side of the body, so a right-arm problem points to the left side.\nOccipital lobe: processes vision, so damage causes blind spots even with healthy eyes.\nCerebellum is probably fine because her balance and coordination are normal.",
p:["Frontal lobe → planning / impulse control","Parietal lobe → touch","Left side because of crossed control","Occipital lobe → vision","Cerebellum likely unaffected (balance fine)"]},
{id:"w6",cs:["b11","b12"],q:"Explain what happens when a split-brain patient is shown a picture of a spoon in the LEFT visual field. Explain why, including the role of the corpus callosum.",
a:"Information from the left visual field goes to the right hemisphere. Normally, the corpus callosum would pass it to the left hemisphere, which controls speech. In split-brain patients the corpus callosum is cut, so the left hemisphere never gets the information. The patient will say they saw nothing, but their LEFT hand (controlled by the right hemisphere) can pick out the spoon.",
p:["Left visual field → right hemisphere","Speech is in the left hemisphere","Corpus callosum is cut, so info can't cross","Patient can't name the spoon","Left hand can pick out the spoon"]},
{id:"w7",cs:["b15","b16","b18"],q:"A Grade 12 student plans to stay up all night cramming, drink energy drinks, and sleep only 3 hours before the exam. Using sleep research, explain three risks of this plan and suggest two better strategies. Use the terms circadian rhythm, REM sleep, and sleep deprivation.",
a:"Risks: Sleep deprivation hurts concentration, memory, mood, and reaction time during the exam. Missing REM sleep (and other sleep stages) means less memory consolidation, so tonight's studying won't stick as well. Staying up late with caffeine disrupts the circadian rhythm, making it harder to feel alert in the morning.\nBetter strategies: get 7 to 9 hours of sleep, stop caffeine in the afternoon, and study in short sessions using active recall instead of rereading.",
p:["Sleep deprivation → worse focus, memory, reaction time","REM sleep helps consolidate memories","Circadian rhythm disruption","Strategy: get enough sleep","Strategy: active recall / spaced study or avoid late caffeine"]},
{id:"w8",cs:["d11","d12","d13"],q:"A 16-year-old asks to go to a party on a school night. Describe how a parent using each of the three parenting styles would respond. Which style is linked to the best outcomes, and what's one caution about this research?",
a:"Authoritarian: 'No. Because I said so.'\nPermissive: 'Sure, have fun. Come home whenever.'\nAuthoritative: 'You can go until 10 because you have school tomorrow. Let's talk about how you're getting home.'\nAuthoritative parenting is linked to the highest self-esteem, self-reliance, and social competence.\nCaution: the research is correlational, so it doesn't prove the parenting style causes the outcomes. A child's temperament could also shape how parents act.",
p:["Authoritarian response (rules, no reasons)","Permissive response (few limits)","Authoritative response (rules + reasons + discussion)","Authoritative = best outcomes","Caution: correlation, not causation"]},
{id:"w9",cs:["d5","d6","d7"],q:"A 2-year-old calls every man with a beard 'Grandpa.' Later, she learns that not all bearded men are her grandpa and starts calling them 'man.' Explain both behaviors using Piaget's terms. Then explain object permanence and when it develops.",
a:"Calling every bearded man 'Grandpa' is assimilation: she fits new people into her existing 'Grandpa' schema. Changing to 'man' is accommodation: she adjusts her schema to fit new information.\nObject permanence is knowing that things still exist when you can't see them. It develops around 8 months, during Piaget's sensorimotor stage.",
p:["Assimilation = fitting into existing schema","Accommodation = changing the schema","Correctly matched to each behavior","Object permanence definition","About 8 months / sensorimotor stage"]},
{id:"w10",cs:["d15"],q:"Explain Kohlberg's three levels of moral reasoning. For each level, give a response to this dilemma: 'Should you tell a teacher that your friend cheated on a test?'",
a:"Preconventional (self-interest): 'No, my friend would be mad at me' or 'Yes, so I don't get in trouble too.'\nConventional (rules and approval): 'Yes, because cheating breaks school rules, and good students follow them.'\nPostconventional (universal principles): 'Yes, because fairness to every student matters more than loyalty to one friend.'\nThe level depends on the REASONING, not on the yes or no answer.",
p:["Preconventional = punishment / reward","Conventional = rules / approval / order","Postconventional = ethical principles","A fitting example for each level","Reasoning decides the level, not the answer"]},
{id:"w11",cs:["d16","d17","d20"],q:"Compare Erikson's adolescence stage with his late adulthood stage. Name each stage's conflict and describe what a positive and a negative outcome look like.",
a:"Adolescence: identity vs. role confusion. Positive: a clear sense of who you are and what you value, after testing different roles. Negative: role confusion, an unclear sense of self.\nLate adulthood: integrity vs. despair. Positive: looking back on life as meaningful and worthwhile. Negative: despair, regret about a life that feels wasted.",
p:["Adolescence = identity vs. role confusion","Positive and negative adolescent outcomes","Late adulthood = integrity vs. despair","Positive and negative late-adulthood outcomes"]},
{id:"w12",cs:["s3","s4","m16","m15"],q:"Analyze Zimbardo's Stanford Prison Experiment.\n\na) What did Zimbardo do?\nb) What did it show about roles?\nc) Name two ethical problems, using research ethics terms.",
a:"a) He randomly assigned male college students to be guards or prisoners in a mock prison. The study was stopped after 6 days.\nb) Guards became cruel and prisoners became distressed. Ordinary people changed quickly to fit their roles, showing the power of roles and situations over personality.\nc) Participants weren't protected from psychological harm. Their right to withdraw was undermined, so informed consent wasn't fully respected. Zimbardo also had a conflict of interest, acting as both researcher and prison superintendent.",
p:["Random assignment to guard / prisoner","Stopped early (6 days)","Roles and situation shaped behavior","Harm / distress to participants","Right to withdraw or informed consent problem"]},
{id:"w13",cs:["s10","s6"],q:"Your group project is going badly. One member does almost nothing, and the group agrees to a bad idea because no one wants to disagree. Name and explain the two social psychology concepts at work, and suggest one fix for each.",
a:"Social loafing: the member puts in less effort because the work is pooled and individual effort isn't tracked. Fix: assign individual tasks and grade each person's contribution.\nConformity: members go along with the group instead of sharing their real opinions. Fix: have people share ideas privately (anonymous voting) or assign someone to argue the other side.",
p:["Social loafing named and explained","Fix for loafing (individual accountability)","Conformity named and explained","Fix for conformity (private input / dissent)"]},
{id:"w14",cs:["s1","s12"],q:"Explain the difference between the fundamental attribution error and the just-world phenomenon. Give a real-life example of each.",
a:"The fundamental attribution error is overestimating personality and underestimating the situation when explaining someone's behavior. Example: assuming a classmate who didn't do their homework is lazy, when they were working a late shift.\nThe just-world phenomenon is believing people get what they deserve. Example: assuming someone who lost their job must have been a bad worker.",
p:["FAE definition (person over situation)","FAE example","Just-world definition (people deserve outcomes)","Just-world example"]},
{id:"w15",cs:["s2","s5"],q:"Explain how the foot-in-the-door phenomenon and cognitive dissonance both show that our actions can change our attitudes. Give an example of each.",
a:"Foot-in-the-door: agreeing to a small request makes us see ourselves as helpful, so we agree to a bigger request. Example: signing a petition, then agreeing to volunteer for a weekend.\nCognitive dissonance: when actions and beliefs clash, we feel discomfort and often change our beliefs to match the action. Example: after buying an expensive phone you can't afford, convincing yourself you needed it.\nIn both cases, the action comes first and the attitude follows.",
p:["Foot-in-the-door explained","FITD example","Cognitive dissonance explained","Dissonance example","Link: action comes first, attitude follows"]}
];
