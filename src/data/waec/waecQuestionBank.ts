import type { WaecQuestionRecord } from "../../types/waecSs3";

const EDITORIAL_SOURCE = "MOOS Academy Senior Secondary Editorial Board";
const EDITORIAL_ATTRIBUTION =
  "Independently authored WAEC-syllabus-aligned educational item (MOOS Academy 2026)";
const SEED_TIMESTAMP = "2026-12-01T08:00:00.000Z";

function makeApprovedMcq(
  input: Omit<
    WaecQuestionRecord,
    | "questionFormat"
    | "classification"
    | "source"
    | "examYear"
    | "paper"
    | "permissionStatus"
    | "attribution"
    | "reviewStatus"
    | "active"
    | "version"
    | "versionHistory"
    | "createdBy"
    | "createdAt"
    | "updatedAt"
  >
): WaecQuestionRecord {
  return {
    ...input,
    questionFormat: "objective_mcq",
    classification: "independent_waec_style",
    source: EDITORIAL_SOURCE,
    examYear: null,
    paper: "Paper 1 (Objective)",
    permissionStatus: "verified",
    attribution: EDITORIAL_ATTRIBUTION,
    reviewStatus: "approved",
    active: true,
    version: 1,
    versionHistory: [],
    createdBy: "editorial-board@moosacademy.edu.ng",
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP
  };
}

function makeApprovedTheory(
  input: Omit<
    WaecQuestionRecord,
    | "questionFormat"
    | "classification"
    | "source"
    | "examYear"
    | "paper"
    | "permissionStatus"
    | "attribution"
    | "reviewStatus"
    | "active"
    | "version"
    | "versionHistory"
    | "createdBy"
    | "createdAt"
    | "updatedAt"
  >
): WaecQuestionRecord {
  return {
    ...input,
    questionFormat: "structured_theory",
    classification: "independent_waec_style",
    source: EDITORIAL_SOURCE,
    examYear: null,
    paper: "Paper 2 (Theory)",
    permissionStatus: "verified",
    attribution: EDITORIAL_ATTRIBUTION,
    reviewStatus: "approved",
    active: true,
    version: 1,
    versionHistory: [],
    createdBy: "editorial-board@moosacademy.edu.ng",
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP
  };
}

