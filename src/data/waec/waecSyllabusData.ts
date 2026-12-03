import type { WaecSubjectDefinition, WaecSubjectId } from "../../types/waecSs3";

export const DEFAULT_WAEC_MASTERY_THRESHOLD_PCT = 80;

export const WAEC_INITIAL_SUBJECTS: WaecSubjectDefinition[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    shortLabel: "Maths",
    waecCode: "MTH-SS3",
    isPriorityCore: true,
    overview:
      "Senior Secondary 3 WAEC/WASSCE Core Mathematics syllabus covering algebraic quadratics, indices & logarithms, Euclidean circle theorems, 3D trigonometry & bearings, and statistics/probability.",
    paperStructureSummary:
      "Paper 1: 50 Objective Multiple-Choice (90 mins) · Paper 2: Essay & Structured Theory (150 mins)",
    paperPresets: [
      {
        paperId: "mth-p1-obj",
        label: "WAEC Paper 1 · Objective Mock",
        paperName: "Paper 1 (Objective)",
        questionFormat: "objective_mcq",
        defaultDurationMinutes: 25,
        defaultQuestionCount: 8,
        passingBenchmarkPct: 80,
        description: "Timed objective computation, algebra, circle geometry, and probability drill."
      },
      {
        paperId: "mth-p2-theory",
        label: "WAEC Paper 2 · Structured Theory",
        paperName: "Paper 2 (Theory)",
        questionFormat: "structured_theory",
        defaultDurationMinutes: 30,
        defaultQuestionCount: 3,
        passingBenchmarkPct: 80,
        description: "Step-by-step derivations graded against explicit WAEC-style marking criteria."
      },
      {
        paperId: "mth-combined",
        label: "Combined SS3 Mastery Simulation",
        paperName: "Combined Assessment",
        questionFormat: "mixed",
        defaultDurationMinutes: 40,
        defaultQuestionCount: 10,
        passingBenchmarkPct: 80,
        description: "Mixed objective and structured-theory examination covering all Mathematics SS3 units."
      }
    ],
    topics: [
      {
        topicId: "mth-quadratics-inequalities",
        subject: "mathematics",
        unitCode: "MTH-SS3-U1",
        syllabusArea: "Algebraic Processes",
        title: "Quadratic Equations, Discriminants & Inequalities",
        order: 1,
        subtopics: [
          "Factorisation & Completing the Square",
          "Nature of Roots via Discriminant (b² - 4ac)",
          "Sum & Product of Roots (α + β, αβ)",
          "Quadratic Inequalities & Sign Tables"
        ],
        learningObjectives: [
          "Determine root nature using Δ = b² - 4ac without solving fully.",
          "Construct new quadratic equations from symmetric functions of α and β.",
          "Solve quadratic inequalities accurately across boundary intervals."
        ],
        overview:
          "Mastery of quadratic structures underpins Paper 1 rapid factorization and Paper 2 graphical analysis.",
        nigerianContext:
          "Used in Nigerian WAEC SS3 word problems on rectangular compound fencing in Kano, commercial pricing breaks in Lagos markets, and projectile height thresholds.",
        lessonSections: [
          {
            heading: "1. Discriminant & Nature of Roots",
            keyRule: "Δ = b² - 4ac determines whether roots are distinct real, equal real, or non-real.",
            explanation:
              "For ax² + bx + c = 0 (a ≠ 0): Δ > 0 gives two distinct real roots; Δ = 0 gives one repeated (equal) real root; Δ < 0 yields no real roots.",
            formulaLatex: "\\Delta = b^2 - 4ac, \\quad x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}",
            commonTrap: "Forgetting that 'equal roots' requires setting Δ = 0 rather than > 0."
          },
          {
            heading: "2. Sum and Product of Roots (Vieta's Identities)",
            keyRule: "Divide through by a before reading α + β and αβ.",
            explanation:
              "If α and β are roots of ax² + bx + c = 0, then α + β = -b/a and αβ = c/a. Useful symmetric identity: α² + β² = (α + β)² - 2αβ.",
            formulaLatex: "\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}",
            commonTrap: "Omitting the negative sign in α + β = -b/a when a ≠ 1."
          }
        ],
        workedExamples: [
          {
            id: "we-mth-1",
            title: "Finding k for Equal Roots",
            problemStatement: "Find the positive value of k for which 2x² - kx + 8 = 0 has equal real roots.",
            mathExpression: "\\Delta = (-k)^2 - 4(2)(8) = 0",
            steps: [
              "Identify coefficients: a = 2, b = -k, c = 8.",
              "Condition for equal real roots is discriminant Δ = b² - 4ac = 0.",
              "Substitute: (-k)² - 4(2)(8) = 0 => k² - 64 = 0.",
              "Solve: k = ±8. Since k > 0 is requested, k = 8."
            ],
            finalAnswer: "k = 8",
            examinerTip: "Always state the condition Δ = 0 explicitly to earn the method (M1) mark."
          }
        ],
        guidedPracticePrompts: [
          "Write down a, b, and c for 3x² + kx + 12 = 0, set Δ = 0, and solve for positive k.",
          "Factorise x² - 5x - 14 ≤ 0 into critical points before sketching a sign table."
        ],
        independentPracticeTasks: [
          "Given roots α and β of 2x² - 7x + 3 = 0, compute α² + β² and form an equation with roots 1/α and 1/β.",
          "A rectangular cocoa drying yard is 4 m longer than it is wide with area at least 60 m². Set up and solve the inequality for its width."
        ],
        frequentlyMisunderstoodConcepts: [
          "Omitting the negative root when taking square roots of x² = c",
          "Applying zero-product property when RHS is non-zero",
          "Reversing inequality sign when multiplying/dividing by a negative number"
        ],
        linkedCurriculumUnitIds: ["unit-algebra-quadratics", "unit-sss-quadratics"]
      },
      {
        topicId: "mth-circle-theorems",
        subject: "mathematics",
        unitCode: "MTH-SS3-U2",
        syllabusArea: "Geometry & Mensuration",
        title: "Euclidean Geometry & Circle Theorems",
        order: 2,
        subtopics: [
          "Angle at the Centre vs Circumference",
          "Angles in the Same Segment & Semicircle",
          "Cyclic Quadrilaterals & Exterior Angles",
          "Alternate Segment Theorem & Tangents"
        ],
        learningObjectives: [
          "Apply the 7 core circle theorems with explicit geometric reasons in Paper 2 proofs.",
          "Identify cyclic quadrilaterals and tangent-chord alternate segments under rotated diagrams."
        ],
        overview:
          "Circle geometry rewards precision: every numerical step in WAEC Paper 2 must cite the exact theorem reason.",
        nigerianContext:
          "Tested annually in WAEC WASSCE Paper 2 compulsory proofs involving roundabouts, circular water reservoirs, and surveyed estate arcs.",
        lessonSections: [
          {
            heading: "1. Central Angle & Cyclic Quadrilaterals",
            keyRule: "Angle subtended at the centre is twice the angle at the remaining circumference.",
            explanation:
              "When four vertices lie on the circle circumference, opposite interior angles sum to 180° (supplementary).",
            formulaLatex: "\\angle AOB = 2\\angle ACB, \\quad \\angle P + \\angle R = 180^\\circ",
            commonTrap: "Assuming an angle is 90° without verifying that the subtending chord is a diameter."
          },
          {
            heading: "2. Alternate Segment Theorem",
            keyRule: "Angle between a tangent and a chord equals the angle in the alternate segment.",
            explanation:
              "Look for the triangle inscribed inside the circle sharing the chord at the point of tangency.",
            commonTrap: "Confusing the adjacent interior segment with the opposite alternate segment."
          }
        ],
        workedExamples: [
          {
            id: "we-mth-2",
            title: "Cyclic Quadrilateral & Tangent Proof",
            problemStatement:
              "P, Q, R, S lie on a circle with centre O. If ∠PQR = 112°, find ∠PSR and the reflex/acute angle ∠POR.",
            steps: [
              "PQRS is a cyclic quadrilateral, so opposite angles are supplementary.",
              "∠PSR = 180° - 112° = 68° (opposite angles of cyclic quad).",
              "Angle at centre ∠POR = 2 × ∠PSR = 2 × 68° = 136° (angle at centre = 2 × angle at circumference)."
            ],
            finalAnswer: "∠PSR = 68°, ∠POR = 136°",
            examinerTip: "Write geometric reasons in brackets after each calculation step."
          }
        ],
        guidedPracticePrompts: [
          "Mark the centre O and draw radii to chord endpoints before applying angle-at-centre = 2 × angle-at-circumference.",
          "Identify which vertex touches the tangent line to pair the exterior tangent-chord angle cleanly."
        ],
        independentPracticeTasks: [
          "Solve a cyclic quadrilateral problem with an exterior angle and cite every WAEC reason in brackets."
        ],
        frequentlyMisunderstoodConcepts: [
          "Assuming chords bisect angles without radii/perpendicularity proof",
          "Misidentifying which arc subtends the angle at the centre"
        ],
        visualDiagramSvg: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle theorem diagram showing centre angle 2x and circumference angle x"><rect width="320" height="200" fill="#f8fafc" rx="12"/><circle cx="160" cy="105" r="72" fill="none" stroke="#1e293b" stroke-width="2"/><circle cx="160" cy="105" r="3.5" fill="#0f172a"/><polygon points="105,152 215,152 160,33" fill="none" stroke="#0284c7" stroke-width="2"/><polyline points="105,152 160,105 215,152" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/><text x="155" y="25" font-size="11" fill="#0f172a" font-weight="bold">C (x°)</text><text x="150" y="96" font-size="11" fill="#b45309" font-weight="bold">O (2x°)</text><text x="88" y="166" font-size="11" fill="#0f172a">A</text><text x="220" y="166" font-size="11" fill="#0f172a">B</text></svg>`,
        visualDiagramCaption: "Angle at Centre O (2x°) is twice the angle at Circumference C (x°).",
        linkedCurriculumUnitIds: ["unit-geometry-circle-theorems"]
      },
      {
        topicId: "mth-trigonometry-bearings",
        subject: "mathematics",
        unitCode: "MTH-SS3-U3",
        syllabusArea: "Trigonometry & Spatial Bearings",
        title: "Trigonometry, Sine/Cosine Rules & Three-Figure Bearings",
        order: 3,
        subtopics: [
          "Sine & Cosine Rules in Non-Right Triangles",
          "Three-Figure Bearings & Back Bearings",
          "Angles of Elevation & Depression",
          "Exact Special Angles (30°, 45°, 60°)"
        ],
        learningObjectives: [
          "Select between Sine Rule and Cosine Rule based on given SAS vs AAS/SSA data.",
          "Draw North-line diagrams accurately for three-figure and back bearings."
        ],
        overview:
          "Trigonometry & bearings frequently appear in WAEC Paper 2 as 8–12 mark structured spatial problems.",
        nigerianContext:
          "Models coastal shipping bearings from Apapa/Port Harcourt, telecom mast elevation angles in Abuja, and river-crossing survey triangles.",
        lessonSections: [
          {
            heading: "1. Selecting Sine vs Cosine Rule",
            keyRule: "Use Cosine Rule for SAS or SSS; use Sine Rule when a side-angle opposite pair is known.",
            explanation:
              "Cosine Rule: a² = b² + c² - 2bc cos A. Sine Rule: a/sin A = b/sin B = c/sin C.",
            formulaLatex: "a^2 = b^2 + c^2 - 2bc\\cos A, \\quad \\frac{a}{\\sin A} = \\frac{b}{\\sin B}",
            commonTrap: "Forgetting that cos(obtuse angle) is negative, changing -2bc cos A into addition."
          },
          {
            heading: "2. Three-Figure Bearings & Back Bearings",
            keyRule: "Bearings measure clockwise from True North (000°–360°) with 3 digits.",
            explanation:
              "Back bearing of B from A given bearing θ of A from B: add 180° if θ < 180°, or subtract 180° if θ ≥ 180°.",
            commonTrap: "Measuring bearing counter-clockwise or from East instead of North."
          }
        ],
        workedExamples: [
          {
            id: "we-mth-3",
            title: "Cosine Rule Distance Calculation",
            problemStatement:
              "A ship sails 6 km due North from P to Q, then 8 km on a bearing of 060° to R. Find distance PR.",
            steps: [
              "At Q, the North line continues straight up; interior angle ∠PQR = 180° - 60° = 120°.",
              "Apply Cosine Rule on ΔPQR (SAS: PQ=6, QR=8, ∠PQR=120°).",
              "PR² = 6² + 8² - 2(6)(8)cos(120°) = 36 + 64 - 96(-0.5) = 100 + 48 = 148.",
              "PR = √148 ≈ 12.17 km."
            ],
            finalAnswer: "12.17 km (to 2 d.p.)",
            examinerTip: "Sketch parallel North arrows at every turning vertex to preserve alternate/interior angles."
          }
        ],
        guidedPracticePrompts: [
          "Sketch parallel North lines at P and Q, label alternate angles, and determine whether SAS calls for Cosine Rule."
        ],
        independentPracticeTasks: [
          "Compute distance and back bearing for a two-leg route from port A (048°, 15 km) then (138°, 20 km) to lighthouse C."
        ],
        frequentlyMisunderstoodConcepts: [
          "Treating obtuse-angle cosine as positive",
          "Using 2-digit bearing instead of 3-digit format (e.g. 45° instead of 045°)"
        ],
        linkedCurriculumUnitIds: ["unit-trigonometry-bearings"]
      },
      {
        topicId: "mth-indices-logarithms-probability",
        subject: "mathematics",
        unitCode: "MTH-SS3-U4",
        syllabusArea: "Number & Numeration · Statistics & Probability",
        title: "Indices, Logarithms, Sequences & Probability",
        order: 4,
        subtopics: [
          "Fractional & Negative Indices Equations",
          "Laws of Logarithms & Change of Base",
          "Arithmetic & Geometric Progressions (AP/GP)",
          "Combined & Conditional Probability"
        ],
        learningObjectives: [
          "Solve indicial equations by expressing both sides with a common prime base.",
          "Apply AP and GP nth-term and sum formulas to word problems.",
          "Compute probability with and without replacement."
        ],
        overview:
          "High-frequency foundation skills appearing in both Paper 1 MCQ and Paper 2 financial/growth questions.",
        nigerianContext:
          "Applies to compound savings schemes in Naira (₦), cooperative thrift geometric progressions, and WAEC probability draws without replacement.",
        lessonSections: [
          {
            heading: "1. Laws of Logarithms & Indices",
            keyRule: "log(ab) = log a + log b, log(a/b) = log a - log b, and log(a^k) = k log a.",
            explanation: "Never distribute log across addition: log(a + b) ≠ log a + log b.",
            formulaLatex: "\\log_b(x^k) = k\\log_b(x), \\quad b^{\\log_b x} = x",
            commonTrap: "Expanding log(x + y) as log x + log y."
          }
        ],
        workedExamples: [
          {
            id: "we-mth-4",
            title: "Exponential Equation with Prime Base",
            problemStatement: "Solve 9^(2x - 1) = 27^(x + 2).",
            steps: [
              "Rewrite both bases as powers of 3: 9 = 3² and 27 = 3³.",
              "(3²)^(2x - 1) = (3³)^(x + 2) => 3^(4x - 2) = 3^(3x + 6).",
              "Equate exponents: 4x - 2 = 3x + 6 => x = 8."
            ],
            finalAnswer: "x = 8",
            examinerTip: "Always verify your final exponent by substituting back into both sides."
          }
        ],
        guidedPracticePrompts: [
          "Convert 4^(x+1) = 8^(x-1) to base 2 first, then equate exponents."
        ],
        independentPracticeTasks: [
          "A basket holds 5 green and 3 red mangoes. Find the probability of picking two mangoes of different colours without replacement."
        ],
        frequentlyMisunderstoodConcepts: [
          "Assuming log(a + b) = log a + log b",
          "Forgetting denominator reduction in 'without replacement' probability"
        ],
        linkedCurriculumUnitIds: ["unit-indices-logarithms"]
      }
    ]
  },
  {
    id: "english_language",
    name: "English Language",
    shortLabel: "English",
    waecCode: "ENG-SS3",
    isPriorityCore: true,
    overview:
      "WAEC/WASSCE Senior Secondary English Language mastery covering Lexis & Structure, Subject-Verb Concord, Clauses & Sentence Transformations, Summary & Comprehension Precision, and Oral English.",
    paperStructureSummary:
      "Paper 1: 80 Objective Lexis & Structure · Paper 2: Essay, Comprehension & Summary · Paper 3: Oral English",
    paperPresets: [
      {
        paperId: "eng-p1-obj",
        label: "WAEC Paper 1 · Lexis, Concord & Oral",
        paperName: "Paper 1 (Objective)",
        questionFormat: "objective_mcq",
        defaultDurationMinutes: 20,
        defaultQuestionCount: 8,
        passingBenchmarkPct: 80,
        description: "Concord traps, idiomatic register, stress patterns, and sentence structure."
      },
      {
        paperId: "eng-p2-summary",
        label: "WAEC Paper 2 · Summary & Directed Writing",
        paperName: "Paper 2 (Theory)",
        questionFormat: "structured_theory",
        defaultDurationMinutes: 25,
        defaultQuestionCount: 3,
        passingBenchmarkPct: 80,
        description: "Summary extraction in single grammatical sentences and grammatical analysis."
      },
      {
        paperId: "eng-cumulative",
        label: "Cumulative SS3 Mastery Simulation",
        paperName: "Combined Assessment",
        questionFormat: "mixed",
        defaultDurationMinutes: 35,
        defaultQuestionCount: 10,
        passingBenchmarkPct: 80,
        description: "Cumulative cross-topic WAEC English Paper 1, 2 & 3 assessment."
      }
    ],
    topics: [
      {
        topicId: "eng-concord-agreement",
        subject: "english_language",
        unitCode: "ENG-SS3-U1",
        syllabusArea: "Grammar & Syntactic Structure",
        title: "Grammatical Concord & Complex Agreement Rules",
        order: 1,
        subtopics: [
          "Head Noun vs Prepositional Modifiers",
          "Correlative Conjunctions (Either...or / Neither...nor)",
          "Parenthetical Connectors (as well as, together with)",
          "Collective & Uncountable Nouns"
        ],
        learningObjectives: [
          "Identify the true grammatical subject isolated from intervening prepositional phrases.",
          "Apply the proximity rule cleanly for 'neither...nor' vs head-subject rule for 'as well as'."
        ],
        overview:
          "Concord errors represent the highest-yield question type in WAEC Paper 1 Structure sections.",
        nigerianContext:
          "Addresses common Nigerian classroom and formal editorial expressions such as 'The governor, together with his commissioners, is inspecting the bridge in Enugu.'",
        lessonSections: [
          {
            heading: "1. Parenthetical Phrases vs Coordinating 'And'",
            keyRule: "'As well as', 'along with', and 'together with' do NOT pluralise a singular subject.",
            explanation:
              "In 'The principal, together with the teachers, is attending', the true subject is singular 'principal'. In 'Neither the boy nor his friends are coming', the verb agrees with the nearer noun 'friends'.",
            commonTrap: "Error of proximity: matching the verb to the closest plural noun inside a 'of ...' phrase."
          }
        ],
        workedExamples: [
          {
            id: "we-eng-1",
            title: "Isolating the Head Noun",
            problemStatement:
              "Complete: 'A range of calibrated laboratory instruments ____ been delivered to SS3.'",
            steps: [
              "Strip the prepositional modifier 'of calibrated laboratory instruments'.",
              "The head noun is singular 'A range'.",
              "Select the singular auxiliary: 'has'."
            ],
            finalAnswer: "has",
            examinerTip: "Mentally bracket 'of ...' phrases before selecting singular vs plural verbs."
          }
        ],
        guidedPracticePrompts: [
          "Bracket every 'of ...' and 'as well as ...' phrase before choosing 'is/are' or 'has/have'.",
          "Check proximity agreement for 'Neither the prefects nor the class captain ___ present'."
        ],
        independentPracticeTasks: [
          "Write five WAEC-style sentences illustrating parenthetical, correlative, and collective noun concord rules."
        ],
        frequentlyMisunderstoodConcepts: [
          "Treating 'each of the students' as plural",
          "Treating 'information', 'equipment', or 'furniture' as countable plurals"
        ],
        linkedCurriculumUnitIds: ["unit-eng-concord-1"]
      },
      {
        topicId: "eng-lexis-idioms-register",
        subject: "english_language",
        unitCode: "ENG-SS3-U2",
        syllabusArea: "Lexis, Semantics & Academic Register",
        title: "Lexis, Contextual Register & Collocations",
        order: 2,
        subtopics: [
          "Fixed Prepositional Collocations",
          "Nearest in Meaning & Opposite in Meaning",
          "Contextual Idioms & Phrasal Verbs",
          "Formal vs Colloquial Register"
        ],
        learningObjectives: [
          "Distinguish subtle semantic differences in formal academic register.",
          "Select standard English prepositional pairings accurately."
        ],
        overview: "Builds precision in Paper 1 Lexis questions and formal essay diction.",
        nigerianContext:
          "Eliminates non-standard local transfers (e.g., 'cope up with', 'comprise of', 'discuss about') commonly penalised in WAEC English essays across Nigeria.",
        lessonSections: [
          {
            heading: "1. High-Frequency Prepositional Traps",
            keyRule: "Match verbs and adjectives to their exact standard prepositions.",
            explanation:
              "Examples: 'conducive to' (not for), 'comply with' (not to), 'abstain from', 'indifferent to', 'charge with (a crime)'.",
            commonTrap: "Translating conversational prepositions directly into formal standard English."
          }
        ],
        workedExamples: [
          {
            id: "we-eng-2",
            title: "Standard Collocation",
            problemStatement: "Choose the correct preposition: 'Quiet study rooms are conducive ____ deep concentration.'",
            steps: [
              "'Conducive' obligatorily collocates with 'to' in standard British/WAEC English.",
              "Verify grammatical flow: 'conducive to deep concentration'."
            ],
            finalAnswer: "to",
            examinerTip: "Memorise adjective-preposition pairs as unified chunks."
          }
        ],
        guidedPracticePrompts: [
          "Test each sentence with 'comprise' (no 'of') vs 'consist of', and 'conducive to' vs 'favourable to'."
        ],
        independentPracticeTasks: [
          "Rewrite a 120-word Nigerian school-prefect speech replacing 8 colloquial expressions with formal WAEC register."
        ],
        frequentlyMisunderstoodConcepts: [
          "Using 'comprise of' instead of 'comprise' or 'consist of'",
          "Misusing 'cope up with' instead of 'cope with'"
        ],
        linkedCurriculumUnitIds: ["unit-eng-comprehension-1"]
      },
      {
        topicId: "eng-summary-comprehension",
        subject: "english_language",
        unitCode: "ENG-SS3-U3",
        syllabusArea: "Comprehension, Clauses & Summary Writing",
        title: "Comprehension Precision, Clauses & Summary Writing",
        order: 3,
        subtopics: [
          "Grammatical Function of Clauses (Noun, Adjectival, Adverbial)",
          "Mindless Lifting Prevention in Summary",
          "Figures of Speech & Tone Analysis"
        ],
        learningObjectives: [
          "State grammatical name and function accurately using WAEC marking conventions.",
          "Write concise, complete-sentence summaries without verbatim lifting."
        ],
        overview:
          "WAEC Paper 2 deducts heavy penalties for phrase-only summary answers and verbatim lifting.",
        nigerianContext:
          "Draws from West African civic, agricultural, and youth-development passages featured in WAEC Paper 2 Comprehension & Summary sections.",
        lessonSections: [
          {
            heading: "1. The Two-Part Grammatical Answer",
            keyRule: "Always provide BOTH the grammatical name and its exact syntactic function.",
            explanation:
              "For an adverbial clause of concession ('Although it rained, they played'): Name = Adverbial clause (of concession); Function = Modifies the verb 'played'.",
            commonTrap: "Giving only the clause name without naming the specific word it modifies or qualifies."
          }
        ],
        workedExamples: [
          {
            id: "we-eng-3",
            title: "Paraphrasing for Summary Credit",
            problemStatement:
              "Passage: 'Regular irrigation prevents seasonal crop failure during erratic rainfall.' State one benefit in a single sentence.",
            steps: [
              "Do not copy 'prevents seasonal crop failure during erratic rainfall' verbatim.",
              "Write a complete subject+verb sentence in your own words: 'Consistent watering protects harvests when rainfall is unpredictable.'"
            ],
            finalAnswer: "Consistent watering protects harvests when rainfall is unpredictable.",
            examinerTip: "Check every summary point has a finite verb and stands as a complete sentence."
          }
        ],
        guidedPracticePrompts: [
          "Underline the finite verb inside the underlined expression first to confirm it is a clause rather than a phrase."
        ],
        independentPracticeTasks: [
          "Condense a 250-word passage on Nigerian renewable mini-grids into three numbered complete sentences without verbatim copying."
        ],
        frequentlyMisunderstoodConcepts: [
          "Submitting bullet fragments instead of complete sentences in WAEC Summary",
          "Calling an adverbial clause 'qualifying' instead of 'modifying' a verb"
        ],
        linkedCurriculumUnitIds: ["unit-eng-comprehension-1"]
      },
      {
        topicId: "eng-oral-stress-phonology",
        subject: "english_language",
        unitCode: "ENG-SS3-U4",
        syllabusArea: "Oral English & Phonology",
        title: "Oral English: Emphatic Stress, Word Stress & Phonemes",
        order: 4,
        subtopics: [
          "Polysyllabic Word Stress (-tion, -ity, -ic rules)",
          "Emphatic / Contrastive Stress in Sentences",
          "Consonant & Vowel Contrast (/θ/ vs /t/, /ʃ/ vs /tʃ/)"
        ],
        learningObjectives: [
          "Predict primary stress placement from suffix patterns.",
          "Identify the exact question answered by an emphatically stressed word."
        ],
        overview: "Structured rules make Oral English Paper 3 predictable and high-scoring.",
        nigerianContext:
          "Targets phoneme contrasts (/θ/ vs /t/, /ð/ vs /d/, /ʃ/ vs /tʃ/) and suffix stress shifts that challenge Nigerian English speakers in WAEC Paper 3.",
        lessonSections: [
          {
            heading: "1. Emphatic Stress Question Matching",
            keyRule: "The correct question contradicts ONLY the word printed in CAPITAL letters.",
            explanation:
              "In 'The MINISTER visited Lagos yesterday', the question must replace 'MINISTER' with a contrasting subject (e.g. 'Did the GOVERNOR visit Lagos yesterday?').",
            commonTrap: "Selecting a question that repeats the stressed word or contrasts a non-stressed word."
          }
        ],
        workedExamples: [
          {
            id: "we-eng-4",
            title: "Suffix Stress Rule",
            problemStatement: "Identify the stressed syllable in 'e-co-NO-mic'.",
            steps: [
              "Words ending in '-ic' carry primary stress on the penultimate (second-to-last) syllable.",
              "Count backwards: -mic (last), -NO- (penultimate)."
            ],
            finalAnswer: "NO (3rd syllable: e-co-NO-mic)",
            examinerTip: "Suffixes -ic, -tion, and -ity almost always pull stress onto the syllable immediately before them."
          }
        ],
        guidedPracticePrompts: [
          "Mark primary stress before '-ic', '-tion', and '-ity' on: democratic, information, electricity, photography."
        ],
        independentPracticeTasks: [
          "Create 4 emphatic-stress questions contrasting subject, verb, place, and time for 'Amina travelled to Kaduna by train'."
        ],
        frequentlyMisunderstoodConcepts: [
          "Repeating the capitalised word inside the answer option for emphatic stress",
          "Confusing vowel length pairs (/iː/ vs /ɪ/)"
        ],
        linkedCurriculumUnitIds: ["unit-eng-comprehension-1"]
      },
    ]
  },
  {
    id: "physics",
    name: "Physics",
    shortLabel: "Physics",
    waecCode: "PHY-SS3",
    isPriorityCore: true,
    overview:
      "Senior Secondary 3 WAEC/WASSCE Physics covering Kinematics & Newton's Laws, Equilibrium & Projectiles, Wave Optics & Sound, Direct-Current Circuits, and Electromagnetic Induction.",
    paperStructureSummary:
      "Paper 1: 50 Objective Questions · Paper 2: Theory & Derivation · Paper 3: Practical/Alternative to Practical",
    paperPresets: [
      {
        paperId: "phy-p1-obj",
        label: "WAEC Paper 1 · Objective Mock",
        paperName: "Paper 1 (Objective)",
        questionFormat: "objective_mcq",
        defaultDurationMinutes: 25,
        defaultQuestionCount: 8,
        passingBenchmarkPct: 80,
        description: "Dimensional analysis, kinematics, optics, and circuit problem-solving."
      },
      {
        paperId: "phy-p2-theory",
        label: "WAEC Paper 2 · Structured Theory",
        paperName: "Paper 2 (Theory)",
        questionFormat: "structured_theory",
        defaultDurationMinutes: 30,
        defaultQuestionCount: 3,
        passingBenchmarkPct: 80,
        description: "Multi-step derivations and numerical problems with SI unit marking schemes."
      },
      {
        paperId: "phy-cumulative",
        label: "Cumulative SS3 Mastery Simulation",
        paperName: "Combined Assessment",
        questionFormat: "mixed",
        defaultDurationMinutes: 40,
        defaultQuestionCount: 10,
        passingBenchmarkPct: 80,
        description: "Cumulative cross-topic WAEC Physics Paper 1 & 2 assessment."
      }
    ],
    topics: [
      {
        topicId: "phy-kinematics-projectiles",
        subject: "physics",
        unitCode: "PHY-SS3-U1",
        syllabusArea: "Mechanics & Dynamics",
        title: "Kinematics, Newton's Laws & Projectile Motion",
        order: 1,
        subtopics: [
          "Uniformly Accelerated Motion (SUVAT)",
          "Velocity-Time Graph Gradients & Areas",
          "Horizontal & Oblique Projectile Trajectories",
          "Conservation of Linear Momentum & Impulse"
        ],
        learningObjectives: [
          "Resolve initial projectile velocity into independent horizontal and vertical components.",
          "Apply conservation of momentum in elastic and inelastic collisions."
        ],
        overview:
          "Mechanics represents roughly 30% of marks in WAEC Physics Paper 1 and Paper 2 Section B.",
        nigerianContext:
          "Contextualises SUVAT and projectile calculations around sports throws, dam spillways (Kainji), and crane hoisting dynamics with g = 10 m/s².",
        lessonSections: [
          {
            heading: "1. Independence of Projectile Axes",
            keyRule: "Horizontal velocity u·cosθ stays constant (a_x = 0); vertical motion obeys g downward.",
            explanation:
              "Time of flight T = (2u sinθ)/g, Maximum height H = (u² sin²θ)/(2g), Range R = (u² sin 2θ)/g.",
            formulaLatex: "H = \\frac{u^2 \\sin^2\\theta}{2g}, \\quad R = \\frac{u^2 \\sin 2\\theta}{g}",
            commonTrap: "Substituting total speed u instead of vertical component u·sinθ into maximum height."
          }
        ],
        workedExamples: [
          {
            id: "we-phy-1",
            title: "Maximum Height of an Oblique Projectile",
            problemStatement:
              "A ball is projected at 40 m/s at 30° above the horizontal. Calculate its maximum height (g = 10 m/s²).",
            steps: [
              "Vertical component u_y = u sin 30° = 40 × 0.5 = 20 m/s.",
              "At maximum height, vertical velocity v_y = 0.",
              "Use v_y² = u_y² - 2gH => 0 = 20² - 2(10)H => 20H = 400 => H = 20 m."
            ],
            finalAnswer: "20 m",
            examinerTip: "Always state g = 10 m/s² and write the SI unit (m) on the final line."
          }
        ],
        guidedPracticePrompts: [
          "Resolve initial velocity into u_x = u cosθ and u_y = u sinθ before touching any time-of-flight formula."
        ],
        independentPracticeTasks: [
          "Calculate range, maximum height, and total time of flight for a javelin thrown at 25 m/s at 37° (sin 37° = 0.6, cos 37° = 0.8, g = 10 m/s²)."
        ],
        frequentlyMisunderstoodConcepts: [
          "Assuming speed is zero at maximum height (horizontal velocity u cosθ remains non-zero)",
          "Confusing scalar distance with vector displacement"
        ],
        linkedCurriculumUnitIds: ["unit-phy-mechanics-1", "unit-phy-dynamics-energy"]
      },
      {
        topicId: "phy-waves-optics",
        subject: "physics",
        unitCode: "PHY-SS3-U2",
        syllabusArea: "Waves, Sound & Optics",
        title: "Waves, Sound & Geometrical Optics",
        order: 2,
        subtopics: [
          "Progressive Wave Equation (v = fλ)",
          "Snell's Law, Refractive Index & Critical Angle",
          "Converging/Diverging Lens Equation",
          "Resonance & Harmonics in Pipes/Strings"
        ],
        learningObjectives: [
          "Apply the real-is-positive sign convention cleanly in mirror and lens formulas.",
          "Calculate refractive index from apparent depth and critical angle."
        ],
        overview:
          "Optics & Waves bridge conceptual diagrams with exact trigonometric and reciprocal algebra.",
        nigerianContext:
          "Prepares candidates for WAEC Paper 3 ray-box/optical-pin practicals, apparent depth in swimming pools, and closed-pipe resonance tubes.",
        lessonSections: [
          {
            heading: "1. Thin Lens & Sign Convention",
            keyRule: "1/f = 1/u + 1/v; virtual image distance v is negative.",
            explanation:
              "For a converging lens, f > 0. Real images have v > 0 (inverted); virtual magnified images have v < 0 (erect).",
            formulaLatex: "\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\quad m = \\frac{v}{u}",
            commonTrap: "Forgetting to take the reciprocal at the final step (leaving 1/v instead of v)."
          }
        ],
        workedExamples: [
          {
            id: "we-phy-2",
            title: "Critical Angle & Refractive Index",
            problemStatement: "A glass prism has refractive index n = 1.5. Calculate its critical angle in air.",
            steps: [
              "Apply sin(c) = 1 / n.",
              "sin(c) = 1 / 1.5 = 0.6667.",
              "c = arcsin(0.6667) ≈ 41.8°."
            ],
            finalAnswer: "41.8°",
            examinerTip: "Total internal reflection occurs ONLY when travelling from optically denser to less dense medium at i > c."
          }
        ],
        guidedPracticePrompts: [
          "Always verify real-is-positive signs for f and v before finding common denominators for 1/v = 1/f - 1/u."
        ],
        independentPracticeTasks: [
          "An object placed 12 cm from a converging lens of focal length 15 cm forms an image. Calculate image distance, magnification, and nature."
        ],
        frequentlyMisunderstoodConcepts: [
          "Forgetting to invert 1/v to solve for v",
          "Applying sin i / sin r upside down when light exits glass into air"
        ],
        linkedCurriculumUnitIds: ["unit-phy-waves-1"]
      },
      {
        topicId: "phy-electricity-circuits",
        subject: "physics",
        unitCode: "PHY-SS3-U3",
        syllabusArea: "Electricity & Fields",
        title: "Current Electricity, EMF, Internal Resistance & Circuits",
        order: 3,
        subtopics: [
          "Series & Parallel Equivalent Resistance",
          "EMF, Terminal Potential Difference & Lost Volts (E = I(R + r))",
          "Electrical Power & Energy Costing (kWh)",
          "Capacitors in Series & Parallel"
        ],
        learningObjectives: [
          "Distinguish electromotive force (E) from terminal voltage (V = E - Ir).",
          "Analyse mixed series-parallel resistor networks systematically."
        ],
        overview: "Essential for both Paper 2 circuit analysis and Paper 3 Ohm's Law practical plots.",
        nigerianContext:
          "Connects E = I(R + r) to potentiometer/metre-bridge lab circuits and NECO/WAEC household kWh electricity billing in Naira.",
        lessonSections: [
          {
            heading: "1. Internal Resistance & Terminal Voltage",
            keyRule: "E = V + Ir = I(R + r).",
            explanation:
              "As external load current I increases, 'lost volts' (Ir) across the cell's internal resistance increases, lowering terminal p.d. V.",
            formulaLatex: "E = I(R + r), \\quad V = E - Ir",
            commonTrap: "Adding capacitor values in series directly instead of taking reciprocals."
          }
        ],
        workedExamples: [
          {
            id: "we-phy-3",
            title: "Internal Resistance Calculation",
            problemStatement:
              "A cell of EMF 3.0 V and internal resistance 0.5 Ω is connected across a 5.5 Ω resistor. Find current and terminal p.d.",
            steps: [
              "Total resistance R_total = R + r = 5.5 + 0.5 = 6.0 Ω.",
              "Current I = E / (R + r) = 3.0 / 6.0 = 0.5 A.",
              "Terminal p.d. V = IR = 0.5 × 5.5 = 2.75 V."
            ],
            finalAnswer: "I = 0.5 A, V = 2.75 V",
            examinerTip: "Cross-check: lost volts Ir = 0.5 × 0.5 = 0.25 V; 2.75 + 0.25 = 3.0 V."
          }
        ],
        guidedPracticePrompts: [
          "Collapse parallel resistors first using 1/R_p = 1/R1 + 1/R2 before adding internal resistance r."
        ],
        independentPracticeTasks: [
          "A 2.0 kW water heater runs 4 hours daily for 30 days at ₦68/kWh. Compute total electrical energy in kWh and monthly bill."
        ],
        frequentlyMisunderstoodConcepts: [
          "Mixing up parallel resistor (1/R) and parallel capacitor (C_total = C1 + C2) rules"
        ],
        visualDiagramSvg: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Series circuit with EMF cell E, internal resistance r, and load resistor R"><rect width="320" height="170" fill="#f8fafc" rx="12"/><rect x="40" y="35" width="240" height="100" fill="none" stroke="#334155" stroke-width="2"/><rect x="125" y="25" width="70" height="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="142" y="39" font-size="11" font-weight="bold" fill="#0369a1">R = 5.5Ω</text><rect x="105" y="125" width="46" height="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="114" y="139" font-size="10" font-weight="bold" fill="#92400e">r=0.5Ω</text><line x1="185" y1="120" x2="185" y2="150" stroke="#0f172a" stroke-width="3"/><line x1="195" y1="127" x2="195" y2="143" stroke="#0f172a" stroke-width="2"/><text x="172" y="114" font-size="10" font-weight="bold" fill="#0f172a">E = 3.0V</text></svg>`,
        visualDiagramCaption: "Circuit showing EMF source E, internal resistance r, and external load R.",
        linkedCurriculumUnitIds: ["unit-phy-mechanics-1"]
      },
      {
        topicId: "phy-electromagnetism-atomic",
        subject: "physics",
        unitCode: "PHY-SS3-U4",
        syllabusArea: "Electromagnetism & Modern Physics",
        title: "Electromagnetism, Transformers & Radioactivity",
        order: 4,
        subtopics: [
          "Faraday's & Lenz's Laws of Induction",
          "Ideal & Practical Transformer Equations",
          "Half-Life & Radioactive Decay Balancing"
        ],
        learningObjectives: [
          "Compute transformer turns ratios and efficiency under power losses.",
          "Balance alpha/beta nuclear equations and compute remaining mass after n half-lives."
        ],
        overview: "High-yield SS3 modern physics topics tested reliably in Paper 1 & 2.",
        nigerianContext:
          "Links step-up/step-down grid transmission transformers across Nigeria (330 kV lines) and medical radioisotope decay calculations.",
        lessonSections: [
          {
            heading: "1. Nuclear Decay & Half-Life",
            keyRule: "Remaining fraction = (1/2)^(t / T_1/2). Alpha subtracts 4 from mass number and 2 from atomic number.",
            explanation:
              "Beta (electron) emission leaves mass number unchanged and increases atomic number by +1.",
            formulaLatex: "N = N_0 \\left(\\frac{1}{2}\\right)^{t / T_{1/2}}",
            commonTrap: "Subtracting instead of adding +1 to atomic number during β⁻ decay."
          }
        ],
        workedExamples: [
          {
            id: "we-phy-4",
            title: "Half-Life Mass Remaining",
            problemStatement:
              "A 64 g sample has a half-life of 6 hours. How much remains undecayed after 24 hours?",
            steps: [
              "Number of half-lives n = 24 / 6 = 4.",
              "Mass remaining = 64 × (1/2)⁴ = 64 / 16 = 4 g."
            ],
            finalAnswer: "4 g",
            examinerTip: "Read carefully whether the question asks for mass REMAINING or mass DECAYED (64 - 4 = 60 g)."
          }
        ],
        guidedPracticePrompts: [
          "Divide elapsed time by T_1/2 first to get integer half-lives n, then distinguish N_remaining from N_decayed."
        ],
        independentPracticeTasks: [
          "An 80%-efficient transformer steps down 240 V to 24 V delivering 4.0 A to a secondary load. Calculate the primary current."
        ],
        frequentlyMisunderstoodConcepts: [
          "Confusing remaining fraction with decayed fraction",
          "Inverting transformer voltage-turns ratio"
        ],
        linkedCurriculumUnitIds: ["unit-phy-waves-1"]
      },
    ]
  },
  {
    id: "chemistry",
    name: "Chemistry",
    shortLabel: "Chemistry",
    waecCode: "CHM-SS3",
    isPriorityCore: true,
    overview:
      "Senior Secondary 3 WAEC/WASSCE Chemistry covering Quantitative Mole Calculations & Volumetric Analysis, Redox & Electrochemistry, Chemical Equilibrium & Kinetics, and Organic Chemistry.",
    paperStructureSummary:
      "Paper 1: 50 Objective Questions · Paper 2: Essay & Quantitative Theory · Paper 3: Titration & Qualitative Analysis",
    paperPresets: [
      {
        paperId: "chm-p1-obj",
        label: "WAEC Paper 1 · Objective Mock",
        paperName: "Paper 1 (Objective)",
        questionFormat: "objective_mcq",
        defaultDurationMinutes: 25,
        defaultQuestionCount: 8,
        passingBenchmarkPct: 80,
        description: "Stoichiometry, redox balancing, Le Chatelier shifts, and IUPAC organic naming."
      },
      {
        paperId: "chm-p2-theory",
        label: "WAEC Paper 2 · Quantitative & Essay",
        paperName: "Paper 2 (Theory)",
        questionFormat: "structured_theory",
        defaultDurationMinutes: 30,
        defaultQuestionCount: 3,
        passingBenchmarkPct: 80,
        description: "Volumetric titration calculations and electrolysis Faraday problems."
      },
      {
        paperId: "chm-cumulative",
        label: "Cumulative SS3 Mastery Simulation",
        paperName: "Combined Assessment",
        questionFormat: "mixed",
        defaultDurationMinutes: 40,
        defaultQuestionCount: 10,
        passingBenchmarkPct: 80,
        description: "Cumulative cross-topic WAEC Chemistry Paper 1 & 2 assessment."
      }
    ],
    topics: [
      {
        topicId: "chm-mole-titration",
        subject: "chemistry",
        unitCode: "CHM-SS3-U1",
        syllabusArea: "Quantitative & Volumetric Chemistry",
        title: "Mole Concept, Stoichiometry & Volumetric Titration",
        order: 1,
        subtopics: [
          "Molar Mass, STP Gas Volume (22.4 dm³/mol) & Avogadro Constant",
          "Acid-Base Titration Equation (C_A V_A / C_B V_B = n_A / n_B)",
          "Limiting Reactants & Percentage Yield"
        ],
        learningObjectives: [
          "Apply stoichiometric mole ratios from balanced equations before calculating concentrations.",
          "Convert between mass concentration (g/dm³) and molar concentration (mol/dm³)."
        ],
        overview: "Forms the mathematical backbone of WAEC Chemistry Paper 2 & Paper 3 Practical.",
        nigerianContext:
          "Directly mirrors WAEC Chemistry Paper 3 volumetric titration against Na₂CO₃ / NaOH using methyl orange or phenolphthalein indicators.",
        lessonSections: [
          {
            heading: "1. Volumetric Analysis Equation",
            keyRule: "(C_A × V_A) / (C_B × V_B) = n_A / n_B from the balanced chemical equation.",
            explanation:
              "For H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, n_A = 1 and n_B = 2. Always check whether the acid is monoprotic (HCl) or diprotic (H₂SO₄).",
            formulaLatex: "\\frac{C_A V_A}{C_B V_B} = \\frac{n_A}{n_B}, \\quad C_{\\text{mol/dm}^3} = \\frac{C_{\\text{g/dm}^3}}{M}",
            commonTrap: "Assuming n_A / n_B = 1:1 when titrating Na₂CO₃ or H₂SO₄."
          }
        ],
        workedExamples: [
          {
            id: "we-chm-1",
            title: "Diprotic Acid Titration",
            problemStatement:
              "25.0 cm³ of 0.10 mol/dm³ NaOH is completely neutralised by 12.5 cm³ of H₂SO₄. Find molarity of H₂SO₄.",
            steps: [
              "Balanced equation: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O (n_A = 1, n_B = 2).",
              "(C_A × 12.5) / (0.10 × 25.0) = 1 / 2.",
              "C_A = (0.10 × 25.0) / (2 × 12.5) = 2.5 / 25.0 = 0.10 mol/dm³."
            ],
            finalAnswer: "0.10 mol/dm³",
            examinerTip: "Write the balanced equation first so n_A and n_B are unmistakable."
          }
        ],
        guidedPracticePrompts: [
          "Write the balanced neutralisation equation and circle stoichiometric coefficients n_A and n_B before substituting titres."
        ],
        independentPracticeTasks: [
          "5.3 g of anhydrous Na₂CO₃ (M = 106) is dissolved in 500 cm³ of solution. Calculate its molarity and volume of 0.20 M HCl needed to neutralise 25.0 cm³."
        ],
        frequentlyMisunderstoodConcepts: [
          "Treating molar mass of O₂ gas as 16 g/mol instead of 32 g/mol",
          "Omitting mole ratio n_A/n_B in acid-base titration"
        ],
        linkedCurriculumUnitIds: ["unit-chm-stoichiometry", "unit-chm-stoich-1"]
      },
      {
        topicId: "chm-redox-electrolysis",
        subject: "chemistry",
        unitCode: "CHM-SS3-U2",
        syllabusArea: "Electrochemistry & Redox",
        title: "Redox Reactions & Faraday's Laws of Electrolysis",
        order: 2,
        subtopics: [
          "Oxidation Numbers & Half-Equations",
          "Identifying Oxidising vs Reducing Agents",
          "Faraday's First Law (Q = It, m = (MIt)/(zF))"
        ],
        learningObjectives: [
          "Assign oxidation states accurately in polyatomic ions such as Cr₂O₇²⁻ and MnO₄⁻.",
          "Calculate mass or gas volume liberated during electrolysis using Q = It and 1 F = 96,500 C."
        ],
        overview: "Core SS3 physical chemistry topic appearing consistently in WAEC theory.",
        nigerianContext:
          "Connects industrial copper electro-refining, aluminium smelting (IKORODU/ALSCON examples), and WAEC qualitative KMnO₄/K₂Cr₂O₇ colour changes.",
        lessonSections: [
          {
            heading: "1. OIL RIG & Electrolysis Charge",
            keyRule: "Oxidation Is Loss of electrons (state increases); Reduction Is Gain (state decreases).",
            explanation:
              "1 mole of electrons = 1 Faraday (96,500 C). Copper(II) requires z = 2 Faradays per mole of Cu deposited.",
            formulaLatex: "Q = I \\times t, \\quad n(e^-) = \\frac{Q}{96500}",
            commonTrap: "Converting time t in minutes instead of seconds before multiplying by current I."
          }
        ],
        workedExamples: [
          {
            id: "we-chm-2",
            title: "Copper Deposition by Electrolysis",
            problemStatement:
              "Calculate mass of Cu deposited when 2.0 A flows through CuSO₄(aq) for 965 s (Cu = 64, F = 96,500 C/mol).",
            steps: [
              "Charge Q = I × t = 2.0 × 965 = 1930 C.",
              "Cathode: Cu²⁺ + 2e⁻ → Cu (z = 2).",
              "Moles of Cu = Q / (2F) = 1930 / (2 × 96500) = 0.01 mol.",
              "Mass = 0.01 × 64 = 0.64 g."
            ],
            finalAnswer: "0.64 g",
            examinerTip: "Always verify the ion charge z (Cu²⁺ → 2, Ag⁺ → 1, Al³⁺ → 3)."
          }
        ],
        guidedPracticePrompts: [
          "Always convert time to seconds first, then divide Q by (z × 96,500) to obtain moles of metal."
        ],
        independentPracticeTasks: [
          "Determine the oxidation state of Cr in Cr₂O₇²⁻ and Mn in MnO₄⁻, then identify the oxidising and reducing agents in acidified Fe²⁺ + MnO₄⁻."
        ],
        frequentlyMisunderstoodConcepts: [
          "Calling the substance reduced the reducing agent (it is actually the oxidising agent)",
          "Using z = 1 instead of ionic charge z in Faraday calculations"
        ],
        linkedCurriculumUnitIds: ["unit-chm-bonding-1"]
      },
      {
        topicId: "chm-equilibrium-kinetics",
        subject: "chemistry",
        unitCode: "CHM-SS3-U3",
        syllabusArea: "Chemical Kinetics & Equilibrium",
        title: "Rates of Reaction, Equilibrium & Le Chatelier's Principle",
        order: 3,
        subtopics: [
          "Collision Theory & Activation Energy",
          "Catalysts vs Equilibrium Position",
          "Temperature, Pressure & Concentration Shifts",
          "Equilibrium Constant Kc Expression"
        ],
        learningObjectives: [
          "Predict equilibrium shift direction for exothermic/endothermic and gas-mole changes.",
          "Explain why catalysts speed up equilibrium attainment without altering Kc or yield."
        ],
        overview: "Industrial processes like Haber and Contact Processes test Le Chatelier reasoning.",
        nigerianContext:
          "Applies equilibrium optimisation to Nigerian fertiliser plants (ammonia/urea synthesis in Eleme & Onne) and sulfuric acid Contact process kinetics.",
        lessonSections: [
          {
            heading: "1. Le Chatelier & Pressure Shifts",
            keyRule: "Increasing pressure shifts gaseous equilibrium toward the side with FEWER gas moles.",
            explanation:
              "Catalysts lower activation energy equally for forward and reverse paths, leaving equilibrium yield unchanged.",
            commonTrap: "Claiming a catalyst shifts equilibrium toward products."
          }
        ],
        workedExamples: [
          {
            id: "we-chm-3",
            title: "Haber Process Conditions",
            problemStatement:
              "In N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = -92 kJ/mol, how does increasing pressure affect NH₃ yield?",
            steps: [
              "Count gas moles: Reactants = 1 + 3 = 4 moles; Products = 2 moles.",
              "Higher pressure favours fewer gas moles (right side).",
              "Therefore equilibrium shifts forward and NH₃ yield increases."
            ],
            finalAnswer: "Yield of NH₃ increases (shifts forward to 2 gas moles vs 4).",
            examinerTip: "State BOTH gas mole totals explicitly when justifying pressure shifts."
          }
        ],
        guidedPracticePrompts: [
          "Count ONLY gaseous species (g) on left vs right before predicting any pressure shift."
        ],
        independentPracticeTasks: [
          "Explain why the Haber Process uses a compromise temperature of 450°C and finely divided iron catalyst despite ΔH < 0."
        ],
        frequentlyMisunderstoodConcepts: [
          "Thinking catalysts increase equilibrium yield",
          "Including pure solids/liquids inside Kc expressions"
        ],
        linkedCurriculumUnitIds: ["unit-chm-stoich-1"]
      },
      {
        topicId: "chm-organic-chemistry",
        subject: "chemistry",
        unitCode: "CHM-SS3-U4",
        syllabusArea: "Organic & Industrial Chemistry",
        title: "Organic Chemistry: Homologous Series, Isomerism & Reactions",
        order: 4,
        subtopics: [
          "IUPAC Nomenclature & Structural Isomers",
          "Alkanes, Alkenes, Alkanols & Alkanoic Acids",
          "Esterification, Saponification & Polymerisation"
        ],
        learningObjectives: [
          "Distinguish saturated alkanes from unsaturated alkenes via bromine water test.",
          "Name esters from parent alkanoic acid and alkanol accurately."
        ],
        overview: "High-scoring SS3 organic chemistry unit connecting structure to chemical tests.",
        nigerianContext:
          "Links hydrocarbon cracking of Nigerian crude fractions, palm-oil saponification with caustic soda, and laboratory esterification scents.",
        lessonSections: [
          {
            heading: "1. Esterification Naming Convention",
            keyRule: "Alkanol + Alkanoic Acid ⇌ Alkyl Alkanoate + Water (conc. H₂SO₄ catalyst).",
            explanation:
              "Ethanol + Ethanoic acid produces Ethyl ethanoate. Concentrated H₂SO₄ acts as both catalyst and dehydrating agent.",
            commonTrap: "Reversing the alkyl and alkanoate parts when naming an ester."
          }
        ],
        workedExamples: [
          {
            id: "we-chm-4",
            title: "Naming Ester Product",
            problemStatement: "Name the ester formed when propan-1-ol reacts with ethanoic acid.",
            steps: [
              "Alkanol (propan-1-ol) supplies the 'propyl' alkyl part.",
              "Acid (ethanoic acid) supplies the 'ethanoate' part.",
              "Combine: propyl ethanoate."
            ],
            finalAnswer: "Propyl ethanoate",
            examinerTip: "Always put the alcohol-derived alkyl group FIRST."
          }
        ],
        guidedPracticePrompts: [
          "Circle the -OH from the acid/alkanol pair and name the alcohol's alkyl chain first."
        ],
        independentPracticeTasks: [
          "Contrast chemical observations when butane vs but-1-ene is bubbled through bromine water and acidified KMnO₄."
        ],
        frequentlyMisunderstoodConcepts: [
          "Confusing substitution (alkanes) with addition (alkenes)"
        ],
        linkedCurriculumUnitIds: ["unit-chm-bonding-1"]
      },
    ]
  },
  {
    id: "biology",
    name: "Biology",
    shortLabel: "Biology",
    waecCode: "BIO-SS3",
    isPriorityCore: true,
    overview:
      "Senior Secondary 3 WAEC/WASSCE Biology covering Cell Biology & Energy, Transport & Respiration, Mendelian Genetics & DNA, and Ecology & Homeostasis.",
    paperStructureSummary:
      "Paper 1: 50 Objective Questions · Paper 2: Essay & Structured Biology · Paper 3: Practical Specimens & Drawings",
    paperPresets: [
      {
        paperId: "bio-p1-obj",
        label: "WAEC Paper 1 · Objective Mock",
        paperName: "Paper 1 (Objective)",
        questionFormat: "objective_mcq",
        defaultDurationMinutes: 25,
        defaultQuestionCount: 8,
        passingBenchmarkPct: 80,
        description: "Genetics ratios, cellular organelles, vascular transport, and ecological pyramids."
      },
      {
        paperId: "bio-p2-theory",
        label: "WAEC Paper 2 · Structured Theory",
        paperName: "Paper 2 (Theory)",
        questionFormat: "structured_theory",
        defaultDurationMinutes: 30,
        defaultQuestionCount: 3,
        passingBenchmarkPct: 80,
        description: "Punnett square genetic crosses, kidney osmoregulation, and photosynthesis pathways."
      },
      {
        paperId: "bio-cumulative",
        label: "Cumulative SS3 Mastery Simulation",
        paperName: "Combined Assessment",
        questionFormat: "mixed",
        defaultDurationMinutes: 40,
        defaultQuestionCount: 10,
        passingBenchmarkPct: 80,
        description: "Cumulative cross-topic WAEC Biology Paper 1 & 2 assessment."
      }
    ],
    topics: [
      {
        topicId: "bio-genetics-inheritance",
        subject: "biology",
        unitCode: "BIO-SS3-U1",
        syllabusArea: "Genetics, Variation & Continuity",
        title: "Genetics, Mendelian Crosses, Sex Linkage & DNA",
        order: 1,
        subtopics: [
          "Monohybrid & Dihybrid Punnett Crosses",
          "Sex-Linked Inheritance (Haemophilia & Colour Blindness)",
          "Codominance (ABO Blood Groups)",
          "DNA Base Pairing & Protein Synthesis"
        ],
        learningObjectives: [
          "Construct full genetic diagrams showing Parental Phenotypes, Genotypes, Gametes, and F1/F2 ratios.",
          "Explain why X-linked recessive traits appear more frequently in males than females."
        ],
        overview: "Genetics is a mainstay 15–20 mark structured question in WAEC Biology Paper 2.",
        nigerianContext:
          "Addresses sickle-cell trait inheritance (Hb^A Hb^S × Hb^A Hb^S genetic counselling in Nigeria) alongside ABO blood-group codominance.",
        lessonSections: [
          {
            heading: "1. Monohybrid Ratios vs Test Cross",
            keyRule: "Tt × Tt yields 3:1 phenotypic ratio and 1:2:1 genotypic ratio.",
            explanation:
              "A test cross pairs an unknown dominant phenotype with a homozygous recessive (tt) to reveal whether it is TT or Tt.",
            commonTrap: "Mixing up phenotypic ratio (3:1) with genotypic ratio (1:2:1)."
          }
        ],
        workedExamples: [
          {
            id: "we-bio-1",
            title: "Carrier Mother & Normal Father X-Linked Cross",
            problemStatement:
              "A carrier woman for haemophilia (X^H X^h) marries a normal man (X^H Y). What percentage of their sons could have haemophilia?",
            steps: [
              "Maternal gametes: X^H, X^h; Paternal gametes: X^H, Y.",
              "Possible sons: X^H Y (normal) and X^h Y (haemophilic).",
              "1 out of 2 possible son outcomes is affected = 50% of sons (25% of all children)."
            ],
            finalAnswer: "50% of sons (25% of total offspring)",
            examinerTip: "Read carefully whether the denominator is 'all children' or 'sons/daughters' specifically."
          }
        ],
        guidedPracticePrompts: [
          "List parental genotypes, encircle gametes cleanly, then complete all 4 cells of the Punnett grid."
        ],
        independentPracticeTasks: [
          "Draw a full genetic cross for two sickle-cell carrier parents (Hb^A Hb^S × Hb^A Hb^S) stating phenotypic and genotypic probabilities."
        ],
        frequentlyMisunderstoodConcepts: [
          "Confusing genotypic (1:2:1) and phenotypic (3:1) ratios",
          "Assuming carrier females express recessive X-linked disorders"
        ],
        visualDiagramSvg: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Punnett square showing Tt by Tt cross yielding TT, Tt, Tt, tt"><rect width="320" height="170" fill="#f8fafc" rx="12"/><rect x="100" y="38" width="140" height="108" fill="#ffffff" stroke="#334155" stroke-width="2"/><line x1="170" y1="38" x2="170" y2="146" stroke="#334155" stroke-width="1.5"/><line x1="100" y1="92" x2="240" y2="92" stroke="#334155" stroke-width="1.5"/><text x="130" y="28" font-size="12" font-weight="bold" fill="#0f172a">T</text><text x="200" y="28" font-size="12" font-weight="bold" fill="#0f172a">t</text><text x="82" y="70" font-size="12" font-weight="bold" fill="#0f172a">T</text><text x="82" y="124" font-size="12" font-weight="bold" fill="#0f172a">t</text><text x="125" y="70" font-size="13" font-weight="bold" fill="#059669">TT</text><text x="197" y="70" font-size="13" font-weight="bold" fill="#0284c7">Tt</text><text x="127" y="124" font-size="13" font-weight="bold" fill="#0284c7">Tt</text><text x="199" y="124" font-size="13" font-weight="bold" fill="#d97706">tt</text></svg>`,
        visualDiagramCaption: "Punnett square for Tt × Tt: 3 Dominant (TT, Tt, Tt) : 1 Recessive (tt).",
        linkedCurriculumUnitIds: ["unit-bio-genetics-inheritance-biotech"]
      },
      {
        topicId: "bio-cell-respiration-photosynthesis",
        subject: "biology",
        unitCode: "BIO-SS3-U2",
        syllabusArea: "Organisation & Cellular Energetics",
        title: "Cell Organelles, Osmosis, Photosynthesis & Respiration",
        order: 2,
        subtopics: [
          "Osmosis, Plasmolysis & Turgidity",
          "Light-Dependent vs Dark (Calvin) Reactions",
          "Aerobic vs Anaerobic Cellular Respiration"
        ],
        learningObjectives: [
          "Explain plasmolysis and haemolysis using water potential gradients.",
          "Compare ATP yield and end-products of aerobic vs anaerobic respiration."
        ],
        overview: "Foundational cellular physiology linking microscopy to energy biochemistry.",
        nigerianContext:
          "Relates osmosis to yam/pawpaw cylinder practicals in WAEC Paper 3 and palm-wine yeast anaerobic fermentation.",
        lessonSections: [
          {
            heading: "1. Plant vs Animal Cells in Hypotonic Solutions",
            keyRule: "Plant cells become turgid (cell wall prevents bursting); animal cells undergo lysis.",
            explanation:
              "In hypertonic salt/sugar solution, water leaves the vacuole by osmosis, causing the plant cytoplasm to shrink from the cell wall (plasmolysis).",
            commonTrap: "Confusing turgidity (hypotonic) with flaccidity/plasmolysis (hypertonic)."
          }
        ],
        workedExamples: [
          {
            id: "we-bio-2",
            title: "Anaerobic Respiration End-Products",
            problemStatement:
              "Compare the end-products of anaerobic respiration in yeast versus strenuous mammalian skeletal muscle.",
            steps: [
              "In yeast (alcoholic fermentation): glucose → ethanol + CO₂ + ~2 ATP.",
              "In mammalian muscle: glucose → lactic acid + ~2 ATP (no CO₂ released)."
            ],
            finalAnswer: "Yeast produces ethanol + CO₂; mammalian muscle produces lactic acid.",
            examinerTip: "Never state that mammalian muscle produces ethanol or carbon dioxide during anaerobic fatigue."
          }
        ],
        guidedPracticePrompts: [
          "Compare outside solute concentration vs cell sap water potential before predicting direction of osmosis."
        ],
        independentPracticeTasks: [
          "Predict mass change and texture of raw potato strips placed in distilled water vs 20% sucrose solution after 45 minutes."
        ],
        frequentlyMisunderstoodConcepts: [
          "Claiming animal muscle anaerobic respiration releases CO₂",
          "Confusing xylem (water upward) with phloem (translocation of sugars bidirectionally)"
        ],
        linkedCurriculumUnitIds: ["unit-bio-cell-genetics"]
      },
      {
        topicId: "bio-transport-homeostasis",
        subject: "biology",
        unitCode: "BIO-SS3-U3",
        syllabusArea: "Transport, Excretion & Coordination",
        title: "Transport Systems, Excretion & Homeostasis",
        order: 3,
        subtopics: [
          "Mammalian Heart & Double Circulation",
          "Xylem Transpiration vs Phloem Translocation",
          "Nephron Ultrafiltration & ADH Osmoregulation",
          "Blood Glucose Regulation (Insulin & Glucagon)"
        ],
        learningObjectives: [
          "Trace pulmonary and systemic blood flow through heart chambers and valves.",
          "Explain selective reabsorption and ADH feedback in the nephron."
        ],
        overview: "High-frequency physiological systems section in Paper 1 and Paper 2.",
        nigerianContext:
          "Explains ADH osmoregulation during Harmattan dehydration in northern Nigeria and mammalian heart valves in WAEC Paper 3 specimens.",
        lessonSections: [
          {
            heading: "1. ADH & Water Balance Feedback",
            keyRule: "Low blood water potential triggers MORE ADH → collecting duct becomes MORE permeable → concentrated urine.",
            explanation:
              "When you drink excess water, ADH secretion decreases, so less water is reabsorbed and large volumes of dilute urine are excreted.",
            commonTrap: "Reversing ADH effect (thinking high ADH produces dilute urine)."
          }
        ],
        workedExamples: [
          {
            id: "we-bio-3",
            title: "Left vs Right Ventricle Wall Thickness",
            problemStatement: "Why is the muscular wall of the left ventricle thicker than the right ventricle?",
            steps: [
              "The right ventricle pumps blood only a short distance to the lungs (low resistance).",
              "The left ventricle generates high pressure to pump oxygenated blood to the entire body (systemic circulation)."
            ],
            finalAnswer: "Left ventricle pumps blood at higher pressure around the entire systemic circulation.",
            examinerTip: "Mention BOTH systemic distance/pressure and pulmonary contrast for full marks."
          }
        ],
        guidedPracticePrompts: [
          "Trace glucose, urea, and plasma proteins from the glomerulus through Bowman's capsule and proximal convoluted tubule."
        ],
        independentPracticeTasks: [
          "Explain how insulin and glucagon maintain homeostatic blood glucose levels after a carbohydrate meal vs overnight fasting."
        ],
        frequentlyMisunderstoodConcepts: [
          "Assuming all arteries carry oxygenated blood (pulmonary artery carries deoxygenated blood)"
        ],
        linkedCurriculumUnitIds: ["unit-bio-genetics-inheritance-biotech"]
      },
      {
        topicId: "bio-ecology-nutrient-cycles",
        subject: "biology",
        unitCode: "BIO-SS3-U4",
        syllabusArea: "Ecology & Nutrient Cycling",
        title: "Ecology, Food Webs, Nitrogen Cycle & Conservation",
        order: 4,
        subtopics: [
          "Energy Flow & 10% Trophic Pyramid Rule",
          "Nitrogen Fixation, Nitrification & Denitrification",
          "Population Sampling (Quadrat & Capture-Recapture)"
        ],
        learningObjectives: [
          "Distinguish Rhizobium nitrogen fixation from Nitrosomonas/Nitrobacter nitrification.",
          "Estimate population size using Lincoln Index (N = M×C / R)."
        ],
        overview: "Connects quantitative ecological fieldwork to biogeochemical nutrient cycling.",
        nigerianContext:
          "Examines Guinea/Sudan savanna vs mangrove swamp biomes, cowpea/groundnut Rhizobium root-nodule symbiosis, and Lake Chad fish population sampling.",
        lessonSections: [
          {
            heading: "1. Nitrogen Cycle Bacteria",
            keyRule: "Fixation: N₂ → NH₃/NH₄⁺ (Rhizobium); Nitrification: NH₄⁺ → NO₂⁻ → NO₃⁻ (Nitrosomonas/Nitrobacter).",
            explanation:
              "Denitrifying bacteria (Pseudomonas) convert soil nitrates back into atmospheric N₂ under waterlogged anaerobic conditions.",
            commonTrap: "Confusing nitrifying bacteria with nitrogen-fixing bacteria."
          }
        ],
        workedExamples: [
          {
            id: "we-bio-4",
            title: "Capture-Recapture Population Estimate",
            problemStatement:
              "50 tilapia fish were tagged and released. Later, 40 fish were caught, of which 8 were tagged. Estimate total population.",
            steps: [
              "Lincoln Index: N = (First catch × Second catch) / Marked recaptured.",
              "N = (50 × 40) / 8 = 2000 / 8 = 250 fish."
            ],
            finalAnswer: "250 fish",
            examinerTip: "State key assumption: no migration, birth/death, or tag loss between samples."
          }
        ],
        guidedPracticePrompts: [
          "Separate nitrogen fixation (N2 → NH4+) from nitrification (NH4+ → NO2- → NO3-) by writing chemical forms next to each bacterium."
        ],
        independentPracticeTasks: [
          "Given 20,000 kJ at primary producer level in a savanna grassland, compute energy reaching tertiary consumers under the 10% trophic transfer rule."
        ],
        frequentlyMisunderstoodConcepts: [
          "Thinking energy recycles like carbon/nitrogen (energy flows unidirectionally and dissipates as heat)"
        ],
        linkedCurriculumUnitIds: ["unit-bio-cell-genetics"]
      }
    ]
  }
];

export function getWaecSubjectById(subjectId: WaecSubjectId): WaecSubjectDefinition | undefined {
  return WAEC_INITIAL_SUBJECTS.find((s) => s.id === subjectId);
}

export function getWaecTopicById(topicId: string) {
  for (const subj of WAEC_INITIAL_SUBJECTS) {
    const found = subj.topics.find((t) => t.topicId === topicId);
    if (found) return { subject: subj, topic: found };
  }
  return undefined;
}
