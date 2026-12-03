import type { WaecFlashcardItem } from "../../types/waecSs3";

export const WAEC_FLASHCARDS: WaecFlashcardItem[] = [
  // MATHEMATICS (8 cards)
  {
    cardId: "fc-mth-1",
    subject: "mathematics",
    topicId: "mth-quadratics-inequalities",
    topic: "Quadratic Equations, Discriminants & Inequalities",
    category: "formula",
    front: "What is the discriminant condition for a quadratic equation ax² + bx + c = 0 to have EQUAL real roots?",
    back: "Δ = b² - 4ac = 0. Distinct real roots require Δ > 0; no real roots occur when Δ < 0.",
    formulaLatex: "\\Delta = b^2 - 4ac = 0",
    examinerNote: "Always state Δ = 0 explicitly before substituting coefficients to secure method marks."
  },
  {
    cardId: "fc-mth-2",
    subject: "mathematics",
    topicId: "mth-quadratics-inequalities",
    topic: "Quadratic Equations, Discriminants & Inequalities",
    category: "misconception",
    front: "Avoid the Vieta Sign Trap: What are α + β and αβ for ax² + bx + c = 0?",
    back: "α + β = -b/a and αβ = c/a. Always divide by 'a' and keep the minus sign on -b/a.",
    formulaLatex: "\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}"
  },
  {
    cardId: "fc-mth-3",
    subject: "mathematics",
    topicId: "mth-circle-theorems",
    topic: "Euclidean Geometry & Circle Theorems",
    category: "principle",
    front: "State the Alternate Segment Theorem for a tangent and a chord.",
    back: "The angle between a tangent and a chord at the point of contact equals the angle subtended by that chord in the alternate (opposite) segment."
  },
  {
    cardId: "fc-mth-4",
    subject: "mathematics",
    topicId: "mth-circle-theorems",
    topic: "Euclidean Geometry & Circle Theorems",
    category: "principle",
    front: "What is the sum of opposite interior angles in a cyclic quadrilateral?",
    back: "180° (supplementary). Furthermore, an exterior angle equals the interior opposite angle."
  },
  {
    cardId: "fc-mth-5",
    subject: "mathematics",
    topicId: "mth-trigonometry-bearings",
    topic: "Trigonometry, Sine/Cosine Rules & Three-Figure Bearings",
    category: "formula",
    front: "How do you compute a Back Bearing from a given forward bearing θ?",
    back: "If θ < 180°, add 180° (θ + 180°). If θ ≥ 180°, subtract 180° (θ - 180°). Always express in three digits (e.g. 055°)."
  },
  {
    cardId: "fc-mth-6",
    subject: "mathematics",
    topicId: "mth-trigonometry-bearings",
    topic: "Trigonometry, Sine/Cosine Rules & Three-Figure Bearings",
    category: "formula",
    front: "When should you choose Cosine Rule instead of Sine Rule?",
    back: "Use Cosine Rule (a² = b² + c² - 2bc cos A) when given two sides and the included angle (SAS) or all three sides (SSS).",
    formulaLatex: "a^2 = b^2 + c^2 - 2bc\\cos A"
  },
  {
    cardId: "fc-mth-7",
    subject: "mathematics",
    topicId: "mth-indices-logarithms-probability",
    topic: "Indices, Logarithms, Sequences & Probability",
    category: "misconception",
    front: "Logarithm Trap: Does log(a + b) equal log a + log b?",
    back: "NO. log a + log b = log(a × b), and log a - log b = log(a / b). Addition inside a log cannot be split."
  },
  {
    cardId: "fc-mth-8",
    subject: "mathematics",
    topicId: "mth-indices-logarithms-probability",
    topic: "Indices, Logarithms, Sequences & Probability",
    category: "principle",
    front: "How does 'without replacement' change a two-step probability calculation?",
    back: "Both the favourable numerator (if same type) AND the total sample-space denominator decrease by 1 on the second draw."
  },

  // ENGLISH LANGUAGE (8 cards)
  {
    cardId: "fc-eng-1",
    subject: "english_language",
    topicId: "eng-concord-agreement",
    topic: "Grammatical Concord & Complex Agreement Rules",
    category: "principle",
    front: "How do parenthetical connectors ('as well as', 'together with', 'along with') affect verb number?",
    back: "They do NOT pluralise a singular head subject. Example: 'The tutor, together with his students, IS ready.'"
  },
  {
    cardId: "fc-eng-2",
    subject: "english_language",
    topicId: "eng-concord-agreement",
    topic: "Grammatical Concord & Complex Agreement Rules",
    category: "principle",
    front: "State the Proximity Rule for 'Either...or' and 'Neither...nor'.",
    back: "The verb agrees in number with the noun/pronoun CLOSER to the verb. Example: 'Neither the boy nor his friends ARE here.'"
  },
  {
    cardId: "fc-eng-3",
    subject: "english_language",
    topicId: "eng-lexis-idioms-register",
    topic: "Lexis, Contextual Register & Collocations",
    category: "misconception",
    front: "Preposition Trap: 'conducive for' vs 'conducive to', and 'comprise of' vs 'comprise'?",
    back: "Use 'conducive TO' and 'comprise' (with NO 'of'; or use 'consist of'). Also say 'cope WITH', never 'cope up with'."
  },
  {
    cardId: "fc-eng-4",
    subject: "english_language",
    topicId: "eng-lexis-idioms-register",
    topic: "Lexis, Contextual Register & Collocations",
    category: "definition",
    front: "What does 'unequivocal' mean in formal academic register?",
    back: "Leaving no doubt; completely clear, explicit, and unambiguous."
  },
  {
    cardId: "fc-eng-5",
    subject: "english_language",
    topicId: "eng-summary-comprehension",
    topic: "Comprehension Precision, Clauses & Summary Writing",
    category: "principle",
    front: "What TWO elements earn full credit on WAEC grammatical name & function questions?",
    back: "(1) Exact grammatical name (e.g. Adverbial clause of concession) AND (2) Specific syntactic function (e.g. Modifies the verb 'recorded')."
  },
  {
    cardId: "fc-eng-6",
    subject: "english_language",
    topicId: "eng-summary-comprehension",
    topic: "Comprehension Precision, Clauses & Summary Writing",
    category: "misconception",
    front: "Why do phrase fragments lose half or full marks in WAEC Paper 2 Summary?",
    back: "WAEC marking schemes require COMPLETE grammatical sentences (Subject + Finite Verb) written in your own words without verbatim lifting."
  },
  {
    cardId: "fc-eng-7",
    subject: "english_language",
    topicId: "eng-oral-stress-phonology",
    topic: "Oral English: Emphatic Stress, Word Stress & Phonemes",
    category: "principle",
    front: "How do you solve Emphatic Stress questions in WAEC Paper 3?",
    back: "Select the interrogative option that contradicts ONLY the capitalised word while keeping every other word/detail identical."
  },
  {
    cardId: "fc-eng-8",
    subject: "english_language",
    topicId: "eng-oral-stress-phonology",
    topic: "Oral English: Emphatic Stress, Word Stress & Phonemes",
    category: "principle",
    front: "Where does primary stress fall in words ending in '-ic', '-tion', '-ity', and '-graphy'?",
    back: "For '-ic/-tion/-ity', stress the syllable immediately before the suffix (e-co-NO-mic). For '-graphy/-logy', stress the antepenultimate syllable (pho-TO-gra-phy)."
  },

  // PHYSICS (8 cards)
  {
    cardId: "fc-phy-1",
    subject: "physics",
    topicId: "phy-kinematics-projectiles",
    topic: "Kinematics, Newton's Laws & Projectile Motion",
    category: "formula",
    front: "State the formulas for Projectile Time of Flight (T) and Maximum Height (H).",
    back: "T = (2u sinθ)/g and H = (u² sin²θ)/(2g). Horizontal speed u cosθ remains constant throughout flight (neglecting air resistance).",
    formulaLatex: "T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}"
  },
  {
    cardId: "fc-phy-2",
    subject: "physics",
    topicId: "phy-kinematics-projectiles",
    topic: "Kinematics, Newton's Laws & Projectile Motion",
    category: "misconception",
    front: "Is the total velocity of an oblique projectile zero at its maximum height?",
    back: "NO. Only the VERTICAL velocity v_y = 0 at the peak; the horizontal velocity u cosθ is still non-zero."
  },
  {
    cardId: "fc-phy-3",
    subject: "physics",
    topicId: "phy-waves-optics",
    topic: "Waves, Sound & Geometrical Optics",
    category: "formula",
    front: "State Snell's critical angle formula and the two conditions for Total Internal Reflection.",
    back: "sin(c) = 1/n. Conditions: (1) Light moves from optically denser to less dense medium; (2) Angle of incidence i > c.",
    formulaLatex: "\\sin c = \\frac{1}{n}"
  },
  {
    cardId: "fc-phy-4",
    subject: "physics",
    topicId: "phy-waves-optics",
    topic: "Waves, Sound & Geometrical Optics",
    category: "misconception",
    front: "What common algebraic step is missed when solving 1/f = 1/u + 1/v?",
    back: "Students often compute 1/v = 1/60 and write v = 1/60 cm instead of inverting to get v = 60 cm."
  },
  {
    cardId: "fc-phy-5",
    subject: "physics",
    topicId: "phy-electricity-circuits",
    topic: "Current Electricity, EMF, Internal Resistance & Circuits",
    category: "formula",
    front: "Relate EMF (E), terminal p.d. (V), internal resistance (r), and load resistance (R).",
    back: "E = I(R + r) = V + Ir, where Ir represents 'lost volts' across the cell's internal resistance.",
    formulaLatex: "E = I(R + r) = V + Ir"
  },
  {
    cardId: "fc-phy-6",
    subject: "physics",
    topicId: "phy-electricity-circuits",
    topic: "Current Electricity, EMF, Internal Resistance & Circuits",
    category: "misconception",
    front: "Resistors vs Capacitors: Which combines reciprocally in SERIES?",
    back: "CAPACITORS combine reciprocally in series (1/C_eq = 1/C₁ + 1/C₂), whereas RESISTORS add directly in series (R_eq = R₁ + R₂)."
  },
  {
    cardId: "fc-phy-7",
    subject: "physics",
    topicId: "phy-electromagnetism-atomic",
    topic: "Electromagnetism, Transformers & Radioactivity",
    category: "principle",
    front: "How do mass number A and atomic number Z change during α vs β⁻ radioactive decay?",
    back: "Alpha (⁴₂He): A decreases by 4, Z decreases by 2. Beta-minus (⁰₋₁e): A stays unchanged, Z INCREASES by +1."
  },
  {
    cardId: "fc-phy-8",
    subject: "physics",
    topicId: "phy-electromagnetism-atomic",
    topic: "Electromagnetism, Transformers & Radioactivity",
    category: "formula",
    front: "State the ideal transformer voltage, turns, and power relationships.",
    back: "V_p / V_s = N_p / N_s = I_s / I_p, and V_p I_p = V_s I_s (100% efficiency).",
    formulaLatex: "\\frac{V_p}{V_s} = \\frac{N_p}{N_s} = \\frac{I_s}{I_p}"
  },

  // CHEMISTRY (8 cards)
  {
    cardId: "fc-chm-1",
    subject: "chemistry",
    topicId: "chm-mole-titration",
    topic: "Mole Concept, Stoichiometry & Volumetric Titration",
    category: "formula",
    front: "State the Acid-Base Volumetric Titration formula and define every symbol.",
    back: "(C_A × V_A) / (C_B × V_B) = n_A / n_B, where C is molarity (mol/dm³), V is volume, and n_A / n_B come from the balanced equation.",
    formulaLatex: "\\frac{C_A V_A}{C_B V_B} = \\frac{n_A}{n_B}"
  },
  {
    cardId: "fc-chm-2",
    subject: "chemistry",
    topicId: "chm-mole-titration",
    topic: "Mole Concept, Stoichiometry & Volumetric Titration",
    category: "misconception",
    front: "Why is 16 g of O₂ gas equal to 0.5 mol rather than 1.0 mol at STP?",
    back: "Oxygen gas exists as diatomic molecules (O₂), so its molar mass is 2 × 16 = 32 g/mol."
  },
  {
    cardId: "fc-chm-3",
    subject: "chemistry",
    topicId: "chm-redox-electrolysis",
    topic: "Redox Reactions & Faraday's Laws of Electrolysis",
    category: "formula",
    front: "State Faraday's First Law equation connecting current I, time t, and moles deposited.",
    back: "Q = I × t (with t in SECONDS), and moles of substance deposited = Q / (z × 96,500), where z is the ion's charge.",
    formulaLatex: "n = \\frac{I \\cdot t}{z \\cdot 96500}"
  },
  {
    cardId: "fc-chm-4",
    subject: "chemistry",
    topicId: "chm-redox-electrolysis",
    topic: "Redox Reactions & Faraday's Laws of Electrolysis",
    category: "misconception",
    front: "Is the substance that gets REDUCED the oxidising agent or the reducing agent?",
    back: "The substance REDUCED accepts electrons from the other species, so it IS the OXIDISING AGENT."
  },
  {
    cardId: "fc-chm-5",
    subject: "chemistry",
    topicId: "chm-equilibrium-kinetics",
    topic: "Rates of Reaction, Equilibrium & Le Chatelier's Principle",
    category: "principle",
    front: "Does a catalyst increase equilibrium yield or change the equilibrium constant Kc?",
    back: "NO. A catalyst lowers activation energy equally for forward and reverse reactions, helping reach equilibrium faster without altering Kc or yield."
  },
  {
    cardId: "fc-chm-6",
    subject: "chemistry",
    topicId: "chm-equilibrium-kinetics",
    topic: "Rates of Reaction, Equilibrium & Le Chatelier's Principle",
    category: "principle",
    front: "How does increasing pressure shift a gaseous chemical equilibrium?",
    back: "It shifts equilibrium toward the side with FEWER total moles of gas."
  },
  {
    cardId: "fc-chm-7",
    subject: "chemistry",
    topicId: "chm-organic-chemistry",
    topic: "Organic Chemistry: Homologous Series, Isomerism & Reactions",
    category: "principle",
    front: "How do you name the ester formed from an alkanol and an alkanoic acid?",
    back: "Put the alkanol-derived alkyl group FIRST and the acid-derived '-anoate' SECOND. Example: ethanol + propanoic acid → ethyl propanoate."
  },
  {
    cardId: "fc-chm-8",
    subject: "chemistry",
    topicId: "chm-organic-chemistry",
    topic: "Organic Chemistry: Homologous Series, Isomerism & Reactions",
    category: "definition",
    front: "What distinguishes alkenes from alkanes in the Bromine Water test?",
    back: "Alkenes have a C=C double bond and rapidly decolourise reddish-brown bromine water by addition; alkanes are saturated and do not."
  },

  // BIOLOGY (8 cards)
  {
    cardId: "fc-bio-1",
    subject: "biology",
    topicId: "bio-genetics-inheritance",
    topic: "Genetics, Mendelian Crosses, Sex Linkage & DNA",
    category: "principle",
    front: "Contrast the F2 phenotypic and genotypic ratios of a monohybrid cross Tt × Tt.",
    back: "Phenotypic ratio = 3 Dominant : 1 Recessive (3:1). Genotypic ratio = 1 TT : 2 Tt : 1 tt (1:2:1)."
  },
  {
    cardId: "fc-bio-2",
    subject: "biology",
    topicId: "bio-genetics-inheritance",
    topic: "Genetics, Mendelian Crosses, Sex Linkage & DNA",
    category: "misconception",
    front: "Why do X-linked recessive traits like haemophilia appear more frequently in males?",
    back: "Males are XY and possess only ONE X chromosome; a single recessive allele (X^h Y) is expressed with no second X^H to mask it."
  },
  {
    cardId: "fc-bio-3",
    subject: "biology",
    topicId: "bio-cell-respiration-photosynthesis",
    topic: "Cell Organelles, Osmosis, Photosynthesis & Respiration",
    category: "misconception",
    front: "Compare anaerobic respiration end-products in yeast vs mammalian muscle.",
    back: "Yeast produces ethanol + CO₂. Mammalian skeletal muscle produces LACTIC ACID ONLY (no CO₂)."
  },
  {
    cardId: "fc-bio-4",
    subject: "biology",
    topicId: "bio-cell-respiration-photosynthesis",
    topic: "Cell Organelles, Osmosis, Photosynthesis & Respiration",
    category: "definition",
    front: "Define plasmolysis and state what solution triggers it.",
    back: "Plasmolysis is the shrinking of a plant cell's cytoplasm away from its cell wall due to osmotic water loss in a hypertonic solution."
  },
  {
    cardId: "fc-bio-5",
    subject: "biology",
    topicId: "bio-transport-homeostasis",
    topic: "Transport Systems, Excretion & Homeostasis",
    category: "principle",
    front: "How does high ADH secretion affect the nephron collecting duct and urine concentration?",
    back: "High ADH makes the collecting duct MORE permeable to water, increasing water reabsorption into blood and yielding concentrated urine."
  },
  {
    cardId: "fc-bio-6",
    subject: "biology",
    topicId: "bio-transport-homeostasis",
    topic: "Transport Systems, Excretion & Homeostasis",
    category: "misconception",
    front: "Do ALL arteries carry oxygenated blood and ALL veins carry deoxygenated blood?",
    back: "NO. Pulmonary artery carries DEOXYGENATED blood to the lungs; pulmonary vein carries OXYGENATED blood back to the heart."
  },
  {
    cardId: "fc-bio-7",
    subject: "biology",
    topicId: "bio-ecology-nutrient-cycles",
    topic: "Ecology, Food Webs, Nitrogen Cycle & Conservation",
    category: "principle",
    front: "Match the nitrogen-cycle bacteria: Rhizobium, Nitrosomonas, Nitrobacter, Pseudomonas.",
    back: "Rhizobium fixes N₂ → NH₄⁺; Nitrosomonas oxidises NH₄⁺ → NO₂⁻; Nitrobacter oxidises NO₂⁻ → NO₃⁻; Pseudomonas denitrifies NO₃⁻ → N₂."
  },
  {
    cardId: "fc-bio-8",
    subject: "biology",
    topicId: "bio-ecology-nutrient-cycles",
    topic: "Ecology, Food Webs, Nitrogen Cycle & Conservation",
    category: "formula",
    front: "State the Lincoln Index (Capture-Recapture) population estimation formula.",
    back: "N = (First catch marked × Second catch total) / Number of marked recaptured (M₁ × M₂ / R).",
    formulaLatex: "N = \\frac{M_1 \\times M_2}{R}"
  }
];
