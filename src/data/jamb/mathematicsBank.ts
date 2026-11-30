import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const MATHEMATICS_SEEDS: RawJambSeedItem[] = [
  // Number, Indices & Logarithms (10)
  {
    id: "jamb-mth-001",
    topic: "Number, Indices & Logarithms",
    subtopic: "Number Bases",
    learningObjective: "Convert numbers between binary and decimal bases accurately.",
    question: "Convert 11011₂ to base ten.",
    mathExpression: "11011_2 = ?",
    options: ["25", "27", "29", "31"],
    correctAnswer: "B",
    explanation: "1×2⁴ + 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 16 + 8 + 0 + 2 + 1 = 27.",
    underlyingConcept: "Positional binary expansion using powers of 2.",
    distractorNotes: [
      "25 omits the 2¹ place value (16+8+1).",
      "Correct: 16 + 8 + 2 + 1 = 27.",
      "29 miscalculates 2² instead of 2¹.",
      "31 corresponds to 11111₂."
    ],
    furtherPracticeTip: "List bit weights from right (1, 2, 4, 8, 16) before summing.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-002",
    topic: "Number, Indices & Logarithms",
    subtopic: "Number Bases",
    learningObjective: "Solve equations involving unknown number bases.",
    question: "If 24_x = 18₁₀, find the base x.",
    options: ["6", "7", "8", "9"],
    correctAnswer: "B",
    explanation: "Expanding 24_x gives 2x + 4 = 18, so 2x = 14 and x = 7.",
    underlyingConcept: "Polynomial expansion of base-x numerals.",
    distractorNotes: [
      "2(6)+4 = 16 ≠ 18.",
      "Correct: 2(7)+4 = 18.",
      "2(8)+4 = 20 ≠ 18.",
      "2(9)+4 = 22 ≠ 18."
    ],
    furtherPracticeTip: "Check that every digit in the numeral is strictly less than base x.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-003",
    topic: "Number, Indices & Logarithms",
    subtopic: "Laws of Indices & Logarithms",
    learningObjective: "Evaluate fractional and negative exponents.",
    question: "Simplify (27/8)^(-2/3).",
    mathExpression: "\\left(\\frac{27}{8}\\right)^{-\\frac{2}{3}}",
    options: ["4/9", "9/4", "2/3", "-9/4"],
    correctAnswer: "A",
    explanation: "Invert for the negative exponent: (8/27)^(2/3) = (³√(8/27))² = (2/3)² = 4/9.",
    underlyingConcept: "Negative reciprocal rule and rational root exponents.",
    distractorNotes: [
      "Correct: Reciprocal (8/27) raised to 2/3 equals (2/3)² = 4/9.",
      "9/4 forgets to apply the negative reciprocal.",
      "2/3 omits squaring after taking the cube root.",
      "Negative exponents invert positive bases rather than negating them."
    ],
    furtherPracticeTip: "Apply the negative sign to flip the fraction first, then root, then power.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-004",
    topic: "Number, Indices & Logarithms",
    subtopic: "Laws of Indices & Logarithms",
    learningObjective: "Solve exponential equations by matching prime bases.",
    question: "Find x if 9^(2x - 1) = 27^(x + 1).",
    mathExpression: "9^{2x-1} = 27^{x+1}",
    options: ["2", "4", "5", "7"],
    correctAnswer: "C",
    explanation: "Express both sides in base 3: 3^(4x-2) = 3^(3x+3). Equating exponents gives 4x - 2 = 3x + 3, so x = 5.",
    underlyingConcept: "Equating exponents after base reduction.",
    distractorNotes: [
      "Substituting x=2 gives 3⁶ ≠ 3⁹.",
      "Substituting x=4 gives 3¹⁴ ≠ 3¹⁵.",
      "Correct: 4(5)-2 = 18 and 3(5)+3 = 18.",
      "Substituting x=7 gives 3²⁶ ≠ 3²⁴."
    ],
    furtherPracticeTip: "Convert composite bases (4, 8, 9, 27) to prime bases 2 or 3.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-005",
    topic: "Number, Indices & Logarithms",
    subtopic: "Laws of Indices & Logarithms",
    learningObjective: "Apply logarithmic addition and subtraction laws.",
    question: "Evaluate log₁₀ 25 + log₁₀ 40 - log₁₀ 10.",
    options: ["1", "2", "3", "10"],
    correctAnswer: "B",
    explanation: "Using log(ab/c): log₁₀((25 × 40) / 10) = log₁₀(100) = 2.",
    underlyingConcept: "Product and quotient laws of logarithms.",
    distractorNotes: [
      "log₁₀(10) = 1, whereas the combined argument is 100.",
      "Correct: log₁₀(100) = 2.",
      "3 corresponds to log₁₀(1000).",
      "Confuses log value with the base."
    ],
    furtherPracticeTip: "Combine added logs by multiplication and subtracted logs by division.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-006",
    topic: "Number, Indices & Logarithms",
    subtopic: "Surds",
    learningObjective: "Rationalize binomial radical denominators.",
    question: "Rationalize 6 / (√5 - √2).",
    mathExpression: "\\frac{6}{\\sqrt{5} - \\sqrt{2}}",
    options: ["2(√5 + √2)", "2(√5 - √2)", "6(√5 + √2)", "(√5 + √2)/2"],
    correctAnswer: "A",
    explanation: "Multiply top and bottom by (√5 + √2): 6(√5 + √2) / (5 - 2) = 6(√5 + √2) / 3 = 2(√5 + √2).",
    underlyingConcept: "Difference of squares rationalization using conjugates.",
    distractorNotes: [
      "Correct: Denominator simplifies to 5 - 2 = 3, and 6/3 = 2.",
      "Sign inside conjugate must be plus, not minus.",
      "Forgets to divide by 5 - 2 = 3.",
      "Inverts the simplification factor 6/3."
    ],
    furtherPracticeTip: "Always simplify (a - b) in the denominator after conjugate multiplication.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-007",
    topic: "Number, Indices & Logarithms",
    subtopic: "Surds",
    learningObjective: "Simplify sums of radicals by extracting square factors.",
    question: "Simplify √48 + √27 - √12.",
    options: ["5√3", "7√3", "9√3", "3√3"],
    correctAnswer: "A",
    explanation: "√48 = 4√3, √27 = 3√3, and √12 = 2√3. Therefore 4√3 + 3√3 - 2√3 = 5√3.",
    underlyingConcept: "Extracting perfect square factors from surds.",
    distractorNotes: [
      "Correct: 4√3 + 3√3 - 2√3 = 5√3.",
      "7√3 adds coefficients improperly.",
      "9√3 adds √12 instead of subtracting it.",
      "3√3 miscalculates √48."
    ],
    furtherPracticeTip: "Pull out the largest square factor (4, 9, 16, 25) from each radicand.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-008",
    topic: "Number, Indices & Logarithms",
    subtopic: "Laws of Indices & Logarithms",
    learningObjective: "Solve logarithmic equations using exponential equivalence.",
    question: "Find x if log₂(3x - 2) = 4.",
    options: ["4", "6", "14/3", "18"],
    correctAnswer: "B",
    explanation: "3x - 2 = 2⁴ = 16, so 3x = 18 and x = 6.",
    underlyingConcept: "Definition log_b(M) = k iff M = b^k.",
    distractorNotes: [
      "If x=4, 3(4)-2 = 10 ≠ 16.",
      "Correct: 3(6)-2 = 16 = 2⁴.",
      "14/3 subtracts 2 from 16 instead of adding.",
      "18 forgets to divide by 3."
    ],
    furtherPracticeTip: "Verify the log argument remains positive after solving.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-009",
    topic: "Number, Indices & Logarithms",
    subtopic: "Number Bases",
    learningObjective: "Perform binary subtraction accurately.",
    question: "Subtract 1011₂ from 10101₂.",
    options: ["1010₂", "1100₂", "1001₂", "1110₂"],
    correctAnswer: "A",
    explanation: "10101₂ = 21₁₀ and 1011₂ = 11₁₀. 21 - 11 = 10₁₀ = 1010₂.",
    underlyingConcept: "Binary borrowing subtraction.",
    distractorNotes: [
      "Correct: 21 - 11 = 10 = 1010₂.",
      "1100₂ equals 12.",
      "1001₂ equals 9.",
      "1110₂ equals 14."
    ],
    furtherPracticeTip: "Cross-check binary arithmetic using base-10 conversion.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-01"
  },
  {
    id: "jamb-mth-010",
    topic: "Number, Indices & Logarithms",
    subtopic: "Laws of Indices & Logarithms",
    learningObjective: "Compute percentage measurement error.",
    question: "A rod of true length 25 cm was measured as 24.5 cm. Calculate the percentage error.",
    options: ["1.5%", "2.0%", "2.04%", "5.0%"],
    correctAnswer: "B",
    explanation: "Error = |24.5 - 25| = 0.5 cm. Percentage error = (0.5 / 25) × 100% = 2.0%.",
    underlyingConcept: "Percentage error divides absolute error by true value.",
    distractorNotes: [
      "Miscalculates 0.5/25.",
      "Correct: (0.5 / 25) × 100% = 2.0%.",
      "2.04% divides wrongly by measured value 24.5.",
      "5.0% misplaces the decimal."
    ],
    furtherPracticeTip: "Always divide error by the TRUE value, never the measured value.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-01"
  },

  // Algebra, Quadratics & Sequences (12)
  {
    id: "jamb-mth-011",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Linear & Quadratic Equations",
    learningObjective: "Find sum and product of quadratic roots via coefficients.",
    question: "If α and β are roots of 2x² - 7x + 3 = 0, find α + β and αβ.",
    options: ["7/2 and 3/2", "-7/2 and 3/2", "7 and 3", "-7/2 and -3/2"],
    correctAnswer: "A",
    explanation: "For ax² + bx + c = 0, α + β = -b/a = 7/2 and αβ = c/a = 3/2.",
    underlyingConcept: "Vieta's root formulas.",
    distractorNotes: [
      "Correct: -(-7)/2 = 7/2 and 3/2.",
      "Forgets negative sign in -b/a.",
      "Forgets to divide by leading coefficient 2.",
      "Sign errors on both ratios."
    ],
    furtherPracticeTip: "Always divide -b and c by leading coefficient a.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-012",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Linear & Quadratic Equations",
    learningObjective: "Use zero discriminant for repeated roots.",
    question: "For what positive value of k does x² - kx + 9 = 0 have equal roots?",
    options: ["3", "6", "9", "12"],
    correctAnswer: "B",
    explanation: "Equal roots satisfy b² - 4ac = 0: (-k)² - 4(1)(9) = 0 gives k² = 36, so positive k = 6.",
    underlyingConcept: "Discriminant Δ = b² - 4ac = 0.",
    distractorNotes: [
      "3 takes √9 without multiplying by 4.",
      "Correct: k² = 36 yields positive k = 6.",
      "9 forgets to take the square root.",
      "12 doubles 6 unnecessarily."
    ],
    furtherPracticeTip: "Set b² - 4ac = 0 whenever a question mentions equal or coincident roots.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-013",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "AP & GP",
    learningObjective: "Determine first term and common difference of an AP.",
    question: "The 3rd term of an AP is 11 and the 7th term is 23. Find the common difference d and first term a.",
    options: ["d = 3, a = 5", "d = 4, a = 3", "d = 3, a = 2", "d = 2, a = 7"],
    correctAnswer: "A",
    explanation: "4d = 23 - 11 = 12 gives d = 3. Then a + 2(3) = 11 gives a = 5.",
    underlyingConcept: "Arithmetic progression linear difference T_n = a + (n - 1)d.",
    distractorNotes: [
      "Correct: T₃ = 5 + 6 = 11 and T₇ = 5 + 18 = 23.",
      "With d=4, a=3, T₇ = 27 ≠ 23.",
      "With d=3, a=2, T₃ = 8 ≠ 11.",
      "With d=2, a=7, T₇ = 19 ≠ 23."
    ],
    furtherPracticeTip: "Compute d quickly using (T_q - T_p) / (q - p).",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-014",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "AP & GP",
    learningObjective: "Evaluate sum to infinity of a convergent GP.",
    question: "Find the sum to infinity of the GP 12, 4, 4/3, ...",
    mathExpression: "S_\\infty = \\frac{a}{1 - r}",
    options: ["16", "18", "24", "36"],
    correctAnswer: "B",
    explanation: "a = 12 and r = 4/12 = 1/3. S_∞ = 12 / (1 - 1/3) = 12 / (2/3) = 18.",
    underlyingConcept: "Convergent infinite geometric series.",
    distractorNotes: [
      "16 uses r = 1/4.",
      "Correct: 12 / (2/3) = 18.",
      "24 uses r = 1/2.",
      "36 divides by r instead of (1 - r)."
    ],
    furtherPracticeTip: "Confirm |r| < 1 before applying a / (1 - r).",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-015",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Matrices & Determinants",
    learningObjective: "Solve for parameter making a 2x2 matrix singular.",
    question: "Find p if the 2×2 matrix [[p, 3], [4, 6]] is singular.",
    options: ["1", "2", "3", "4"],
    correctAnswer: "B",
    explanation: "A singular matrix has determinant 0: 6p - (3)(4) = 0, so 6p = 12 and p = 2.",
    underlyingConcept: "Singular matrix condition ad - bc = 0.",
    distractorNotes: [
      "6(1) - 12 = -6 ≠ 0.",
      "Correct: 6(2) - 12 = 0.",
      "6(3) - 12 = 6 ≠ 0.",
      "6(4) - 12 = 12 ≠ 0."
    ],
    furtherPracticeTip: "Singular = non-invertible = determinant equals zero.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-016",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Matrices & Determinants",
    learningObjective: "Compute a 3x3 matrix determinant.",
    question: "Evaluate the determinant of the 3×3 matrix with rows [1, 0, 2], [3, 4, 1], [0, 2, 5].",
    options: ["18", "30", "32", "8"],
    correctAnswer: "B",
    explanation: "Expand row 1: 1(4×5 - 1×2) - 0 + 2(3×2 - 4×0) = 1(18) + 2(6) = 18 + 12 = 30.",
    underlyingConcept: "3x3 cofactor expansion.",
    distractorNotes: [
      "18 omits the +2(6) term.",
      "Correct: 18 + 12 = 30.",
      "32 miscalculates 4×5 - 2.",
      "8 subtracts 12 instead of adding."
    ],
    furtherPracticeTip: "Expand along the row or column containing the most zeros.",
    difficulty: "hard",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-017",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Linear & Quadratic Equations",
    learningObjective: "Apply the polynomial Remainder Theorem.",
    question: "Find the remainder when f(x) = 2x³ - 3x² + 4x - 5 is divided by (x - 2).",
    options: ["7", "9", "11", "15"],
    correctAnswer: "A",
    explanation: "Remainder = f(2) = 2(8) - 3(4) + 4(2) - 5 = 16 - 12 + 8 - 5 = 7.",
    underlyingConcept: "Polynomial Remainder Theorem.",
    distractorNotes: [
      "Correct: 16 - 12 + 8 - 5 = 7.",
      "9 miscalculates arithmetic.",
      "11 uses +5 wrongly.",
      "15 uses wrong power of 2."
    ],
    furtherPracticeTip: "Set divisor (x - 2) = 0 to substitute x = 2.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-018",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Linear & Quadratic Equations",
    learningObjective: "Solve combined direct and inverse square variation.",
    question: "y varies directly as x and inversely as z². If y = 4 when x = 8 and z = 2, find y when x = 18 and z = 3.",
    options: ["3", "4", "6", "9"],
    correctAnswer: "B",
    explanation: "y = kx/z². First 4 = k(8)/4 = 2k, so k = 2. Then y = 2(18)/3² = 36/9 = 4.",
    underlyingConcept: "Joint and inverse square variation.",
    distractorNotes: [
      "3 miscomputes proportionality.",
      "Correct: k = 2, y = 2(18)/9 = 4.",
      "6 forgets to square z = 3.",
      "9 omits constant k = 2."
    ],
    furtherPracticeTip: "Solve for constant k first before plugging in the second state.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-019",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Linear & Quadratic Equations",
    learningObjective: "Solve quadratic inequalities.",
    question: "Find the range of x satisfying x² - 5x + 6 < 0.",
    options: ["2 < x < 3", "x < 2 or x > 3", "-3 < x < -2", "2 ≤ x ≤ 3"],
    correctAnswer: "A",
    explanation: "(x - 2)(x - 3) < 0 holds strictly between the roots 2 and 3, i.e., 2 < x < 3.",
    underlyingConcept: "Sign interval analysis for factored quadratics.",
    distractorNotes: [
      "Correct: Strictly negative between 2 and 3.",
      "Outer tails give positive product.",
      "Root signs are positive (+2, +3).",
      "Strict '<' excludes endpoints 2 and 3."
    ],
    furtherPracticeTip: "Test x = 2.5 inside the interval to confirm sign.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-020",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "AP & GP",
    learningObjective: "Calculate arithmetic series partial sum.",
    question: "Find the sum of the first 12 terms of the AP 3, 7, 11, 15, ...",
    options: ["260", "288", "300", "312"],
    correctAnswer: "C",
    explanation: "a = 3, d = 4, n = 12. S₁₂ = (12/2)[2(3) + 11(4)] = 6[6 + 44] = 6 × 50 = 300.",
    underlyingConcept: "Arithmetic sum S_n = (n/2)[2a + (n-1)d].",
    distractorNotes: [
      "260 miscomputes 11×4.",
      "288 uses 12(3) instead of 2(3).",
      "Correct: 6 × 50 = 300.",
      "312 uses 12d instead of 11d."
    ],
    furtherPracticeTip: "Check (n - 1) = 11 carefully.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-021",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Linear & Quadratic Equations",
    learningObjective: "Evaluate custom binary operations.",
    question: "A binary operation * on real numbers is defined by a * b = a + b + ab. Evaluate 2 * (-3).",
    options: ["-7", "-5", "-1", "5"],
    correctAnswer: "A",
    explanation: "2 * (-3) = 2 + (-3) + (2)(-3) = -1 - 6 = -7.",
    underlyingConcept: "Direct substitution into binary operation rules.",
    distractorNotes: [
      "Correct: 2 - 3 - 6 = -7.",
      "-5 miscalculates 2 - 3.",
      "-1 omits the ab term.",
      "5 flips negative signs."
    ],
    furtherPracticeTip: "Enclose negative inputs in brackets before multiplying.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-02"
  },
  {
    id: "jamb-mth-022",
    topic: "Algebra, Quadratics & Sequences",
    subtopic: "Matrices & Determinants",
    learningObjective: "Multiply 2x2 matrices.",
    question: "Given A = [[2, 1], [0, 3]] and B = [[1, 4], [2, -1]], find the row-1, column-2 entry of AB.",
    options: ["5", "7", "8", "-3"],
    correctAnswer: "B",
    explanation: "Row 1 of A [2, 1] dotted with Column 2 of B [4, -1] = (2)(4) + (1)(-1) = 8 - 1 = 7.",
    underlyingConcept: "Row-by-column dot product in matrix multiplication.",
    distractorNotes: [
      "5 miscomputes signs.",
      "Correct: 8 - 1 = 7.",
      "8 drops (1)(-1).",
      "-3 uses row 2 of A instead of row 1."
    ],
    furtherPracticeTip: "Entry (i, j) always takes Row i of left matrix and Column j of right matrix.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-02"
  },

  // Geometry, Mensuration & Trigonometry (11)
  {
    id: "jamb-mth-023",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Circle Theorems",
    learningObjective: "Apply cyclic quadrilateral opposite angle theorem.",
    question: "In a cyclic quadrilateral PQRS, angle P = 78°. Find the opposite interior angle R.",
    options: ["78°", "102°", "156°", "112°"],
    correctAnswer: "B",
    explanation: "Opposite angles of a cyclic quadrilateral sum to 180°, so R = 180° - 78° = 102°.",
    underlyingConcept: "Supplementary opposite angles in cyclic quadrilaterals.",
    distractorNotes: [
      "Opposite angles are supplementary, not necessarily equal.",
      "Correct: 180° - 78° = 102°.",
      "156° doubles 78° (central-angle confusion).",
      "112° is an arithmetic error."
    ],
    furtherPracticeTip: "Draw the circle and distinguish central angles from opposite cyclic angles.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-024",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Coordinate Geometry",
    learningObjective: "Find gradient of a perpendicular line.",
    question: "Find the gradient of a line perpendicular to 3x - 2y + 8 = 0.",
    options: ["3/2", "-3/2", "-2/3", "2/3"],
    correctAnswer: "C",
    explanation: "Rewrite as y = (3/2)x + 4, so m₁ = 3/2. A perpendicular line has gradient m₂ = -1/m₁ = -2/3.",
    underlyingConcept: "Perpendicular gradients satisfy m₁m₂ = -1.",
    distractorNotes: [
      "3/2 is the slope of a parallel line.",
      "-3/2 negates without inverting.",
      "Correct: Negative reciprocal of 3/2 is -2/3.",
      "2/3 inverts without negating."
    ],
    furtherPracticeTip: "Convert ax + by + c = 0 into y = mx + k before finding -1/m.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-025",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Trigonometric Identities",
    learningObjective: "Compute exact trigonometric sums from a Pythagorean triple.",
    question: "If sin θ = 5/13 and θ is acute, calculate cos θ + tan θ.",
    mathExpression: "\\sin\\theta = \\frac{5}{13},\\quad 0^\\circ < \\theta < 90^\\circ",
    options: ["17/13", "181/156", "209/156", "149/156"],
    correctAnswer: "C",
    explanation: "Using the 5-12-13 right triangle, cos θ = 12/13 and tan θ = 5/12. Sum = 12/13 + 5/12 = (144 + 65)/156 = 209/156.",
    underlyingConcept: "Pythagorean triple 5-12-13 and fraction addition.",
    distractorNotes: [
      "17/13 computes 12/13 + 5/13 wrongly using 13 as denominator for tan θ.",
      "181/156 adds 144 + 37 mistakenly.",
      "Correct: (12×12 + 5×13) / 156 = 209/156.",
      "149/156 adds 144 + 5 without scaling 5 by 13."
    ],
    furtherPracticeTip: "Memorize common triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-026",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Circle Theorems",
    learningObjective: "Calculate volume of a right circular cone.",
    question: "Calculate the volume of a cone of base radius 7 cm and perpendicular height 12 cm. (Take π = 22/7)",
    mathExpression: "V = \\frac{1}{3}\\pi r^2 h",
    options: ["308 cm³", "616 cm³", "1848 cm³", "264 cm³"],
    correctAnswer: "B",
    explanation: "V = (1/3) × (22/7) × 7 × 7 × 12 = 22 × 7 × 4 = 616 cm³.",
    underlyingConcept: "Cone volume is one-third of its circumscribing cylinder.",
    distractorNotes: [
      "308 omits a factor of 2.",
      "Correct: (1/3)(22/7)(49)(12) = 616 cm³.",
      "1848 is the cylinder volume πr²h (forgets the 1/3 factor).",
      "264 uses πr h instead of (1/3)πr²h."
    ],
    furtherPracticeTip: "Cancel 7 with r and 3 with h before multiplying.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-027",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Circle Theorems",
    learningObjective: "Calculate arc length and sector perimeter.",
    question: "A sector of a circle of radius 14 cm subtends an angle of 90° at the centre. Find the length of its arc. (π = 22/7)",
    options: ["11 cm", "22 cm", "44 cm", "154 cm"],
    correctAnswer: "B",
    explanation: "Arc length = (θ/360) × 2πr = (90/360) × 2 × (22/7) × 14 = (1/4) × 88 = 22 cm.",
    underlyingConcept: "Proportional fraction of circumference.",
    distractorNotes: [
      "11 cm is for radius 7 cm.",
      "Correct: (1/4) × 88 = 22 cm.",
      "44 cm is a semicircle (180°).",
      "154 cm² is the area of the sector, not arc length."
    ],
    furtherPracticeTip: "Distinguish arc length (uses 2πr) from sector area (uses πr²).",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-028",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Coordinate Geometry",
    learningObjective: "Find distance between two Cartesian points.",
    question: "Calculate the distance between points P(-2, 3) and Q(4, -5).",
    options: ["8", "10", "12", "14"],
    correctAnswer: "B",
    explanation: "d = √[(4 - (-2))² + (-5 - 3)²] = √[6² + (-8)²] = √[36 + 64] = √100 = 10.",
    underlyingConcept: "Euclidean distance formula in 2D coordinates.",
    distractorNotes: [
      "8 is |y₂ - y₁| alone.",
      "Correct: 6-8-10 right triangle gives distance 10.",
      "12 is 2 × 6.",
      "14 adds |Δx| + |Δy| instead of using Pythagoras."
    ],
    furtherPracticeTip: "Notice |Δx| = 6 and |Δy| = 8 form a scaled 3-4-5 triangle.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-029",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Trigonometric Identities",
    learningObjective: "Solve angle of elevation problems with special angles.",
    question: "From a point 30 m from the base of a vertical mast, the angle of elevation of its top is 60°. Find the height of the mast.",
    options: ["15 m", "10√3 m", "30√3 m", "60 m"],
    correctAnswer: "C",
    explanation: "tan 60° = height / 30, so height = 30 × √3 = 30√3 m.",
    underlyingConcept: "Right-triangle tangent ratio and special angle tan 60° = √3.",
    distractorNotes: [
      "15 m uses cos 60° = 1/2.",
      "10√3 m equals 30/√3 (which corresponds to 30° elevation).",
      "Correct: 30 tan 60° = 30√3 m.",
      "60 m uses 30 / cos 60° (slant distance)."
    ],
    furtherPracticeTip: "Memorize sin/cos/tan for 30°, 45°, and 60°.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-030",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Circle Theorems",
    learningObjective: "Compute interior angles of regular polygons.",
    question: "Each interior angle of a regular polygon is 150°. How many sides does the polygon have?",
    options: ["10", "12", "14", "15"],
    correctAnswer: "B",
    explanation: "Each exterior angle = 180° - 150° = 30°. Number of sides n = 360° / 30° = 12.",
    underlyingConcept: "Sum of exterior angles of any convex polygon equals 360°.",
    distractorNotes: [
      "10 sides give exterior angle 36° (interior 144°).",
      "Correct: 360° / 30° = 12 sides.",
      "14 does not divide 360° evenly.",
      "15 sides give exterior angle 24° (interior 156°)."
    ],
    furtherPracticeTip: "Using exterior angle (180° - interior) and dividing into 360° is fastest.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-031",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Coordinate Geometry",
    learningObjective: "Determine midpoint and line equation.",
    question: "Find the midpoint of the segment joining A(3, -7) and B(9, 11).",
    options: ["(6, 2)", "(6, 9)", "(3, 9)", "(12, 4)"],
    correctAnswer: "A",
    explanation: "Midpoint = ((3 + 9)/2, (-7 + 11)/2) = (12/2, 4/2) = (6, 2).",
    underlyingConcept: "Arithmetic average of x and y coordinates.",
    distractorNotes: [
      "Correct: (6, 2).",
      "9 averages (-7 - 11)/-2 wrongly.",
      "(3, 9) computes half of (B - A).",
      "(12, 4) forgets to divide by 2."
    ],
    furtherPracticeTip: "Add coordinates first, then divide each sum by 2.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-032",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Trigonometric Identities",
    learningObjective: "Apply the Cosine Rule to find an unknown triangle side.",
    question: "In triangle ABC, b = 5 cm, c = 8 cm, and angle A = 60°. Find side a.",
    mathExpression: "a^2 = b^2 + c^2 - 2bc\\cos A",
    options: ["6 cm", "7 cm", "√89 cm", "9 cm"],
    correctAnswer: "B",
    explanation: "a² = 5² + 8² - 2(5)(8)cos 60° = 25 + 64 - 80(1/2) = 89 - 40 = 49, so a = 7 cm.",
    underlyingConcept: "Law of Cosines with cos 60° = 1/2.",
    distractorNotes: [
      "6 cm is an underestimate.",
      "Correct: √49 = 7 cm.",
      "√89 forgets the -2bc cos A term (uses 90° instead of 60°).",
      "9 cm miscomputes sign as +40? Still √129 ≠ 9."
    ],
    furtherPracticeTip: "Remember cos 60° = 1/2 cleanly cancels the factor of 2 in 2bc.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-03"
  },
  {
    id: "jamb-mth-033",
    topic: "Geometry, Mensuration & Trigonometry",
    subtopic: "Circle Theorems",
    learningObjective: "Apply alternate segment theorem.",
    question: "A tangent PT touches a circle at T, and chord TQ makes an angle of 54° with the tangent PT. Find the angle subtended by chord TQ in the alternate segment.",
    options: ["36°", "54°", "108°", "126°"],
    correctAnswer: "B",
    explanation: "By the Alternate Segment Theorem, the angle between a tangent and a chord equals the angle subtended by that chord in the alternate segment: 54°.",
    underlyingConcept: "Tangent-chord Alternate Segment Theorem.",
    distractorNotes: [
      "36° is the complement 90° - 54°.",
      "Correct: Equal directly by Alternate Segment Theorem (54°).",
      "108° is the central angle subtended by TQ.",
      "126° is the supplement 180° - 54°."
    ],
    furtherPracticeTip: "Angle between tangent and chord = inscribed angle on opposite side of chord.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-03"
  },

  // Calculus, Probability & Statistics (11)
  {
    id: "jamb-mth-034",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Differentiation & Maxima",
    learningObjective: "Differentiate polynomial terms using the power rule.",
    question: "Find dy/dx if y = 3x⁴ - 5x² + 7x - 9.",
    options: ["12x³ - 10x + 7", "12x³ - 5x + 7", "3x³ - 10x + 7", "12x⁴ - 10x² + 7"],
    correctAnswer: "A",
    explanation: "Applying d/dx(x^n) = nx^(n-1): dy/dx = 12x³ - 10x + 7 (constant -9 differentiates to 0).",
    underlyingConcept: "Power rule of differentiation.",
    distractorNotes: [
      "Correct: 4(3)x³ - 2(5)x + 7 = 12x³ - 10x + 7.",
      "Forgets to multiply 5 by exponent 2.",
      "Forgets to multiply 3 by exponent 4.",
      "Fails to reduce powers by 1."
    ],
    furtherPracticeTip: "Always multiply by old power, then subtract 1 from the exponent.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-035",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Differentiation & Maxima",
    learningObjective: "Locate stationary points by setting dy/dx = 0.",
    question: "Find the x-coordinate of the minimum point on the curve y = x² - 6x + 11.",
    options: ["-3", "2", "3", "6"],
    correctAnswer: "C",
    explanation: "dy/dx = 2x - 6 = 0 gives x = 3. Since d²y/dx² = 2 > 0, x = 3 is a minimum.",
    underlyingConcept: "First-derivative stationary point condition.",
    distractorNotes: [
      "-3 flips the sign when solving 2x - 6 = 0.",
      "2 substitutes y-intercept or misdivides.",
      "Correct: 2x - 6 = 0 yields x = 3.",
      "6 forgets to divide by 2."
    ],
    furtherPracticeTip: "Check the second derivative d²y/dx² > 0 for minimum, < 0 for maximum.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-036",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Integration",
    learningObjective: "Evaluate definite integrals of polynomials.",
    question: "Evaluate ∫₁³ (3x² + 2) dx.",
    mathExpression: "\\int_{1}^{3} (3x^2 + 2)\\,dx",
    options: ["26", "28", "30", "32"],
    correctAnswer: "C",
    explanation: "Antiderivative is x³ + 2x. Evaluate at 3: 27 + 6 = 33. Evaluate at 1: 1 + 2 = 3. Difference = 33 - 3 = 30.",
    underlyingConcept: "Fundamental Theorem of Calculus.",
    distractorNotes: [
      "26 subtracts wrongly at lower limit.",
      "28 uses 2(1) wrongly or miscalculates 27 + 6.",
      "Correct: (27 + 6) - (1 + 2) = 33 - 3 = 30.",
      "32 subtracts only 1 instead of 1 + 2."
    ],
    furtherPracticeTip: "Substitute upper limit completely in parentheses, then subtract lower limit.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-037",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Mean, Variance & Probability",
    learningObjective: "Calculate weighted / arithmetic mean of ungrouped data.",
    question: "The mean of five numbers 6, 8, x, 12, and 14 is 10. Find x.",
    options: ["8", "9", "10", "11"],
    correctAnswer: "C",
    explanation: "Sum = 5 × 10 = 50. Known sum = 6 + 8 + 12 + 14 = 40. Thus x = 50 - 40 = 10.",
    underlyingConcept: "Sum = Mean × Count.",
    distractorNotes: [
      "8 gives total 48 (mean 9.6).",
      "9 gives total 49 (mean 9.8).",
      "Correct: 40 + 10 = 50, 50/5 = 10.",
      "11 gives total 51."
    ],
    furtherPracticeTip: "Multiply mean by item count first to get the target total.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-038",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Mean, Variance & Probability",
    learningObjective: "Compute single-draw probability from an urn.",
    question: "A bag contains 4 red, 5 blue, and 3 green balls. If one ball is drawn at random, find the probability that it is NOT blue.",
    options: ["5/12", "7/12", "1/3", "3/4"],
    correctAnswer: "B",
    explanation: "Total balls = 4 + 5 + 3 = 12. Non-blue balls = 4 + 3 = 7. Probability = 7/12.",
    underlyingConcept: "Complementary probability P(not E) = 1 - P(E).",
    distractorNotes: [
      "5/12 is the probability that the ball IS blue.",
      "Correct: 1 - 5/12 = 7/12.",
      "1/3 corresponds to 4/12 (red only).",
      "3/4 corresponds to 9/12."
    ],
    furtherPracticeTip: "Use 1 - P(blue) when 'NOT' appears in probability questions.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-039",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Mean, Variance & Probability",
    learningObjective: "Compute standard deviation of a simple dataset.",
    question: "Find the variance of the data set: 2, 4, 6, 8, 10.",
    options: ["4", "6", "8", "10"],
    correctAnswer: "C",
    explanation: "Mean = 6. Deviations from 6 are -4, -2, 0, 2, 4. Squared deviations sum to 16 + 4 + 0 + 4 + 16 = 40. Variance = 40 / 5 = 8.",
    underlyingConcept: "Population variance σ² = Σ(x - μ)² / N.",
    distractorNotes: [
      "4 is half of 8.",
      "6 is the mean, not the variance.",
      "Correct: (16 + 4 + 0 + 4 + 16)/5 = 40/5 = 8.",
      "10 is the maximum value."
    ],
    furtherPracticeTip: "Compute mean first, square each (x - mean), sum, then divide by N.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-040",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Differentiation & Maxima",
    learningObjective: "Differentiate trigonometric functions.",
    question: "Find dy/dx if y = sin(3x) + cos(2x).",
    options: [
      "3cos(3x) - 2sin(2x)",
      "3cos(3x) + 2sin(2x)",
      "-3cos(3x) - 2sin(2x)",
      "cos(3x) - sin(2x)"
    ],
    correctAnswer: "A",
    explanation: "By the chain rule, d/dx[sin(3x)] = 3cos(3x) and d/dx[cos(2x)] = -2sin(2x).",
    underlyingConcept: "Derivatives of sine and cosine with linear inner arguments.",
    distractorNotes: [
      "Correct: Chain rule brings out factors 3 and 2, and d/dx(cos) = -sin.",
      "Sign error: derivative of cos u is -sin u, not +sin u.",
      "Sign error on d/dx(sin 3x).",
      "Omits the chain-rule inner derivatives 3 and 2."
    ],
    furtherPracticeTip: "Remember: d/dx(sin kx) = k cos kx; d/dx(cos kx) = -k sin kx.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-041",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Mean, Variance & Probability",
    learningObjective: "Count arrangements using permutations and combinations.",
    question: "In how many ways can a committee of 3 students be chosen from 6 candidates?",
    options: ["18", "20", "120", "216"],
    correctAnswer: "B",
    explanation: "Order does not matter, so use combinations: ⁶C₃ = (6 × 5 × 4) / (3 × 2 × 1) = 20.",
    underlyingConcept: "Binomial combinations nCr.",
    distractorNotes: [
      "18 multiplies 6 × 3.",
      "Correct: 6C3 = 20.",
      "120 is ⁶P₃ (ordered permutation).",
      "216 is 6³ (with replacement)."
    ],
    furtherPracticeTip: "Use nCr for committees/selections (order irrelevant) and nPr for ranked positions.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-042",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Mean, Variance & Probability",
    learningObjective: "Find the median of an even-sized ordered dataset.",
    question: "Find the median of: 14, 7, 19, 11, 23, 9.",
    options: ["11", "12.5", "14", "15"],
    correctAnswer: "B",
    explanation: "Sort ascending: 7, 9, 11, 14, 19, 23. Middle two terms are 11 and 14; median = (11 + 14)/2 = 12.5.",
    underlyingConcept: "Median requires sorting first and averaging the two center terms when N is even.",
    distractorNotes: [
      "11 is only the lower middle value.",
      "Correct: (11 + 14)/2 = 12.5.",
      "14 is only the upper middle value.",
      "15 averages unsorted middle values (19 and 11)."
    ],
    furtherPracticeTip: "Never compute median before sorting the numbers in ascending order.",
    difficulty: "easy",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-043",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Integration",
    learningObjective: "Find equation of a curve from its gradient function and a point.",
    question: "A curve has gradient dy/dx = 4x - 1 and passes through (2, 5). Find its equation.",
    options: ["y = 2x² - x - 1", "y = 2x² - x + 1", "y = 4x² - x - 9", "y = 2x² + x - 5"],
    correctAnswer: "A",
    explanation: "Integrate: y = 2x² - x + c. Substitute (2, 5): 5 = 2(4) - 2 + c = 6 + c, so c = -1. Equation: y = 2x² - x - 1.",
    underlyingConcept: "Indefinite integration + boundary condition constant determination.",
    distractorNotes: [
      "Correct: At x=2, 2(4)-2-1 = 5.",
      "At x=2, 2(4)-2+1 = 7 ≠ 5.",
      "Fails to divide 4x by 2 during integration.",
      "Flips sign of -x."
    ],
    furtherPracticeTip: "Plug the given coordinate back into your final equation to confirm.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-04"
  },
  {
    id: "jamb-mth-044",
    topic: "Calculus, Probability & Statistics",
    subtopic: "Mean, Variance & Probability",
    learningObjective: "Solve two-dice sum probability.",
    question: "Two fair six-sided dice are tossed together. Find the probability of obtaining a sum of 9.",
    options: ["1/12", "1/9", "5/36", "1/6"],
    correctAnswer: "B",
    explanation: "Total outcomes = 36. Favourable pairs summing to 9: (3,6), (4,5), (5,4), (6,3) — 4 outcomes. Probability = 4/36 = 1/9.",
    underlyingConcept: "Equally likely sample space (6×6 = 36) for two dice.",
    distractorNotes: [
      "1/12 corresponds to 3/36 (e.g. sum 4 or 10).",
      "Correct: 4/36 = 1/9.",
      "5/36 corresponds to sum 6 or 8.",
      "1/6 corresponds to sum 7 (6/36)."
    ],
    furtherPracticeTip: "List ordered pairs (d1, d2) systematically to avoid missing symmetric pairs.",
    difficulty: "medium",
    syllabusReference: "JAMB-MTH-04"
  }
];

export const JAMB_MATHEMATICS_BANK = buildJambSubjectBank("mathematics", MATHEMATICS_SEEDS);
