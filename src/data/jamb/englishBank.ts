import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const ENGLISH_SEEDS: RawJambSeedItem[] = [
  // Lexis & Semantics (16)
  {
    id: "jamb-eng-001",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Identify contextually precise synonyms in academic prose.",
    question: "Choose the option nearest in meaning to the capitalized word: The bursar's METICULOUS ledger review uncovered every missing voucher.",
    options: ["hasty", "painstaking", "indifferent", "occasional"],
    correctAnswer: "B",
    explanation: "'Meticulous' describes extreme care and precision regarding small details, which matches 'painstaking'.",
    underlyingConcept: "Contextual lexical equivalence in formal descriptive prose.",
    distractorNotes: [
      "'Hasty' means rushed and careless, the opposite of meticulous.",
      "Correct: 'Painstaking' captures thorough, careful attention to detail.",
      "'Indifferent' implies lack of interest rather than carefulness.",
      "'Occasional' refers to frequency, not precision."
    ],
    furtherPracticeTip: "Drill formal adjective pairs in Lexis & Semantics.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-002",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Determine antonyms from sentence contrast clues.",
    question: "Choose the option opposite in meaning to the capitalized word: Unlike her GARRULOUS cousin, Amaka remained quiet throughout the briefing.",
    options: ["taciturn", "talkative", "cheerful", "restless"],
    correctAnswer: "A",
    explanation: "'Garrulous' means excessively talkative; its direct antonym is 'taciturn' (reserved or uncommunicative).",
    underlyingConcept: "Antonym resolution via contrast markers ('Unlike').",
    distractorNotes: [
      "Correct: 'Taciturn' means habitually reserved in speech.",
      "'Talkative' is a synonym of garrulous, not an antonym.",
      "'Cheerful' describes mood rather than volume of speech.",
      "'Restless' relates to agitation, not verbal restraint."
    ],
    furtherPracticeTip: "Notice contrast conjunctions such as 'unlike' and 'whereas'.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-003",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Distinguish near-synonyms by register and nuance.",
    question: "Choose the option nearest in meaning to the capitalized word: The senate voted to RESCIND the emergency curfew after calm returned.",
    options: ["enforce", "revoke", "extend", "postpone"],
    correctAnswer: "B",
    explanation: "'Rescind' means to officially cancel or repeal a law, order, or agreement, matching 'revoke'.",
    underlyingConcept: "Legal and civic register verbs.",
    distractorNotes: [
      "'Enforce' means to compel obedience to a rule rather than cancel it.",
      "Correct: 'Revoke' means to annul or withdraw an official directive.",
      "'Extend' prolongs a policy instead of ending it.",
      "'Postpone' delays action rather than cancelling an existing rule."
    ],
    furtherPracticeTip: "Review civic and formal verbs such as rescind, ratify, and promulgate.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-004",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Identify antonyms of abstract adjectives.",
    question: "Choose the option opposite in meaning to the capitalized word: The witness gave a CANDID account of what transpired at the depot.",
    options: ["frank", "evasive", "brief", "audible"],
    correctAnswer: "B",
    explanation: "'Candid' means truthful, direct, and open; its opposite is 'evasive' (deliberately vague or avoiding the truth).",
    underlyingConcept: "Semantic opposition in testimony and character descriptors.",
    distractorNotes: [
      "'Frank' is a close synonym of candid.",
      "Correct: 'Evasive' describes avoiding direct truth.",
      "'Brief' refers to length, not honesty.",
      "'Audible' refers to sound volume, not truthfulness."
    ],
    furtherPracticeTip: "Practice pairing honesty/deception vocabulary sets.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-005",
    topic: "Lexis & Semantics",
    subtopic: "Idiomatic Expressions",
    learningObjective: "Interpret standard English idioms accurately in context.",
    question: "Select the option that best explains the idiom: After losing two cargo trucks, the logistics firm had to START FROM SCRATCH.",
    options: ["seek an urgent bank loan", "begin all over again from nothing", "sell off remaining branches", "dismiss careless drivers"],
    correctAnswer: "B",
    explanation: "'Start from scratch' means to rebuild or begin an undertaking completely from the very beginning with no prior advantage.",
    underlyingConcept: "Idiomatic meaning vs literal interpretation.",
    distractorNotes: [
      "Financing may happen, but it is not what the idiom denotes.",
      "Correct: Starting from scratch means restarting from zero.",
      "Asset liquidation is unrelated to the idiom.",
      "Staff discipline is not implied by the expression."
    ],
    furtherPracticeTip: "Study common workplace and everyday idioms.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-006",
    topic: "Lexis & Semantics",
    subtopic: "Idiomatic Expressions",
    learningObjective: "Decode figurative expressions in narrative sentences.",
    question: "Select the best interpretation: Chidi decided to BITE THE BULLET and disclose the audit discrepancy to the board.",
    options: ["resign without notice", "face an unpleasant duty courageously", "blame a junior clerk", "delay the financial report"],
    correctAnswer: "B",
    explanation: "To 'bite the bullet' means to endure an unavoidable, difficult, or painful task with resolve.",
    underlyingConcept: "Figurative idiom comprehension.",
    distractorNotes: [
      "Resignation avoids the duty rather than facing it.",
      "Correct: Facing a tough situation bravely captures the idiom.",
      "Scapegoating contradicts the courage implied.",
      "Delaying is the opposite of confronting the task."
    ],
    furtherPracticeTip: "Contrast idioms of courage with idioms of avoidance.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-007",
    topic: "Lexis & Semantics",
    subtopic: "Collocations",
    learningObjective: "Select natural verb-noun and preposition collocations.",
    question: "Complete the sentence appropriately: The principal advised prefects not to take the law ______ their own hands.",
    options: ["on", "into", "over", "within"],
    correctAnswer: "B",
    explanation: "The fixed English collocation is 'take the law into one's own hands'.",
    underlyingConcept: "Fixed idiomatic prepositional collocations.",
    distractorNotes: [
      "'On' does not pair idiomatically with 'take the law'.",
      "Correct: 'Into' completes the fixed expression.",
      "'Over' changes the verb phrase inaccurately.",
      "'Within' is unidiomatic in this construction."
    ],
    furtherPracticeTip: "Memorize fixed prepositional idioms as whole chunks.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-008",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Resolve nuanced vocabulary from context.",
    question: "Choose the option nearest in meaning to the capitalized word: Continuous drought had a DELETERIOUS effect on millet harvests.",
    options: ["beneficial", "harmful", "temporary", "negligible"],
    correctAnswer: "B",
    explanation: "'Deleterious' means causing harm or damage, which corresponds directly to 'harmful'.",
    underlyingConcept: "Academic vocabulary in agricultural/environmental contexts.",
    distractorNotes: [
      "'Beneficial' is the antonym of deleterious.",
      "Correct: 'Harmful' accurately defines deleterious.",
      "'Temporary' refers to duration rather than impact.",
      "'Negligible' means too small to matter."
    ],
    furtherPracticeTip: "Build root-word families around Latinate adjectives.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-009",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Identify antonyms of evaluative adjectives.",
    question: "Choose the option opposite in meaning to the capitalized word: The curator dismissed the forged manuscript as SPURIOUS.",
    options: ["authentic", "fragile", "ancient", "obscure"],
    correctAnswer: "A",
    explanation: "'Spurious' means false, forged, or not genuine; its exact opposite is 'authentic'.",
    underlyingConcept: "Antonym pairs for validity and genuineness.",
    distractorNotes: [
      "Correct: 'Authentic' means genuine and verifiable.",
      "'Fragile' describes physical delicacy, not truth.",
      "'Ancient' concerns age, not authenticity.",
      "'Obscure' means little known, not genuine."
    ],
    furtherPracticeTip: "Review words denoting authenticity vs fabrication.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-010",
    topic: "Lexis & Semantics",
    subtopic: "Collocations",
    learningObjective: "Choose contextually correct words in formal announcements.",
    question: "Choose the best word to fill the gap: The tribunal will ______ tomorrow to hear submissions from both unions.",
    options: ["convene", "converge", "confide", "conserve"],
    correctAnswer: "A",
    explanation: "'Convene' means to assemble officially for a formal meeting or hearing.",
    underlyingConcept: "Distinguishing confusable 'con-' verbs.",
    distractorNotes: [
      "Correct: Official bodies 'convene' when they meet formally.",
      "'Converge' means paths or crowds moving toward one point physically.",
      "'Confide' means to share a secret.",
      "'Conserve' means to protect resources from waste."
    ],
    furtherPracticeTip: "Practice commonly confused words sharing Latin prefixes.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-011",
    topic: "Lexis & Semantics",
    subtopic: "Idiomatic Expressions",
    learningObjective: "Interpret idiomatic warnings.",
    question: "What does the expression mean? Tunde realized his teammate was PLAYING WITH FIRE by falsifying lab readings.",
    options: ["conducting a heat experiment", "taking a reckless and dangerous risk", "trying to impress the supervisor", "working overtime for extra pay"],
    correctAnswer: "B",
    explanation: "'Playing with fire' warns that someone is engaging in risky behavior likely to end in severe trouble.",
    underlyingConcept: "Metaphorical risk idioms.",
    distractorNotes: [
      "This mistakes figurative language for literal lab activity.",
      "Correct: Taking a dangerous risk captures the idiom.",
      "Seeking praise is not the core warning.",
      "Working extra hours is unrelated."
    ],
    furtherPracticeTip: "Always test literal vs figurative fit against the sentence.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-012",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Match formal verbs with accurate synonyms.",
    question: "Choose the option nearest in meaning to the capitalized word: Timely vaccination helped MITIGATE the seasonal outbreak.",
    options: ["aggravate", "alleviate", "broadcast", "initiate"],
    correctAnswer: "B",
    explanation: "'Mitigate' means to make something less severe or painful, matching 'alleviate'.",
    underlyingConcept: "Cause-and-effect academic vocabulary.",
    distractorNotes: [
      "'Aggravate' means to worsen, the opposite of mitigate.",
      "Correct: 'Alleviate' means to lessen severity.",
      "'Broadcast' means to publicize widely.",
      "'Initiate' means to start."
    ],
    furtherPracticeTip: "Group public health and policy verbs by polarity.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-013",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Select exact antonyms in social commentary sentences.",
    question: "Choose the option opposite in meaning to the capitalized word: Her FRUGAL lifestyle enabled her to fund three scholarships.",
    options: ["extravagant", "modest", "disciplined", "charitable"],
    correctAnswer: "A",
    explanation: "'Frugal' means economical and careful with spending; its opposite is 'extravagant' (wastefully lavish).",
    underlyingConcept: "Economic/behavioral antonym pairs.",
    distractorNotes: [
      "Correct: 'Extravagant' denotes excessive spending.",
      "'Modest' aligns closely with frugal.",
      "'Disciplined' supports careful resource management.",
      "'Charitable' describes generosity, not spending wastefulness."
    ],
    furtherPracticeTip: "Distinguish between 'frugal' (economical) and 'generous' (giving).",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-014",
    topic: "Lexis & Semantics",
    subtopic: "Collocations",
    learningObjective: "Select precise lexical items in technical contexts.",
    question: "Fill the gap with the most suitable word: Because the suspect's alibi was full of contradictions, it lacked ______.",
    options: ["credibility", "credulity", "creativity", "courtesy"],
    correctAnswer: "A",
    explanation: "'Credibility' is the quality of being believable or trustworthy; 'credulity' is gullibility (readiness to believe anything).",
    underlyingConcept: "Word-pair precision: credibility vs credulity.",
    distractorNotes: [
      "Correct: Contradictions undermine credibility (believability).",
      "'Credulity' means excessive willingness to believe naive claims.",
      "'Creativity' refers to imagination.",
      "'Courtesy' means politeness."
    ],
    furtherPracticeTip: "Study paronyms such as credible/credulous and ingenious/ingenuous.",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-015",
    topic: "Lexis & Semantics",
    subtopic: "Idiomatic Expressions",
    learningObjective: "Understand idiomatic phrases indicating secret disclosure.",
    question: "What does the idiom mean? Someone LET THE CAT OUT OF THE BAG before the official awards ceremony.",
    options: ["released a stray animal", "revealed a secret prematurely", "cancelled the programme", "damaged the stage props"],
    correctAnswer: "B",
    explanation: "To 'let the cat out of the bag' means to accidentally or prematurely disclose a hidden fact or surprise.",
    underlyingConcept: "Common disclosure idioms.",
    distractorNotes: [
      "Literal animal release misses the idiomatic sense.",
      "Correct: Prematurely revealing a secret.",
      "Cancelling the event is not implied.",
      "Stage damage is unrelated."
    ],
    furtherPracticeTip: "Identify key idioms tested in UTME Lexis sections.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-01"
  },
  {
    id: "jamb-eng-016",
    topic: "Lexis & Semantics",
    subtopic: "Synonyms & Antonyms",
    learningObjective: "Identify precise synonyms for rare descriptive words.",
    question: "Choose the option nearest in meaning to the capitalized word: Solar mini-grids are now UBIQUITOUS across rural market towns.",
    options: ["obsolete", "omnipresent", "experimental", "prohibitive"],
    correctAnswer: "B",
    explanation: "'Ubiquitous' means found everywhere at once, matching 'omnipresent'.",
    underlyingConcept: "High-frequency UTME vocabulary.",
    distractorNotes: [
      "'Obsolete' means outdated.",
      "Correct: 'Omnipresent' means present everywhere.",
      "'Experimental' implies untested rarity.",
      "'Prohibitive' means overly expensive or restrictive."
    ],
    furtherPracticeTip: "Learn 'omni-' and 'ubiq-' root parallels.",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-01"
  },

  // Grammar & Concord (16)
  {
    id: "jamb-eng-017",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Resolve subject-verb concord across intervening prepositional phrases.",
    question: "Choose the correct verb: The bundle of marked scripts ______ placed on the examiner's desk.",
    options: ["were", "was", "are", "have been"],
    correctAnswer: "B",
    explanation: "The head noun of the subject phrase is singular ('bundle'), not the plural object of the preposition ('scripts'). Thus singular 'was' is required.",
    underlyingConcept: "Head-noun concord vs error of proximity.",
    distractorNotes: [
      "'Were' agrees wrongly with 'scripts'.",
      "Correct: Singular 'bundle' takes 'was'.",
      "'Are' is plural present tense.",
      "'Have been' requires a plural subject."
    ],
    furtherPracticeTip: "Cross out 'of...' phrases mentally to isolate the true subject.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-018",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Apply proximity agreement with correlative conjunctions.",
    question: "Choose the correct option: Neither the team captain nor the defenders ______ blamed for the late goal.",
    options: ["was", "were", "is", "has been"],
    correctAnswer: "B",
    explanation: "With 'neither ... nor', the verb agrees with the nearer subject ('defenders', which is plural), requiring 'were'.",
    underlyingConcept: "Rule of proximity for 'neither/nor' and 'either/or'.",
    distractorNotes: [
      "'Was' agrees with 'captain' rather than the nearer plural 'defenders'.",
      "Correct: 'Defenders' is plural and closest to the verb, so 'were' is correct.",
      "'Is' is singular.",
      "'Has been' is singular."
    ],
    furtherPracticeTip: "Check the noun directly following 'nor' or 'or'.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-019",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Apply concord with parenthetical phrases ('as well as', 'along with').",
    question: "Complete the sentence: The Vice-Chancellor, accompanied by three deans, ______ arriving for the matriculation.",
    options: ["are", "were", "is", "have been"],
    correctAnswer: "C",
    explanation: "Additive expressions like 'accompanied by', 'along with', or 'as well as' do not create a compound plural subject; the verb agrees with 'The Vice-Chancellor' (singular).",
    underlyingConcept: "Non-compounding parenthetical modifiers.",
    distractorNotes: [
      "'Are' wrongly treats 'accompanied by' as equivalent to 'and'.",
      "'Were' is plural.",
      "Correct: Singular subject 'The Vice-Chancellor' governs 'is'.",
      "'Have been' is plural."
    ],
    furtherPracticeTip: "Distinguish 'and' (pluralizes) from 'as well as / accompanied by' (singular if lead noun is singular).",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-020",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Use singular verbs with indefinite pronouns ('each', 'every', 'everyone').",
    question: "Select the grammatically correct completion: Each of the participating schools ______ expected to present two debaters.",
    options: ["are", "were", "is", "have"],
    correctAnswer: "C",
    explanation: "Indefinite pronouns like 'each', 'everyone', and 'neither' take singular verbs regardless of plural nouns inside 'of the...'.",
    underlyingConcept: "Distributive pronoun singular concord.",
    distractorNotes: [
      "'Are' agrees with 'schools' instead of 'Each'.",
      "'Were' is plural past.",
      "Correct: 'Each' always requires singular 'is'.",
      "'Have' is plural and mismatched with 'expected'."
    ],
    furtherPracticeTip: "Remember 'each / every / someone / nobody' always govern singular verbs.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-021",
    topic: "Grammar & Concord",
    subtopic: "Tense & Aspect",
    learningObjective: "Use the past perfect tense accurately for two sequenced past actions.",
    question: "Choose the correct verb form: By the time the fire brigade arrived, the volunteers ______ the blaze.",
    options: ["extinguish", "had extinguished", "have extinguished", "were extinguish"],
    correctAnswer: "B",
    explanation: "An action completed before another past point ('arrived') requires the past perfect tense ('had extinguished').",
    underlyingConcept: "Sequence of past tenses (past perfect + simple past).",
    distractorNotes: [
      "Present simple clashes with the past anchor 'arrived'.",
      "Correct: Past perfect expresses the earlier completed action.",
      "Present perfect links to the present, not a past anchor.",
      "Grammatically malformed passive/progressive."
    ],
    furtherPracticeTip: "Use 'had + past participle' for the earlier of two past events.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-022",
    topic: "Grammar & Concord",
    subtopic: "Tense & Aspect",
    learningObjective: "Apply the subjunctive/unreal past after 'It is high time'.",
    question: "Complete the sentence accurately: It is high time the ministry ______ obsolete lab equipment.",
    options: ["replaces", "replaced", "will replace", "has replace"],
    correctAnswer: "B",
    explanation: "After 'It is high time / It is time', English uses the unreal past tense ('replaced') to express overdue present action.",
    underlyingConcept: "Subjunctive/past-tense form after 'It is high time'.",
    distractorNotes: [
      "Present simple 'replaces' violates the 'high time + past tense' idiom.",
      "Correct: Past tense 'replaced' is mandatory here.",
      "'Will replace' is unidiomatic after 'high time'.",
      "'Has replace' is ungrammatical."
    ],
    furtherPracticeTip: "Group 'It is high time', 'I wish', and 'Would rather + subject' under unreal past.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-023",
    topic: "Grammar & Concord",
    subtopic: "Prepositional Usage",
    learningObjective: "Select standard prepositions after verbs and adjectives.",
    question: "Choose the correct preposition: The committee congratulated the engineers ______ completing the bridge ahead of schedule.",
    options: ["for", "on", "with", "at"],
    correctAnswer: "B",
    explanation: "Standard formal English pairs 'congratulate' with the preposition 'on' (or 'upon'), not 'for'.",
    underlyingConcept: "Verb-preposition governance.",
    distractorNotes: [
      "Though common colloquially, 'congratulate for' is non-standard in formal exams.",
      "Correct: 'Congratulate someone on something' is the standard construction.",
      "'With' changes the syntax incorrectly.",
      "'At' is unidiomatic here."
    ],
    furtherPracticeTip: "Watch out for Nigerian/colloquial preposition traps like 'congratulate on', 'comprise' (no 'of'), and 'discuss' (no 'about').",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-024",
    topic: "Grammar & Concord",
    subtopic: "Prepositional Usage",
    learningObjective: "Avoid redundant prepositions after transitive verbs.",
    question: "Identify the grammatically correct sentence:",
    options: [
      "The delegates discussed about water tariffs during the plenary.",
      "The delegates discussed water tariffs during the plenary.",
      "The delegates discussed on water tariffs during the plenary.",
      "The delegates discussed over water tariffs during the plenary."
    ],
    correctAnswer: "B",
    explanation: "'Discuss' is a transitive verb taking a direct object directly without 'about', 'on', or 'over'.",
    underlyingConcept: "Transitive verbs rejecting redundant prepositions.",
    distractorNotes: [
      "'Discussed about' is a classic pleonastic preposition error.",
      "Correct: 'Discuss + direct object' is standard.",
      "'Discussed on' is ungrammatical.",
      "'Discussed over' is non-standard."
    ],
    furtherPracticeTip: "Check transitive verbs: discuss, emphasize, comprise, advocate.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-025",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Handle uncountable nouns with plural-looking or collective forms.",
    question: "Complete the sentence: All the laboratory ______ ordered last semester have arrived, except the microscope.",
    options: ["equipments", "equipment", "items of equipment", "apparatuses"],
    correctAnswer: "C",
    explanation: "'Equipment' is uncountable and cannot take '-s'; furthermore, the plural verb 'have arrived' requires a plural countable head like 'items of equipment'.",
    underlyingConcept: "Uncountable nouns + partitive pluralization.",
    distractorNotes: [
      "'Equipments' does not exist in standard English.",
      "Singular 'equipment' clashes with the plural verb 'have arrived'.",
      "Correct: 'Items of equipment' provides the plural head required by 'have'.",
      "Microscope count context fits 'items of equipment' directly."
    ],
    furtherPracticeTip: "Uncountables like equipment, furniture, advice, and information pluralize via 'pieces/items of'.",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-026",
    topic: "Grammar & Concord",
    subtopic: "Tense & Aspect",
    learningObjective: "Distinguish 'used to + infinitive' from 'be used to + gerund'.",
    question: "Choose the correct option: Having worked in Kano for six years, Zainab is now used to ______ in dry harmattan weather.",
    options: ["live", "living", "lived", "lives"],
    correctAnswer: "B",
    explanation: "In 'be/get used to', 'to' is a preposition, so it must be followed by a noun or gerund ('living'), not a bare infinitive.",
    underlyingConcept: "Preposition 'to' + gerund vs infinitive marker 'to'.",
    distractorNotes: [
      "'Used to live' means past habit without 'is'.",
      "Correct: 'Is used to living' expresses current familiarity.",
      "Past participle 'lived' cannot follow the preposition 'to'.",
      "Finite verb 'lives' is ungrammatical after 'to'."
    ],
    furtherPracticeTip: "Look for 'be/get' before 'used to': if present, use '-ing'.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-027",
    topic: "Grammar & Concord",
    subtopic: "Prepositional Usage",
    learningObjective: "Use correct comparative constructions ('prefer ... to').",
    question: "Fill the blank: Most candidates prefer solving algebra problems ______ memorizing historical dates.",
    options: ["than", "to", "over", "above"],
    correctAnswer: "B",
    explanation: "'Prefer' takes the preposition 'to' when comparing two gerunds or nouns ('prefer A to B'), never 'than'.",
    underlyingConcept: "Comparative prepositions with 'prefer' and Latinate comparatives.",
    distractorNotes: [
      "'Than' pairs with 'rather' ('would rather solve ... than memorize'), not 'prefer'.",
      "Correct: 'Prefer X to Y' is standard.",
      "'Over' is colloquial rather than formal standard here.",
      "'Above' is non-standard."
    ],
    furtherPracticeTip: "Pair 'prefer ... to', 'superior ... to', 'junior ... to'.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-028",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Determine concord for 'A number of' vs 'The number of'.",
    question: "Select the correct verb: The number of science applicants ______ risen sharply this session.",
    options: ["have", "has", "are", "were"],
    correctAnswer: "B",
    explanation: "'The number of + plural noun' refers to a single numerical figure and therefore takes a singular verb ('has'). (By contrast, 'A number of' takes a plural verb.)",
    underlyingConcept: "'The number of' (singular) vs 'A number of' (plural).",
    distractorNotes: [
      "'Have' is used with 'A number of', not 'The number of'.",
      "Correct: 'The number' is singular and requires 'has'.",
      "'Are' clashes with past participle 'risen'.",
      "'Were' clashes with 'risen'."
    ],
    furtherPracticeTip: "Check the article: 'The number' = singular; 'A number' = plural.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-029",
    topic: "Grammar & Concord",
    subtopic: "Tense & Aspect",
    learningObjective: "Form standard question tags accurately.",
    question: "Supply the appropriate question tag: Few students submitted their practical notebooks on Friday, ______?",
    options: ["didn't they", "did they", "haven't they", "weren't they"],
    correctAnswer: "B",
    explanation: "'Few' (without 'a') is negative in force ('almost none'), so the tag must be positive ('did they').",
    underlyingConcept: "Negative-polarity words ('few', 'little', 'seldom', 'hardly') in question tags.",
    distractorNotes: [
      "A negative tag creates a double negative error because 'few' is already negative.",
      "Correct: Negative statement ('Few') + simple past ('submitted') requires positive 'did they'.",
      "'Haven't' uses the wrong auxiliary and wrong polarity.",
      "'Weren't' uses the wrong auxiliary."
    ],
    furtherPracticeTip: "Notice 'few/little' (negative -> positive tag) vs 'a few/a little' (positive -> negative tag).",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-030",
    topic: "Grammar & Concord",
    subtopic: "Subject-Verb Agreement",
    learningObjective: "Use pronoun case accurately after prepositions and verbs.",
    question: "Complete the sentence: Between you and ______, the revised timetable is far more balanced.",
    options: ["I", "me", "myself", "mine"],
    correctAnswer: "B",
    explanation: "'Between' is a preposition, and all pronouns governed by a preposition must be in the objective case ('me').",
    underlyingConcept: "Objective pronoun case after prepositions.",
    distractorNotes: [
      "'I' is nominative (subject) case, hypercorrected after 'between'.",
      "Correct: Objective 'me' follows the preposition 'between'.",
      "'Myself' is reflexive and misapplied without an antecedent 'I'.",
      "'Mine' is possessive."
    ],
    furtherPracticeTip: "Test by dropping 'you and': you would say 'between me', not 'between I'.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-031",
    topic: "Grammar & Concord",
    subtopic: "Tense & Aspect",
    learningObjective: "Distinguish 'lie' (intransitive) vs 'lay' (transitive).",
    question: "Choose the correct verb form: Exhausted after the field trip, the surveyor ______ down on the bench for ten minutes.",
    options: ["laid", "lay", "lain", "lied"],
    correctAnswer: "B",
    explanation: "The past tense of intransitive 'lie' (to recline) is 'lay' (lie -> lay -> lain). 'Laid' is the past tense of transitive 'lay' (to place an object).",
    underlyingConcept: "Principal parts of 'lie' (recline) vs 'lay' (place).",
    distractorNotes: [
      "'Laid' requires a direct object (e.g., laid the book down).",
      "Correct: 'Lay' is the simple past of intransitive 'lie'.",
      "'Lain' is the past participle requiring 'had/has/have'.",
      "'Lied' means told an untruth."
    ],
    furtherPracticeTip: "Memorize: lie-lay-lain (no object) vs lay-laid-laid (needs object).",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-02"
  },
  {
    id: "jamb-eng-032",
    topic: "Grammar & Concord",
    subtopic: "Prepositional Usage",
    learningObjective: "Select standard correlatives with 'no sooner' and 'scarcely'.",
    question: "Complete the sentence: No sooner had the moderator opened the floor ______ three delegates raised their cards.",
    options: ["when", "than", "then", "that"],
    correctAnswer: "B",
    explanation: "'No sooner' uses the comparative correlative 'than', whereas 'hardly/scarcely' pairs with 'when'.",
    underlyingConcept: "Correlative conjunction pairs.",
    distractorNotes: [
      "'When' pairs with 'hardly' or 'scarcely', not 'no sooner'.",
      "Correct: 'No sooner ... than' is the exact grammatical correlative.",
      "'Then' is a time adverb, not a comparative conjunction.",
      "'That' does not complete 'no sooner'."
    ],
    furtherPracticeTip: "Remember: sooner (-er comparative) -> than; hardly/scarcely -> when.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-02"
  },

  // Sentence Interpretation & Clause Structure (12)
  {
    id: "jamb-eng-033",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Conditional Clauses",
    learningObjective: "Identify accurate third-conditional counter-factual meaning.",
    question: "Choose the correct interpretation: 'Had the technician checked the fuse earlier, the inverter would not have tripped.' This means:",
    options: [
      "the technician checked the fuse and the inverter stayed on",
      "the technician did not check the fuse earlier, so the inverter tripped",
      "the inverter never trips whenever fuses are absent",
      "the technician will inspect the fuse tomorrow"
    ],
    correctAnswer: "B",
    explanation: "The inverted third conditional ('Had + subject + past participle ... would not have + past participle') expresses an unfulfilled past condition and its actual past consequence.",
    underlyingConcept: "Counterfactual third-conditional semantics.",
    distractorNotes: [
      "This reverses the factual reality of the counterfactual.",
      "Correct: Both clauses express what actually failed to happen and its result.",
      "Makes an unsupported generalization.",
      "Incorrectly shifts an unfulfilled past event to the future."
    ],
    furtherPracticeTip: "Flip the polarity of third conditionals to read what actually occurred.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-034",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Direct & Indirect Inference",
    learningObjective: "Interpret modals of deduction accurately.",
    question: "Choose the best interpretation: 'Adaobi couldn't have missed the morning train; she left home at 5:15 a.m.' This means:",
    options: [
      "she certainly missed the train despite leaving early",
      "it is virtually impossible that she missed the train",
      "she chose not to board the morning train",
      "she was forbidden from entering the station"
    ],
    correctAnswer: "B",
    explanation: "'Couldn't have + past participle' expresses near-certain logical impossibility regarding a past event.",
    underlyingConcept: "Epistemic modals in past deduction.",
    distractorNotes: [
      "Contradicts 'couldn't have'.",
      "Correct: Logical deduction indicates she almost certainly caught it.",
      "Implies deliberate refusal rather than impossibility.",
      "Confuses epistemic certainty with permission."
    ],
    furtherPracticeTip: "Contrast 'must have' (certainty yes) and 'couldn't have' (certainty no).",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-035",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Modifiers",
    learningObjective: "Eliminate dangling participle modifiers.",
    question: "Select the sentence free from a dangling modifier:",
    options: [
      "Walking through the botanical garden, the rare orchids caught Ngozi's eye.",
      "Walking through the botanical garden, Ngozi spotted several rare orchids.",
      "Walking through the botanical garden, several rare orchids were photographed.",
      "Walking through the botanical garden, a breeze cooled the rare orchids."
    ],
    correctAnswer: "B",
    explanation: "The implied subject of 'Walking through the botanical garden' must be the person doing the walking ('Ngozi') immediately after the comma.",
    underlyingConcept: "Participial phrase subject alignment.",
    distractorNotes: [
      "Implies the orchids were walking through the garden.",
      "Correct: 'Ngozi' is the logical agent placed right after the comma.",
      "Passive 'orchids' cannot walk.",
      "A breeze does not walk."
    ],
    furtherPracticeTip: "Always check the noun immediately following an introductory '-ing' clause.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-036",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Conditional Clauses",
    learningObjective: "Evaluate second and third conditional verb forms.",
    question: "Complete the sentence properly: If I ______ the chief archivist, I would digitize those fragile treaties first.",
    options: ["am", "was", "were", "had been"],
    correctAnswer: "C",
    explanation: "Hypothetical contrary-to-fact second conditionals use the subjunctive 'were' for all singular subjects.",
    underlyingConcept: "Subjunctive 'were' in hypothetical Type 2 conditionals.",
    distractorNotes: [
      "'Am' pairs with 'will' (Type 1 real condition), not 'would'.",
      "'Was' is avoided in formal standard conditionals with 'If I...'.",
      "Correct: 'If I were ... would digitize' matches Type 2.",
      "'Had been' requires 'would have digitized' (Type 3)."
    ],
    furtherPracticeTip: "Match 'would + verb' in the main clause with 'were / simple past' in the if-clause.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-037",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Direct & Indirect Inference",
    learningObjective: "Convert direct speech into accurate reported speech.",
    question: "Convert to indirect speech: The supervisor said, 'We will inspect the turbine tomorrow.'",
    options: [
      "The supervisor said that they would inspect the turbine the following day.",
      "The supervisor said that we will inspect the turbine tomorrow.",
      "The supervisor said that they will inspect the turbine the previous day.",
      "The supervisor asked whether they would inspect the turbine today."
    ],
    correctAnswer: "A",
    explanation: "Backshifting from past reporting verb ('said'): 'we' -> 'they', 'will' -> 'would', and 'tomorrow' -> 'the following day'.",
    underlyingConcept: "Tense, pronoun, and deictic adverb backshift in reported speech.",
    distractorNotes: [
      "Correct: Pronoun, modal, and time adverbial all shift properly.",
      "Fails to backshift pronoun, modal, and time expression.",
      "Shifts 'tomorrow' wrongly to 'the previous day' and fails to backshift 'will'.",
      "Changes a statement into a question and uses 'today'."
    ],
    furtherPracticeTip: "Check three shifts in reported speech: pronoun, tense, and time/place markers.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-038",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Direct & Indirect Inference",
    learningObjective: "Interpret comparative and concessive implications.",
    question: "Choose the closest meaning: 'Much as I admire Musa's speed, I cannot endorse his shortcut.' This implies the speaker:",
    options: [
      "dislikes both Musa's speed and his shortcut",
      "respects Musa's quickness yet disapproves of his shortcut",
      "endorses Musa's shortcut because of his speed",
      "thinks Musa works too slowly"
    ],
    correctAnswer: "B",
    explanation: "'Much as + clause' functions like 'Although/Even though', conceding admiration while maintaining disagreement with the shortcut.",
    underlyingConcept: "Concessive clause marker ('Much as').",
    distractorNotes: [
      "Negates the explicit admiration stated in the first clause.",
      "Correct: Balances concession (respects speed) with rejection (rejects shortcut).",
      "Contradicts 'cannot endorse'.",
      "Reverses 'admire Musa's speed'."
    ],
    furtherPracticeTip: "Treat 'Much as' at sentence start as equivalent to 'Although'.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-039",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Modifiers",
    learningObjective: "Arrange adjectival order accurately in English noun phrases.",
    question: "Select the natural adjective order: The museum acquired a ______ chest.",
    options: [
      "wooden carved small ancient",
      "small ancient carved wooden",
      "ancient wooden small carved",
      "carved small wooden ancient"
    ],
    correctAnswer: "B",
    explanation: "Standard English adjective order follows Opinion/Size -> Age -> Shape/Participle -> Origin -> Material: 'small (size) ancient (age) carved (shape/participle) wooden (material)'.",
    underlyingConcept: "OSASCOMP canonical adjective ordering.",
    distractorNotes: [
      "Places material before size and age.",
      "Correct: Size -> Age -> Modifier/Participle -> Material.",
      "Splits material ahead of size.",
      "Reverses age and material order."
    ],
    furtherPracticeTip: "Use OSASCOMP (Opinion, Size, Age, Shape, Colour, Origin, Material, Purpose).",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-040",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Conditional Clauses",
    learningObjective: "Interpret negative conditional 'unless' accurately.",
    question: "Which sentence conveys the same meaning as 'Unless the pump is primed, no water will flow'?",
    options: [
      "Even if the pump is primed, water will not flow.",
      "If the pump is not primed, water will not flow.",
      "Water will flow before the pump is primed.",
      "Priming the pump stops water flow."
    ],
    correctAnswer: "B",
    explanation: "'Unless' means 'except if' / 'if ... not'; therefore 'Unless X, Y' equals 'If not X, Y'.",
    underlyingConcept: "Logical equivalence of 'unless' and 'if not'.",
    distractorNotes: [
      "'Even if' negates the utility of priming.",
      "Correct: Direct translation of 'unless'.",
      "Violates the stated prerequisite.",
      "Reverses the causal outcome."
    ],
    furtherPracticeTip: "Substitute 'if ... not' mentally whenever 'unless' appears.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-041",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Direct & Indirect Inference",
    learningObjective: "Interpret subtle distinction between 'hardly any' and 'no fewer than'.",
    question: "Choose the closest meaning: 'No fewer than forty candidates scored above 300 in the mock.' This means:",
    options: [
      "fewer than forty candidates scored above 300",
      "at least forty candidates scored above 300",
      "exactly forty candidates failed the mock",
      "not more than forty candidates sat the mock"
    ],
    correctAnswer: "B",
    explanation: "'No fewer than N' sets N as a lower bound, meaning 'at least N'.",
    underlyingConcept: "Quantitative litotes and comparative bounds.",
    distractorNotes: [
      "Reverses the numerical inequality.",
      "Correct: 'No fewer than 40' means >= 40.",
      "Misreads passing vs failing.",
      "Confuses 'no fewer than' (>=) with 'no more than' (<=)."
    ],
    furtherPracticeTip: "Notice: 'no fewer than' (>=) vs 'no more than' (<=).",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-042",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Modifiers",
    learningObjective: "Maintain parallel grammatical structure across coordinated clauses.",
    question: "Choose the sentence demonstrating proper parallelism:",
    options: [
      "Good study habits require planning early, reviewing notes daily, and to test oneself weekly.",
      "Good study habits require planning early, reviewing notes daily, and testing oneself weekly.",
      "Good study habits require to plan early, reviewing notes daily, and test oneself weekly.",
      "Good study habits require planning early, review notes daily, and self-testing weekly."
    ],
    correctAnswer: "B",
    explanation: "Coordinated items in a series must match grammatically; here all three must be gerund phrases ('planning ... reviewing ... testing').",
    underlyingConcept: "Parallelism in coordinated series.",
    distractorNotes: [
      "Breaks parallelism by switching to an infinitive ('to test').",
      "Correct: All three elements are parallel gerund phrases.",
      "Mixes infinitive, gerund, and bare verb.",
      "Mixes gerund with imperative base verb."
    ],
    furtherPracticeTip: "Check the grammatical form after commas and 'and' in lists.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-043",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Direct & Indirect Inference",
    learningObjective: "Distinguish 'needn't have' from 'didn't need to'.",
    question: "What does the sentence mean? 'Kemi needn't have bought a spare calculator; the hall provided one on screen.'",
    options: [
      "Kemi did not buy a spare calculator.",
      "Kemi bought a spare calculator, though it turned out to be unnecessary.",
      "Kemi was not allowed to bring any calculator.",
      "Kemi failed to borrow a calculator in time."
    ],
    correctAnswer: "B",
    explanation: "'Needn't have + past participle' indicates an action was actually performed in the past, even though it was unnecessary.",
    underlyingConcept: "Modal distinction: needn't have done vs didn't need to do.",
    distractorNotes: [
      "That describes 'didn't need to buy', not 'needn't have bought'.",
      "Correct: The purchase happened, retroactively proving unnecessary.",
      "Nothing implies prohibition.",
      "Contradicts buying a spare."
    ],
    furtherPracticeTip: "Remember: 'needn't have done' = done unnecessarily.",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-03"
  },
  {
    id: "jamb-eng-044",
    topic: "Sentence Interpretation & Clause Structure",
    subtopic: "Conditional Clauses",
    learningObjective: "Use negative inversion cleanly.",
    question: "Complete the inverted sentence: Seldom ______ such disciplined teamwork during a science fair.",
    options: [
      "the judges have witnessed",
      "have the judges witnessed",
      "the judges witnessed have",
      "did the judges witnessed"
    ],
    correctAnswer: "B",
    explanation: "Fronting a negative/restrictive adverb ('Seldom', 'Rarely', 'Never') triggers subject-auxiliary inversion: 'Seldom have the judges witnessed'.",
    underlyingConcept: "Negative adverbial fronting and inversion.",
    distractorNotes: [
      "Fails to invert auxiliary 'have' ahead of subject.",
      "Correct: Auxiliary 'have' precedes 'the judges'.",
      "Word order is ungrammatical.",
      "Uses past participle 'witnessed' after 'did'."
    ],
    furtherPracticeTip: "Fronted 'Never / Seldom / Only then' -> Auxiliary + Subject + Verb.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-03"
  },

  // Oral English & Phonology (10)
  {
    id: "jamb-eng-045",
    topic: "Oral English & Phonology",
    subtopic: "Vowel Contrasts",
    learningObjective: "Identify matching vowel phonemes across different spellings.",
    question: "Choose the word that has the SAME vowel sound as the 'ea' in BREAD:",
    options: ["bead", "friend", "braid", "beard"],
    correctAnswer: "B",
    explanation: "'Bread' contains the short front vowel /e/. 'Friend' also has /e/, whereas 'bead' has /i:/, 'braid' has /eɪ/, and 'beard' has /ɪə/.",
    underlyingConcept: "Grapheme-to-phoneme mapping for /e/.",
    distractorNotes: [
      "'Bead' has long /i:/.",
      "Correct: 'Friend' shares the short /e/ vowel.",
      "'Braid' uses the diphthong /eɪ/.",
      "'Beard' uses the centring diphthong /ɪə/."
    ],
    furtherPracticeTip: "Pronounce words aloud silently rather than trusting spelling.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-046",
    topic: "Oral English & Phonology",
    subtopic: "Vowel Contrasts",
    learningObjective: "Distinguish long /ɜː/ from other vowel realizations.",
    question: "Choose the word that has the SAME vowel sound as the 'ur' in NURSE:",
    options: ["cure", "earth", "fork", "heart"],
    correctAnswer: "B",
    explanation: "'Nurse' contains the central long vowel /ɜː/. 'Earth' also contains /ɜː/.",
    underlyingConcept: "Recognition of central long vowel /ɜː/ across 'ur', 'er', 'ir', 'ear' spellings.",
    distractorNotes: [
      "'Cure' uses /ʊə/ or /jʊə/.",
      "Correct: 'Earth' shares /ɜː/.",
      "'Fork' uses /ɔː/.",
      "'Heart' uses /ɑː/."
    ],
    furtherPracticeTip: "Link nurse, bird, fern, word, and earth under /ɜː/.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-047",
    topic: "Oral English & Phonology",
    subtopic: "Consonant Clusters",
    learningObjective: "Identify silent consonants in English spelling.",
    question: "Choose the word that has the SAME consonant sound as the 's' in MEASURE:",
    options: ["mission", "vision", "lesson", "reason"],
    correctAnswer: "B",
    explanation: "The 's' in 'measure' represents the voiced palato-alveolar fricative /ʒ/. 'Vision' shares /ʒ/.",
    underlyingConcept: "Voiced fricative /ʒ/ vs voiceless /ʃ/, /s/, and /z/.",
    distractorNotes: [
      "'Mission' uses voiceless /ʃ/.",
      "Correct: 'Vision' uses voiced /ʒ/.",
      "'Lesson' uses /s/.",
      "'Reason' uses /z/."
    ],
    furtherPracticeTip: "Contrast /ʃ/ (mission, pressure) with /ʒ/ (measure, vision, genre).",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-048",
    topic: "Oral English & Phonology",
    subtopic: "Consonant Clusters",
    learningObjective: "Recognize silent letters and consonant realization.",
    question: "Which word contains a SILENT consonant?",
    options: ["debt", "desk", "depth", "debit"],
    correctAnswer: "A",
    explanation: "In 'debt' (/det/), the letter 'b' is completely silent.",
    underlyingConcept: "Silent 'b' in '-bt' and '-mb' orthographic patterns.",
    distractorNotes: [
      "Correct: 'b' is silent in 'debt' (and 'doubt', 'subtle').",
      "Both 'd', 's', and 'k' are pronounced in 'desk'.",
      "All consonants in 'depth' are sounded.",
      "The 'b' in 'debit' is pronounced."
    ],
    furtherPracticeTip: "Compare 'debt/subtle' (silent b) with 'debit' (sounded b).",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-049",
    topic: "Oral English & Phonology",
    subtopic: "Word & Emphatic Stress",
    learningObjective: "Determine primary word stress on polysyllabic nouns and adjectives.",
    question: "Identify the correct primary stress pattern (capitalized syllable) for the word PHOTOGRAPH:",
    options: ["PHO-to-graph", "pho-TO-graph", "pho-to-GRAPH", "PHO-TO-graph"],
    correctAnswer: "A",
    explanation: "'Photograph' has primary stress on the first syllable: PHO-to-graph (contrast with pho-TOG-ra-pher and pho-to-GRAPH-ic).",
    underlyingConcept: "Morphological stress shift across 'photo-' word family.",
    distractorNotes: [
      "Correct: First syllable receives primary stress.",
      "Second syllable stress applies to 'photographer', not 'photograph'.",
      "Final syllable stress is incorrect for 'photograph'.",
      "English words carry one primary stress, not two equal ones."
    ],
    furtherPracticeTip: "Contrast PHO-to-graph, pho-TOG-ra-pher, pho-to-GRAPH-ic.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-050",
    topic: "Oral English & Phonology",
    subtopic: "Word & Emphatic Stress",
    learningObjective: "Apply noun-verb stress alternation on two-syllable homographs.",
    question: "Choose the correct stress when EXPORT is used as a verb: 'Nigeria plans to ______ more processed cocoa.'",
    options: ["EX-port", "ex-PORT", "EX-PORT", "none stressed"],
    correctAnswer: "B",
    explanation: "Two-syllable noun/verb homographs typically stress the first syllable as a noun (EX-port) and the second syllable as a verb (ex-PORT).",
    underlyingConcept: "Disyllabic noun-verb stress shift rule.",
    distractorNotes: [
      "EX-port is the noun form.",
      "Correct: Verb form places primary stress on the second syllable.",
      "Double primary stress does not occur in citation form.",
      "Every lexical verb carries a stressed syllable."
    ],
    furtherPracticeTip: "Apply the rule to record, present, import, conduct, and object.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-051",
    topic: "Oral English & Phonology",
    subtopic: "Word & Emphatic Stress",
    learningObjective: "Select the question answered by an emphatically stressed word.",
    question: "Emphatic Stress: 'Halima borrowed my GRAPHING calculator yesterday.' Which question fits this stress?",
    options: [
      "Who borrowed your graphing calculator yesterday?",
      "Did Halima borrow your scientific calculator yesterday?",
      "When did Halima borrow your graphing calculator?",
      "Did Halima buy your graphing calculator yesterday?"
    ],
    correctAnswer: "B",
    explanation: "Emphatic stress on GRAPHING contrasts specifically with another type of calculator ('scientific'), answering the question with the contrasted alternative.",
    underlyingConcept: "Contrastive focus via emphatic stress.",
    distractorNotes: [
      "Questions the agent ('Halima'), not the calculator type.",
      "Correct: Contrasts 'scientific' with 'GRAPHING'.",
      "Questions the time ('yesterday').",
      "Questions the action ('buy' vs 'borrow')."
    ],
    furtherPracticeTip: "Match the capitalized word to the exact substituted element in the question.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-052",
    topic: "Oral English & Phonology",
    subtopic: "Vowel Contrasts",
    learningObjective: "Identify diphthongs accurately.",
    question: "Choose the word that contains the SAME vowel sound as the 'oi' in CHOICE:",
    options: ["tortoise", "buoy", "chorus", "folio"],
    correctAnswer: "B",
    explanation: "'Choice' contains the diphthong /ɔɪ/. 'Buoy' (pronounced /bɔɪ/) also contains /ɔɪ/.",
    underlyingConcept: "Diphthong /ɔɪ/ identification.",
    distractorNotes: [
      "'Tortoise' ends with /əs/ or /ɪs/, not /ɔɪ/.",
      "Correct: 'Buoy' shares the diphthong /ɔɪ/.",
      "'Chorus' has /ɔː/.",
      "'Folio' has /əʊ/."
    ],
    furtherPracticeTip: "Watch out for tricky spellings like 'buoy', 'quay', and 'plait'.",
    difficulty: "hard",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-053",
    topic: "Oral English & Phonology",
    subtopic: "Consonant Clusters",
    learningObjective: "Determine rhyme pairs based on final vowel+consonant phonology.",
    question: "Which word rhymes perfectly with PLOUGH?",
    options: ["tough", "through", "bough", "cough"],
    correctAnswer: "C",
    explanation: "'Plough' is pronounced /plaʊ/, rhyming exactly with 'bough' (/baʊ/).",
    underlyingConcept: "Divergent phonetic realizations of '-ough'.",
    distractorNotes: [
      "'Tough' ends in /ʌf/.",
      "'Through' ends in /uː/.",
      "Correct: 'Bough' shares /aʊ/.",
      "'Cough' ends in /ɒf/."
    ],
    furtherPracticeTip: "Group '-ough' words by sound: bough/plough, though/dough, tough/rough, through.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-04"
  },
  {
    id: "jamb-eng-054",
    topic: "Oral English & Phonology",
    subtopic: "Word & Emphatic Stress",
    learningObjective: "Locate stress before '-tion/-ic/-ity' suffixes.",
    question: "Identify the stressed syllable in RESPONSIBILITY:",
    options: [
      "RE-spon-si-bi-li-ty",
      "re-SPON-si-bi-li-ty",
      "re-spon-si-BI-li-ty",
      "re-spon-si-bi-li-TY"
    ],
    correctAnswer: "C",
    explanation: "Words ending in '-ity' place primary stress on the syllable immediately preceding the suffix: re-spon-si-BI-li-ty.",
    underlyingConcept: "Penultimate/ante-penultimate stress rules with '-ity'.",
    distractorNotes: [
      "Initial stress is incorrect for '-ity' derivatives.",
      "Second syllable carries secondary stress at most.",
      "Correct: '-ity' pulls primary stress onto the preceding syllable 'BI'.",
      "Final syllable '-ty' is unstressed."
    ],
    furtherPracticeTip: "Words ending in '-ity', '-ic', '-ion' stress the syllable just before the suffix.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-04"
  },

  // Comprehension & Literary Register (10)
  {
    id: "jamb-eng-055",
    topic: "Comprehension & Literary Register",
    subtopic: "Main Idea Inference",
    learningObjective: "Extract the central thesis of an academic paragraph.",
    question: "Read: 'While urban solar installations lower daytime peak grid strain, rural micro-grids transform cold storage for smallholder farmers, cutting post-harvest spoilage nearly in half.' What is the central point?",
    options: [
      "Urban power grids no longer need solar energy.",
      "Solar energy serves distinct high-value needs in both cities and farming communities.",
      "Post-harvest spoilage is caused solely by solar panels.",
      "Smallholder farmers reject urban grid expansions."
    ],
    correctAnswer: "B",
    explanation: "The sentence pairs two distinct benefits—urban peak relief and rural agricultural cold storage—showing complementary value across settings.",
    underlyingConcept: "Synthesizing balanced dual-clause theses.",
    distractorNotes: [
      "Overstates urban energy independence.",
      "Correct: Captures both halves of the contrast accurately.",
      "Reverses the passage's positive claim.",
      "Introduces conflict not supported by the text."
    ],
    furtherPracticeTip: "Check that main-idea answers cover all major clauses in the prompt.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-056",
    topic: "Comprehension & Literary Register",
    subtopic: "Tone & Attitude",
    learningObjective: "Diagnose author tone from diction.",
    question: "Read: 'Though the committee drafted an impressive brochure, not a single borehole has been repaired in eight months.' The writer's tone is best described as:",
    options: ["celebratory", "skeptical and critical", "indifferent", "nostalgic"],
    correctAnswer: "B",
    explanation: "Contrasting an 'impressive brochure' with zero tangible repairs conveys pointed criticism and skepticism.",
    underlyingConcept: "Irony and contrast cues for author attitude.",
    distractorNotes: [
      "Praise for the brochure is ironic, not celebratory.",
      "Correct: Highlights the gap between publicity and delivery.",
      "The sharp contrast signals clear engagement, not indifference.",
      "There is no longing for the past."
    ],
    furtherPracticeTip: "Look for ironic contrast between words and outcomes when judging tone.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-057",
    topic: "Comprehension & Literary Register",
    subtopic: "Academic Register",
    learningObjective: "Select precise register terminology in scientific/journalistic writing.",
    question: "Register Check: In publishing, a short summary placed at the beginning of a research article is called an ______.",
    options: ["appendix", "abstract", "index", "erratum"],
    correctAnswer: "B",
    explanation: "An 'abstract' summarizes the objectives, methodology, and findings at the start of an academic paper.",
    underlyingConcept: "Scholarly publishing register vocabulary.",
    distractorNotes: [
      "An appendix contains supplementary material at the end.",
      "Correct: An abstract opens a scholarly article with a summary.",
      "An index lists alphabetical page references at the back.",
      "An erratum notes corrections after printing."
    ],
    furtherPracticeTip: "Master register terms across law, medicine, publishing, and finance.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-058",
    topic: "Comprehension & Literary Register",
    subtopic: "Academic Register",
    learningObjective: "Apply legal/parliamentary register accurately.",
    question: "Register Check: The minimum number of members required to validate a parliamentary sitting is called a ______.",
    options: ["motion", "quorum", "veto", "referendum"],
    correctAnswer: "B",
    explanation: "A 'quorum' is the minimum attendance needed for a deliberative body to conduct valid business.",
    underlyingConcept: "Civic and parliamentary register.",
    distractorNotes: [
      "A motion is a formal proposal for debate.",
      "Correct: Quorum defines minimum required attendance.",
      "A veto is an executive rejection of legislation.",
      "A referendum is a direct public vote."
    ],
    furtherPracticeTip: "Differentiate procedural terms (quorum, motion, filibuster, bill).",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-059",
    topic: "Comprehension & Literary Register",
    subtopic: "Main Idea Inference",
    learningObjective: "Avoid unsupported extrapolation in reading inference.",
    question: "Read: 'Early reading proficiency in a learner's home language accelerates later mastery of English syntax.' What can be validly inferred?",
    options: [
      "Home-language literacy hinders English grammar.",
      "Foundational literacy skills transfer positively across languages.",
      "English should never be taught before secondary school.",
      "Only bilingual speakers learn English syntax."
    ],
    correctAnswer: "B",
    explanation: "Acceleration of English syntax from home-language reading directly implies positive cross-linguistic skill transfer.",
    underlyingConcept: "Strict textual inference vs extreme unsupported claims.",
    distractorNotes: [
      "Directly contradicts 'accelerates'.",
      "Correct: Captures positive transfer implied by the premise.",
      "Policy prescription not stated in the sentence.",
      "Uses extreme 'Only', unsupported by the text."
    ],
    furtherPracticeTip: "Beware extreme qualifiers like 'never', 'solely', or 'always' in inference traps.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-060",
    topic: "Comprehension & Literary Register",
    subtopic: "Tone & Attitude",
    learningObjective: "Identify literary devices in prose passages.",
    question: "Read: 'The generator coughed twice, sighed into silence, and plunged the studio into velvet dark.' Which figure of speech dominates the first two verbs?",
    options: ["Oxymoron", "Personification", "Hyperbole", "Allusion"],
    correctAnswer: "B",
    explanation: "Attributing human physiological actions ('coughed', 'sighed') to an inanimate machine ('generator') is personification.",
    underlyingConcept: "Figurative language identification.",
    distractorNotes: [
      "Oxymoron pairs contradictory words side by side.",
      "Correct: Human actions attributed to a machine = personification.",
      "Hyperbole is deliberate exaggeration.",
      "Allusion references a known cultural or historical work."
    ],
    furtherPracticeTip: "Focus on whether human attributes are given to non-human entities.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-061",
    topic: "Comprehension & Literary Register",
    subtopic: "Academic Register",
    learningObjective: "Choose medical/health register vocabulary.",
    question: "Register Check: A disease that persists over a long duration rather than resolving rapidly is described as ______.",
    options: ["acute", "chronic", "benign", "contagious"],
    correctAnswer: "B",
    explanation: "'Chronic' denotes long-lasting or recurrent medical conditions, contrasting with 'acute' (sudden and short-term).",
    underlyingConcept: "Clinical register contrasts.",
    distractorNotes: [
      "'Acute' refers to rapid onset and short course.",
      "Correct: 'Chronic' means persistent over an extended period.",
      "'Benign' means non-cancerous or mild.",
      "'Contagious' refers to transmissibility, not duration."
    ],
    furtherPracticeTip: "Pair medical opposites: acute vs chronic; benign vs malignant.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-062",
    topic: "Comprehension & Literary Register",
    subtopic: "Main Idea Inference",
    learningObjective: "Identify pronoun antecedent clarity in passage analysis.",
    question: "Read: 'Although the laboratory received new burettes and volumetric flasks, ITS calibration certificates arrived two weeks later.' What flaw exists in the sentence?",
    options: [
      "Incorrect verb tense on 'arrived'",
      "Pronoun-antecedent number mismatch ('ITS' vs plural 'burettes and flasks')",
      "Missing comma after 'Although'",
      "Misspelled plural 'flasks'"
    ],
    correctAnswer: "B",
    explanation: "The certificates belong to the plural 'burettes and volumetric flasks' (or should use 'their'), so singular 'its' mismatches the plural antecedent.",
    underlyingConcept: "Pronoun-antecedent agreement across clauses.",
    distractorNotes: [
      "Past simple 'arrived' is grammatically fine.",
      "Correct: Plural instruments require 'their', not singular 'its'.",
      "The comma after 'flasks' already closes the adverbial clause.",
      "'Flasks' is spelled correctly."
    ],
    furtherPracticeTip: "Trace 'it/its/they/their' back to the exact noun phrase they replace.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-063",
    topic: "Comprehension & Literary Register",
    subtopic: "Academic Register",
    learningObjective: "Identify banking and commerce register accurately.",
    question: "Register Check: When a bank refuses to pay a cheque because the drawer lacks sufficient funds, the cheque is said to be ______.",
    options: ["crossed", "dishonoured", "endorsed", "reconciled"],
    correctAnswer: "B",
    explanation: "A cheque rejected by the paying bank (often marked 'Refer to Drawer') is 'dishonoured'.",
    underlyingConcept: "Financial register terminology.",
    distractorNotes: [
      "Crossing restricts how a cheque may be collected (account payee).",
      "Correct: Non-payment by the drawee bank renders the cheque dishonoured.",
      "Endorsing transfers negotiability via signature on the back.",
      "Reconciling compares cash book and bank statement balances."
    ],
    furtherPracticeTip: "Review common banking and commercial terms used in comprehension passages.",
    difficulty: "easy",
    syllabusReference: "JAMB-ENG-05"
  },
  {
    id: "jamb-eng-064",
    topic: "Comprehension & Literary Register",
    subtopic: "Tone & Attitude",
    learningObjective: "Recognize objective vs biased argument structures.",
    question: "Read: 'Data from four coastal stations show rising salinity; however, longitudinal sampling is needed before attributing the trend solely to dredging.' The author's approach is:",
    options: ["dogmatic", "measured and scientific", "alarmist", "dismissive"],
    correctAnswer: "B",
    explanation: "Acknowledging observed data while insisting on longitudinal verification before declaring a single cause reflects measured scientific caution.",
    underlyingConcept: "Evaluating evidentiary caution in expository prose.",
    distractorNotes: [
      "Dogmatic prose refuses further evidence.",
      "Correct: Balances preliminary data with methodological caution.",
      "Alarmist language exaggerates danger.",
      "Does not dismiss the rising salinity data."
    ],
    furtherPracticeTip: "Hedging phrases ('before attributing solely') signal analytical precision.",
    difficulty: "medium",
    syllabusReference: "JAMB-ENG-05"
  }
];

export const JAMB_ENGLISH_BANK = buildJambSubjectBank("use_of_english", ENGLISH_SEEDS);
