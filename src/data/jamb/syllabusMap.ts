import { JambSubjectConfig, JambSubjectId, JambSyllabusNode } from "../../types/jambCbt";

export const MOOS_SAMPLING_POLICY_DISCLOSURE =
  "Topic allocations below follow MOOS Academy's internal syllabus-weighted sampling model to balance breadth and weak-topic exposure; they are not official unpublished JAMB blueprint quotas.";

export const MOOS_SCORE_DISCLOSURE =
  "MOOS Simulated Score scales each subject out of 100 marks via S = (C / Q) × 100 and sums across 4 subjects for a 400-mark UTME estimate with no negative marking.";

export const JAMB_SUBJECTS: JambSubjectConfig[] = [
  {
    id: "use_of_english",
    name: "Use of English",
    shortLabel: "English",
    code: "ENG-UTME",
    track: "Compulsory",
    isCompulsory: true,
    standardExamQuestions: 60,
    maxMarks: 100,
    description: "Compulsory UTME paper covering Lexis & Structure, Concord, Oral English, Idioms, and Comprehension Inference."
  },
  {
    id: "mathematics",
    name: "Mathematics",
    shortLabel: "Mathematics",
    code: "MTH-UTME",
    track: "STEM",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Number & Numeration, Algebra, Geometry, Trigonometry, Mensuration, Calculus, and Statistics."
  },
  {
    id: "physics",
    name: "Physics",
    shortLabel: "Physics",
    code: "PHY-UTME",
    track: "STEM",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Mechanics, Thermal Physics, Waves & Optics, Electricity & Magnetism, and Atomic Physics."
  },
  {
    id: "chemistry",
    name: "Chemistry",
    shortLabel: "Chemistry",
    code: "CHM-UTME",
    track: "STEM",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Atomic Structure, Stoichiometry, Bonding, Acids/Bases, Redox, Kinetics/Equilibrium, and Organic Chemistry."
  },
  {
    id: "biology",
    name: "Biology",
    shortLabel: "Biology",
    code: "BIO-UTME",
    track: "STEM",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Cell Biology, Physiology, Nutrition, Respiration, Genetics, Ecology, and Adaptation."
  },
  {
    id: "economics",
    name: "Economics",
    shortLabel: "Economics",
    code: "ECO-UTME",
    track: "Commercial",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Microeconomics, Demand & Elasticity, Production & Cost, Market Structures, National Income, and Trade."
  },
  {
    id: "commerce",
    name: "Commerce",
    shortLabel: "Commerce",
    code: "COM-UTME",
    track: "Commercial",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Trade Channels, Business Units, Banking & Credit, Insurance, Logistics, and Consumer Protection."
  },
  {
    id: "financial_accounting",
    name: "Financial Accounting",
    shortLabel: "Accounting",
    code: "ACC-UTME",
    track: "Commercial",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Double-Entry Concepts, Ledgers, Trial Balance, Bank Reconciliation, Depreciation, and Final Accounts."
  },
  {
    id: "government",
    name: "Government",
    shortLabel: "Government",
    code: "GOV-UTME",
    track: "Commercial",
    isCompulsory: false,
    standardExamQuestions: 40,
    maxMarks: 100,
    description: "Political Concepts, Constitutions, Nigerian Constitutional History, Federalism, and International Bodies."
  }
];

export const JAMB_SUBJECT_MAP: Record<JambSubjectId, JambSubjectConfig> = JAMB_SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<JambSubjectId, JambSubjectConfig>
);