export const WAEC_PUBLISHED_QUESTIONS: WaecQuestionRecord[] = [
  // =========================================================================
  // MATHEMATICS (12 items: 8 Objective MCQ + 4 Structured Theory)
  // =========================================================================
  makeApprovedMcq({
    questionId: "waec-mth-q1",
    subject: "mathematics",
    topicId: "mth-quadratics-inequalities",
    topic: "Quadratic Equations, Discriminants & Inequalities",
    subtopic: "Nature of Roots via Discriminant (b² - 4ac)",
    difficulty: "standard",
    stem: "Find the positive value of k for which the equation 3x² - kx + 12 = 0 has equal real roots.",
    mathExpression: "3x^2 - kx + 12 = 0, \\quad \\Delta = b^2 - 4ac = 0",
    options: {
      A: "6",
      B: "12",
      C: "18",
      D: "144"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "k = 6 yields Δ = 36 - 144 < 0 (no real roots).",
      B: "Correct: (-k)² - 4(3)(12) = 0 gives k² = 144, so positive k = 12.",
      C: "Check 4ac = 4 × 3 × 12 = 144, whose square root is 12, not 18.",
      D: "144 is k², not k. Remember to take the square root."
    },
    workedSolution: [
      "Identify a = 3, b = -k, c = 12.",
      "For equal real roots, Δ = b² - 4ac = 0.",
      "(-k)² - 4(3)(12) = 0 => k² = 144.",
      "Take the positive square root: k = 12."
    ],
    underlyingConcept: "Quadratic discriminant condition Δ = b² - 4ac = 0 for repeated roots",
    misconceptionTag: "discriminant_square_root_omission",
    linkedUnitId: "unit-algebra-quadratics"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q2",
    subject: "mathematics",
    topicId: "mth-quadratics-inequalities",
    topic: "Quadratic Equations, Discriminants & Inequalities",
    subtopic: "Sum & Product of Roots (α + β, αβ)",
    difficulty: "challenging",
    stem: "If α and β are the roots of 2x² - 7x + 4 = 0, evaluate α² + β².",
    mathExpression: "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta",
    options: {
      A: "33/4",
      B: "49/4",
      C: "17/2",
      D: "41/4"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: α + β = 7/2 and αβ = 2, so (7/2)² - 2(2) = 49/4 - 4 = 33/4.",
      B: "49/4 equals (α + β)² without subtracting 2αβ.",
      C: "Verify subtraction: 49/4 - 16/4 = 33/4, not 34/4.",
      D: "Check αβ = c/a = 4/2 = 2, not 1."
    },
    workedSolution: [
      "Sum of roots: α + β = -(-7)/2 = 7/2.",
      "Product of roots: αβ = 4/2 = 2.",
      "Identity: α² + β² = (α + β)² - 2αβ = (7/2)² - 2(2) = 49/4 - 16/4 = 33/4."
    ],
    underlyingConcept: "Vieta symmetric functions of quadratic roots",
    misconceptionTag: "vieta_sign_or_identity_error",
    linkedUnitId: "unit-algebra-quadratics"
  }),
  makeApprovedTheory({
    questionId: "waec-mth-t1",
    subject: "mathematics",
    topicId: "mth-quadratics-inequalities",
    topic: "Quadratic Equations, Discriminants & Inequalities",
    subtopic: "Quadratic Inequalities & Sign Tables",
    difficulty: "standard",
    stem: "Solve the quadratic inequality x² - 5x - 14 ≤ 0 and state the integer values of x that satisfy it.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Factorise x² - 5x - 14 into (x - 7)(x + 2)",
        marks: 2,
        expectedKeywords: ["x - 7", "x + 2", "factor"]
      },
      {
        step: 2,
        criterion: "Identify boundary roots x = -2 and x = 7 and closed interval -2 ≤ x ≤ 7",
        marks: 2,
        expectedKeywords: ["-2", "7", "<=", "≤"]
      },
      {
        step: 3,
        criterion: "List the integer values from -2 to 7 inclusive",
        marks: 2,
        expectedKeywords: ["-2", "-1", "0", "1", "6", "7"]
      }
    ],
    workedSolution: [
      "Factorise LHS: x² - 5x - 14 = (x - 7)(x + 2).",
      "Critical points occur at x = -2 and x = 7.",
      "Since the parabola opens upward and the inequality is ≤ 0, the solution lies between the roots: -2 ≤ x ≤ 7.",
      "Satisfying integers: {-2, -1, 0, 1, 2, 3, 4, 5, 6, 7}."
    ],
    modelAnswerText: "(x - 7)(x + 2) ≤ 0 gives boundary roots x = -2 and x = 7. Solution interval: -2 ≤ x ≤ 7. Integers: -2, -1, 0, 1, 2, 3, 4, 5, 6, 7.",
    underlyingConcept: "Sign analysis of factorised quadratic inequalities",
    misconceptionTag: "inequality_interval_reversal",
    linkedUnitId: "unit-algebra-quadratics"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q3",
    subject: "mathematics",
    topicId: "mth-circle-theorems",
    topic: "Euclidean Geometry & Circle Theorems",
    subtopic: "Cyclic Quadrilaterals & Angle at Centre",
    difficulty: "standard",
    stem: "Points P, Q, R, and S lie on the circumference of a circle with centre O. If ∠PQR = 118°, find the acute/obtuse angle ∠POR subtended by arc PR at the centre.",
    diagramSvg: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circle centre O with cyclic quad PQRS"><rect width="280" height="180" fill="#f8fafc" rx="10"/><circle cx="140" cy="92" r="64" fill="none" stroke="#1e293b" stroke-width="2"/><circle cx="140" cy="92" r="3" fill="#0f172a"/><polygon points="90,132 190,132 178,38 96,48" fill="none" stroke="#0284c7" stroke-width="2"/><polyline points="90,132 140,92 178,38" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/><text x="76" y="142" font-size="11" fill="#0f172a">P</text><text x="195" y="142" font-size="11" fill="#0f172a">Q(118°)</text><text x="183" y="36" font-size="11" fill="#0f172a">R</text><text x="84" y="45" font-size="11" fill="#0f172a">S</text><text x="145" y="96" font-size="11" font-weight="bold" fill="#b45309">O</text></svg>`,
    diagramCaption: "Cyclic quadrilateral PQRS inscribed in circle centre O.",
    options: {
      A: "62°",
      B: "118°",
      C: "124°",
      D: "236°"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "62° is ∠PSR; remember the question asks for ∠POR at the centre.",
      B: "∠POR is twice ∠PSR, not equal to ∠PQR.",
      C: "Correct: Opposite angle ∠PSR = 180° - 118° = 62°, so ∠POR = 2 × 62° = 124°.",
      D: "236° is the reflex angle ∠POR subtended by the major arc."
    },
    workedSolution: [
      "PQRS is a cyclic quadrilateral, so opposite angles sum to 180°.",
      "∠PSR = 180° - 118° = 62°.",
      "Angle at centre = 2 × angle at circumference: ∠POR = 2 × 62° = 124°."
    ],
    underlyingConcept: "Cyclic quadrilateral supplementary angles paired with central angle theorem",
    misconceptionTag: "circle_arc_subtended_confusion",
    linkedUnitId: "unit-geometry-circle-theorems"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q4",
    subject: "mathematics",
    topicId: "mth-circle-theorems",
    topic: "Euclidean Geometry & Circle Theorems",
    subtopic: "Alternate Segment Theorem & Tangents",
    difficulty: "standard",
    stem: "Line XY is a tangent to a circle at point A, and AB is a chord. If ∠YAB = 54° and C lies on the major arc AB, find ∠ACB.",
    options: {
      A: "36°",
      B: "54°",
      C: "108°",
      D: "126°"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Do not subtract from 90° unless AB passes through the centre as a diameter.",
      B: "Correct: By the Alternate Segment Theorem, ∠ACB equals the tangent-chord angle ∠YAB = 54°.",
      C: "108° would be the angle at the centre ∠AOB, not at the circumference.",
      D: "126° is 180° - 54°, which applies to the minor arc segment."
    },
    workedSolution: [
      "Identify tangent XY touching at A and chord AB.",
      "∠ACB lies in the alternate segment opposite chord AB.",
      "By the Alternate Segment Theorem, ∠ACB = ∠YAB = 54°."
    ],
    underlyingConcept: "Alternate Segment Theorem relating tangent-chord angle to inscribed angle",
    misconceptionTag: "alternate_segment_confusion",
    linkedUnitId: "unit-geometry-circle-theorems"
  }),
  makeApprovedTheory({
    questionId: "waec-mth-t2",
    subject: "mathematics",
    topicId: "mth-circle-theorems",
    topic: "Euclidean Geometry & Circle Theorems",
    subtopic: "Angles in a Semicircle & Tangents",
    difficulty: "standard",
    stem: "AB is a diameter of a circle with centre O. Point C lies on the circumference such that ∠CAB = 32°. Line CT is a tangent at C meeting AB produced at T. Calculate ∠CBA and ∠CBT with explicit geometric reasons.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "State ∠ACB = 90° (angle in a semicircle)",
        marks: 2,
        expectedKeywords: ["90", "semicircle"]
      },
      {
        step: 2,
        criterion: "Compute ∠CBA = 180° - 90° - 32° = 58°",
        marks: 2,
        expectedKeywords: ["58", "triangle"]
      },
      {
        step: 3,
        criterion: "Compute straight-line angle ∠CBT = 180° - 58° = 122°",
        marks: 2,
        expectedKeywords: ["122", "straight line"]
      }
    ],
    workedSolution: [
      "Since AB is a diameter, ∠ACB = 90° (angle in a semicircle).",
      "In ΔABC, ∠CBA = 180° - (90° + 32°) = 58° (sum of angles in a triangle).",
      "Since ABT is a straight line, ∠CBT = 180° - 58° = 122° (angles on a straight line)."
    ],
    modelAnswerText: "∠ACB = 90° (angle in a semicircle). ∠CBA = 180° - 90° - 32° = 58° (angle sum of ΔABC). ∠CBT = 180° - 58° = 122° (angles on straight line ABT).",
    underlyingConcept: "Angle in a semicircle and supplementary straight-line angles",
    misconceptionTag: "missing_geometric_reasons",
    linkedUnitId: "unit-geometry-circle-theorems"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q5",
    subject: "mathematics",
    topicId: "mth-trigonometry-bearings",
    topic: "Trigonometry, Sine/Cosine Rules & Three-Figure Bearings",
    subtopic: "Three-Figure Bearings & Back Bearings",
    difficulty: "foundational",
    stem: "The bearing of town Q from town P is 235°. What is the bearing of P from Q?",
    options: {
      A: "055°",
      B: "125°",
      C: "145°",
      D: "305°"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: Since 235° ≥ 180°, the back bearing is 235° - 180° = 055°.",
      B: "Check subtraction: 235° - 180° = 055°, whereas 125° is 360° - 235°.",
      C: "360° - 235° = 125° (reverse error); back bearing differs by 180°.",
      D: "Adding 180° gives 415°, which reduces to 055°, not 305°."
    },
    workedSolution: [
      "Given forward bearing θ = 235° (which exceeds 180°).",
      "Back bearing = θ - 180° = 235° - 180° = 055°."
    ],
    underlyingConcept: "Back bearings differ from forward bearings by exactly 180°",
    misconceptionTag: "bearing_360_subtraction_error",
    linkedUnitId: "unit-trigonometry-bearings"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q6",
    subject: "mathematics",
    topicId: "mth-trigonometry-bearings",
    topic: "Trigonometry, Sine/Cosine Rules & Three-Figure Bearings",
    subtopic: "Sine & Cosine Rules in Non-Right Triangles",
    difficulty: "challenging",
    stem: "In ΔXYZ, side x = 5 cm, side y = 8 cm, and ∠Z = 60°. Calculate the exact length of side z.",
    mathExpression: "z^2 = x^2 + y^2 - 2xy\\cos Z",
    options: {
      A: "7 cm",
      B: "√49 = 7√2 cm",
      C: "√89 cm",
      D: "√129 cm"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: z² = 25 + 64 - 2(5)(8)(0.5) = 89 - 40 = 49, so z = 7 cm.",
      B: "√49 equals 7, not 7√2.",
      C: "√89 omits the -2xy cos Z term.",
      D: "√129 results from adding +40 instead of subtracting -40 (cos 60° = +0.5)."
    },
    workedSolution: [
      "Use Cosine Rule: z² = 5² + 8² - 2(5)(8)cos 60°.",
      "Recall cos 60° = 0.5.",
      "z² = 25 + 64 - 80(0.5) = 89 - 40 = 49 => z = 7 cm."
    ],
    underlyingConcept: "Cosine rule applied to SAS triangles using special angle cos 60° = 0.5",
    misconceptionTag: "cosine_rule_sign_error",
    linkedUnitId: "unit-trigonometry-bearings"
  }),
  makeApprovedTheory({
    questionId: "waec-mth-t3",
    subject: "mathematics",
    topicId: "mth-trigonometry-bearings",
    topic: "Trigonometry, Sine/Cosine Rules & Three-Figure Bearings",
    subtopic: "Angles of Elevation & Depression",
    difficulty: "standard",
    stem: "From the top of a vertical cliff 60 m high, the angle of depression of a boat on the sea is 30°. Calculate the horizontal distance of the boat from the foot of the cliff, leaving your answer in surd form.",
    maxMarks: 5,
    markingScheme: [
      {
        step: 1,
        criterion: "Identify alternate interior angle of elevation at boat as 30°",
        marks: 1,
        expectedKeywords: ["30", "alternate"]
      },
      {
        step: 2,
        criterion: "Set up tan 30° = 60 / d (or cot 30° = d / 60)",
        marks: 2,
        expectedKeywords: ["tan 30", "60 / d", "60/d"]
      },
      {
        step: 3,
        criterion: "Substitute tan 30° = 1/√3 to obtain d = 60√3 m",
        marks: 2,
        expectedKeywords: ["60√3", "60 sqrt(3)", "60\\sqrt{3}"]
      }
    ],
    workedSolution: [
      "By alternate interior angles, the angle of elevation from the boat to the cliff top is 30°.",
      "In the right-angled triangle, tan 30° = opposite / adjacent = 60 / d.",
      "Since tan 30° = 1 / √3, d = 60 / (1/√3) = 60√3 m."
    ],
    modelAnswerText: "Angle of elevation at the boat = 30° (alternate angle). tan 30° = 60 / d. Since tan 30° = 1/√3, horizontal distance d = 60√3 m.",
    underlyingConcept: "Alternate angles connecting depression/elevation with exact trigonometric ratios",
    misconceptionTag: "tan_ratio_inversion",
    linkedUnitId: "unit-trigonometry-bearings"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q7",
    subject: "mathematics",
    topicId: "mth-indices-logarithms-probability",
    topic: "Indices, Logarithms, Sequences & Probability",
    subtopic: "Fractional & Negative Indices Equations",
    difficulty: "standard",
    stem: "Solve for x: 8^(x - 1) = 1 / 16.",
    mathExpression: "8^{x-1} = \\frac{1}{16}",
    options: {
      A: "-1/3",
      B: "1/3",
      C: "-7/3",
      D: "5/3"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: 2^(3x - 3) = 2^(-4) => 3x - 3 = -4 => 3x = -1 => x = -1/3.",
      B: "1/3 yields 3(1/3) - 3 = -2, giving 1/4 instead of 1/16.",
      C: "-7/3 arises from adding +3 to -4 instead of adding +3 properly (-4 + 3 = -1).",
      D: "5/3 matches +4 instead of -4 on the RHS."
    },
    workedSolution: [
      "Express both sides in base 2: 8 = 2³ and 1/16 = 2^(-4).",
      "2^(3(x - 1)) = 2^(-4) => 3x - 3 = -4.",
      "3x = -1 => x = -1/3."
    ],
    underlyingConcept: "Reducing indicial equations to a common prime base and handling negative exponents",
    misconceptionTag: "negative_exponent_sign_error",
    linkedUnitId: "unit-indices-logarithms"
  }),
  makeApprovedMcq({
    questionId: "waec-mth-q8",
    subject: "mathematics",
    topicId: "mth-indices-logarithms-probability",
    topic: "Indices, Logarithms, Sequences & Probability",
    subtopic: "Combined & Conditional Probability",
    difficulty: "standard",
    stem: "A bag contains 4 red and 6 blue balls. Two balls are drawn one after another WITHOUT replacement. What is the probability that both balls are red?",
    options: {
      A: "2/15",
      B: "4/25",
      C: "12/100",
      D: "2/5"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: (4/10) × (3/9) = 12/90 = 2/15.",
      B: "4/25 = (4/10)² assumes replacement.",
      C: "Denominator drops from 10 to 9 on the second draw without replacement.",
      D: "2/5 is the probability for a single draw only."
    },
    workedSolution: [
      "Total balls initially = 4 + 6 = 10.",
      "P(1st red) = 4/10.",
      "Without replacement, 3 red and 9 total remain: P(2nd red | 1st red) = 3/9.",
      "P(both red) = (4/10) × (3/9) = 12/90 = 2/15."
    ],
    underlyingConcept: "Conditional probability without replacement",
    misconceptionTag: "without_replacement_denominator_error",
    linkedUnitId: "unit-indices-logarithms"
  }),
  makeApprovedTheory({
    questionId: "waec-mth-t4",
    subject: "mathematics",
    topicId: "mth-indices-logarithms-probability",
    topic: "Indices, Logarithms, Sequences & Probability",
    subtopic: "Laws of Logarithms & Change of Base",
    difficulty: "standard",
    stem: "Without using tables or calculators, simplify: log₁₀(25) + log₁₀(40) - log₁₀(10).",
    maxMarks: 4,
    markingScheme: [
      {
        step: 1,
        criterion: "Combine log₁₀(25) + log₁₀(40) = log₁₀(25 × 40) = log₁₀(1000)",
        marks: 2,
        expectedKeywords: ["1000", "25 × 40", "25*40"]
      },
      {
        step: 2,
        criterion: "Apply quotient rule log₁₀(1000 / 10) = log₁₀(100) = 2",
        marks: 2,
        expectedKeywords: ["100", "2"]
      }
    ],
    workedSolution: [
      "Apply product and quotient rules: log₁₀((25 × 40) / 10).",
      "Compute (1000) / 10 = 100 = 10².",
      "log₁₀(10²) = 2."
    ],
    modelAnswerText: "log₁₀((25 × 40) / 10) = log₁₀(100) = log₁₀(10²) = 2.",
    underlyingConcept: "Product and quotient laws of base-10 logarithms",
    misconceptionTag: "logarithm_addition_distribution",
    linkedUnitId: "unit-indices-logarithms"
  }),

  // =========================================================================
  // ENGLISH LANGUAGE (12 items: 8 Objective MCQ + 4 Structured Theory)
  // =========================================================================
  makeApprovedMcq({
    questionId: "waec-eng-q1",
    subject: "english_language",
    topicId: "eng-concord-agreement",
    topic: "Grammatical Concord & Complex Agreement Rules",
    subtopic: "Parenthetical Connectors (as well as, together with)",
    difficulty: "standard",
    stem: "Choose the option that best completes the sentence: The school principal, together with the senior prefects, ____ inspecting the science laboratory.",
    options: {
      A: "are",
      B: "were",
      C: "is",
      D: "have been"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "Parenthetical 'together with the senior prefects' does not pluralise the singular subject 'principal'.",
      B: "'Were' is plural; match the verb to 'The school principal'.",
      C: "Correct: 'The school principal' is singular, so singular 'is' agrees with the head subject.",
      D: "'Have been' is plural; the singular equivalent would be 'has been'."
    },
    workedSolution: [
      "Identify the head subject: 'The school principal' (singular).",
      "The phrase ', together with the senior prefects,' is parenthetical and does not change verb number.",
      "Therefore select the singular verb 'is'."
    ],
    underlyingConcept: "Head-subject agreement across parenthetical 'together with' phrases",
    misconceptionTag: "parenthetical_proximity_error",
    linkedUnitId: "unit-eng-concord-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q2",
    subject: "english_language",
    topicId: "eng-concord-agreement",
    topic: "Grammatical Concord & Complex Agreement Rules",
    subtopic: "Correlative Conjunctions (Either...or / Neither...nor)",
    difficulty: "standard",
    stem: "Neither the chemistry tutor nor the candidates ____ aware that the practical schedule had changed.",
    options: {
      A: "was",
      B: "were",
      C: "is",
      D: "has been"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "With 'neither...nor', the verb agrees with the nearer noun ('the candidates', plural), not 'tutor'.",
      B: "Correct: By the proximity rule, plural 'candidates' requires plural past tense 'were'.",
      C: "Singular present 'is' disagrees with plural 'candidates' and past clause 'had changed'.",
      D: "'Has been' is singular; it disagrees with 'candidates'."
    },
    workedSolution: [
      "Identify the correlative pair 'Neither ... nor'.",
      "Apply the proximity rule: the noun closer to the verb is 'candidates' (plural).",
      "Select plural 'were' matching the past time frame ('had changed')."
    ],
    underlyingConcept: "Proximity concord rule for 'either...or' and 'neither...nor'",
    misconceptionTag: "correlative_first_noun_agreement",
    linkedUnitId: "unit-eng-concord-1"
  }),
  makeApprovedTheory({
    questionId: "waec-eng-t1",
    subject: "english_language",
    topicId: "eng-concord-agreement",
    topic: "Grammatical Concord & Complex Agreement Rules",
    subtopic: "Collective & Uncountable Nouns",
    difficulty: "standard",
    stem: "Rewrite the following sentence to correct the two grammatical concord and uncountable noun errors: 'The equipments supplied to the biology wing are insufficient, and each of the students need a microscope.'",
    maxMarks: 4,
    markingScheme: [
      {
        step: 1,
        criterion: "Correct 'equipments ... are' to uncountable singular 'equipment ... is'",
        marks: 2,
        expectedKeywords: ["equipment", "is"]
      },
      {
        step: 2,
        criterion: "Correct 'each of the students need' to singular 'needs'",
        marks: 2,
        expectedKeywords: ["needs"]
      }
    ],
    workedSolution: [
      "'Equipment' is an uncountable noun in standard English (no plural -s) and takes a singular verb 'is'.",
      "The distributive pronoun 'each' is always singular, so 'each of the students' takes singular 'needs'."
    ],
    modelAnswerText: "The equipment supplied to the biology wing is insufficient, and each of the students needs a microscope.",
    underlyingConcept: "Uncountable nouns and distributive pronoun agreement ('each of...')",
    misconceptionTag: "uncountable_pluralisation",
    linkedUnitId: "unit-eng-concord-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q3",
    subject: "english_language",
    topicId: "eng-lexis-idioms-register",
    topic: "Lexis, Contextual Register & Collocations",
    subtopic: "Fixed Prepositional Collocations",
    difficulty: "foundational",
    stem: "Quiet library environments are more conducive ____ sustained examination revision.",
    options: {
      A: "for",
      B: "to",
      C: "with",
      D: "at"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "While conversational speakers say 'good for', 'conducive' strictly requires 'to'.",
      B: "Correct: Standard English collocation is 'conducive to'.",
      C: "'Conducive with' is non-standard usage.",
      D: "'Conducive at' does not collocate in standard English."
    },
    workedSolution: [
      "Identify the adjective 'conducive'.",
      "In WAEC Lexis & Structure, 'conducive' takes the preposition 'to'."
    ],
    underlyingConcept: "Fixed adjective-preposition collocations in standard register",
    misconceptionTag: "preposition_collocation_interference",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q4",
    subject: "english_language",
    topicId: "eng-lexis-idioms-register",
    topic: "Lexis, Contextual Register & Collocations",
    subtopic: "Nearest in Meaning & Opposite in Meaning",
    difficulty: "standard",
    stem: "Choose the word NEAREST IN MEANING to the underlined word: The board issued an UNEQUIVOCAL statement supporting safety reforms.",
    options: {
      A: "ambiguous",
      B: "unmistakable",
      C: "reluctant",
      D: "temporary"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "'Ambiguous' is the antonym (opposite in meaning), not the synonym.",
      B: "Correct: 'Unequivocal' means leaving no doubt; completely clear and unmistakable.",
      C: "'Reluctant' refers to unwillingness, not clarity.",
      D: "'Temporary' refers to duration, not certainty."
    },
    workedSolution: [
      "Break down 'un-equivocal': not open to two interpretations.",
      "Therefore the nearest synonym is 'unmistakable'."
    ],
    underlyingConcept: "Contextual lexical precision and antonym/synonym distinction",
    misconceptionTag: "synonym_antonym_swap",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedTheory({
    questionId: "waec-eng-t2",
    subject: "english_language",
    topicId: "eng-lexis-idioms-register",
    topic: "Lexis, Contextual Register & Collocations",
    subtopic: "Contextual Idioms & Phrasal Verbs",
    difficulty: "standard",
    stem: "Replace the informal/redundant expression in each clause with precise standard English: (a) 'We must cope up with the tight syllabus.' (b) 'The committee comprises of five senior teachers.'",
    maxMarks: 4,
    markingScheme: [
      {
        step: 1,
        criterion: "Replace 'cope up with' with 'cope with'",
        marks: 2,
        expectedKeywords: ["cope with"]
      },
      {
        step: 2,
        criterion: "Replace 'comprises of' with 'comprises' or 'consists of'",
        marks: 2,
        expectedKeywords: ["comprises", "consists of"]
      }
    ],
    workedSolution: [
      "'Cope' does not take 'up' before 'with' — standard form is 'cope with'.",
      "'Comprise' already means 'consist of' and takes a direct object without 'of'."
    ],
    modelAnswerText: "(a) We must cope with the tight syllabus. (b) The committee comprises five senior teachers (or: consists of five senior teachers).",
    underlyingConcept: "Eliminating redundant prepositions in formal register",
    misconceptionTag: "redundant_preposition_error",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q5",
    subject: "english_language",
    topicId: "eng-summary-comprehension",
    topic: "Comprehension Precision, Clauses & Summary Writing",
    subtopic: "Grammatical Function of Clauses (Noun, Adjectival, Adverbial)",
    difficulty: "challenging",
    stem: "In the sentence 'Although the experiment took four hours, the students recorded every measurement carefully', what is the grammatical name and function of 'Although the experiment took four hours'?",
    options: {
      A: "Noun clause; subject of the verb 'recorded'",
      B: "Adjectival clause; qualifies the noun 'students'",
      C: "Adverbial clause of concession; modifies the verb 'recorded'",
      D: "Adverbial phrase of time; modifies 'took'"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "It is not a noun clause because removing it still leaves a complete subject ('the students') and object.",
      B: "An adjectival clause begins with a relative pronoun like 'who/which' and follows a noun.",
      C: "Correct: Introduced by subordinator 'Although', it is an adverbial clause of concession modifying the main verb 'recorded'.",
      D: "It contains a finite verb ('took'), so it is a clause rather than a phrase."
    },
    workedSolution: [
      "Check for a finite verb ('took'): it is a clause, not a phrase.",
      "Subordinator 'Although' introduces concession.",
      "Adverbial clauses modify the main clause verb ('recorded')."
    ],
    underlyingConcept: "Clause identification by finite verb, subordinator, and syntactic function",
    misconceptionTag: "clause_vs_phrase_confusion",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q6",
    subject: "english_language",
    topicId: "eng-summary-comprehension",
    topic: "Comprehension Precision, Clauses & Summary Writing",
    subtopic: "Mindless Lifting Prevention in Summary",
    difficulty: "standard",
    stem: "Which WAEC summary response avoids mindless lifting and sentence-fragment penalties for the source line: 'Solar microgrids drastically curtail rural clinic power blackouts and preserve refrigerated vaccines'?",
    options: {
      A: "Drastically curtailing rural clinic power blackouts.",
      B: "Solar microgrids drastically curtail rural clinic power blackouts.",
      C: "Decentralised solar power prevents electricity outages in village clinics and keeps vaccines cold.",
      D: "To preserve refrigerated vaccines in rural clinics."
    },
    correctOption: "C",
    distractorFeedback: {
      A: "Phrase fragment without a finite verb — loses marks in WAEC summary.",
      B: "Verbatim copy of the passage ('mindless lifting') risks half-mark deduction.",
      C: "Correct: Uses a complete grammatical sentence with a finite verb while paraphrasing the core ideas cleanly.",
      D: "Infinitive fragment rather than a full sentence."
    },
    workedSolution: [
      "WAEC summary requires complete sentences (Subject + Finite Verb).",
      "Paraphrase key terms rather than copying long verbatim clauses."
    ],
    underlyingConcept: "WAEC Paper 2 summary rules: complete sentences + faithful paraphrase",
    misconceptionTag: "summary_fragment_or_lifting",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedTheory({
    questionId: "waec-eng-t3",
    subject: "english_language",
    topicId: "eng-summary-comprehension",
    topic: "Comprehension Precision, Clauses & Summary Writing",
    subtopic: "Mindless Lifting Prevention in Summary",
    difficulty: "standard",
    stem: "Read the excerpt: 'Early morning revision consolidates memory pathways because sleep interference is minimal, while structured practice quizzes reveal blind spots before exam day.' Summarise TWO benefits of this study routine in two separate complete sentences using your own words.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Sentence 1 states improved retention/memory consolidation in complete sentence form",
        marks: 3,
        expectedKeywords: ["memory", "retain", "recall", "morning"]
      },
      {
        step: 2,
        criterion: "Sentence 2 states identifying weak areas/gaps via practice tests in complete sentence form",
        marks: 3,
        expectedKeywords: ["weak", "gap", "practice", "test", "quiz", "mistake"]
      }
    ],
    workedSolution: [
      "Point 1: Morning study strengthens recall because fewer distractions interfere right after waking.",
      "Point 2: Practice tests help learners detect weak areas ahead of the examination."
    ],
    modelAnswerText: "1. Studying early in the morning strengthens recall when mental distractions are low. 2. Regular practice tests help learners uncover weak topics before the final examination.",
    underlyingConcept: "Extracting independent summary points in complete paraphrased sentences",
    misconceptionTag: "combining_two_points_in_one_sentence",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q7",
    subject: "english_language",
    topicId: "eng-oral-stress-phonology",
    topic: "Oral English: Emphatic Stress, Word Stress & Phonemes",
    subtopic: "Emphatic / Contrastive Stress in Sentences",
    difficulty: "standard",
    stem: "Choose the question to which this statement is the exact answer: 'The chemistry teacher bought FIVE microscopes yesterday.'",
    options: {
      A: "Did the physics teacher buy five microscopes yesterday?",
      B: "Did the chemistry teacher buy TEN microscopes yesterday?",
      C: "Did the chemistry teacher borrow five microscopes yesterday?",
      D: "Did the chemistry teacher buy five microscopes last week?"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Contrasts 'chemistry', not the capitalised word 'FIVE'.",
      B: "Correct: Only option B replaces the emphatically stressed word 'FIVE' with a contrasting quantity ('TEN').",
      C: "Contrasts 'bought', not 'FIVE'.",
      D: "Contrasts 'yesterday', not 'FIVE'."
    },
    workedSolution: [
      "The emphatically stressed word is FIVE.",
      "The matching interrogative must keep all other details identical and contrast ONLY 'FIVE' (e.g., 'TEN')."
    ],
    underlyingConcept: "Emphatic stress targets the exact contrastive element in the question",
    misconceptionTag: "emphatic_stress_wrong_word_contrast",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedMcq({
    questionId: "waec-eng-q8",
    subject: "english_language",
    topicId: "eng-oral-stress-phonology",
    topic: "Oral English: Emphatic Stress, Word Stress & Phonemes",
    subtopic: "Polysyllabic Word Stress (-tion, -ity, -ic rules)",
    difficulty: "standard",
    stem: "Which option correctly marks the primary stressed syllable in the word 'photography'?",
    options: {
      A: "PHO-to-gra-phy",
      B: "pho-TO-gra-phy",
      C: "pho-to-GRA-phy",
      D: "pho-to-gra-PHY"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "'PHO-to-graph' takes 1st-syllable stress, but adding '-y' shifts stress rightward.",
      B: "Correct: Nouns ending in '-graphy' carry primary stress on the antepenultimate (third-from-last) syllable: pho-TO-gra-phy.",
      C: "Stress falls on '-TO-', not '-GRA-'.",
      D: "Final suffix '-phy' is unstressed."
    },
    workedSolution: [
      "Apply the '-graphy / -logy / -ity' rule: stress falls on the syllable immediately before '-graphy' (antepenultimate syllable).",
      "pho-TO-gra-phy places primary stress on the 2nd syllable."
    ],
    underlyingConcept: "Suffix-driven antepenultimate stress in English polysyllables",
    misconceptionTag: "root_word_stress_carryover",
    linkedUnitId: "unit-eng-comprehension-1"
  }),
  makeApprovedTheory({
    questionId: "waec-eng-t4",
    subject: "english_language",
    topicId: "eng-oral-stress-phonology",
    topic: "Oral English: Emphatic Stress, Word Stress & Phonemes",
    subtopic: "Consonant & Vowel Contrast (/θ/ vs /t/, /ʃ/ vs /tʃ/)",
    difficulty: "foundational",
    stem: "Explain the pronunciation contrast between 'think' and 'tink' (or 'thank' and 'tank') and state the phonetic symbol for the initial consonant of 'think'.",
    maxMarks: 4,
    markingScheme: [
      {
        step: 1,
        criterion: "Identify the voiceless dental fricative /θ/ in 'think'",
        marks: 2,
        expectedKeywords: ["/θ/", "θ", "dental", "fricative"]
      },
      {
        step: 2,
        criterion: "Contrast with the alveolar plosive /t/ in 'tink/tank' (tongue tip against teeth vs alveolar ridge)",
        marks: 2,
        expectedKeywords: ["/t/", "plosive", "alveolar", "teeth", "tongue"]
      }
    ],
    workedSolution: [
      "'Think' starts with the voiceless dental fricative /θ/, produced with the tongue tip lightly between the teeth allowing continuous airflow.",
      "'Tink/tank' starts with the voiceless alveolar plosive /t/, produced by briefly stopping air behind the upper alveolar ridge."
    ],
    modelAnswerText: "'Think' begins with the voiceless dental fricative /θ/ (airflow between tongue tip and upper teeth), whereas 'tink/tank' begins with the voiceless alveolar plosive /t/ (complete stop on the alveolar ridge).",
    underlyingConcept: "Distinguishing dental fricative /θ/ from alveolar plosive /t/",
    misconceptionTag: "dental_fricative_stopping",
    linkedUnitId: "unit-eng-comprehension-1"
  }),

  // =========================================================================
  // PHYSICS (12 items: 8 Objective MCQ + 4 Structured Theory)
  // =========================================================================
  makeApprovedMcq({
    questionId: "waec-phy-q1",
    subject: "physics",
    topicId: "phy-kinematics-projectiles",
    topic: "Kinematics, Newton's Laws & Projectile Motion",
    subtopic: "Horizontal & Oblique Projectile Trajectories",
    difficulty: "standard",
    stem: "A stone is projected from level ground with speed 30 m/s at an angle of 30° above the horizontal. Taking g = 10 m/s², what is its total time of flight?",
    mathExpression: "T = \\frac{2u\\sin\\theta}{g}",
    options: {
      A: "1.5 s",
      B: "3.0 s",
      C: "5.2 s",
      D: "6.0 s"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "1.5 s is only the time to reach maximum height; multiply by 2 for full flight.",
      B: "Correct: T = 2(30)(sin 30°) / 10 = 60(0.5) / 10 = 3.0 s.",
      C: "5.2 s uses cos 30° (0.866) instead of vertical component sin 30°.",
      D: "6.0 s omits sin 30° = 0.5."
    },
    workedSolution: [
      "Vertical component u_y = u sin 30° = 30 × 0.5 = 15 m/s.",
      "Time to peak t_up = u_y / g = 15 / 10 = 1.5 s.",
      "Total time of flight T = 2 × 1.5 = 3.0 s."
    ],
    underlyingConcept: "Projectile time of flight governed strictly by vertical velocity u sinθ",
    misconceptionTag: "projectile_half_time_or_cos_swap",
    linkedUnitId: "unit-phy-mechanics-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q2",
    subject: "physics",
    topicId: "phy-kinematics-projectiles",
    topic: "Kinematics, Newton's Laws & Projectile Motion",
    subtopic: "Conservation of Linear Momentum & Impulse",
    difficulty: "standard",
    stem: "A 4 kg trolley moving at 5 m/s collides with and sticks to a stationary 1 kg trolley. What is their common velocity after impact?",
    options: {
      A: "1 m/s",
      B: "4 m/s",
      C: "5 m/s",
      D: "20 m/s"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Check total mass: 4 + 1 = 5 kg, and initial momentum = 4 × 5 = 20 kg·m/s.",
      B: "Correct: m₁u₁ = (m₁ + m₂)v => 4(5) = (4 + 1)v => v = 20 / 5 = 4 m/s.",
      C: "Velocity drops because total moving mass increases after coupling.",
      D: "20 is momentum (kg·m/s), not velocity (m/s)."
    },
    workedSolution: [
      "Initial momentum = (4 × 5) + (1 × 0) = 20 kg·m/s.",
      "Combined mass = 4 + 1 = 5 kg.",
      "Common velocity v = 20 / 5 = 4 m/s."
    ],
    underlyingConcept: "Conservation of linear momentum in perfectly inelastic collisions",
    misconceptionTag: "momentum_mass_addition_omission",
    linkedUnitId: "unit-phy-dynamics-energy"
  }),
  makeApprovedTheory({
    questionId: "waec-phy-t1",
    subject: "physics",
    topicId: "phy-kinematics-projectiles",
    topic: "Kinematics, Newton's Laws & Projectile Motion",
    subtopic: "Uniformly Accelerated Motion (SUVAT)",
    difficulty: "standard",
    stem: "A car accelerates uniformly from rest at 2.5 m/s² for 8 s. Calculate: (a) its final velocity, and (b) the total distance covered.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Apply v = u + at with u = 0 to get v = 20 m/s",
        marks: 3,
        expectedKeywords: ["20", "m/s", "u + at"]
      },
      {
        step: 2,
        criterion: "Apply s = ut + ½at² (or v² = 2as) to get s = 80 m",
        marks: 3,
        expectedKeywords: ["80", "m"]
      }
    ],
    workedSolution: [
      "Given u = 0, a = 2.5 m/s², t = 8 s.",
      "(a) v = u + at = 0 + 2.5 × 8 = 20 m/s.",
      "(b) s = ut + ½at² = 0 + 0.5 × 2.5 × 64 = 80 m."
    ],
    modelAnswerText: "(a) v = u + at = 0 + 2.5(8) = 20 m/s. (b) s = ½at² = 0.5 × 2.5 × 8² = 80 m.",
    underlyingConcept: "Kinematic equations under uniform acceleration",
    misconceptionTag: "forgetting_square_on_time_suvat",
    linkedUnitId: "unit-phy-mechanics-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q3",
    subject: "physics",
    topicId: "phy-waves-optics",
    topic: "Waves, Sound & Geometrical Optics",
    subtopic: "Converging/Diverging Lens Equation",
    difficulty: "standard",
    stem: "An object is placed 30 cm in front of a converging lens of focal length 20 cm. At what distance from the lens is the real image formed?",
    mathExpression: "\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}",
    options: {
      A: "12 cm",
      B: "50 cm",
      C: "60 cm",
      D: "1/60 cm"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "12 cm comes from adding 1/20 + 1/30 instead of subtracting 1/30 from 1/20.",
      B: "50 cm simply adds u + f; the lens formula is reciprocal.",
      C: "Correct: 1/v = 1/20 - 1/30 = (3 - 2)/60 = 1/60, so v = 60 cm.",
      D: "1/60 is 1/v; remember to take the reciprocal to obtain v."
    },
    workedSolution: [
      "Apply 1/f = 1/u + 1/v with f = +20 cm and u = +30 cm.",
      "1/v = 1/20 - 1/30 = 1/60.",
      "Invert: v = 60 cm (real image on opposite side)."
    ],
    underlyingConcept: "Thin lens reciprocal relationship and inversion step",
    misconceptionTag: "lens_reciprocal_sign_or_inversion",
    linkedUnitId: "unit-phy-waves-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q4",
    subject: "physics",
    topicId: "phy-waves-optics",
    topic: "Waves, Sound & Geometrical Optics",
    subtopic: "Progressive Wave Equation (v = fλ)",
    difficulty: "foundational",
    stem: "A sound wave of frequency 680 Hz travels through air at 340 m/s. What is its wavelength?",
    options: {
      A: "0.25 m",
      B: "0.50 m",
      C: "2.0 m",
      D: "231,200 m"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Check division: 340 / 680 = 0.50 m, not 0.25 m.",
      B: "Correct: λ = v / f = 340 / 680 = 0.50 m.",
      C: "2.0 m is f / v (inverted ratio).",
      D: "231,200 m multiplies v × f instead of dividing v / f."
    },
    workedSolution: [
      "Wave equation: v = fλ.",
      "λ = v / f = 340 / 680 = 0.50 m."
    ],
    underlyingConcept: "Relationship between wave speed, frequency, and wavelength",
    misconceptionTag: "wave_speed_ratio_inversion",
    linkedUnitId: "unit-phy-waves-1"
  }),
  makeApprovedTheory({
    questionId: "waec-phy-t2",
    subject: "physics",
    topicId: "phy-waves-optics",
    topic: "Waves, Sound & Geometrical Optics",
    subtopic: "Snell's Law, Refractive Index & Critical Angle",
    difficulty: "standard",
    stem: "State TWO necessary conditions for total internal reflection to occur, and calculate the critical angle of diamond whose refractive index is 2.42.",
    maxMarks: 5,
    markingScheme: [
      {
        step: 1,
        criterion: "Light must travel from optically denser medium to optically less dense medium",
        marks: 1.5,
        expectedKeywords: ["denser", "less dense"]
      },
      {
        step: 2,
        criterion: "Angle of incidence must exceed the critical angle (i > c)",
        marks: 1.5,
        expectedKeywords: ["greater than", "exceed", "critical angle"]
      },
      {
        step: 3,
        criterion: "Compute sin c = 1 / 2.42 ≈ 0.4132 => c ≈ 24.4°",
        marks: 2,
        expectedKeywords: ["2.42", "24.4"]
      }
    ],
    workedSolution: [
      "Condition 1: Ray travels from an optically denser medium toward a less dense medium.",
      "Condition 2: Angle of incidence exceeds the critical angle (i > c).",
      "Calculation: sin c = 1 / n = 1 / 2.42 = 0.4132 => c ≈ 24.4°."
    ],
    modelAnswerText: "Conditions: (1) Light moves from optically denser to less dense medium; (2) angle of incidence exceeds critical angle. sin c = 1/2.42 = 0.4132, so c ≈ 24.4°.",
    underlyingConcept: "Critical angle and total internal reflection criteria",
    misconceptionTag: "tir_medium_direction_error",
    linkedUnitId: "unit-phy-waves-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q5",
    subject: "physics",
    topicId: "phy-electricity-circuits",
    topic: "Current Electricity, EMF, Internal Resistance & Circuits",
    subtopic: "EMF, Terminal Potential Difference & Lost Volts (E = I(R + r))",
    difficulty: "standard",
    stem: "A battery of EMF 12 V and internal resistance 1.0 Ω is connected across an external 5.0 Ω resistor. Calculate the terminal potential difference across the 5.0 Ω resistor.",
    diagramSvg: `<svg viewBox="0 0 280 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Circuit with 12V cell, 1 ohm internal resistor, and 5 ohm external resistor"><rect width="280" height="150" fill="#f8fafc" rx="10"/><rect x="36" y="30" width="208" height="90" fill="none" stroke="#334155" stroke-width="2"/><rect x="110" y="20" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="122" y="34" font-size="11" font-weight="bold" fill="#0369a1">R=5.0Ω</text><rect x="85" y="110" width="44" height="20" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="92" y="124" font-size="10" font-weight="bold" fill="#92400e">r=1.0Ω</text><text x="155" y="108" font-size="10" font-weight="bold" fill="#0f172a">E=12V</text></svg>`,
    diagramCaption: "DC loop with E = 12 V, internal resistance r = 1.0 Ω, and load R = 5.0 Ω.",
    options: {
      A: "2.0 V",
      B: "10.0 V",
      C: "12.0 V",
      D: "14.4 V"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "2.0 V is the 'lost volts' (Ir = 2 × 1) inside the battery, not the external terminal p.d.",
      B: "Correct: I = 12 / (5 + 1) = 2.0 A, so terminal p.d. V = IR = 2.0 × 5.0 = 10.0 V.",
      C: "12.0 V is open-circuit EMF when zero current flows.",
      D: "Terminal p.d. cannot exceed the battery's EMF."
    },
    workedSolution: [
      "Total circuit resistance = R + r = 5.0 + 1.0 = 6.0 Ω.",
      "Circuit current I = E / (R + r) = 12 / 6.0 = 2.0 A.",
      "Terminal p.d. V = I × R = 2.0 × 5.0 = 10.0 V (or V = E - Ir = 12 - 2 = 10 V)."
    ],
    underlyingConcept: "Kirchhoff voltage split between internal resistance and external load",
    misconceptionTag: "lost_volts_vs_terminal_pd",
    linkedUnitId: "unit-phy-mechanics-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q6",
    subject: "physics",
    topicId: "phy-electricity-circuits",
    topic: "Current Electricity, EMF, Internal Resistance & Circuits",
    subtopic: "Capacitors in Series & Parallel",
    difficulty: "challenging",
    stem: "Two capacitors of 6 μF and 3 μF are connected in SERIES. What is their effective capacitance?",
    options: {
      A: "2 μF",
      B: "4.5 μF",
      C: "9 μF",
      D: "18 μF"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: In series, 1/C_eq = 1/6 + 1/3 = 3/6 = 1/2, so C_eq = 2 μF.",
      B: "4.5 μF is the arithmetic mean, not series capacitance.",
      C: "9 μF applies to capacitors in PARALLEL (C₁ + C₂), not series.",
      D: "18 μF multiplies 6 × 3 without dividing by 6 + 3."
    },
    workedSolution: [
      "Series capacitors combine reciprocally: 1/C = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2.",
      "Invert: C_eq = 2 μF."
    ],
    underlyingConcept: "Reciprocal law for series capacitors vs additive law for parallel capacitors",
    misconceptionTag: "capacitor_resistor_rule_swap",
    linkedUnitId: "unit-phy-mechanics-1"
  }),
  makeApprovedTheory({
    questionId: "waec-phy-t3",
    subject: "physics",
    topicId: "phy-electricity-circuits",
    topic: "Current Electricity, EMF, Internal Resistance & Circuits",
    subtopic: "Series & Parallel Equivalent Resistance",
    difficulty: "standard",
    stem: "Two resistors of 6 Ω and 12 Ω are connected in parallel, and this combination is connected in series with a 4 Ω resistor across a 16 V supply of negligible internal resistance. Calculate: (a) total resistance, and (b) total current.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Parallel resistance 1/Rp = 1/6 + 1/12 => Rp = 4 Ω",
        marks: 2,
        expectedKeywords: ["4", "parallel"]
      },
      {
        step: 2,
        criterion: "Total resistance R_total = 4 + 4 = 8 Ω",
        marks: 2,
        expectedKeywords: ["8", "Ω", "ohm"]
      },
      {
        step: 3,
        criterion: "Current I = V / R = 16 / 8 = 2 A",
        marks: 2,
        expectedKeywords: ["2", "A"]
      }
    ],
    workedSolution: [
      "Parallel pair: Rp = (6 × 12) / (6 + 12) = 72 / 18 = 4 Ω.",
      "(a) Total resistance R_total = 4 + 4 = 8 Ω.",
      "(b) Total current I = 16 / 8 = 2.0 A."
    ],
    modelAnswerText: "(a) Parallel Rp = (6×12)/(6+12) = 4 Ω; total R = 4 + 4 = 8 Ω. (b) I = V/R = 16 / 8 = 2 A.",
    underlyingConcept: "Series-parallel resistor network reduction and Ohm's Law",
    misconceptionTag: "parallel_reciprocal_forgotten",
    linkedUnitId: "unit-phy-mechanics-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q7",
    subject: "physics",
    topicId: "phy-electromagnetism-atomic",
    topic: "Electromagnetism, Transformers & Radioactivity",
    subtopic: "Half-Life & Radioactive Decay Balancing",
    difficulty: "standard",
    stem: "A radioactive isotope has a half-life of 4 days. If a sample initially has mass 80 g, what mass DECAYS after 12 days?",
    options: {
      A: "10 g",
      B: "20 g",
      C: "60 g",
      D: "70 g"
    },
    correctOption: "D",
    distractorFeedback: {
      A: "10 g is the mass REMAINING undecayed; the question asks for the mass that DECAYS.",
      B: "20 g would remain after 2 half-lives (8 days), not 3 half-lives (12 days).",
      C: "Check 3 half-lives: 80 → 40 → 20 → 10 g remaining, so 80 - 10 = 70 g decayed.",
      D: "Correct: n = 12/4 = 3 half-lives => remaining = 80(1/2)³ = 10 g => decayed = 80 - 10 = 70 g."
    },
    workedSolution: [
      "Number of half-lives n = 12 / 4 = 3.",
      "Mass remaining = 80 × (1/2)³ = 10 g.",
      "Mass decayed = Initial - Remaining = 80 - 10 = 70 g."
    ],
    underlyingConcept: "Distinguishing remaining undecayed mass from decayed mass after n half-lives",
    misconceptionTag: "half_life_remaining_vs_decayed",
    linkedUnitId: "unit-phy-waves-1"
  }),
  makeApprovedMcq({
    questionId: "waec-phy-q8",
    subject: "physics",
    topicId: "phy-electromagnetism-atomic",
    topic: "Electromagnetism, Transformers & Radioactivity",
    subtopic: "Ideal & Practical Transformer Equations",
    difficulty: "standard",
    stem: "An ideal step-down transformer steps 240 V down to 24 V to power a 48 W lamp. What current is drawn from the 240 V primary mains?",
    options: {
      A: "0.2 A",
      B: "2.0 A",
      C: "5.0 A",
      D: "10.0 A"
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: For an ideal transformer, P_in = P_out = 48 W, so I_p = 48 / 240 = 0.2 A.",
      B: "2.0 A is the secondary lamp current (48 / 24), not the primary current.",
      C: "Check power conservation: Vp × Ip = 48 W.",
      D: "10 is the turns ratio (240 / 24), not current."
    },
    workedSolution: [
      "For an ideal (100% efficient) transformer, Input Power = Output Power = 48 W.",
      "Vp × Ip = 48 => 240 × Ip = 48 => Ip = 48 / 240 = 0.2 A."
    ],
    underlyingConcept: "Power conservation in ideal transformers (VpIp = VsIs)",
    misconceptionTag: "transformer_primary_secondary_swap",
    linkedUnitId: "unit-phy-waves-1"
  }),
  makeApprovedTheory({
    questionId: "waec-phy-t4",
    subject: "physics",
    topicId: "phy-electromagnetism-atomic",
    topic: "Electromagnetism, Transformers & Radioactivity",
    subtopic: "Half-Life & Radioactive Decay Balancing",
    difficulty: "standard",
    stem: "A nucleus of Thorium-234 (mass number 234, atomic number 90) emits one beta-minus (β⁻) particle to become Protactinium (Pa). State the mass number and atomic number of the resulting Pa nucleus and explain why atomic number increases.",
    maxMarks: 4,
    markingScheme: [
      {
        step: 1,
        criterion: "State resulting mass number = 234 (unchanged) and atomic number = 91",
        marks: 2,
        expectedKeywords: ["234", "91"]
      },
      {
        step: 2,
        criterion: "Explain that a neutron transforms into a proton plus an emitted electron (β⁻)",
        marks: 2,
        expectedKeywords: ["neutron", "proton", "electron"]
      }
    ],
    workedSolution: [
      "Beta-minus particle is an electron with mass number 0 and charge -1.",
      "Balancing nucleons: A = 234 - 0 = 234.",
      "Balancing charge: Z = 90 - (-1) = 91 (a neutron turns into a proton + electron)."
    ],
    modelAnswerText: "Mass number = 234; Atomic number = 91. Inside the nucleus, a neutron decays into a proton (increasing Z by 1) and emits a fast beta-minus electron.",
    underlyingConcept: "Conservation of mass number and nuclear charge in beta decay",
    misconceptionTag: "beta_decay_atomic_number_decrement",
    linkedUnitId: "unit-phy-waves-1"
  }),

  // =========================================================================
  // CHEMISTRY (12 items: 8 Objective MCQ + 4 Structured Theory)
  // =========================================================================
  makeApprovedMcq({
    questionId: "waec-chm-q1",
    subject: "chemistry",
    topicId: "chm-mole-titration",
    topic: "Mole Concept, Stoichiometry & Volumetric Titration",
    subtopic: "Acid-Base Titration Equation (C_A V_A / C_B V_B = n_A / n_B)",
    difficulty: "standard",
    stem: "20.0 cm³ of 0.10 mol/dm³ Na₂CO₃ solution is completely neutralised by 25.0 cm³ of HCl(aq). Given Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂, calculate the molarity of HCl.",
    mathExpression: "\\frac{C_A V_A}{C_B V_B} = \\frac{n_A}{n_B} = \\frac{2}{1}",
    options: {
      A: "0.08 mol/dm³",
      B: "0.16 mol/dm³",
      C: "0.04 mol/dm³",
      D: "0.25 mol/dm³"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "0.08 mol/dm³ treats the mole ratio as 1:1 instead of 2 HCl : 1 Na₂CO₃.",
      B: "Correct: (C_A × 25) / (0.10 × 20) = 2/1 => C_A = (2 × 2.0) / 25 = 0.16 mol/dm³.",
      C: "0.04 mol/dm³ places n_A/n_B upside down (1/2 instead of 2/1).",
      D: "Verify stoichiometry: 2 moles of HCl are required per mole of Na₂CO₃."
    },
    workedSolution: [
      "From balanced equation: n_A (HCl) = 2, n_B (Na₂CO₃) = 1.",
      "(C_A × 25.0) / (0.10 × 20.0) = 2 / 1.",
      "C_A = (2 × 2.0) / 25.0 = 0.16 mol/dm³."
    ],
    underlyingConcept: "Stoichiometric mole ratio in acid-trioxocarbonate(IV) titration",
    misconceptionTag: "titration_mole_ratio_omission",
    linkedUnitId: "unit-chm-stoichiometry"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q2",
    subject: "chemistry",
    topicId: "chm-mole-titration",
    topic: "Mole Concept, Stoichiometry & Volumetric Titration",
    subtopic: "Molar Mass, STP Gas Volume (22.4 dm³/mol) & Avogadro Constant",
    difficulty: "standard",
    stem: "What volume does 16 g of oxygen gas (O₂) occupy at STP? (O = 16; Molar gas volume at STP = 22.4 dm³/mol)",
    options: {
      A: "5.6 dm³",
      B: "11.2 dm³",
      C: "22.4 dm³",
      D: "44.8 dm³"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "16 / 32 = 0.5 mol (not 0.25 mol).",
      B: "Correct: Oxygen gas is diatomic O₂ (M = 32 g/mol), so n = 16/32 = 0.5 mol => V = 0.5 × 22.4 = 11.2 dm³.",
      C: "22.4 dm³ treats molar mass of O₂ as 16 g/mol instead of 32 g/mol.",
      D: "44.8 dm³ corresponds to 2 moles (64 g of O₂)."
    },
    workedSolution: [
      "Oxygen gas is diatomic O₂: molar mass = 2 × 16 = 32 g/mol.",
      "Moles n = 16 / 32 = 0.50 mol.",
      "Volume at STP = 0.50 × 22.4 = 11.2 dm³."
    ],
    underlyingConcept: "Diatomic molar mass in STP gas volume calculations",
    misconceptionTag: "diatomic_molar_mass_error",
    linkedUnitId: "unit-chm-stoichiometry"
  }),
  makeApprovedTheory({
    questionId: "waec-chm-t1",
    subject: "chemistry",
    topicId: "chm-mole-titration",
    topic: "Mole Concept, Stoichiometry & Volumetric Titration",
    subtopic: "Molar Mass, STP Gas Volume (22.4 dm³/mol) & Avogadro Constant",
    difficulty: "standard",
    stem: "Calculate the mass of pure anhydrous sodium trioxocarbonate(IV) (Na₂CO₃) required to prepare 250 cm³ of a 0.20 mol/dm³ standard solution. (Na = 23, C = 12, O = 16)",
    maxMarks: 5,
    markingScheme: [
      {
        step: 1,
        criterion: "Compute molar mass of Na₂CO₃ = 2(23) + 12 + 3(16) = 106 g/mol",
        marks: 2,
        expectedKeywords: ["106"]
      },
      {
        step: 2,
        criterion: "Compute moles n = C × V(dm³) = 0.20 × 0.250 = 0.05 mol",
        marks: 1.5,
        expectedKeywords: ["0.05", "0.25"]
      },
      {
        step: 3,
        criterion: "Mass = 0.05 × 106 = 5.3 g",
        marks: 1.5,
        expectedKeywords: ["5.3", "g"]
      }
    ],
    workedSolution: [
      "Molar mass of Na₂CO₃ = (2×23) + 12 + (3×16) = 46 + 12 + 48 = 106 g/mol.",
      "Volume in dm³ = 250 / 1000 = 0.250 dm³.",
      "Moles = 0.20 × 0.250 = 0.05 mol.",
      "Mass = 0.05 × 106 = 5.3 g."
    ],
    modelAnswerText: "M(Na₂CO₃) = 106 g/mol. Moles = 0.20 × (250/1000) = 0.05 mol. Mass = 0.05 × 106 = 5.3 g.",
    underlyingConcept: "Preparing standard volumetric solutions from mass and molarity",
    misconceptionTag: "cm3_to_dm3_conversion_omission",
    linkedUnitId: "unit-chm-stoichiometry"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q3",
    subject: "chemistry",
    topicId: "chm-redox-electrolysis",
    topic: "Redox Reactions & Faraday's Laws of Electrolysis",
    subtopic: "Oxidation Numbers & Half-Equations",
    difficulty: "standard",
    stem: "What is the oxidation number of chromium in the dichromate(VI) ion Cr₂O₇²⁻?",
    options: {
      A: "+3",
      B: "+6",
      C: "+7",
      D: "+12"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "+3 is the reduced state Cr³⁺, not its state inside Cr₂O₇²⁻.",
      B: "Correct: 2x + 7(-2) = -2 => 2x = +12 => x = +6.",
      C: "+7 applies to Mn in MnO₄⁻, not Cr in Cr₂O₇²⁻.",
      D: "+12 is the sum of BOTH chromium atoms before dividing by 2."
    },
    workedSolution: [
      "Let oxidation number of Cr be x; oxygen is -2.",
      "2x + 7(-2) = -2 => 2x - 14 = -2 => 2x = +12.",
      "x = +6."
    ],
    underlyingConcept: "Assigning oxidation states in polyatomic oxyanions",
    misconceptionTag: "forgetting_subscript_division_oxidation",
    linkedUnitId: "unit-chm-bonding-1"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q4",
    subject: "chemistry",
    topicId: "chm-redox-electrolysis",
    topic: "Redox Reactions & Faraday's Laws of Electrolysis",
    subtopic: "Faraday's First Law (Q = It, m = (MIt)/(zF))",
    difficulty: "challenging",
    stem: "What mass of silver (Ag = 108) is deposited at the cathode when a current of 5.0 A passes through AgNO₃(aq) for 1930 seconds? (1 F = 96,500 C/mol)",
    options: {
      A: "5.4 g",
      B: "10.8 g",
      C: "21.6 g",
      D: "54.0 g"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Ag⁺ + e⁻ → Ag requires z = 1 electron per ion, not z = 2.",
      B: "Correct: Q = 5 × 1930 = 9650 C = 0.10 F; since Ag⁺ + e⁻ → Ag (z=1), mass = 0.10 × 108 = 10.8 g.",
      C: "Check Q / F: 9650 / 96500 = 0.10 mol, not 0.20 mol.",
      D: "Do not multiply directly by current without dividing by F."
    },
    workedSolution: [
      "Charge Q = I × t = 5.0 × 1930 = 9,650 C.",
      "Faradays passed = 9,650 / 96,500 = 0.10 F.",
      "Cathode reaction: Ag⁺ + e⁻ → Ag (z = 1), so moles Ag = 0.10 mol.",
      "Mass = 0.10 × 108 = 10.8 g."
    ],
    underlyingConcept: "Faraday's First Law with univalent Ag⁺ ion",
    misconceptionTag: "faraday_ionic_charge_error",
    linkedUnitId: "unit-chm-bonding-1"
  }),
  makeApprovedTheory({
    questionId: "waec-chm-t2",
    subject: "chemistry",
    topicId: "chm-redox-electrolysis",
    topic: "Redox Reactions & Faraday's Laws of Electrolysis",
    subtopic: "Identifying Oxidising vs Reducing Agents",
    difficulty: "standard",
    stem: "In the reaction Fe₂O₃(s) + 3CO(g) → 2Fe(l) + 3CO₂(g), identify: (a) the substance reduced, (b) the oxidising agent, and (c) the reducing agent, stating changes in oxidation number.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Identify Fe₂O₃ / Fe³⁺ as reduced (Fe from +3 to 0) and thus the oxidising agent",
        marks: 3,
        expectedKeywords: ["Fe2O3", "Fe³⁺", "+3", "0", "oxidising agent", "reduced"]
      },
      {
        step: 2,
        criterion: "Identify CO as oxidised (C from +2 to +4) and thus the reducing agent",
        marks: 3,
        expectedKeywords: ["CO", "+2", "+4", "reducing agent"]
      }
    ],
    workedSolution: [
      "Iron in Fe₂O₃ changes oxidation state from +3 to 0 in Fe (reduction), so Fe₂O₃ is the substance reduced AND the oxidising agent.",
      "Carbon in CO changes from +2 to +4 in CO₂ (oxidation), so CO is the reducing agent."
    ],
    modelAnswerText: "(a) Fe₂O₃ is reduced (Fe: +3 → 0). (b) Fe₂O₃ is the oxidising agent. (c) CO is the reducing agent (C: +2 → +4).",
    underlyingConcept: "Identifying redox agents via oxidation number shifts",
    misconceptionTag: "oxidising_reducing_agent_swap",
    linkedUnitId: "unit-chm-bonding-1"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q5",
    subject: "chemistry",
    topicId: "chm-equilibrium-kinetics",
    topic: "Rates of Reaction, Equilibrium & Le Chatelier's Principle",
    subtopic: "Catalysts vs Equilibrium Position",
    difficulty: "standard",
    stem: "Which statement accurately describes the effect of adding finely divided iron catalyst to the Haber equilibrium N₂(g) + 3H₂(g) ⇌ 2NH₃(g)?",
    options: {
      A: "It shifts equilibrium toward NH₃ and raises the equilibrium constant Kc.",
      B: "It increases only the forward reaction rate.",
      C: "It increases both forward and reverse reaction rates equally so equilibrium is reached faster without changing yield.",
      D: "It lowers ΔH of the reaction."
    },
    correctOption: "C",
    distractorFeedback: {
      A: "Only temperature alters Kc; catalysts do not change equilibrium yield or Kc.",
      B: "A catalyst lowers activation energy for BOTH forward and reverse directions equally.",
      C: "Correct: A catalyst speeds up attainment of dynamic equilibrium by lowering activation energy for both paths equally.",
      D: "Enthalpy change ΔH depends solely on reactants and products, not the pathway."
    },
    workedSolution: [
      "A catalyst provides an alternative pathway of lower activation energy Ea.",
      "Both forward and reverse rates increase equally, leaving Kc and equilibrium yield unchanged."
    ],
    underlyingConcept: "Catalyst effect on kinetics vs thermodynamic equilibrium",
    misconceptionTag: "catalyst_yield_misconception",
    linkedUnitId: "unit-chm-stoich-1"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q6",
    subject: "chemistry",
    topicId: "chm-equilibrium-kinetics",
    topic: "Rates of Reaction, Equilibrium & Le Chatelier's Principle",
    subtopic: "Temperature, Pressure & Concentration Shifts",
    difficulty: "standard",
    stem: "For the endothermic decomposition CaCO₃(s) ⇌ CaO(s) + CO₂(g), ΔH = +178 kJ/mol, increasing the temperature will:",
    options: {
      A: "Increase the yield of CO₂(g) and raise Kp.",
      B: "Shift equilibrium backward toward CaCO₃(s).",
      C: "Have no effect because solids are present.",
      D: "Decrease the rate of forward reaction."
    },
    correctOption: "A",
    distractorFeedback: {
      A: "Correct: Increasing temperature favours the endothermic (+ΔH) forward direction, producing more CO₂.",
      B: "Cooling favours the exothermic reverse reaction; heating favours endothermic forward.",
      C: "Temperature alters the equilibrium constant for all endothermic/exothermic reactions.",
      D: "Higher temperature always increases reaction rates."
    },
    workedSolution: [
      "Since ΔH > 0, the forward reaction absorbs heat (endothermic).",
      "By Le Chatelier's Principle, raising temperature drives equilibrium forward, raising CO₂ yield and Kp."
    ],
    underlyingConcept: "Le Chatelier temperature shifts in endothermic equilibria",
    misconceptionTag: "endothermic_temperature_shift_reversal",
    linkedUnitId: "unit-chm-stoich-1"
  }),
  makeApprovedTheory({
    questionId: "waec-chm-t3",
    subject: "chemistry",
    topicId: "chm-equilibrium-kinetics",
    topic: "Rates of Reaction, Equilibrium & Le Chatelier's Principle",
    subtopic: "Temperature, Pressure & Concentration Shifts",
    difficulty: "standard",
    stem: "In the Contact Process step 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), ΔH = -197 kJ/mol, state and explain the effect of increasing total pressure on the equilibrium yield of SO₃.",
    maxMarks: 4,
    markingScheme: [
      {
        step: 1,
        criterion: "Count reactant gas moles (2 + 1 = 3) vs product gas moles (2)",
        marks: 2,
        expectedKeywords: ["3", "2", "fewer", "moles"]
      },
      {
        step: 2,
        criterion: "State equilibrium shifts forward and SO₃ yield increases",
        marks: 2,
        expectedKeywords: ["forward", "right", "increase", "SO3"]
      }
    ],
    workedSolution: [
      "Reactant side has 2 + 1 = 3 moles of gas; product side has 2 moles of gas.",
      "Increasing pressure favours the side with fewer gaseous molecules to relieve pressure.",
      "Equilibrium shifts to the right (forward), increasing SO₃ yield."
    ],
    modelAnswerText: "Reactants have 3 moles of gas while products have 2 moles. Raising pressure shifts equilibrium toward fewer gas moles (forward), increasing SO₃ yield.",
    underlyingConcept: "Le Chatelier gas-mole pressure rule in industrial equilibria",
    misconceptionTag: "ignoring_gas_mole_counts",
    linkedUnitId: "unit-chm-stoich-1"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q7",
    subject: "chemistry",
    topicId: "chm-organic-chemistry",
    topic: "Organic Chemistry: Homologous Series, Isomerism & Reactions",
    subtopic: "Alkanes, Alkenes, Alkanols & Alkanoic Acids",
    difficulty: "foundational",
    stem: "Which chemical test rapidly distinguishes ethene (C₂H₄) from ethane (C₂H₆) at room temperature?",
    options: {
      A: "Burning in excess oxygen",
      B: "Decolourising reddish-brown bromine water",
      C: "Adding dilute sodium hydroxide",
      D: "Testing with blue litmus paper"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Both hydrocarbons combust cleanly in excess oxygen.",
      B: "Correct: Unsaturated ethene undergoes electrophilic addition across its C=C double bond, decolourising bromine water immediately.",
      C: "Neither simple alkane nor alkene reacts with NaOH(aq).",
      D: "Both are neutral hydrocarbons."
    },
    workedSolution: [
      "Ethene contains a reactive C=C double bond (unsaturated).",
      "It rapidly decolourises bromine water (Br₂/H₂O) via an addition reaction; saturated ethane does not in the dark."
    ],
    underlyingConcept: "Addition reaction of alkenes with bromine water as unsaturation test",
    misconceptionTag: "substitution_vs_addition_alkene",
    linkedUnitId: "unit-chm-bonding-1"
  }),
  makeApprovedMcq({
    questionId: "waec-chm-q8",
    subject: "chemistry",
    topicId: "chm-organic-chemistry",
    topic: "Organic Chemistry: Homologous Series, Isomerism & Reactions",
    subtopic: "Esterification, Saponification & Polymerisation",
    difficulty: "standard",
    stem: "What organic ester is formed when ethanol reacts with propanoic acid in the presence of concentrated H₂SO₄?",
    options: {
      A: "Propyl ethanoate",
      B: "Ethyl propanoate",
      C: "Ethyl ethanoate",
      D: "Methyl propanoate"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "'Propyl ethanoate' reverses the alcohol (ethanol → ethyl) and acid (propanoic → propanoate).",
      B: "Correct: Alcohol gives the alkyl prefix ('ethyl') and carboxylic acid gives the alkanoate suffix ('propanoate').",
      C: "Ethyl ethanoate comes from ethanoic acid, not propanoic acid.",
      D: "Methyl comes from methanol, not ethanol."
    },
    workedSolution: [
      "Alkanol = ethanol → alkyl prefix 'ethyl'.",
      "Alkanoic acid = propanoic acid → alkanoate suffix 'propanoate'.",
      "Product = ethyl propanoate (+ H₂O)."
    ],
    underlyingConcept: "IUPAC ester naming from parent alkanol and alkanoic acid",
    misconceptionTag: "ester_prefix_suffix_reversal",
    linkedUnitId: "unit-chm-bonding-1"
  }),
  makeApprovedTheory({
    questionId: "waec-chm-t4",
    subject: "chemistry",
    topicId: "chm-organic-chemistry",
    topic: "Organic Chemistry: Homologous Series, Isomerism & Reactions",
    subtopic: "IUPAC Nomenclature & Structural Isomers",
    difficulty: "standard",
    stem: "Draw/name the TWO structural isomers of butane (C₄H₁₀) and state why they share the same molecular formula yet differ in boiling point.",
    maxMarks: 5,
    markingScheme: [
      {
        step: 1,
        criterion: "Name straight-chain isomer: butane (n-butane)",
        marks: 1.5,
        expectedKeywords: ["butane"]
      },
      {
        step: 2,
        criterion: "Name branched isomer: 2-methylpropane (methylpropane)",
        marks: 1.5,
        expectedKeywords: ["methylpropane", "2-methylpropane"]
      },
      {
        step: 3,
        criterion: "Explain branching reduces surface area / van der Waals dispersion forces, lowering boiling point",
        marks: 2,
        expectedKeywords: ["surface area", "van der waals", "intermolecular", "branch"]
      }
    ],
    workedSolution: [
      "Isomer 1: Butane (CH₃CH₂CH₂CH₃).",
      "Isomer 2: 2-methylpropane (CH₃CH(CH₃)CH₃).",
      "Branching makes 2-methylpropane more compact, decreasing surface contact area and weakening intermolecular van der Waals forces, giving a lower boiling point."
    ],
    modelAnswerText: "Isomers: (1) butane and (2) 2-methylpropane. Branching reduces molecular surface area of contact, weakening van der Waals forces so 2-methylpropane boils at a lower temperature.",
    underlyingConcept: "Chain isomerism and branching impact on van der Waals forces",
    misconceptionTag: "isomer_naming_longest_chain_error",
    linkedUnitId: "unit-chm-bonding-1"
  }),

  // =========================================================================
  // BIOLOGY (12 items: 8 Objective MCQ + 4 Structured Theory)
  // =========================================================================
  makeApprovedMcq({
    questionId: "waec-bio-q1",
    subject: "biology",
    topicId: "bio-genetics-inheritance",
    topic: "Genetics, Mendelian Crosses, Sex Linkage & DNA",
    subtopic: "Sex-Linked Inheritance (Haemophilia & Colour Blindness)",
    difficulty: "standard",
    stem: "A carrier woman for red-green colour blindness (X^C X^c) marries a normal man (X^C Y). What fraction of ALL their children is expected to be colour-blind?",
    diagramSvg: `<svg viewBox="0 0 280 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Punnett square for X^C X^c crossed with X^C Y"><rect width="280" height="155" fill="#f8fafc" rx="10"/><rect x="92" y="34" width="136" height="96" fill="#fff" stroke="#334155" stroke-width="2"/><line x1="160" y1="34" x2="160" y2="130" stroke="#334155" stroke-width="1.5"/><line x1="92" y1="82" x2="228" y2="82" stroke="#334155" stroke-width="1.5"/><text x="116" y="25" font-size="11" font-weight="bold" fill="#0f172a">X^C</text><text x="184" y="25" font-size="11" font-weight="bold" fill="#0f172a">X^c</text><text x="64" y="63" font-size="11" font-weight="bold" fill="#0f172a">X^C</text><text x="68" y="111" font-size="11" font-weight="bold" fill="#0f172a">Y</text><text x="108" y="63" font-size="11" font-weight="bold" fill="#059669">X^CX^C</text><text x="176" y="63" font-size="11" font-weight="bold" fill="#0284c7">X^CX^c</text><text x="112" y="111" font-size="11" font-weight="bold" fill="#059669">X^CY</text><text x="180" y="111" font-size="11" font-weight="bold" fill="#dc2626">X^cY</text></svg>`,
    diagramCaption: "X-linked cross: X^C X^c × X^C Y producing 4 equally likely genotypes.",
    options: {
      A: "0",
      B: "1/4 (25%)",
      C: "1/2 (50%)",
      D: "3/4 (75%)"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Male offspring receiving X^c and Y (X^cY) express the colour-blind trait.",
      B: "Correct: Outcomes are X^CX^C (normal girl), X^CX^c (carrier girl), X^CY (normal boy), X^cY (colour-blind boy) — 1 in 4 (25%) of all children.",
      C: "50% applies only if counting exclusively among their SONS, whereas the question asks out of ALL children.",
      D: "75% represents unaffected phenotypes, not colour-blind offspring."
    },
    workedSolution: [
      "Maternal gametes: X^C, X^c; Paternal gametes: X^C, Y.",
      "Offspring: X^CX^C, X^CX^c, X^CY, X^cY.",
      "Only X^cY (1 out of 4 children = 25%) is colour-blind."
    ],
    underlyingConcept: "X-linked recessive inheritance denominator (all children vs sons only)",
    misconceptionTag: "sex_linkage_denominator_error",
    linkedUnitId: "unit-bio-genetics-inheritance-biotech"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q2",
    subject: "biology",
    topicId: "bio-genetics-inheritance",
    topic: "Genetics, Mendelian Crosses, Sex Linkage & DNA",
    subtopic: "Codominance (ABO Blood Groups)",
    difficulty: "standard",
    stem: "A father of blood group A (genotype I^A I^O) and a mother of blood group B (genotype I^B I^O) can produce children with which possible blood groups?",
    options: {
      A: "Only A and B",
      B: "Only AB and O",
      C: "A, B, AB, and O",
      D: "A, B, and AB only"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "Codominant I^A I^B produces AB, and I^O I^O produces group O.",
      B: "I^A I^O and I^B I^O also occur.",
      C: "Correct: Cross I^A I^O × I^B I^O gives I^A I^B (AB), I^A I^O (A), I^B I^O (B), and I^O I^O (O).",
      D: "Both heterozygous parents carry the recessive I^O allele, making group O possible."
    },
    workedSolution: [
      "Gametes from father: I^A, I^O; from mother: I^B, I^O.",
      "Four combinations: I^A I^B (AB), I^A I^O (A), I^B I^O (B), I^O I^O (O)."
    ],
    underlyingConcept: "Multiple alleles and codominance in human ABO blood groups",
    misconceptionTag: "abo_recessive_o_omission",
    linkedUnitId: "unit-bio-genetics-inheritance-biotech"
  }),
  makeApprovedTheory({
    questionId: "waec-bio-t1",
    subject: "biology",
    topicId: "bio-genetics-inheritance",
    topic: "Genetics, Mendelian Crosses, Sex Linkage & DNA",
    subtopic: "Monohybrid & Dihybrid Punnett Crosses",
    difficulty: "standard",
    stem: "In pea plants, tall stem (T) is dominant over dwarf stem (t). Using a genetic cross diagram/steps, show the F1 genotypic and phenotypic ratios when two heterozygous tall plants (Tt) are crossed.",
    maxMarks: 5,
    markingScheme: [
      {
        step: 1,
        criterion: "State parental genotypes Tt × Tt and gametes T, t from each parent",
        marks: 2,
        expectedKeywords: ["Tt", "gamete", "T", "t"]
      },
      {
        step: 2,
        criterion: "Derive offspring genotypes TT, Tt, Tt, tt (genotypic ratio 1:2:1)",
        marks: 1.5,
        expectedKeywords: ["1:2:1", "TT", "tt"]
      },
      {
        step: 3,
        criterion: "State phenotypic ratio: 3 Tall : 1 Dwarf",
        marks: 1.5,
        expectedKeywords: ["3:1", "tall", "dwarf"]
      }
    ],
    workedSolution: [
      "Parental genotypes: Tt × Tt. Gametes: T, t × T, t.",
      "F1 genotypes: TT, Tt, Tt, tt => Genotypic ratio = 1 TT : 2 Tt : 1 tt (1:2:1).",
      "Phenotypic ratio = 3 Tall : 1 Dwarf (3:1)."
    ],
    modelAnswerText: "Parents: Tt × Tt; Gametes: T, t and T, t. F1 genotypes: TT, Tt, Tt, tt (1:2:1 genotypic ratio). Phenotypes: 3 Tall : 1 Dwarf (3:1 phenotypic ratio).",
    underlyingConcept: "Distinguishing Mendelian genotypic (1:2:1) and phenotypic (3:1) ratios",
    misconceptionTag: "phenotypic_vs_genotypic_ratio_swap",
    linkedUnitId: "unit-bio-genetics-inheritance-biotech"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q3",
    subject: "biology",
    topicId: "bio-cell-respiration-photosynthesis",
    topic: "Cell Organelles, Osmosis, Photosynthesis & Respiration",
    subtopic: "Osmosis, Plasmolysis & Turgidity",
    difficulty: "foundational",
    stem: "When a living plant epidermal strip is immersed in a concentrated sucrose (hypertonic) solution for 20 minutes, what change is observed under a microscope?",
    options: {
      A: "The cell bursts due to inward osmosis.",
      B: "The cytoplasm shrinks away from the cell wall (plasmolysis).",
      C: "The vacuole swells and becomes turgid.",
      D: "Active transport pumps sucrose out of the nucleus."
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Rigid cellulose cell walls prevent plant cells from bursting even in hypotonic water.",
      B: "Correct: Water moves out of the vacuole down the water-potential gradient by osmosis, causing plasmolysis.",
      C: "Turgidity occurs in pure water / hypotonic solutions, not concentrated sucrose.",
      D: "Plasmolysis is a passive osmotic water loss from the cell sap."
    },
    workedSolution: [
      "Concentrated sucrose has a lower water potential (hypertonic) than cell sap.",
      "Water diffuses out across the selectively permeable membrane by osmosis.",
      "The protoplast shrinks away from the rigid cellulose cell wall — plasmolysis."
    ],
    underlyingConcept: "Osmotic water loss and plasmolysis in hypertonic solutions",
    misconceptionTag: "turgid_vs_plasmolysed_swap",
    linkedUnitId: "unit-bio-cell-genetics"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q4",
    subject: "biology",
    topicId: "bio-cell-respiration-photosynthesis",
    topic: "Cell Organelles, Osmosis, Photosynthesis & Respiration",
    subtopic: "Aerobic vs Anaerobic Cellular Respiration",
    difficulty: "standard",
    stem: "Which end-product accumulates in human skeletal muscle cells during vigorous sprinting when oxygen supply is insufficient?",
    options: {
      A: "Ethanol and carbon dioxide",
      B: "Lactic acid only",
      C: "Carbon dioxide and water",
      D: "Pyruvate and oxygen"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Ethanol + CO₂ is alcoholic fermentation in yeast/plant roots, NOT mammalian muscle.",
      B: "Correct: Anaerobic respiration in mammalian muscle converts glucose into lactic acid (creating oxygen debt) without releasing CO₂.",
      C: "CO₂ + H₂O are end-products of complete aerobic respiration.",
      D: "Oxygen is consumed, not produced, in respiration."
    },
    workedSolution: [
      "During oxygen deficit in mammalian muscle, pyruvate is reduced to lactic acid.",
      "No carbon dioxide or ethanol is produced in mammalian anaerobic respiration."
    ],
    underlyingConcept: "Mammalian muscle lactic-acid fermentation vs yeast alcoholic fermentation",
    misconceptionTag: "muscle_produces_co2_or_ethanol",
    linkedUnitId: "unit-bio-cell-genetics"
  }),
  makeApprovedTheory({
    questionId: "waec-bio-t2",
    subject: "biology",
    topicId: "bio-cell-respiration-photosynthesis",
    topic: "Cell Organelles, Osmosis, Photosynthesis & Respiration",
    subtopic: "Light-Dependent vs Dark (Calvin) Reactions",
    difficulty: "standard",
    stem: "State the site inside the chloroplast and the main products of: (a) the light-dependent stage, and (b) the light-independent (dark) stage of photosynthesis.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Light stage occurs in thylakoids/grana; produces ATP, NADPH, and oxygen (from photolysis)",
        marks: 3,
        expectedKeywords: ["thylakoid", "grana", "ATP", "NADPH", "oxygen"]
      },
      {
        step: 2,
        criterion: "Dark stage (Calvin cycle) occurs in stroma; reduces CO₂ into glucose/carbohydrates",
        marks: 3,
        expectedKeywords: ["stroma", "glucose", "carbohydrate", "CO2"]
      }
    ],
    workedSolution: [
      "(a) Light-dependent stage occurs on thylakoid membranes (grana), splitting water to release O₂ while generating ATP and NADPH.",
      "(b) Light-independent stage occurs in the stroma, using ATP and NADPH to fix CO₂ into glucose."
    ],
    modelAnswerText: "(a) Light stage occurs in thylakoids/grana and yields ATP, NADPH, and O₂. (b) Dark stage occurs in the stroma and fixes CO₂ into glucose/carbohydrates.",
    underlyingConcept: "Chloroplast compartmentalisation of light and Calvin-cycle reactions",
    misconceptionTag: "stroma_vs_grana_swap",
    linkedUnitId: "unit-bio-cell-genetics"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q5",
    subject: "biology",
    topicId: "bio-transport-homeostasis",
    topic: "Transport Systems, Excretion & Homeostasis",
    subtopic: "Mammalian Heart & Double Circulation",
    difficulty: "standard",
    stem: "Which mammalian blood vessel carries DEOXYGENATED blood away from the heart toward the lungs?",
    options: {
      A: "Pulmonary vein",
      B: "Pulmonary artery",
      C: "Aorta",
      D: "Vena cava"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "The pulmonary vein returns oxygenated blood from the lungs to the left atrium.",
      B: "Correct: Arteries carry blood away from the heart; the pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.",
      C: "The aorta carries oxygenated blood from the left ventricle to the body.",
      D: "The vena cava brings deoxygenated blood back into the right atrium."
    },
    workedSolution: [
      "Arteries always leave the heart; veins return to the heart.",
      "The pulmonary artery leaves the right ventricle carrying deoxygenated blood to the lungs."
    ],
    underlyingConcept: "Pulmonary exceptions to oxygenated/deoxygenated vessel heuristics",
    misconceptionTag: "all_arteries_oxygenated_myth",
    linkedUnitId: "unit-bio-genetics-inheritance-biotech"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q6",
    subject: "biology",
    topicId: "bio-transport-homeostasis",
    topic: "Transport Systems, Excretion & Homeostasis",
    subtopic: "Nephron Ultrafiltration & ADH Osmoregulation",
    difficulty: "challenging",
    stem: "After strenuous exercise and dehydration, how does antidiuretic hormone (ADH) restore blood water potential?",
    options: {
      A: "ADH secretion falls, making the collecting duct impermeable so large volumes of dilute urine pass.",
      B: "ADH secretion rises, making the distal tubule and collecting duct MORE permeable to water reabsorption.",
      C: "ADH blocks glomerular ultrafiltration completely.",
      D: "ADH converts urea into glucose in Bowman's capsule."
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Low ADH occurs after drinking excess water, not during dehydration.",
      B: "Correct: Dehydration stimulates pituitary ADH release, increasing collecting-duct permeability so more water is reabsorbed, producing small concentrated urine.",
      C: "Ultrafiltration continues; regulation occurs during reabsorption in the collecting duct.",
      D: "ADH acts on membrane aquaporin permeability, not urea metabolism."
    },
    workedSolution: [
      "Low blood water potential is detected by osmoreceptors in the hypothalamus.",
      "Pituitary gland secretes more ADH.",
      "ADH makes the collecting duct more permeable to water, increasing reabsorption and conserving water."
    ],
    underlyingConcept: "Negative feedback osmoregulation via ADH on the nephron collecting duct",
    misconceptionTag: "adh_dilute_vs_concentrated_reversal",
    linkedUnitId: "unit-bio-genetics-inheritance-biotech"
  }),
  makeApprovedTheory({
    questionId: "waec-bio-t3",
    subject: "biology",
    topicId: "bio-transport-homeostasis",
    topic: "Transport Systems, Excretion & Homeostasis",
    subtopic: "Xylem Transpiration vs Phloem Translocation",
    difficulty: "standard",
    stem: "State THREE structural or functional differences between xylem vessels and phloem sieve tubes in flowering plants.",
    maxMarks: 6,
    markingScheme: [
      {
        step: 1,
        criterion: "Substance & direction: Xylem transports water/mineral salts unidirectionally upward; Phloem translocates sucrose/amino acids bidirectionally",
        marks: 2,
        expectedKeywords: ["water", "sucrose", "upward", "bidirectional", "translocation"]
      },
      {
        step: 2,
        criterion: "Cell state: Mature xylem vessels are dead hollow lignified tubes; Phloem sieve tubes are living cells with companion cells",
        marks: 2,
        expectedKeywords: ["dead", "living", "lignin", "companion"]
      },
      {
        step: 3,
        criterion: "Cross-walls: Xylem lacks end walls (continuous lumen); Phloem has perforated sieve plates",
        marks: 2,
        expectedKeywords: ["sieve plate", "end wall", "hollow"]
      }
    ],
    workedSolution: [
      "1. Transport: Xylem moves water & mineral ions upward only; Phloem moves sugars/amino acids upward and downward.",
      "2. Cells: Xylem elements are dead with lignified walls; Phloem sieve elements are living and supported by companion cells.",
      "3. Cross-walls: Xylem has no end walls; Phloem has perforated sieve plates."
    ],
    modelAnswerText: "1. Xylem conducts water and minerals upward; phloem translocates manufactured food bidirectionally. 2. Xylem vessels are dead and lignified; phloem sieve tubes are living with companion cells. 3. Xylem lacks cross-walls while phloem contains sieve plates.",
    underlyingConcept: "Vascular transport differentiation between xylem and phloem",
    misconceptionTag: "xylem_phloem_direction_confusion",
    linkedUnitId: "unit-bio-genetics-inheritance-biotech"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q7",
    subject: "biology",
    topicId: "bio-ecology-nutrient-cycles",
    topic: "Ecology, Food Webs, Nitrogen Cycle & Conservation",
    subtopic: "Nitrogen Fixation, Nitrification & Denitrification",
    difficulty: "standard",
    stem: "Which pair of soil bacteria oxidises ammonium ions (NH₄⁺) via nitrite (NO₂⁻) into plant-usable nitrate ions (NO₃⁻)?",
    options: {
      A: "Rhizobium and Azotobacter",
      B: "Nitrosomonas and Nitrobacter",
      C: "Pseudomonas and Thiobacillus",
      D: "Clostridium and Nostoc"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Rhizobium and Azotobacter are nitrogen-fixing bacteria (N₂ → NH₃/NH₄⁺), not nitrifiers.",
      B: "Correct: Nitrosomonas oxidises NH₄⁺ → NO₂⁻, and Nitrobacter oxidises NO₂⁻ → NO₃⁻ (nitrification).",
      C: "Pseudomonas performs denitrification (NO₃⁻ → N₂ gas), reducing soil fertility.",
      D: "Clostridium fixes atmospheric nitrogen anaerobically."
    },
    workedSolution: [
      "Nitrification is a two-step aerobic oxidation:",
      "Step 1: Nitrosomonas converts NH₄⁺ → NO₂⁻.",
      "Step 2: Nitrobacter converts NO₂⁻ → NO₃⁻."
    ],
    underlyingConcept: "Distinguishing nitrogen-fixing, nitrifying, and denitrifying bacteria",
    misconceptionTag: "nitrogen_fixation_vs_nitrification",
    linkedUnitId: "unit-bio-cell-genetics"
  }),
  makeApprovedMcq({
    questionId: "waec-bio-q8",
    subject: "biology",
    topicId: "bio-ecology-nutrient-cycles",
    topic: "Ecology, Food Webs, Nitrogen Cycle & Conservation",
    subtopic: "Energy Flow & 10% Trophic Pyramid Rule",
    difficulty: "standard",
    stem: "If producers in a grassland ecosystem trap 20,000 kJ of energy, approximately how much energy reaches tertiary consumers assuming 10% trophic transfer efficiency at each step?",
    options: {
      A: "2,000 kJ",
      B: "200 kJ",
      C: "20 kJ",
      D: "2 kJ"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "2,000 kJ is the primary consumer (herbivore) level.",
      B: "200 kJ is the secondary consumer level.",
      C: "Correct: Producers (20,000) → Primary (2,000) → Secondary (200) → Tertiary consumers (20 kJ).",
      D: "2 kJ would be a 4th-level quaternary consumer."
    },
    workedSolution: [
      "Producers = 20,000 kJ.",
      "Primary consumers (10%) = 2,000 kJ.",
      "Secondary consumers (10%) = 200 kJ.",
      "Tertiary consumers (10%) = 20 kJ."
    ],
    underlyingConcept: "10% energy transfer across ecological trophic levels",
    misconceptionTag: "trophic_step_count_off_by_one",
    linkedUnitId: "unit-bio-cell-genetics"
  }),
  makeApprovedTheory({
    questionId: "waec-bio-t4",
    subject: "biology",
    topicId: "bio-ecology-nutrient-cycles",
    topic: "Ecology, Food Webs, Nitrogen Cycle & Conservation",
    subtopic: "Population Sampling (Quadrat & Capture-Recapture)",
    difficulty: "standard",
    stem: "In an ecological survey of a pond, 60 frogs were captured, marked harmlessly, and released. Two days later, 50 frogs were caught, of which 10 carried the mark. Calculate the estimated frog population and state TWO assumptions of this method.",
    maxMarks: 5,
    markingScheme: [
      {
        step: 1,
        criterion: "Apply Lincoln Index N = (60 × 50) / 10 = 300 frogs",
        marks: 2,
        expectedKeywords: ["300"]
      },
      {
        step: 2,
        criterion: "State two valid assumptions (no migration, no births/deaths, marks do not fade or affect survival, random mixing)",
        marks: 3,
        expectedKeywords: ["migration", "mark", "random", "death", "birth"]
      }
    ],
    workedSolution: [
      "Population N = (M₁ × M₂) / R = (60 × 50) / 10 = 3,000 / 10 = 300 frogs.",
      "Assumptions: (1) Marked individuals mix randomly back into the population; (2) No immigration, emigration, births, or deaths occur during sampling; (3) Marks are not lost and do not increase predation risk."
    ],
    modelAnswerText: "Estimated population N = (60 × 50) / 10 = 300 frogs. Assumptions: (1) Marked frogs mix randomly before recapture; (2) No migration, births, or deaths occur between samples.",
    underlyingConcept: "Capture-recapture (Lincoln Index) population estimation",
    misconceptionTag: "lincoln_index_formula_inversion",
    linkedUnitId: "unit-bio-cell-genetics"
  })
];

