import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const CHEMISTRY_SEEDS: RawJambSeedItem[] = [
  // Atomic Structure, Periodicity & Bonding (11)
  {
    id: "jamb-chm-001",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Electron Configuration",
    learningObjective: "Write ground-state electron configurations and identify valence electrons.",
    question: "An element X has atomic number 17. To which group and period of the periodic table does it belong?",
    options: ["Group 7 (VIIA), Period 3", "Group 5 (VA), Period 3", "Group 7 (VIIA), Period 2", "Group 1 (IA), Period 4"],
    correctAnswer: "A",
    explanation: "Z = 17 configures as 2, 8, 7 (1s² 2s² 2p⁶ 3s² 3p⁵). Three shells give Period 3, and 7 valence electrons place it in Group 7 (halogens).",
    underlyingConcept: "Shell count determines period; valence electrons determine main group.",
    distractorNotes: [
      "Correct: Chlorine (Z=17) has 3 shells and 7 outer electrons.",
      "Group 5 corresponds to Z=15 (Phosphorus).",
      "Period 2 ends at Z=10 (Neon).",
      "Period 4 Group 1 corresponds to Z=19 (Potassium)."
    ],
    furtherPracticeTip: "Map electron shells (2, 8, 8...) before reading period and group.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-002",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Periodic Trends",
    learningObjective: "Track electronegativity and atomic radius trends across periods and down groups.",
    question: "Which property INCREASES across a period from left to right (excluding noble gases)?",
    options: ["Atomic radius", "Metallic character", "First ionization energy", "Electropositivity"],
    correctAnswer: "C",
    explanation: "Across a period, effective nuclear charge increases while shielding stays roughly constant, pulling valence electrons tighter and raising first ionization energy.",
    underlyingConcept: "Effective nuclear charge governs periodic trends.",
    distractorNotes: [
      "Atomic radius decreases across a period.",
      "Metallic character decreases from left to right.",
      "Correct: Ionization energy rises across a period.",
      "Electropositivity decreases across a period."
    ],
    furtherPracticeTip: "Link tighter nuclear pull across a period to smaller size and higher IE.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-003",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Ionic, Covalent & Metallic Bonds",
    learningObjective: "Identify coordinate (dative) covalent bonding in polyatomic ions.",
    question: "Which types of bonds exist inside solid ammonium chloride (NH₄Cl)?",
    options: [
      "Ionic only",
      "Covalent and dative covalent only",
      "Ionic, covalent, and dative covalent",
      "Metallic and hydrogen bonds"
    ],
    correctAnswer: "C",
    explanation: "NH₄⁺ bonds ionically to Cl⁻; inside NH₄⁺, three N-H bonds are ordinary covalent while the fourth N→H⁺ bond is dative (coordinate) covalent.",
    underlyingConcept: "Composite bonding inside ionic salts of complex ions.",
    distractorNotes: [
      "Ignores internal covalent N-H bonds inside NH₄⁺.",
      "Ignores the electrostatic attraction between NH₄⁺ and Cl⁻.",
      "Correct: All three bond types coexist in NH₄Cl.",
      "There are no metallic bonds in NH₄Cl."
    ],
    furtherPracticeTip: "NH₄⁺ and H₃O⁺ are classic UTME examples of dative covalent bonding.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-004",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Electron Configuration",
    learningObjective: "Determine neutrons, protons, and electrons in ions.",
    question: "How many electrons, protons, and neutrons are present in the ion ²⁷₁₃Al³⁺?",
    options: [
      "10 electrons, 13 protons, 14 neutrons",
      "13 electrons, 13 protons, 14 neutrons",
      "16 electrons, 13 protons, 14 neutrons",
      "10 electrons, 14 protons, 13 neutrons"
    ],
    correctAnswer: "A",
    explanation: "Atomic number Z = 13 gives 13 protons. Neutrons = 27 - 13 = 14. The 3+ charge indicates loss of 3 electrons: 13 - 3 = 10 electrons.",
    underlyingConcept: "Mass number A = Z + N; cation loses electrons.",
    distractorNotes: [
      "Correct: 10e⁻, 13p⁺, 14n⁰.",
      "13 electrons is for the neutral Al atom.",
      "16 electrons wrongly adds 3 instead of subtracting.",
      "Swaps proton and neutron counts."
    ],
    furtherPracticeTip: "Positive charge (+n) means subtract n electrons from Z.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-005",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Ionic, Covalent & Metallic Bonds",
    learningObjective: "Explain abnormally high boiling points via intermolecular hydrogen bonding.",
    question: "Why does H₂O have a much higher boiling point (100°C) than H₂S (-60°C), even though sulfur is heavier than oxygen?",
    options: [
      "Water has stronger covalent O-H bonds",
      "Water molecules form extensive intermolecular hydrogen bonds",
      "H₂S is an ionic gas",
      "Water has a higher molar mass than H₂S"
    ],
    correctAnswer: "B",
    explanation: "Highly electronegative oxygen creates strong intermolecular hydrogen bonds between H₂O molecules, requiring much more thermal energy to vaporize.",
    underlyingConcept: "Hydrogen bonding in N-H, O-H, and F-H compounds.",
    distractorNotes: [
      "Boiling breaks intermolecular forces, not covalent O-H bonds.",
      "Correct: Hydrogen bonding elevates H₂O boiling point dramatically.",
      "H₂S is covalent molecular, not ionic.",
      "H₂O (18 g/mol) is actually lighter than H₂S (34 g/mol)."
    ],
    furtherPracticeTip: "Hydrogen bonding occurs when H attaches directly to F, O, or N.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-006",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Electron Configuration",
    learningObjective: "Identify isotopes from nucleon counts.",
    question: "Atoms of the same element that differ in mass number possess different numbers of:",
    options: ["protons", "electrons", "neutrons", "valence shells"],
    correctAnswer: "C",
    explanation: "Isotopes share the same atomic number (proton count) and chemical properties, differing solely in neutron count and mass number.",
    underlyingConcept: "Definition of isotopes.",
    distractorNotes: [
      "Changing protons changes the element itself.",
      "Neutral isotopes have identical electron counts.",
      "Correct: Isotopes differ in neutrons.",
      "Shell count depends on electrons."
    ],
    furtherPracticeTip: "Same protons -> same chemistry; different neutrons -> different mass.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-007",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Ionic, Covalent & Metallic Bonds",
    learningObjective: "Predict molecular geometry from VSEPR theory.",
    question: "What is the geometric shape of a methane (CH₄) molecule?",
    options: ["Linear", "Trigonal planar", "Tetrahedral", "Octahedral"],
    correctAnswer: "C",
    explanation: "Carbon in CH₄ has four bonding electron pairs and zero lone pairs, giving a symmetrical tetrahedral geometry with 109.5° bond angles.",
    underlyingConcept: "VSEPR 4-bond-pair tetrahedral arrangement.",
    distractorNotes: [
      "Linear occurs with 2 electron domains (e.g., CO₂).",
      "Trigonal planar occurs with 3 electron domains (e.g., BF₃).",
      "Correct: CH₄ is tetrahedral.",
      "Octahedral occurs with 6 electron domains (e.g., SF₆)."
    ],
    furtherPracticeTip: "Contrast CH₄ (tetrahedral 109.5°), NH₃ (trigonal pyramidal 107°), and H₂O (bent 104.5°).",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-008",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Periodic Trends",
    learningObjective: "Recognize characteristic properties of transition metals.",
    question: "Which property is NOT typical of first-row transition metals such as iron and copper?",
    options: [
      "Variable oxidation states",
      "Formation of coloured ions",
      "Catalytic activity",
      "Very low melting points below 100°C"
    ],
    correctAnswer: "D",
    explanation: "Transition metals possess strong metallic bonding via d-electrons and exhibit high melting points, unlike soft Group 1 alkali metals.",
    underlyingConcept: "d-block transition metal characteristics.",
    distractorNotes: [
      "Transition metals famously show multiple oxidation states (e.g., Fe²⁺, Fe³⁺).",
      "Partially filled d-orbitals produce coloured hydrated ions.",
      "Transition metals act widely as catalysts (Fe in Haber, V₂O₅ in Contact).",
      "Correct: Transition metals have high melting points, not below 100°C."
    ],
    furtherPracticeTip: "Note that Group 1 metals (Na, K) have low melting points, whereas transition metals have high ones.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-009",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Electron Configuration",
    learningObjective: "Calculate relative atomic mass from isotopic abundances.",
    question: "Chlorine consists of 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass.",
    options: ["35.2", "35.5", "36.0", "36.5"],
    correctAnswer: "B",
    explanation: "RAM = (0.75 × 35) + (0.25 × 37) = 26.25 + 9.25 = 35.5.",
    underlyingConcept: "Abundance-weighted average of isotopic masses.",
    distractorNotes: [
      "35.2 underweights ³⁷Cl.",
      "Correct: 26.25 + 9.25 = 35.5.",
      "36.0 assumes a 50:50 mixture.",
      "36.5 reverses the percentages (25% ³⁵Cl, 75% ³⁷Cl)."
    ],
    furtherPracticeTip: "Weighted average must lie closer to the more abundant isotope (35).",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-010",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Periodic Trends",
    learningObjective: "Identify allotropes of carbon and their electrical conductivity.",
    question: "Why does graphite conduct electricity while diamond does not?",
    options: [
      "Graphite is a metal, whereas diamond is a non-metal",
      "Graphite has delocalized mobile π-electrons between hexagonal layers",
      "Diamond contains ionic impurities",
      "Graphite melts at a lower temperature"
    ],
    correctAnswer: "B",
    explanation: "Each carbon atom in graphite bonds to three others, leaving one free delocalized electron per atom able to conduct charge along layers; diamond uses all 4 valence electrons in rigid localized σ-bonds.",
    underlyingConcept: "sp² delocalized bonding in graphite vs sp³ localized bonding in diamond.",
    distractorNotes: [
      "Both graphite and diamond are allotropes of carbon (non-metal).",
      "Correct: Free delocalized electrons enable electrical conduction.",
      "Pure diamond is non-ionic.",
      "Melting point does not cause electrical conductivity."
    ],
    furtherPracticeTip: "Link graphite's 3-bond sheets to conductivity and lubrication.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-01"
  },
  {
    id: "jamb-chm-011",
    topic: "Atomic Structure, Periodicity & Bonding",
    subtopic: "Ionic, Covalent & Metallic Bonds",
    learningObjective: "Apply empirical formula determination from percentage composition.",
    question: "A hydrocarbon contains 80% carbon and 20% hydrogen by mass. Find its empirical formula. (C = 12, H = 1)",
    options: ["CH", "CH₂", "CH₃", "C₂H₅"],
    correctAnswer: "C",
    explanation: "Moles C = 80/12 = 6.67; moles H = 20/1 = 20. Divide by 6.67: C = 1, H = 3, giving CH₃.",
    underlyingConcept: "Mole ratio simplification for empirical formula.",
    distractorNotes: [
      "CH would be 92.3% C, 7.7% H.",
      "CH₂ would be 85.7% C, 14.3% H.",
      "Correct: 6.67 : 20 = 1 : 3 -> CH₃.",
      "C₂H₅ has ratio 1 : 2.5."
    ],
    furtherPracticeTip: "Convert % mass -> divide by Ar -> divide by smallest mole ratio.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-01"
  },

  // Stoichiometry, Gas Laws & Solutions (11)
  {
    id: "jamb-chm-012",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Mole Concept",
    learningObjective: "Calculate gas volume at STP from mass.",
    question: "What volume of CO₂ at STP is produced by complete thermal decomposition of 25 g of CaCO₃? (Ca = 40, C = 12, O = 16; Molar volume = 22.4 dm³/mol)",
    mathExpression: "\\text{CaCO}_3(s) \\rightarrow \\text{CaO}(s) + \\text{CO}_2(g)",
    options: ["5.6 dm³", "11.2 dm³", "22.4 dm³", "44.8 dm³"],
    correctAnswer: "A",
    explanation: "Molar mass of CaCO₃ = 40 + 12 + 48 = 100 g/mol. Moles = 25/100 = 0.25 mol. Volume of CO₂ = 0.25 × 22.4 = 5.6 dm³.",
    underlyingConcept: "1:1 stoichiometric mole conversion to gas volume at STP.",
    distractorNotes: [
      "Correct: 0.25 mol × 22.4 dm³/mol = 5.6 dm³.",
      "11.2 dm³ corresponds to 0.5 mol (50 g CaCO₃).",
      "22.4 dm³ corresponds to 1 mol (100 g).",
      "44.8 dm³ corresponds to 2 mol."
    ],
    furtherPracticeTip: "Remember M(CaCO₃) = 100 g/mol makes percentage & mole math clean.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-013",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Molarity & Titration",
    learningObjective: "Solve acid-base volumetric titration stoichiometry.",
    question: "25.0 cm³ of 0.20 M NaOH completely neutralizes 20.0 cm³ of H₂SO₄ solution. Calculate the molar concentration of the H₂SO₄.",
    mathExpression: "2\\text{NaOH} + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}",
    options: ["0.125 M", "0.250 M", "0.500 M", "0.160 M"],
    correctAnswer: "A",
    explanation: "Using C_a V_a / C_b V_b = n_a / n_b = 1/2: (C_a × 20) / (0.20 × 25) = 1/2. Thus 20 C_a = 2.5, giving C_a = 0.125 M.",
    underlyingConcept: "Diprotic acid 1:2 neutralization stoichiometry.",
    distractorNotes: [
      "Correct: 20 C_a = 0.5 × 5 = 2.5 -> 0.125 M.",
      "0.250 M assumes a 1:1 acid-base mole ratio (forgets the 2 in 2NaOH).",
      "0.500 M multiplies by 2 instead of dividing by 2.",
      "0.160 M swaps V_a and V_b."
    ],
    furtherPracticeTip: "Always write the balanced equation first to verify n_a / n_b.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-014",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Boyle's, Charles' & Ideal Gas",
    learningObjective: "Apply Graham's Law of Diffusion.",
    question: "Compare the rate of diffusion of CH₄ (M = 16) to SO₂ (M = 64) under identical conditions.",
    mathExpression: "\\frac{R_1}{R_2} = \\sqrt{\\frac{M_2}{M_1}}",
    options: ["CH₄ diffuses 2 times faster", "CH₄ diffuses 4 times faster", "SO₂ diffuses 2 times faster", "Equal rates"],
    correctAnswer: "A",
    explanation: "R(CH₄) / R(SO₂) = √(64 / 16) = √4 = 2. Lighter CH₄ diffuses twice as fast as SO₂.",
    underlyingConcept: "Graham's Law: diffusion rate is inversely proportional to √M.",
    distractorNotes: [
      "Correct: √(64/16) = 2× faster for lighter CH₄.",
      "4× forgets to take the square root of 64/16.",
      "Heavier gas SO₂ always diffuses slower, not faster.",
      "Unequal molar masses yield unequal rates."
    ],
    furtherPracticeTip: "Lighter gas always moves faster by factor √(M_heavy / M_light).",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-015",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Molarity & Titration",
    learningObjective: "Prepare standard solutions and calculate mass required.",
    question: "What mass of Na₂CO₃ (M = 106 g/mol) is required to prepare 500 cm³ of a 0.20 mol/dm³ solution?",
    options: ["5.3 g", "10.6 g", "21.2 g", "53.0 g"],
    correctAnswer: "B",
    explanation: "Volume = 0.50 dm³. Moles = 0.20 × 0.50 = 0.10 mol. Mass = 0.10 × 106 = 10.6 g.",
    underlyingConcept: "n = C × V(dm³) and m = n × M.",
    distractorNotes: [
      "5.3 g uses 250 cm³ (0.05 mol).",
      "Correct: 0.10 mol × 106 g/mol = 10.6 g.",
      "21.2 g is for 1000 cm³ (1 dm³).",
      "53.0 g is for 0.5 mol (1.0 M)."
    ],
    furtherPracticeTip: "Divide cm³ by 1000 to convert to dm³ before multiplying by molarity.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-016",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Mole Concept",
    learningObjective: "Compute water of crystallization percentage.",
    question: "Calculate the percentage by mass of water in CuSO₄·5H₂O. (Cu = 64, S = 32, O = 16, H = 1)",
    options: ["18%", "36%", "45%", "64%"],
    correctAnswer: "B",
    explanation: "Molar mass CuSO₄ = 64 + 32 + 64 = 160; 5H₂O = 5 × 18 = 90. Total M = 250. % H₂O = (90 / 250) × 100% = 36%.",
    underlyingConcept: "Hydrate molar mass and mass fraction.",
    distractorNotes: [
      "18% uses only 1 H₂O instead of 5H₂O.",
      "Correct: (90 / 250) × 100% = 36%.",
      "45% divides 90 by 200 wrongly.",
      "64% is the anhydrous CuSO₄ percentage (160/250)."
    ],
    furtherPracticeTip: "Remember M(CuSO₄·5H₂O) = 160 + 90 = 250 g/mol.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-017",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Boyle's, Charles' & Ideal Gas",
    learningObjective: "Apply Dalton's Law of Partial Pressures.",
    question: "A sealed flask contains 2 moles of N₂ and 3 moles of O₂ at a total pressure of 500 mmHg. What is the partial pressure of O₂?",
    options: ["100 mmHg", "200 mmHg", "300 mmHg", "333 mmHg"],
    correctAnswer: "C",
    explanation: "Mole fraction of O₂ = 3 / (2 + 3) = 3/5. Partial pressure P(O₂) = (3/5) × 500 = 300 mmHg.",
    underlyingConcept: "Dalton's Law: P_i = X_i P_total.",
    distractorNotes: [
      "100 mmHg is 1/5 of 500.",
      "200 mmHg is the partial pressure of N₂ (2/5 × 500).",
      "Correct: (3/5) × 500 = 300 mmHg.",
      "333 mmHg uses 2/3 instead of 3/5."
    ],
    furtherPracticeTip: "Sum of partial pressures must equal total pressure (200 + 300 = 500).",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-018",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Mole Concept",
    learningObjective: "Determine limiting reagent and product yield.",
    question: "When 4.0 g of H₂ reacts with 16.0 g of O₂ to form water, what mass of water is formed? (H = 1, O = 16)",
    mathExpression: "2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}",
    options: ["9.0 g", "18.0 g", "20.0 g", "36.0 g"],
    correctAnswer: "B",
    explanation: "Moles H₂ = 4/2 = 2.0 mol; moles O₂ = 16/32 = 0.5 mol. 0.5 mol O₂ needs only 1.0 mol H₂, so O₂ is limiting and produces 2 × 0.5 = 1.0 mol H₂O = 18.0 g.",
    underlyingConcept: "Limiting reactant identification before computing product mass.",
    distractorNotes: [
      "9.0 g equals 0.5 mol H₂O (forgets 1:2 O₂ to H₂O ratio).",
      "Correct: Limiting 0.5 mol O₂ produces 1.0 mol H₂O = 18.0 g.",
      "20.0 g wrongly sums 4 + 16 assuming complete reaction of both.",
      "36.0 g uses excess H₂ (2.0 mol) as limiting."
    ],
    furtherPracticeTip: "Divide moles by equation coefficient to spot the smaller (limiting) reactant.",
    difficulty: "hard",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-019",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Molarity & Titration",
    learningObjective: "Apply dilution formula C₁V₁ = C₂V₂.",
    question: "What volume of water must be added to 100 cm³ of 0.50 M HCl to dilute it to 0.10 M?",
    options: ["400 cm³", "500 cm³", "100 cm³", "250 cm³"],
    correctAnswer: "A",
    explanation: "Final volume V₂ = (0.50 × 100) / 0.10 = 500 cm³. Water to ADD = 500 - 100 = 400 cm³.",
    underlyingConcept: "Moles conserved during dilution; subtract initial volume to find added water.",
    distractorNotes: [
      "Correct: Final volume is 500 cm³, so 500 - 100 = 400 cm³ water is added.",
      "500 cm³ is the final total volume, not the volume added.",
      "100 cm³ only halves the concentration to 0.25 M.",
      "250 cm³ gives wrong concentration."
    ],
    furtherPracticeTip: "Read closely: 'final volume' vs 'volume of water to be added'.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-020",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Mole Concept",
    learningObjective: "Calculate particle count using Avogadro's constant.",
    question: "How many molecules are present in 11.2 dm³ of O₂ gas at STP? (N_A = 6.02 × 10²³ mol⁻¹)",
    options: ["3.01 × 10²³", "6.02 × 10²³", "1.20 × 10²⁴", "1.51 × 10²³"],
    correctAnswer: "A",
    explanation: "Moles = 11.2 / 22.4 = 0.5 mol. Molecules = 0.5 × 6.02 × 10²³ = 3.01 × 10²³.",
    underlyingConcept: "STP molar volume to Avogadro molecule count.",
    distractorNotes: [
      "Correct: 0.5 × N_A = 3.01 × 10²³.",
      "6.02 × 10²³ is for 22.4 dm³ (1 mol).",
      "1.20 × 10²⁴ is for 44.8 dm³ (2 mol).",
      "1.51 × 10²³ is for 0.25 mol."
    ],
    furtherPracticeTip: "First convert volume at STP to moles using 22.4 dm³/mol.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-021",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Boyle's, Charles' & Ideal Gas",
    learningObjective: "Use combined gas law P₁V₁/T₁ = P₂V₂/T₂.",
    question: "A gas occupies 200 cm³ at 27°C and 750 mmHg. Calculate its volume at STP (0°C and 760 mmHg) approximately.",
    options: ["179.6 cm³", "200.0 cm³", "222.5 cm³", "182.0 cm³"],
    correctAnswer: "A",
    explanation: "T₁ = 300 K, T₂ = 273 K. V₂ = 200 × (750/760) × (273/300) = 200 × 0.9868 × 0.91 ≈ 179.6 cm³.",
    underlyingConcept: "Combined ideal gas equation P₁V₁/T₁ = P₂V₂/T₂.",
    distractorNotes: [
      "Correct: Cooling (300→273 K) and slight compression (750→760) give 179.6 cm³.",
      "Unchanged volume ignores T and P shifts.",
      "222.5 cm³ inverts the temperature ratio.",
      "182.0 cm³ omits the 750/760 pressure correction."
    ],
    furtherPracticeTip: "Check direction: cooling shrinks gas, raising pressure also shrinks gas.",
    difficulty: "hard",
    syllabusReference: "JAMB-CHM-02"
  },
  {
    id: "jamb-chm-022",
    topic: "Stoichiometry, Gas Laws & Solutions",
    subtopic: "Molarity & Titration",
    learningObjective: "Distinguish solubility curve behaviour.",
    question: "When a saturated solution of KNO₃ at 60°C is cooled to 20°C, what happens?",
    options: [
      "The solution becomes unsaturated",
      "Excess KNO₃ crystallizes out of solution",
      "The boiling point increases",
      "KNO₃ decomposes to K₂O"
    ],
    correctAnswer: "B",
    explanation: "Because KNO₃ solubility drops sharply as temperature falls, cooling a saturated solution precipitates excess dissolved salt as crystals.",
    underlyingConcept: "Crystallization from temperature-dependent solubility curves.",
    distractorNotes: [
      "Cooling decreases solubility, creating supersaturation then crystallization.",
      "Correct: Excess solute precipitates as crystals.",
      "Cool solutions are not boiling.",
      "KNO₃ does not decompose in cool water."
    ],
    furtherPracticeTip: "Crystals mass = Solubility(T_high) - Solubility(T_low) scaled to solvent mass.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-02"
  },

  // Acids/Bases, Redox & Chemical Equilibrium (11)
  {
    id: "jamb-chm-023",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "pH & Salts",
    learningObjective: "Compute pH of strong acid and strong base solutions.",
    question: "Calculate the pH of a 0.001 M HCl solution assuming complete ionization.",
    mathExpression: "\\text{pH} = -\\log_{10}[\\text{H}^+]",
    options: ["1", "2", "3", "11"],
    correctAnswer: "C",
    explanation: "HCl is strong monobasic: [H⁺] = 10⁻³ M. pH = -log₁₀(10⁻³) = 3.",
    underlyingConcept: "Logarithmic pH scale.",
    distractorNotes: [
      "pH 1 corresponds to 0.1 M HCl.",
      "pH 2 corresponds to 0.01 M HCl.",
      "Correct: 10⁻³ M gives pH = 3.",
      "pH 11 corresponds to 0.001 M NaOH (alkaline)."
    ],
    furtherPracticeTip: "Count decimal places in 10⁻ⁿ M strong monoprotic acid -> pH = n.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-024",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Electrolysis & Oxidation Numbers",
    learningObjective: "Calculate oxidation state of transition metals in oxoanions.",
    question: "Determine the oxidation number of manganese in KMnO₄.",
    options: ["+2", "+4", "+6", "+7"],
    correctAnswer: "D",
    explanation: "+1 (K) + Mn + 4(-2) = 0, so Mn - 7 = 0, giving Mn = +7.",
    underlyingConcept: "Algebraic sum of oxidation numbers in neutral compounds equals zero.",
    distractorNotes: [
      "+2 occurs in Mn²⁺.",
      "+4 occurs in MnO₂.",
      "+6 occurs in manganate MnO₄²⁻.",
      "Correct: +1 + x - 8 = 0 gives x = +7."
    ],
    furtherPracticeTip: "Use K = +1 and O = -2 consistently in oxoanion salts.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-025",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Electrolysis & Oxidation Numbers",
    learningObjective: "Apply Faraday's First Law of Electrolysis.",
    question: "What mass of copper is deposited when a current of 2.0 A flows through CuSO₄(aq) for 965 s? (Cu = 64, 1 F = 96,500 C/mol)",
    mathExpression: "\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}",
    options: ["0.32 g", "0.64 g", "1.28 g", "3.20 g"],
    correctAnswer: "B",
    explanation: "Charge Q = It = 2.0 × 965 = 1930 C. Faradays = 1930 / 96500 = 0.02 F. Since Cu²⁺ takes 2 electrons, moles Cu = 0.02 / 2 = 0.01 mol. Mass = 0.01 × 64 = 0.64 g.",
    underlyingConcept: "Faraday's electrolysis stoichiometry with divalent Cu²⁺.",
    distractorNotes: [
      "0.32 g divides by 4 instead of 2.",
      "Correct: 0.02 F / 2 = 0.01 mol Cu = 0.64 g.",
      "1.28 g forgets to divide by valency 2 for Cu²⁺.",
      "3.20 g misplaces the decimal."
    ],
    furtherPracticeTip: "Always divide Faradays by ion charge n (1 for Ag⁺, 2 for Cu²⁺, 3 for Al³⁺).",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-026",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Le Chatelier's Principle",
    learningObjective: "Predict equilibrium shift on pressure and temperature changes.",
    question: "In the Haber process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH = -92 kJ/mol), what favours higher equilibrium yield of NH₃?",
    options: [
      "High temperature and low pressure",
      "Low temperature and high pressure",
      "Addition of a catalyst alone increases equilibrium yield",
      "Removing N₂ continuously"
    ],
    correctAnswer: "B",
    explanation: "Forward reaction is exothermic (ΔH < 0) so lower temperature shifts right; forward reduces gas moles (4 → 2) so high pressure shifts right.",
    underlyingConcept: "Le Chatelier's Principle applied to exothermic gas-contraction equilibria.",
    distractorNotes: [
      "Both changes drive the reaction backward toward reactants.",
      "Correct: Low T favours exothermic forward; high P favours fewer gas moles (2 vs 4).",
      "A catalyst speeds attainment of equilibrium without shifting yield.",
      "Removing N₂ drives decomposition of NH₃."
    ],
    furtherPracticeTip: "Remember: catalysts speed up BOTH forward and reverse rates equally.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-027",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "pH & Salts",
    learningObjective: "Explain hydrolysis of normal salts in aqueous solution.",
    question: "An aqueous solution of sodium ethanoate (CH₃COONa) turns red litmus blue because:",
    options: [
      "Na⁺ undergoes hydrolysis to form H⁺",
      "CH₃COO⁻ is the conjugate base of a weak acid and hydrolyzes to release OH⁻",
      "Ethanoic acid is a strong mineral acid",
      "NaOH is insoluble in water"
    ],
    correctAnswer: "B",
    explanation: "CH₃COONa is formed from a strong base (NaOH) and weak acid (CH₃COOH). Anion hydrolysis (CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻) makes the solution alkaline.",
    underlyingConcept: "Salt hydrolysis predictions for pH.",
    distractorNotes: [
      "Group 1 Na⁺ does not hydrolyze appreciably.",
      "Correct: Weak-acid anion hydrolysis produces OH⁻ ions.",
      "Ethanoic acid is a weak organic acid.",
      "NaOH is a highly soluble strong alkali."
    ],
    furtherPracticeTip: "Strong base + weak acid salt -> alkaline; weak base + strong acid salt (NH₄Cl) -> acidic.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-028",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Electrolysis & Oxidation Numbers",
    learningObjective: "Identify oxidizing vs reducing agents in redox equations.",
    question: "In the reaction 2FeCl₂ + Cl₂ → 2FeCl₃, which species acts as the reducing agent?",
    options: ["Cl₂", "FeCl₂", "FeCl₃", "Cl⁻"],
    correctAnswer: "B",
    explanation: "Iron is oxidized from +2 in FeCl₂ to +3 in FeCl₃ (losing electrons to reduce Cl₂ to Cl⁻). Therefore FeCl₂ is the reducing agent.",
    underlyingConcept: "Reducing agent undergoes oxidation itself.",
    distractorNotes: [
      "Cl₂ gains electrons (0 → -1), so it is the oxidizing agent.",
      "Correct: Fe²⁺ loses an electron (+2 → +3), reducing Cl₂.",
      "FeCl₃ is the oxidized product.",
      "Cl⁻ is a spectator/reduced ion product."
    ],
    furtherPracticeTip: "OIL RIG: Oxidation Is Loss; species oxidized = Reducing Agent.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-029",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "pH & Salts",
    learningObjective: "Choose appropriate salt preparation methods.",
    question: "Which method is best for preparing insoluble barium sulfate (BaSO₄) in the laboratory?",
    options: [
      "Titration of Ba(OH)₂ with dilute H₂SO₄",
      "Double decomposition (precipitation) using BaCl₂(aq) and Na₂SO₄(aq)",
      "Action of dilute H₂SO₄ on barium metal",
      "Direct synthesis of Ba and S in air"
    ],
    correctAnswer: "B",
    explanation: "Insoluble salts like BaSO₄, PbSO₄, and AgCl are prepared cleanly by mixing two soluble solutions in ionic precipitation (double decomposition), then filtering and drying.",
    underlyingConcept: "Precipitation synthesis of insoluble salts.",
    distractorNotes: [
      "Titration prepares soluble Group 1 / ammonium salts.",
      "Correct: Mixing Ba²⁺(aq) and SO₄²⁻(aq) precipitates pure BaSO₄.",
      "Insoluble BaSO₄ coats the metal surface, halting reaction.",
      "Direct combination yields sulfide/oxide mixtures, not BaSO₄."
    ],
    furtherPracticeTip: "Soluble salts -> acid + metal/oxide/titration; Insoluble salts -> ionic precipitation.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-030",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Electrolysis & Oxidation Numbers",
    learningObjective: "Predict preferential ion discharge during electrolysis.",
    question: "During electrolysis of concentrated aqueous NaCl (brine) using carbon electrodes, which gas is liberated at the anode?",
    options: ["Hydrogen", "Oxygen", "Chlorine", "Nitrogen"],
    correctAnswer: "C",
    explanation: "At high chloride concentration in brine, Cl⁻ is preferentially oxidized at the anode over OH⁻, releasing Cl₂(g) (while H₂ evolves at the cathode).",
    underlyingConcept: "Concentration effect in selective anion discharge.",
    distractorNotes: [
      "Hydrogen is liberated at the cathode, not the anode.",
      "Oxygen dominates only in dilute chloride solutions.",
      "Correct: High [Cl⁻] favours chlorine gas evolution at the anode.",
      "Nitrogen is absent from NaCl(aq)."
    ],
    furtherPracticeTip: "Concentrated NaCl(aq) -> Cl₂ at anode; dilute NaCl(aq) -> O₂ at anode.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-031",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Le Chatelier's Principle",
    learningObjective: "Explain factors affecting chemical reaction rate.",
    question: "Crushing marble chips (CaCO₃) into fine powder increases the rate of reaction with dilute HCl primarily because it:",
    options: [
      "increases the equilibrium constant",
      "increases the exposed surface area for particle collisions",
      "raises the activation energy",
      "makes the acid more concentrated"
    ],
    correctAnswer: "B",
    explanation: "Powdering exposes a much greater surface area of solid CaCO₃, raising collision frequency per second with H⁺ ions.",
    underlyingConcept: "Collision theory and surface area rate effect.",
    distractorNotes: [
      "Surface area alters rate, not equilibrium position.",
      "Correct: Higher surface area increases collision frequency.",
      "Only a catalyst lowers activation energy; nothing raises it here.",
      "Acid molarity stays unchanged."
    ],
    furtherPracticeTip: "Rate factors: Temperature, Concentration/Pressure, Surface Area, Catalyst.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-032",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "pH & Salts",
    learningObjective: "Classify oxides accurately.",
    question: "Which oxide is amphoteric (reacts with both acids and strong alkalis)?",
    options: ["CaO", "SO₂", "Al₂O₃", "CO"],
    correctAnswer: "C",
    explanation: "Aluminium oxide (Al₂O₃), zinc oxide (ZnO), and lead(II) oxide (PbO) are amphoteric, neutralizing both HCl and NaOH.",
    underlyingConcept: "Amphoteric vs acidic, basic, and neutral oxides.",
    distractorNotes: [
      "CaO is strictly basic.",
      "SO₂ is acidic.",
      "Correct: Al₂O₃ is classically amphoteric.",
      "CO is a neutral oxide."
    ],
    furtherPracticeTip: "Remember 'ZAP' for amphoteric oxides: ZnO, Al₂O₃, PbO.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },
  {
    id: "jamb-chm-033",
    topic: "Acids/Bases, Redox & Chemical Equilibrium",
    subtopic: "Le Chatelier's Principle",
    learningObjective: "Distinguish enthalpy profile of exothermic vs endothermic reactions.",
    question: "In an exothermic reaction, the enthalpy of the products is:",
    options: [
      "greater than the reactants, so ΔH > 0",
      "less than the reactants, so ΔH < 0",
      "equal to the activation energy",
      "zero at standard pressure"
    ],
    correctAnswer: "B",
    explanation: "Exothermic reactions release heat to the surroundings because products sit at lower enthalpy than reactants: ΔH = H_products - H_reactants < 0.",
    underlyingConcept: "Thermochemical enthalpy sign convention.",
    distractorNotes: [
      "H_products > H_reactants defines an endothermic reaction.",
      "Correct: Heat released leaves products lower in enthalpy (ΔH negative).",
      "Activation energy is the energy barrier peak, not product enthalpy.",
      "Product enthalpy is generally non-zero."
    ],
    furtherPracticeTip: "Exothermic = heat exits = negative ΔH.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-03"
  },

  // Organic & Industrial Chemistry (11)
  {
    id: "jamb-chm-034",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanes, Alkenes & Alkynes",
    learningObjective: "Identify unsaturation tests with bromine water.",
    question: "Which hydrocarbon rapidly decolourizes reddish-brown bromine water in the dark at room temperature?",
    options: ["Ethane (C₂H₆)", "Propane (C₃H₈)", "Ethene (C₂H₄)", "Methane (CH₄)"],
    correctAnswer: "C",
    explanation: "Ethene contains a reactive C=C double bond that undergoes rapid electrophilic addition with Br₂(aq) in the dark to form colourless 1,2-dibromoethane.",
    underlyingConcept: "Distinguishing saturated alkanes from unsaturated alkenes.",
    distractorNotes: [
      "Ethane is a saturated alkane; it reacts only slowly under UV light.",
      "Propane is saturated.",
      "Correct: Alkene double bond decolourizes bromine water immediately.",
      "Methane requires UV light for substitution."
    ],
    furtherPracticeTip: "Both bromine water and acidified KMnO₄ test for C=C / C≡C unsaturation.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-035",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanes, Alkenes & Alkynes",
    learningObjective: "Apply IUPAC nomenclature to branched alkanes.",
    question: "What is the systematic IUPAC name of CH₃-CH(CH₃)-CH₂-CH₃?",
    options: ["Pentane", "2-methylbutane", "3-methylbutane", "1-methylbutane"],
    correctAnswer: "B",
    explanation: "Longest continuous chain has 4 carbons (butane). Numbering from the end closest to the methyl branch gives position 2: 2-methylbutane.",
    underlyingConcept: "IUPAC lowest-locant numbering rule.",
    distractorNotes: [
      "Pentane is unbranched C₅H₁₂.",
      "Correct: Branch sits at carbon 2 when numbered from the left.",
      "Numbering from the wrong end gives 3-methylbutane.",
      "A methyl at C1 simply extends the chain to pentane."
    ],
    furtherPracticeTip: "Find the longest carbon chain first, then number from whichever end gives smaller branch numbers.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-036",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanols & Esters",
    learningObjective: "Identify esterification products and catalysts.",
    question: "Warming ethanol with ethanoic acid in the presence of concentrated H₂SO₄ produces water and which sweet-smelling ester?",
    options: ["Methyl ethanoate", "Ethyl ethanoate", "Ethyl methanoate", "Propyl ethanoate"],
    correctAnswer: "B",
    explanation: "Ethanol (C₂H₅OH) + ethanoic acid (CH₃COOH) ⇌ ethyl ethanoate (CH₃COOC₂H₅) + H₂O.",
    underlyingConcept: "Fischer esterification naming: alkyl from alkanol + alkanoate from acid.",
    distractorNotes: [
      "Methyl ethanoate uses methanol.",
      "Correct: Ethanol provides ethyl-, ethanoic acid provides -ethanoate.",
      "Ethyl methanoate uses methanoic acid.",
      "Propyl ethanoate uses propanol."
    ],
    furtherPracticeTip: "Conc. H₂SO₄ acts as both acid catalyst and dehydrating agent in esterification.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-037",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanols & Esters",
    learningObjective: "Distinguish structural functional-group isomers.",
    question: "Propanone (CH₃COCH₃) and propanal (CH₃CH₂CHO) are examples of which type of isomerism?",
    options: ["Geometric isomerism", "Functional group isomerism", "Optical isomerism", "Chain isomerism"],
    correctAnswer: "B",
    explanation: "Both share molecular formula C₃H₆O but possess different functional groups (ketone vs aldehyde).",
    underlyingConcept: "Functional group isomerism across homologous series.",
    distractorNotes: [
      "Geometric cis-trans requires restricted C=C rotation.",
      "Correct: Ketones and aldehydes of equal carbon count are functional group isomers.",
      "Optical isomerism requires a chiral carbon.",
      "Chain isomerism alters carbon skeleton branching within the same homologous series."
    ],
    furtherPracticeTip: "Pair functional isomers: alkanol/ether, alkanoic acid/ester, aldehyde/ketone.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-038",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanes, Alkenes & Alkynes",
    learningObjective: "Identify terminal alkyne precipitation test.",
    question: "Which gas forms a reddish-brown precipitate when bubbled through ammoniacal copper(I) chloride solution?",
    options: ["Ethene", "Methane", "Ethyne", "Propane"],
    correctAnswer: "C",
    explanation: "Terminal alkynes like ethyne (HC≡CH) possess acidic acetylenic hydrogens that replace Cu⁺ to form red-brown copper(I) dicarbide precipitate.",
    underlyingConcept: "Ammoniacal CuCl / AgNO₃ diagnostic test for terminal alkynes.",
    distractorNotes: [
      "Alkenes like ethene do not react with ammoniacal CuCl.",
      "Methane has no π-bonds.",
      "Correct: Ethyne gives a brick/red-brown Cu₂C₂ precipitate.",
      "Propane is unreactive."
    ],
    furtherPracticeTip: "Use ammoniacal AgNO₃ or CuCl to distinguish terminal alkynes from alkenes.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-039",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Polymers & Petrochemicals",
    learningObjective: "Distinguish addition from condensation polymerization.",
    question: "Which polymer is formed by CONDENSATION polymerization with elimination of water?",
    options: ["Polyethene", "Polystyrene", "Nylon-6,6", "PVC (polyvinyl chloride)"],
    correctAnswer: "C",
    explanation: "Nylon-6,6 is a polyamide formed by condensation of hexane-1,6-diamine and hexanedioic acid, releasing H₂O molecules.",
    underlyingConcept: "Condensation polymers (nylon, Terylene, proteins) vs addition polymers (polyethene, PVC).",
    distractorNotes: [
      "Polyethene forms by addition of ethene monomers.",
      "Polystyrene forms by addition of styrene.",
      "Correct: Nylon-6,6 is a condensation polyamide.",
      "PVC forms by addition of chloroethene."
    ],
    furtherPracticeTip: "Addition polymers preserve all monomer atoms; condensation polymers lose small molecules like H₂O.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-040",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanols & Esters",
    learningObjective: "Identify oxidation products of primary and secondary alcohols.",
    question: "Complete oxidation of ethanol (CH₃CH₂OH) using excess acidified K₂Cr₂O₇ yields:",
    options: ["Ethane", "Ethene", "Ethanoic acid", "Propanone"],
    correctAnswer: "C",
    explanation: "Acidified dichromate oxidizes primary alcohols first to ethanal, then under reflux completely to ethanoic acid (CH₃COOH), turning solution from orange to green.",
    underlyingConcept: "Oxidation of primary alkanols to alkanoic acids.",
    distractorNotes: [
      "Ethane is reduction, not oxidation.",
      "Ethene is formed by dehydration with hot conc. H₂SO₄.",
      "Correct: Primary alcohol oxidizes fully to ethanoic acid.",
      "Propanone requires a 3-carbon secondary alcohol (propan-2-ol)."
    ],
    furtherPracticeTip: "Primary alcohol -> aldehyde -> acid; Secondary alcohol -> ketone; Tertiary -> resists.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-041",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Polymers & Petrochemicals",
    learningObjective: "Understand saponification of fats and oils.",
    question: "Boiling vegetable oil or animal fat with aqueous NaOH to produce soap and glycerol is called:",
    options: ["esterification", "cracking", "saponification", "fermentation"],
    correctAnswer: "C",
    explanation: "Alkaline hydrolysis of triglyceride esters produces sodium salts of fatty acids (soap) plus propane-1,2,3-triol (glycerol)—known as saponification.",
    underlyingConcept: "Saponification reaction of triglycerides.",
    distractorNotes: [
      "Esterification is the reverse condensation forming esters.",
      "Cracking breaks heavy petroleum fractions.",
      "Correct: Alkaline hydrolysis of fats/oils is saponification.",
      "Fermentation converts sugars to ethanol."
    ],
    furtherPracticeTip: "Remember: soap-making = saponification = fat/oil + NaOH -> soap + glycerol.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-042",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Polymers & Petrochemicals",
    learningObjective: "Understand industrial extraction and petroleum refining.",
    question: "In petroleum refining, catalytic cracking is used primarily to:",
    options: [
      "remove sulfur impurities using lime",
      "break heavy long-chain hydrocarbons into smaller petrol-range alkanes and alkenes",
      "separate crude oil strictly by boiling point without breaking bonds",
      "convert methane directly into bitumen"
    ],
    correctAnswer: "B",
    explanation: "Cracking breaks high-boiling long-chain fractions thermally or catalytically into high-demand petrol (octane) molecules and useful alkenes like ethene.",
    underlyingConcept: "Petroleum cracking vs fractional distillation.",
    distractorNotes: [
      "Sulfur removal is desulfurization/sweetening.",
      "Correct: Cracking converts heavy oils into lighter fuels and alkenes.",
      "Separation by boiling point alone is fractional distillation.",
      "Bitumen is the heaviest residual fraction, not made from methane."
    ],
    furtherPracticeTip: "Fractional distillation = physical separation; Cracking = chemical C-C bond cleavage.",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-043",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Polymers & Petrochemicals",
    learningObjective: "Recall industrial catalysts for key processes.",
    question: "Which catalyst is used in the Contact Process for oxidizing SO₂ to SO₃ during sulfuric acid manufacture?",
    options: ["Finely divided iron", "Nickel", "Vanadium(V) oxide (V₂O₅)", "Platinum-rhodium gauze"],
    correctAnswer: "C",
    explanation: "The Contact Process uses V₂O₅ at ~450°C to catalyze 2SO₂ + O₂ ⇌ 2SO₃.",
    underlyingConcept: "Industrial process catalysts.",
    distractorNotes: [
      "Iron catalyzes the Haber process (NH₃).",
      "Nickel catalyzes hydrogenation of alkenes/vegetable oils.",
      "Correct: V₂O₅ catalyzes the Contact Process.",
      "Pt-Rh catalyzes the Ostwald process (HNO₃)."
    ],
    furtherPracticeTip: "Table to know: Haber = Fe; Contact = V₂O₅; Ostwald = Pt-Rh; Hydrogenation = Ni.",
    difficulty: "medium",
    syllabusReference: "JAMB-CHM-04"
  },
  {
    id: "jamb-chm-044",
    topic: "Organic & Industrial Chemistry",
    subtopic: "Alkanes, Alkenes & Alkynes",
    learningObjective: "Apply homologous series general formulas.",
    question: "Which general molecular formula represents saturated acyclic alkanes?",
    options: ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙH₂ₙ₊₁OH"],
    correctAnswer: "B",
    explanation: "Open-chain saturated alkanes follow CₙH₂ₙ₊₂ (e.g., CH₄, C₂H₆, C₃H₈).",
    underlyingConcept: "General formulas of hydrocarbon homologous series.",
    distractorNotes: [
      "CₙH₂ₙ applies to alkenes and cycloalkanes.",
      "Correct: CₙH₂ₙ₊₂ defines acyclic alkanes.",
      "CₙH₂ₙ₋₂ applies to alkynes.",
      "CₙH₂ₙ₊₁OH defines saturated monohydric alkanols."
    ],
    furtherPracticeTip: "Check formulas with n = 2: C₂H₆ (alkane), C₂H₄ (alkene), C₂H₂ (alkyne).",
    difficulty: "easy",
    syllabusReference: "JAMB-CHM-04"
  }
];

export const JAMB_CHEMISTRY_BANK = buildJambSubjectBank("chemistry", CHEMISTRY_SEEDS);