export const JAMB_SYLLABUS_MAP: JambSyllabusNode[] = [
  // Use of English
  {
    id: "syl-eng-lexis",
    subject: "use_of_english",
    topic: "Lexis & Semantics",
    subtopics: ["Synonyms & Antonyms", "Idiomatic Expressions", "Collocations"],
    learningObjectives: ["Select contextually accurate vocabulary and idioms in formal prose."],
    syllabusReference: "JAMB-ENG-01",
    moosSamplingWeight: 0.25
  },
  {
    id: "syl-eng-grammar",
    subject: "use_of_english",
    topic: "Grammar & Concord",
    subtopics: ["Subject-Verb Agreement", "Tense & Aspect", "Prepositional Usage"],
    learningObjectives: ["Apply standard syntactic rules to complex clauses and modifiers."],
    syllabusReference: "JAMB-ENG-02",
    moosSamplingWeight: 0.25
  },
  {
    id: "syl-eng-sentence",
    subject: "use_of_english",
    topic: "Sentence Interpretation & Clause Structure",
    subtopics: ["Conditional Clauses", "Direct & Indirect Inference", "Modifiers"],
    learningObjectives: ["Identify implied meaning and logical equivalence across clause transformations."],
    syllabusReference: "JAMB-ENG-03",
    moosSamplingWeight: 0.20
  },
  {
    id: "syl-eng-oral",
    subject: "use_of_english",
    topic: "Oral English & Phonology",
    subtopics: ["Vowel Contrasts", "Consonant Clusters", "Word & Emphatic Stress"],
    learningObjectives: ["Distinguish segmental sounds, silent letters, and stress placement."],
    syllabusReference: "JAMB-ENG-04",
    moosSamplingWeight: 0.15
  },
  {
    id: "syl-eng-comp",
    subject: "use_of_english",
    topic: "Comprehension & Literary Register",
    subtopics: ["Main Idea Inference", "Tone & Attitude", "Academic Register"],
    learningObjectives: ["Infer author intent, tone, and contextual vocabulary from short passages."],
    syllabusReference: "JAMB-ENG-05",
    moosSamplingWeight: 0.15
  },
  // Mathematics
  {
    id: "syl-mth-num",
    subject: "mathematics",
    topic: "Number, Indices & Logarithms",
    subtopics: ["Number Bases", "Laws of Indices & Logarithms", "Surds"],
    learningObjectives: ["Convert number bases and simplify logarithmic and radical expressions."],
    syllabusReference: "JAMB-MTH-01",
    moosSamplingWeight: 0.22
  },
  {
    id: "syl-mth-alg",
    subject: "mathematics",
    topic: "Algebra, Quadratics & Sequences",
    subtopics: ["Linear & Quadratic Equations", "AP & GP", "Matrices & Determinants"],
    learningObjectives: ["Solve quadratic, progression, and matrix determinant problems accurately."],
    syllabusReference: "JAMB-MTH-02",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-mth-geom",
    subject: "mathematics",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopics: ["Circle Theorems", "Coordinate Geometry", "Trigonometric Identities"],
    learningObjectives: ["Apply Euclidean circle rules, slopes, and trigonometric ratios."],
    syllabusReference: "JAMB-MTH-03",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-mth-calc-stat",
    subject: "mathematics",
    topic: "Calculus, Probability & Statistics",
    subtopics: ["Differentiation & Maxima", "Integration", "Mean, Variance & Probability"],
    learningObjectives: ["Compute derivatives, definite integrals, and event probabilities."],
    syllabusReference: "JAMB-MTH-04",
    moosSamplingWeight: 0.26
  },
  // Physics
  {
    id: "syl-phy-mech",
    subject: "physics",
    topic: "Mechanics & Motion",
    subtopics: ["Kinematics & Projectiles", "Newton's Laws & Momentum", "Work, Energy & Machines"],
    learningObjectives: ["Solve motion, force equilibrium, and energy conservation problems."],
    syllabusReference: "JAMB-PHY-01",
    moosSamplingWeight: 0.30
  },
  {
    id: "syl-phy-therm",
    subject: "physics",
    topic: "Thermal Physics & Gas Laws",
    subtopics: ["Specific Heat & Latent Heat", "Thermal Expansion", "Ideal Gas Laws"],
    learningObjectives: ["Quantify heat transfer, phase change energy, and gas state transitions."],
    syllabusReference: "JAMB-PHY-02",
    moosSamplingWeight: 0.22
  },
  {
    id: "syl-phy-waves",
    subject: "physics",
    topic: "Waves, Sound & Optics",
    subtopics: ["Wave Equation", "Reflection & Refraction", "Lenses & Optical Instruments"],
    learningObjectives: ["Apply Snell's law, lens formulas, and standing wave harmonics."],
    syllabusReference: "JAMB-PHY-03",
    moosSamplingWeight: 0.24
  },
  {
    id: "syl-phy-elec",
    subject: "physics",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopics: ["Ohm's Law & Circuits", "Electromagnetic Induction", "Radioactivity & Photoelectric Effect"],
    learningObjectives: ["Analyze series/parallel networks, transformers, and half-life decay."],
    syllabusReference: "JAMB-PHY-04",
    moosSamplingWeight: 0.24
  },
  // Chemistry
  {
    id: "syl-chm-atom",
    subject: "chemistry",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopics: ["Electron Configuration", "Periodic Trends", "Ionic, Covalent & Metallic Bonds"],
    learningObjectives: ["Relate valence shells and periodicity to bonding behavior."],
    syllabusReference: "JAMB-CHM-01",
    moosSamplingWeight: 0.25
  },
  {
    id: "syl-chm-stoich",
    subject: "chemistry",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopics: ["Mole Concept", "Molarity & Titration", "Boyle's, Charles' & Ideal Gas"],
    learningObjectives: ["Calculate reacting masses, gas volumes at STP, and molar concentrations."],
    syllabusReference: "JAMB-CHM-02",
    moosSamplingWeight: 0.25
  },
  {
    id: "syl-chm-react",
    subject: "chemistry",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopics: ["pH & Salts", "Electrolysis & Oxidation Numbers", "Le Chatelier's Principle"],
    learningObjectives: ["Predict equilibrium shifts, Faraday deposition, and redox half-reactions."],
    syllabusReference: "JAMB-CHM-03",
    moosSamplingWeight: 0.25
  },
  {
    id: "syl-chm-org",
    subject: "chemistry",
    topic: "Organic & Industrial Chemistry",
    subtopics: ["Alkanes, Alkenes & Alkynes", "Alkanols & Esters", "Polymers & Petrochemicals"],
    learningObjectives: ["Identify functional groups, isomerism, and industrial extraction reactions."],
    syllabusReference: "JAMB-CHM-04",
    moosSamplingWeight: 0.25
  },
  // Biology
  {
    id: "syl-bio-cell",
    subject: "biology",
    topic: "Cell Biology & Transport Processes",
    subtopics: ["Organelles & Microscopy", "Diffusion, Osmosis & Active Transport", "Cell Division"],
    learningObjectives: ["Explain organelle function and water potential movement across membranes."],
    syllabusReference: "JAMB-BIO-01",
    moosSamplingWeight: 0.25
  },
  {
    id: "syl-bio-phys",
    subject: "biology",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopics: ["Photosynthesis & Enzymes", "Aerobic/Anaerobic Respiration", "Excretion & Coordination"],
    learningObjectives: ["Trace metabolic pathways, enzyme kinetics, and nephron/hormonal control."],
    syllabusReference: "JAMB-BIO-02",
    moosSamplingWeight: 0.27
  },
  {
    id: "syl-bio-gen",
    subject: "biology",
    topic: "Genetics, Variation & Evolution",
    subtopics: ["Mendelian Crosses", "Blood Groups & Sex Linkage", "Natural Selection"],
    learningObjectives: ["Compute phenotypic ratios and distinguish continuous vs discontinuous traits."],
    syllabusReference: "JAMB-BIO-03",
    moosSamplingWeight: 0.24
  },
  {
    id: "syl-bio-eco",
    subject: "biology",
    topic: "Ecology & Conservation",
    subtopics: ["Trophic Levels & Nutrient Cycles", "Population Sampling", "Biomes & Pollution"],
    learningObjectives: ["Analyze energy pyramids, nitrogen fixation, and ecosystem adaptation."],
    syllabusReference: "JAMB-BIO-04",
    moosSamplingWeight: 0.24
  },
  // Economics
  {
    id: "syl-eco-micro",
    subject: "economics",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopics: ["Scarcity & Opportunity Cost", "Price Elasticity", "Consumer Utility"],
    learningObjectives: ["Calculate elasticity coefficients and apply opportunity cost logic."],
    syllabusReference: "JAMB-ECO-01",
    moosSamplingWeight: 0.28
  },
  {
    id: "syl-eco-prod",
    subject: "economics",
    topic: "Production, Cost & Market Structures",
    subtopics: ["Diminishing Returns", "Marginal Cost & Revenue", "Monopoly vs Perfect Competition"],
    learningObjectives: ["Determine profit-maximizing output and compare market equilibria."],
    syllabusReference: "JAMB-ECO-02",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-eco-macro",
    subject: "economics",
    topic: "National Income, Money & Public Finance",
    subtopics: ["GDP/GNP & Multiplier", "Central Bank & Inflation", "Taxation & Fiscal Policy"],
    learningObjectives: ["Evaluate monetary tools, inflation control, and progressive taxation."],
    syllabusReference: "JAMB-ECO-03",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-eco-trade",
    subject: "economics",
    topic: "International Trade & Development",
    subtopics: ["Comparative Advantage", "Balance of Payments", "ECOWAS & Exchange Rates"],
    learningObjectives: ["Interpret terms of trade and balance of payments adjustments."],
    syllabusReference: "JAMB-ECO-04",
    moosSamplingWeight: 0.20
  },
  // Commerce
  {
    id: "syl-com-trade",
    subject: "commerce",
    topic: "Occupation, Production & Trade Channels",
    subtopics: ["Home vs Foreign Trade", "Wholesalers & Retailers", "Documents in Trade"],
    learningObjectives: ["Differentiate trade documents, distribution intermediaries, and commerce branches."],
    syllabusReference: "JAMB-COM-01",
    moosSamplingWeight: 0.28
  },
  {
    id: "syl-com-org",
    subject: "commerce",
    topic: "Business Units & Capital Structure",
    subtopics: ["Sole Proprietorship & Partnership", "Limited Companies", "Public Enterprises & Cooperatives"],
    learningObjectives: ["Compare liability, capital formation, and statutory filings across business forms."],
    syllabusReference: "JAMB-COM-02",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-com-fin",
    subject: "commerce",
    topic: "Banking, Insurance & Credit",
    subtopics: ["Commercial & Central Banks", "Principles of Insurance", "Negotiable Instruments"],
    learningObjectives: ["Apply indemnity, subrogation, and cheque crossing principles."],
    syllabusReference: "JAMB-COM-03",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-com-aux",
    subject: "commerce",
    topic: "Warehousing, Transport & Consumer Law",
    subtopics: ["Bonded Warehouses", "Modes of Transport", "Consumer Protection & Contracts"],
    learningObjectives: ["Evaluate logistics choices and statutory consumer safeguards."],
    syllabusReference: "JAMB-COM-04",
    moosSamplingWeight: 0.20
  },
  // Financial Accounting
  {
    id: "syl-acc-core",
    subject: "financial_accounting",
    topic: "Concepts, Double Entry & Journals",
    subtopics: ["Accounting Conventions", "Cash Book & Subsidiary Books", "Ledger Posting"],
    learningObjectives: ["Apply prudence, accruals, and double-entry classification accurately."],
    syllabusReference: "JAMB-ACC-01",
    moosSamplingWeight: 0.28
  },
  {
    id: "syl-acc-ctrl",
    subject: "financial_accounting",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopics: ["Suspense & Error Correction", "Bank Reconciliation Statements", "Control Accounts"],
    learningObjectives: ["Reconcile cash book differences and rectify trial balance errors."],
    syllabusReference: "JAMB-ACC-02",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-acc-adj",
    subject: "financial_accounting",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopics: ["Straight-Line & Reducing Balance", "Prepayments & Bad Debts", "Trading & Profit/Loss"],
    learningObjectives: ["Compute net book value, gross profit, and balance sheet adjustments."],
    syllabusReference: "JAMB-ACC-03",
    moosSamplingWeight: 0.26
  },
  {
    id: "syl-acc-spec",
    subject: "financial_accounting",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopics: ["Goodwill & Appropriation", "Prime Cost & Factory Overhead", "Receipts & Payments"],
    learningObjectives: ["Prepare appropriation splits, prime cost totals, and accumulated funds."],
    syllabusReference: "JAMB-ACC-04",
    moosSamplingWeight: 0.20
  },
  // Government
  {
    id: "syl-gov-concepts",
    subject: "government",
    topic: "Political Concepts & Systems of Government",
    subtopics: ["Sovereignty, Power & Legitimacy", "Presidential vs Parliamentary", "Federalism & Unitarism"],
    learningObjectives: ["Distinguish state attributes, separation of powers, and governance models."],
    syllabusReference: "JAMB-GOV-01",
    moosSamplingWeight: 0.28
  },
  {
    id: "syl-gov-const",
    subject: "government",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopics: ["Types of Constitutions", "Human Rights & Judiciary", "Electoral Commissions & Suffrage"],
    learningObjectives: ["Analyze constitutional supremacy, judicial review, and electoral mechanics."],
    syllabusReference: "JAMB-GOV-02",
    moosSamplingWeight: 0.24
  },
  {
    id: "syl-gov-nigeria",
    subject: "government",
    topic: "Nigerian Constitutional & Political History",
    subtopics: ["Pre-Colonial Systems", "1922–1999 Constitutions", "Local Government & Military Regimes"],
    learningObjectives: ["Trace Nigerian constitutional milestones from Clifford 1922 to 1999."],
    syllabusReference: "JAMB-GOV-03",
    moosSamplingWeight: 0.28
  },
  {
    id: "syl-gov-intl",
    subject: "government",
    topic: "Foreign Policy & International Organizations",
    subtopics: ["ECOWAS", "African Union (OAU/AU)", "United Nations & Commonwealth"],
    learningObjectives: ["Identify institutional mandates and Nigeria's regional/global diplomacy."],
    syllabusReference: "JAMB-GOV-04",
    moosSamplingWeight: 0.20
  }
];