/**
 * Staff-only unpublished fixtures verifying the server publication gate:
 * - Never returned to learners until Teacher/Admin clears rights & approves.
 */
export const WAEC_QA_FIXTURE_QUESTIONS: WaecQuestionRecord[] = [
  {
    questionId: "waec-qa-draft-1",
    subject: "mathematics",
    topicId: "mth-quadratics-inequalities",
    topic: "Quadratic Equations, Discriminants & Inequalities",
    subtopic: "Factorisation & Completing the Square",
    questionFormat: "objective_mcq",
    classification: "independent_waec_style",
    source: EDITORIAL_SOURCE,
    examYear: null,
    paper: "Paper 1 (Objective)",
    permissionStatus: "verified",
    attribution: EDITORIAL_ATTRIBUTION,
    reviewStatus: "draft",
    active: false,
    difficulty: "standard",
    stem: "[DRAFT QA ITEM] Find the vertex of the quadratic curve y = (x - 3)² + 5.",
    options: {
      A: "(-3, 5)",
      B: "(3, 5)",
      C: "(3, -5)",
      D: "(5, 3)"
    },
    correctOption: "B",
    distractorFeedback: {
      A: "Watch the sign inside (x - h)².",
      B: "Correct: Vertex is (3, 5).",
      C: "k = +5, not -5.",
      D: "Do not swap x and y coordinates."
    },
    workedSolution: ["Completed square y = (x - h)² + k has vertex (h, k) = (3, 5)."],
    underlyingConcept: "Vertex form of quadratic parabolas",
    misconceptionTag: "vertex_sign_reversal",
    version: 1,
    versionHistory: [],
    createdBy: "editorial-board@moosacademy.edu.ng",
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP
  },
  {
    questionId: "waec-qa-pending-rights-1",
    subject: "physics",
    topicId: "phy-kinematics-projectiles",
    topic: "Kinematics, Newton's Laws & Projectile Motion",
    subtopic: "Uniformly Accelerated Motion (SUVAT)",
    questionFormat: "objective_mcq",
    classification: "licensed_waec_past",
    source: "Licensed Past Archive (Pending Rights Clearance)",
    examYear: 2019,
    paper: "Paper 1 (Objective)",
    permissionStatus: "pending_rights",
    attribution: "Pending rights verification",
    reviewStatus: "draft",
    active: false,
    difficulty: "standard",
    stem: "[RIGHTS HOLD QA ITEM] A body starts from rest and accelerates at 4 m/s² for 5 s. Find its final velocity.",
    options: {
      A: "9 m/s",
      B: "15 m/s",
      C: "20 m/s",
      D: "50 m/s"
    },
    correctOption: "C",
    distractorFeedback: {
      A: "Multiply a × t, do not add.",
      B: "Check 4 × 5 = 20.",
      C: "Correct: v = u + at = 0 + 4(5) = 20 m/s.",
      D: "50 m is the distance covered, not velocity."
    },
    workedSolution: ["v = u + at = 0 + 4 × 5 = 20 m/s."],
    underlyingConcept: "First equation of uniformly accelerated motion",
    misconceptionTag: "velocity_vs_distance_suvat",
    version: 1,
    versionHistory: [],
    createdBy: "editorial-board@moosacademy.edu.ng",
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP
  }
];

export const ALL_INITIAL_WAEC_QUESTIONS: WaecQuestionRecord[] = [
  ...WAEC_PUBLISHED_QUESTIONS,
  ...WAEC_QA_FIXTURE_QUESTIONS
];
