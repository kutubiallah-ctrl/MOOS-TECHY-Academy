import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const PHYSICS_SEEDS: RawJambSeedItem[] = [
  // Mechanics & Motion (13)
  {
    id: "jamb-phy-001",
    topic: "Mechanics & Motion",
    subtopic: "Kinematics & Projectiles",
    learningObjective: "Apply equations of uniformly accelerated linear motion.",
    question: "A train accelerates uniformly from rest at 2.5 m/s² for 8 s. Calculate the distance covered.",
    mathExpression: "s = ut + \\frac{1}{2}at^2",
    options: ["20 m", "40 m", "80 m", "160 m"],
    correctAnswer: "C",
    explanation: "Since u = 0, s = 0 + 0.5 × 2.5 × 8² = 0.5 × 2.5 × 64 = 80 m.",
    underlyingConcept: "Second equation of uniformly accelerated kinematics.",
    distractorNotes: [
      "20 m equals final velocity v = at = 2.5 × 8.",
      "40 m omits squaring t or divides twice.",
      "Correct: 0.5 × 2.5 × 64 = 80 m.",
      "160 m forgets the 1/2 factor."
    ],
    furtherPracticeTip: "Identify u, a, t before picking s = ut + (1/2)at².",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-002",
    topic: "Mechanics & Motion",
    subtopic: "Kinematics & Projectiles",
    learningObjective: "Calculate maximum range of a projectile.",
    question: "A ball is projected at 20 m/s at 45° to the horizontal. What is its horizontal range? (Take g = 10 m/s²)",
    mathExpression: "R = \\frac{u^2 \\sin 2\\theta}{g}",
    options: ["20 m", "40 m", "80 m", "20√2 m"],
    correctAnswer: "B",
    explanation: "R = (20² × sin 90°) / 10 = (400 × 1) / 10 = 40 m.",
    underlyingConcept: "Projectile range attains maximum at 45° where sin 2θ = 1.",
    distractorNotes: [
      "20 m is the maximum height for vertical throw u²/(2g).",
      "Correct: 400 / 10 = 40 m.",
      "80 m doubles the range.",
      "20√2 m multiplies by cos 45° wrongly."
    ],
    furtherPracticeTip: "Recall maximum range formula R_max = u² / g at θ = 45°.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-003",
    topic: "Mechanics & Motion",
    subtopic: "Newton's Laws & Momentum",
    learningObjective: "Compute impulse and average force during collision.",
    question: "A 4 kg trolley moving at 6 m/s collides with a wall and comes to rest in 0.2 s. Find the magnitude of the average retarding force.",
    options: ["12 N", "24 N", "120 N", "240 N"],
    correctAnswer: "C",
    explanation: "Impulse = Δp = 4 × 6 = 24 N·s. Average force F = Δp / Δt = 24 / 0.2 = 120 N.",
    underlyingConcept: "Impulse-momentum theorem F·Δt = m(v - u).",
    distractorNotes: [
      "12 N divides 24 by 2 instead of 0.2.",
      "24 N is the momentum change (impulse), not force.",
      "Correct: 24 / 0.2 = 120 N.",
      "240 N doubles the force."
    ],
    furtherPracticeTip: "Check units: momentum is kg·m/s, force divides by time in seconds.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-004",
    topic: "Mechanics & Motion",
    subtopic: "Newton's Laws & Momentum",
    learningObjective: "Apply conservation of linear momentum in inelastic collisions.",
    question: "A 3 kg mass moving right at 4 m/s collides and sticks to a stationary 1 kg mass. What is their common velocity?",
    options: ["1.0 m/s", "2.0 m/s", "3.0 m/s", "4.0 m/s"],
    correctAnswer: "C",
    explanation: "Total momentum before = 3(4) + 1(0) = 12 kg·m/s. Combined mass = 4 kg, so v = 12 / 4 = 3.0 m/s.",
    underlyingConcept: "Momentum conservation in perfectly inelastic coalescence.",
    distractorNotes: [
      "1.0 m/s divides by 12 instead of 4.",
      "2.0 m/s averages 4 and 0 without mass weighting.",
      "Correct: 12 / (3 + 1) = 3.0 m/s.",
      "4.0 m/s ignores the added 1 kg mass."
    ],
    furtherPracticeTip: "Sum the masses after collision when objects stick together.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-005",
    topic: "Mechanics & Motion",
    subtopic: "Work, Energy & Machines",
    learningObjective: "Calculate machine efficiency from mechanical advantage and velocity ratio.",
    question: "A pulley system has a velocity ratio of 5 and requires an effort of 120 N to lift a 480 N load. Calculate its efficiency.",
    options: ["60%", "75%", "80%", "96%"],
    correctAnswer: "C",
    explanation: "MA = Load / Effort = 480 / 120 = 4. Efficiency = (MA / VR) × 100% = (4 / 5) × 100% = 80%.",
    underlyingConcept: "Machine efficiency η = (MA / VR) × 100%.",
    distractorNotes: [
      "60% uses MA = 3.",
      "75% uses 3/4.",
      "Correct: MA = 4, VR = 5, so 4/5 = 80%.",
      "96% miscomputes ratio."
    ],
    furtherPracticeTip: "Remember MA <= VR always in real machines so efficiency <= 100%.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-006",
    topic: "Mechanics & Motion",
    subtopic: "Work, Energy & Machines",
    learningObjective: "Apply mechanical power P = Fv.",
    question: "A crane lifts a 500 kg block vertically at a steady speed of 2 m/s. Calculate the power developed. (g = 10 m/s²)",
    options: ["1 kW", "2.5 kW", "10 kW", "25 kW"],
    correctAnswer: "C",
    explanation: "Weight force F = mg = 500 × 10 = 5000 N. Power P = F × v = 5000 × 2 = 10,000 W = 10 kW.",
    underlyingConcept: "Power as rate of work P = Fv.",
    distractorNotes: [
      "1 kW forgets g = 10 m/s².",
      "2.5 kW divides 5000 by 2 instead of multiplying.",
      "Correct: 5000 N × 2 m/s = 10 kW.",
      "25 kW miscomputes force."
    ],
    furtherPracticeTip: "Convert mass (kg) to weight (N) via mg before computing work or power.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-007",
    topic: "Mechanics & Motion",
    subtopic: "Kinematics & Projectiles",
    learningObjective: "Distinguish scalar quantities from vector quantities.",
    question: "Which of the following sets consists ONLY of vector quantities?",
    options: [
      "Mass, speed, and energy",
      "Momentum, displacement, and electric field intensity",
      "Work, power, and pressure",
      "Temperature, distance, and density"
    ],
    correctAnswer: "B",
    explanation: "Momentum, displacement, and electric field intensity each require both magnitude and direction.",
    underlyingConcept: "Classification of physical quantities into scalars and vectors.",
    distractorNotes: [
      "All three are scalars.",
      "Correct: All three possess magnitude and spatial direction.",
      "Work, power, and pressure are scalar quantities.",
      "Temperature, distance, and density are scalars."
    ],
    furtherPracticeTip: "Pair displacement/velocity/acceleration/force/momentum/field as vectors.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-008",
    topic: "Mechanics & Motion",
    subtopic: "Newton's Laws & Momentum",
    learningObjective: "Apply principle of moments in rotational equilibrium.",
    question: "A uniform metre rule pivots at the 50 cm mark. A 40 N weight hangs at the 20 cm mark. What weight at the 80 cm mark balances the rule?",
    options: ["20 N", "30 N", "40 N", "60 N"],
    correctAnswer: "C",
    explanation: "Clockwise distance = 80 - 50 = 30 cm; anticlockwise distance = 50 - 20 = 30 cm. Since distances are equal, balancing weight = 40 N.",
    underlyingConcept: "Equilibrium of moments: Σ(F₁d₁) = Σ(F₂d₂).",
    distractorNotes: [
      "20 N uses 20 cm instead of distance from pivot (50 - 20 = 30 cm).",
      "30 N uses distance instead of weight.",
      "Correct: Equal lever arms (30 cm each side) require equal weights (40 N).",
      "60 N miscalculates ratios."
    ],
    furtherPracticeTip: "Always measure lever arm distance FROM THE PIVOT, not from the 0 cm end.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-009",
    topic: "Mechanics & Motion",
    subtopic: "Work, Energy & Machines",
    learningObjective: "Compute elastic potential energy using Hooke's Law.",
    question: "A spring of force constant 400 N/m is stretched by 0.05 m within its elastic limit. Calculate the elastic potential energy stored.",
    mathExpression: "E = \\frac{1}{2}ke^2",
    options: ["0.5 J", "1.0 J", "2.0 J", "10.0 J"],
    correctAnswer: "A",
    explanation: "E = 0.5 × 400 × (0.05)² = 200 × 0.0025 = 0.5 J.",
    underlyingConcept: "Elastic potential energy E = (1/2)ke².",
    distractorNotes: [
      "Correct: 0.5 × 400 × 0.0025 = 0.5 J.",
      "1.0 J forgets the 1/2 factor (ke²).",
      "2.0 J miscalculates 0.05².",
      "10.0 J computes 0.5 × 400 × 0.05 without squaring extension."
    ],
    furtherPracticeTip: "Convert extension from cm to metres before squaring.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-010",
    topic: "Mechanics & Motion",
    subtopic: "Kinematics & Projectiles",
    learningObjective: "Calculate resultant of two perpendicular vectors.",
    question: "Two forces of 9 N and 12 N act perpendicularly at a point. What is the magnitude of their resultant?",
    options: ["3 N", "15 N", "21 N", "108 N"],
    correctAnswer: "B",
    explanation: "Resultant R = √(9² + 12²) = √(81 + 144) = √225 = 15 N.",
    underlyingConcept: "Pythagorean resultant of orthogonal vectors.",
    distractorNotes: [
      "3 N subtracts 12 - 9 (anti-parallel case).",
      "Correct: 9-12-15 is a 3× scaled 3-4-5 right triangle.",
      "21 N adds 9 + 12 (parallel case).",
      "108 N multiplies 9 × 12."
    ],
    furtherPracticeTip: "Notice 3-4-5 multiples (6-8-10, 9-12-15) for rapid mental calculation.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-011",
    topic: "Mechanics & Motion",
    subtopic: "Newton's Laws & Momentum",
    learningObjective: "Calculate upthrust using Archimedes' principle.",
    question: "A metal block weighs 45 N in air and 33 N when fully submerged in water. What is the upthrust acting on it?",
    options: ["12 N", "33 N", "45 N", "78 N"],
    correctAnswer: "A",
    explanation: "Upthrust equals apparent loss of weight in fluid: U = W_air - W_water = 45 - 33 = 12 N.",
    underlyingConcept: "Archimedes' principle and apparent weight loss.",
    distractorNotes: [
      "Correct: 45 N - 33 N = 12 N.",
      "33 N is the apparent submerged weight.",
      "45 N is the true weight in air.",
      "78 N adds the two weights."
    ],
    furtherPracticeTip: "Relative density = Weight in air / Upthrust in water.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-012",
    topic: "Mechanics & Motion",
    subtopic: "Work, Energy & Machines",
    learningObjective: "Apply conservation of mechanical energy in free fall.",
    question: "A 2 kg stone falls freely from a height of 20 m. Find its kinetic energy just before hitting the ground. (g = 10 m/s²)",
    options: ["40 J", "200 J", "400 J", "800 J"],
    correctAnswer: "C",
    explanation: "By conservation of energy, KE at impact equals initial PE: mgh = 2 × 10 × 20 = 400 J.",
    underlyingConcept: "Gravitational PE to kinetic energy conversion.",
    distractorNotes: [
      "40 J omits g = 10 m/s².",
      "200 J omits mass m = 2 kg.",
      "Correct: mgh = 2 × 10 × 20 = 400 J.",
      "800 J doubles mgh."
    ],
    furtherPracticeTip: "Use PE_top = KE_bottom when air resistance is neglected.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-01"
  },
  {
    id: "jamb-phy-013",
    topic: "Mechanics & Motion",
    subtopic: "Kinematics & Projectiles",
    learningObjective: "Determine centripetal acceleration in uniform circular motion.",
    question: "A stone of mass 0.5 kg moves in a horizontal circle of radius 2 m at 6 m/s. Calculate the centripetal force.",
    mathExpression: "F_c = \\frac{mv^2}{r}",
    options: ["1.5 N", "3.0 N", "9.0 N", "18.0 N"],
    correctAnswer: "C",
    explanation: "F_c = (0.5 × 6²) / 2 = (0.5 × 36) / 2 = 18 / 2 = 9.0 N.",
    underlyingConcept: "Centripetal force requirement mv²/r.",
    distractorNotes: [
      "1.5 N fails to square velocity v = 6.",
      "3.0 N divides v/r wrongly.",
      "Correct: (0.5 × 36)/2 = 9.0 N.",
      "18.0 N forgets to divide by r = 2 m."
    ],
    furtherPracticeTip: "Remember v is squared in mv²/r.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-01"
  },

  // Thermal Physics & Gas Laws (9)
  {
    id: "jamb-phy-014",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Specific Heat & Latent Heat",
    learningObjective: "Compute heat energy absorbed during temperature rise.",
    question: "How much heat is required to raise the temperature of 2 kg of water from 25°C to 75°C? (c = 4200 J kg⁻¹ K⁻¹)",
    mathExpression: "Q = mc\\Delta\\theta",
    options: ["210 kJ", "420 kJ", "630 kJ", "840 kJ"],
    correctAnswer: "B",
    explanation: "Δθ = 75 - 25 = 50 K. Q = 2 × 4200 × 50 = 420,000 J = 420 kJ.",
    underlyingConcept: "Specific heat capacity equation Q = mcΔθ.",
    distractorNotes: [
      "210 kJ uses m = 1 kg or Δθ = 25 K.",
      "Correct: 2 × 4200 × 50 = 420 kJ.",
      "630 kJ uses 75°C instead of Δθ = 50°C.",
      "840 kJ doubles the result."
    ],
    furtherPracticeTip: "Always subtract T_initial from T_final to get Δθ.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-015",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Specific Heat & Latent Heat",
    learningObjective: "Calculate energy required for isothermal phase change.",
    question: "Calculate the heat needed to melt 0.5 kg of ice at 0°C completely into water at 0°C. (Specific latent heat of fusion = 3.36 × 10⁵ J/kg)",
    options: ["1.68 × 10⁵ J", "3.36 × 10⁵ J", "6.72 × 10⁵ J", "8.40 × 10⁴ J"],
    correctAnswer: "A",
    explanation: "Q = mL = 0.5 × 3.36 × 10⁵ = 1.68 × 10⁵ J.",
    underlyingConcept: "Latent heat of fusion Q = mL.",
    distractorNotes: [
      "Correct: 0.5 × 3.36×10⁵ = 1.68×10⁵ J.",
      "3.36 × 10⁵ J is for 1.0 kg.",
      "6.72 × 10⁵ J divides by 0.5 instead of multiplying.",
      "8.40 × 10⁴ J divides by 4 instead of 2."
    ],
    furtherPracticeTip: "During melting or boiling, temperature stays constant so Δθ = 0.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-016",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Ideal Gas Laws",
    learningObjective: "Apply Kelvin temperature in Charles' Law.",
    question: "A fixed mass of gas occupies 300 cm³ at 27°C. What volume will it occupy at 127°C if pressure remains constant?",
    mathExpression: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
    options: ["400 cm³", "225 cm³", "1411 cm³", "350 cm³"],
    correctAnswer: "A",
    explanation: "Convert to Kelvin: T₁ = 27 + 273 = 300 K, T₂ = 127 + 273 = 400 K. V₂ = 300 × (400 / 300) = 400 cm³.",
    underlyingConcept: "Charles' Law requires absolute Kelvin temperatures.",
    distractorNotes: [
      "Correct: 300 × (400/300) = 400 cm³.",
      "225 cm³ inverts the temperature ratio T₁/T₂.",
      "1411 cm³ wrongly uses °C directly (300 × 127 / 27).",
      "350 cm³ estimates inaccurately."
    ],
    furtherPracticeTip: "NEVER plug °C into gas laws—always add 273 first.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-017",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Thermal Expansion",
    learningObjective: "Relate linear, superficial, and cubic expansivities.",
    question: "A metal has linear expansivity α = 1.2 × 10⁻⁵ K⁻¹. What is its cubic (volume) expansivity γ?",
    options: ["1.2 × 10⁻⁵ K⁻¹", "2.4 × 10⁻⁵ K⁻¹", "3.6 × 10⁻⁵ K⁻¹", "0.4 × 10⁻⁵ K⁻¹"],
    correctAnswer: "C",
    explanation: "For isotropic solids, cubic expansivity γ = 3α = 3 × 1.2 × 10⁻⁵ = 3.6 × 10⁻⁵ K⁻¹.",
    underlyingConcept: "Isotropic relation β = 2α (area) and γ = 3α (volume).",
    distractorNotes: [
      "1.2 × 10⁻⁵ is linear expansivity α.",
      "2.4 × 10⁻⁵ is superficial (area) expansivity β = 2α.",
      "Correct: γ = 3α = 3.6 × 10⁻⁵ K⁻¹.",
      "0.4 × 10⁻⁵ divides by 3 instead of multiplying."
    ],
    furtherPracticeTip: "1D = α, 2D = 2α, 3D = 3α.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-018",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Ideal Gas Laws",
    learningObjective: "Apply Boyle's Law at constant temperature.",
    question: "A gas of volume 400 cm³ at 760 mmHg is compressed isothermally to 250 cm³. Calculate the new pressure.",
    options: ["475 mmHg", "1010 mmHg", "1216 mmHg", "1520 mmHg"],
    correctAnswer: "C",
    explanation: "P₁V₁ = P₂V₂ gives P₂ = (760 × 400) / 250 = 760 × 1.6 = 1216 mmHg.",
    underlyingConcept: "Boyle's inverse pressure-volume law.",
    distractorNotes: [
      "475 mmHg inverts volume ratio (volume decreased so pressure must rise).",
      "1010 mmHg adds linear difference.",
      "Correct: (760 × 400)/250 = 1216 mmHg.",
      "1520 mmHg corresponds to halving the volume to 200 cm³."
    ],
    furtherPracticeTip: "Sanity check: smaller volume at fixed T always means higher pressure.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-019",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Specific Heat & Latent Heat",
    learningObjective: "Understand heat transfer mechanisms.",
    question: "Which mode of heat transfer does NOT require a material medium?",
    options: ["Conduction", "Convection", "Radiation", "Evaporation"],
    correctAnswer: "C",
    explanation: "Thermal radiation propagates as infrared electromagnetic waves and travels through a vacuum (such as sunlight reaching Earth).",
    underlyingConcept: "Electromagnetic heat transfer vs particle-mediated conduction/convection.",
    distractorNotes: [
      "Conduction relies on lattice vibrations and free electrons in matter.",
      "Convection relies on bulk fluid circulation.",
      "Correct: Radiation travels freely across vacuum.",
      "Evaporation requires liquid molecules escaping a surface."
    ],
    furtherPracticeTip: "Link Thermos flask vacuum wall to blocking conduction & convection.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-020",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Specific Heat & Latent Heat",
    learningObjective: "Compute heat capacity from specific heat capacity.",
    question: "An aluminum pot of mass 1.5 kg has specific heat capacity 900 J kg⁻¹ K⁻¹. What is its thermal (heat) capacity?",
    options: ["600 J/K", "900 J/K", "1350 J/K", "1500 J/K"],
    correctAnswer: "C",
    explanation: "Heat capacity C = m × c = 1.5 × 900 = 1350 J/K.",
    underlyingConcept: "Distinction between specific heat capacity c and heat capacity C = mc.",
    distractorNotes: [
      "600 divides 900 by 1.5.",
      "900 is per-kg specific heat.",
      "Correct: C = 1.5 × 900 = 1350 J/K.",
      "1500 adds numerical values wrongly."
    ],
    furtherPracticeTip: "Check units: J/K (heat capacity) vs J kg⁻¹ K⁻¹ (specific heat).",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-021",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Thermal Expansion",
    learningObjective: "Calculate linear expansion of a rod.",
    question: "A steel rail 20 m long is heated from 15°C to 45°C. Find the increase in length. (α = 1.2 × 10⁻⁵ K⁻¹)",
    options: ["3.6 mm", "7.2 mm", "10.8 mm", "14.4 mm"],
    correctAnswer: "B",
    explanation: "ΔL = α L₀ Δθ = 1.2 × 10⁻⁵ × 20 × 30 = 7.2 × 10⁻³ m = 7.2 mm.",
    underlyingConcept: "Linear thermal expansion ΔL = αL₀Δθ.",
    distractorNotes: [
      "3.6 mm uses Δθ = 15°C.",
      "Correct: 7.2×10⁻³ m = 7.2 mm.",
      "10.8 mm uses T_final = 45°C instead of Δθ = 30°C.",
      "14.4 mm doubles ΔL."
    ],
    furtherPracticeTip: "10⁻³ m = 1 mm makes metric thermal expansion conversions fast.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-02"
  },
  {
    id: "jamb-phy-022",
    topic: "Thermal Physics & Gas Laws",
    subtopic: "Ideal Gas Laws",
    learningObjective: "Identify anomalous expansion of water.",
    question: "Water achieves its maximum density at approximately what temperature?",
    options: ["0°C", "4°C", "10°C", "100°C"],
    correctAnswer: "B",
    explanation: "Because hydrogen bonding forms open hexagonal lattices below 4°C, liquid water contracts down to 4°C and is densest at 4°C.",
    underlyingConcept: "Anomalous thermal expansion of water between 0°C and 4°C.",
    distractorNotes: [
      "At 0°C water expands upon freezing into lower-density ice.",
      "Correct: Maximum density occurs at 4°C.",
      "Above 4°C water expands normally and density drops.",
      "At 100°C water boils."
    ],
    furtherPracticeTip: "Explain why ponds freeze from the top down using the 4°C density peak.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-02"
  },

  // Waves, Sound & Optics (11)
  {
    id: "jamb-phy-023",
    topic: "Waves, Sound & Optics",
    subtopic: "Wave Equation",
    learningObjective: "Calculate wavelength from wave speed and frequency.",
    question: "A radio transmitter broadcasts at 6 MHz. What is the wavelength of the waves? (c = 3.0 × 10⁸ m/s)",
    mathExpression: "v = f\\lambda",
    options: ["5 m", "20 m", "50 m", "180 m"],
    correctAnswer: "C",
    explanation: "f = 6 × 10⁶ Hz. λ = c / f = (3.0 × 10⁸) / (6 × 10⁶) = 0.5 × 10² = 50 m.",
    underlyingConcept: "Universal wave equation v = fλ with MHz prefix (10⁶).",
    distractorNotes: [
      "5 m misplaces a factor of 10.",
      "20 m confuses 15 MHz with 6 MHz.",
      "Correct: 300×10⁶ / 6×10⁶ = 50 m.",
      "180 m multiplies wrongly."
    ],
    furtherPracticeTip: "Write MHz as ×10⁶ Hz and kHz as ×10³ Hz immediately.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-024",
    topic: "Waves, Sound & Optics",
    subtopic: "Reflection & Refraction",
    learningObjective: "Determine critical angle from refractive index.",
    question: "The refractive index of diamond is approximately 2.4 (or glass is 1.5). For a glass prism with n = 1.5, what equals sin C, where C is the critical angle in air?",
    options: ["1.5", "0.67", "0.50", "0.75"],
    correctAnswer: "B",
    explanation: "sin C = 1 / n = 1 / 1.5 = 2/3 ≈ 0.67.",
    underlyingConcept: "Total internal reflection critical angle relation sin C = 1/n.",
    distractorNotes: [
      "sin C cannot exceed 1.",
      "Correct: 1 / 1.5 = 2/3 ≈ 0.67.",
      "0.50 corresponds to n = 2.0.",
      "0.75 corresponds to n = 1.33 (water)."
    ],
    furtherPracticeTip: "Recall sin C = 1/n whenever light goes from denser to rarer medium.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-025",
    topic: "Waves, Sound & Optics",
    subtopic: "Lenses & Optical Instruments",
    learningObjective: "Calculate image distance using the thin lens equation.",
    question: "An object stands 30 cm in front of a converging lens of focal length 20 cm. Where is the real image formed?",
    mathExpression: "\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}",
    options: ["12 cm", "40 cm", "60 cm", "15 cm"],
    correctAnswer: "C",
    explanation: "1/v = 1/f - 1/u = 1/20 - 1/30 = (3 - 2)/60 = 1/60, so v = 60 cm.",
    underlyingConcept: "Real-is-positive thin lens equation.",
    distractorNotes: [
      "12 cm adds 1/20 + 1/30 instead of subtracting.",
      "40 cm doubles f without computing 1/v.",
      "Correct: v = 60 cm (real and magnified 2×).",
      "15 cm miscalculates fractions."
    ],
    furtherPracticeTip: "When f < u < 2f for a converging lens, the real image forms beyond 2f.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-026",
    topic: "Waves, Sound & Optics",
    subtopic: "Wave Equation",
    learningObjective: "Calculate fundamental frequency of a closed organ pipe.",
    question: "An air column in a pipe closed at one end resonates to a fundamental frequency when its length is 0.25 m. If speed of sound is 340 m/s, find the frequency.",
    options: ["170 Hz", "340 Hz", "680 Hz", "1360 Hz"],
    correctAnswer: "B",
    explanation: "For a closed pipe at fundamental mode, L = λ/4, so λ = 4 × 0.25 = 1.0 m. Frequency f = v / λ = 340 / 1.0 = 340 Hz.",
    underlyingConcept: "Closed pipe fundamental standing wave L = λ/4.",
    distractorNotes: [
      "170 Hz uses λ = 8L.",
      "Correct: λ = 4(0.25) = 1.0 m, f = 340 Hz.",
      "680 Hz applies the open-pipe formula L = λ/2.",
      "1360 Hz divides by 0.25 directly without multiplying by 4."
    ],
    furtherPracticeTip: "Closed pipe: L = λ/4; Open pipe: L = λ/2.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-027",
    topic: "Waves, Sound & Optics",
    subtopic: "Wave Equation",
    learningObjective: "Apply echo timing for distance measurement.",
    question: "A boy claps near a cliff and hears the echo 1.4 s later. If sound travels at 330 m/s, how far away is the cliff?",
    options: ["231 m", "462 m", "330 m", "115.5 m"],
    correctAnswer: "A",
    explanation: "Sound travels to the cliff and back (2d = v × t). Thus d = (330 × 1.4) / 2 = 462 / 2 = 231 m.",
    underlyingConcept: "Round-trip echo distance d = vt/2.",
    distractorNotes: [
      "Correct: (330 × 1.4)/2 = 231 m.",
      "462 m forgets to divide round-trip distance by 2.",
      "330 m assumes t = 2 s.",
      "115.5 m divides by 4."
    ],
    furtherPracticeTip: "Echo and sonar ALWAYS cover 2d (there and back).",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-028",
    topic: "Waves, Sound & Optics",
    subtopic: "Lenses & Optical Instruments",
    learningObjective: "Correct vision defects with appropriate lenses.",
    question: "Short-sightedness (myopia) is corrected by wearing glasses fitted with which type of lens?",
    options: ["Converging (convex) lens", "Diverging (concave) lens", "Cylindrical lens", "Plano-convex prism"],
    correctAnswer: "B",
    explanation: "In myopia, parallel rays focus in front of the retina; a diverging (concave) lens spreads rays slightly so they focus cleanly onto the retina.",
    underlyingConcept: "Optical correction of myopia vs hypermetropia.",
    distractorNotes: [
      "Converging lenses correct long-sightedness (hypermetropia).",
      "Correct: Diverging lenses push the focal point back onto the retina.",
      "Cylindrical lenses correct astigmatism.",
      "Prisms deflect beams rather than adjusting refractive power."
    ],
    furtherPracticeTip: "Myopia -> Diverging (Concave); Hypermetropia -> Converging (Convex).",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-029",
    topic: "Waves, Sound & Optics",
    subtopic: "Reflection & Refraction",
    learningObjective: "Relate real and apparent depth to refractive index.",
    question: "A coin sits at the bottom of a tank of water (n = 4/3) of depth 12 cm. What is its apparent depth viewed vertically?",
    options: ["9 cm", "16 cm", "8 cm", "3 cm"],
    correctAnswer: "A",
    explanation: "n = Real Depth / Apparent Depth, so Apparent Depth = 12 / (4/3) = 12 × (3/4) = 9 cm.",
    underlyingConcept: "Refractive index as ratio of real depth to apparent depth.",
    distractorNotes: [
      "Correct: 12 × 3/4 = 9 cm.",
      "16 cm multiplies by 4/3 (making apparent depth deeper than actual).",
      "8 cm miscomputes.",
      "3 cm gives the upward displacement (12 - 9), not the apparent depth."
    ],
    furtherPracticeTip: "Check: apparent depth is always LESS than real depth when viewing from air.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-030",
    topic: "Waves, Sound & Optics",
    subtopic: "Wave Equation",
    learningObjective: "Identify wave properties unique to transverse waves.",
    question: "Which phenomenon distinguishes transverse waves (such as light) from longitudinal waves (such as sound)?",
    options: ["Reflection", "Refraction", "Diffraction", "Polarization"],
    correctAnswer: "D",
    explanation: "Only transverse waves can be polarized because their oscillations occur perpendicular to propagation and can be restricted to a single plane.",
    underlyingConcept: "Polarization as the diagnostic test for transverse waves.",
    distractorNotes: [
      "Both sound and light reflect.",
      "Both sound and light refract.",
      "Both sound and light diffract.",
      "Correct: Longitudinal oscillations along propagation cannot be polarized."
    ],
    furtherPracticeTip: "All waves reflect/refract/diffract/interfere; only transverse waves polarize.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-031",
    topic: "Waves, Sound & Optics",
    subtopic: "Wave Equation",
    learningObjective: "Compute beat frequency from two close tones.",
    question: "Two tuning forks of frequencies 256 Hz and 260 Hz are sounded together. How many beats are heard in 3 seconds?",
    options: ["4", "8", "12", "780"],
    correctAnswer: "C",
    explanation: "Beat frequency = |260 - 256| = 4 Hz (4 beats per second). In 3 seconds, total beats = 4 × 3 = 12.",
    underlyingConcept: "Beat frequency f_beat = |f₁ - f₂|.",
    distractorNotes: [
      "4 is the number of beats in 1 second, not 3 seconds.",
      "8 is for 2 seconds.",
      "Correct: 4 beats/s × 3 s = 12 beats.",
      "780 sums frequencies wrongly."
    ],
    furtherPracticeTip: "Read the time window carefully after finding |f₁ - f₂|.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-032",
    topic: "Waves, Sound & Optics",
    subtopic: "Reflection & Refraction",
    learningObjective: "Determine image count between inclined plane mirrors.",
    question: "How many images are formed when an object is placed between two plane mirrors inclined at 60°?",
    options: ["4", "5", "6", "7"],
    correctAnswer: "B",
    explanation: "Number of images n = (360° / θ) - 1 = (360 / 60) - 1 = 6 - 1 = 5.",
    underlyingConcept: "Multiple reflection formula n = (360/θ) - 1.",
    distractorNotes: [
      "4 corresponds to 72°.",
      "Correct: 6 - 1 = 5 images.",
      "6 forgets to subtract 1 (the object itself).",
      "7 corresponds to 45°."
    ],
    furtherPracticeTip: "Don't forget the '- 1' in (360°/θ) - 1.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-03"
  },
  {
    id: "jamb-phy-033",
    topic: "Waves, Sound & Optics",
    subtopic: "Lenses & Optical Instruments",
    learningObjective: "Calculate optical power in dioptres.",
    question: "What is the power of a diverging lens of focal length 25 cm?",
    options: ["+4.0 D", "-4.0 D", "+0.04 D", "-2.5 D"],
    correctAnswer: "B",
    explanation: "Convert f to metres: -0.25 m (negative for diverging). Power P = 1 / (-0.25) = -4.0 D.",
    underlyingConcept: "Lens power P = 1 / f(in metres) with sign convention.",
    distractorNotes: [
      "+4.0 D applies to a converging lens.",
      "Correct: Diverging lens has negative focal length and P = -4.0 D.",
      "+0.04 D forgets to convert cm to metres.",
      "-2.5 D divides by 0.4 instead of 0.25."
    ],
    furtherPracticeTip: "Always convert focal length to METRES before taking 1/f.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-03"
  },

  // Electricity, Magnetism & Modern Physics (11)
  {
    id: "jamb-phy-034",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Ohm's Law & Circuits",
    learningObjective: "Compute equivalent resistance in parallel networks.",
    question: "Two resistors of 6 Ω and 3 Ω are connected in parallel across a 12 V battery. Find the total current drawn.",
    options: ["1.33 A", "2.0 A", "6.0 A", "9.0 A"],
    correctAnswer: "C",
    explanation: "Parallel R = (6 × 3)/(6 + 3) = 18/9 = 2 Ω. Total current I = V / R = 12 / 2 = 6.0 A.",
    underlyingConcept: "Parallel resistance product-over-sum and Ohm's Law.",
    distractorNotes: [
      "1.33 A treats resistors as series (12 / 9).",
      "2.0 A is the current through the 6 Ω branch alone (or equals R_eq).",
      "Correct: R_eq = 2 Ω, so I = 12/2 = 6.0 A.",
      "9.0 A adds resistance values."
    ],
    furtherPracticeTip: "Parallel total resistance is always smaller than the smallest branch resistor.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-035",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Ohm's Law & Circuits",
    learningObjective: "Determine terminal potential difference with internal resistance.",
    question: "A cell of EMF 3.0 V and internal resistance 1.0 Ω drives a 5.0 Ω external resistor. Find the terminal voltage.",
    mathExpression: "I = \\frac{E}{R + r}, \\quad V = IR",
    options: ["0.5 V", "2.5 V", "3.0 V", "3.6 V"],
    correctAnswer: "B",
    explanation: "I = 3.0 / (5.0 + 1.0) = 0.5 A. Terminal p.d. V = IR = 0.5 × 5.0 = 2.5 V.",
    underlyingConcept: "Lost volts Ir vs external terminal voltage V = E - Ir.",
    distractorNotes: [
      "0.5 V is the 'lost volts' across internal resistance.",
      "Correct: 3.0 - 0.5(1.0) = 2.5 V.",
      "3.0 V is open-circuit EMF.",
      "3.6 V exceeds EMF."
    ],
    furtherPracticeTip: "Remember E = I(R + r) = V_ext + V_lost.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-036",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Ohm's Law & Circuits",
    learningObjective: "Calculate electrical energy cost in kilowatt-hours.",
    question: "An electric iron rated 1.5 kW operates for 4 hours. At ₦60 per kWh, what is the electricity cost?",
    options: ["₦90", "₦240", "₦360", "₦900"],
    correctAnswer: "C",
    explanation: "Energy = 1.5 kW × 4 h = 6.0 kWh. Cost = 6.0 × ₦60 = ₦360.",
    underlyingConcept: "Commercial energy billing in kWh.",
    distractorNotes: [
      "₦90 multiplies 1.5 × 60 (ignores 4 hours).",
      "₦240 multiplies 4 × 60 (ignores 1.5 kW).",
      "Correct: 6 kWh × ₦60 = ₦360.",
      "₦900 miscalculates decimal."
    ],
    furtherPracticeTip: "Multiply kW × hours first to get kWh units.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-037",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Electromagnetic Induction",
    learningObjective: "Apply ideal transformer turns ratio.",
    question: "An ideal step-down transformer has 1000 primary turns and 50 secondary turns. If input is 240 V AC, what is the output voltage?",
    mathExpression: "\\frac{V_s}{V_p} = \\frac{N_s}{N_p}",
    options: ["6 V", "12 V", "24 V", "4800 V"],
    correctAnswer: "B",
    explanation: "V_s = 240 × (50 / 1000) = 240 / 20 = 12 V.",
    underlyingConcept: "Transformer turns-to-voltage proportionality.",
    distractorNotes: [
      "6 V uses 25 turns.",
      "Correct: 240 × (50/1000) = 12 V.",
      "24 V uses 100 turns.",
      "4800 V inverts the ratio (step-up instead of step-down)."
    ],
    furtherPracticeTip: "Fewer secondary turns = step-down = lower output voltage.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-038",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Ohm's Law & Circuits",
    learningObjective: "Find equivalent capacitance in series.",
    question: "Two capacitors of 6 μF and 12 μF are connected in series. What is the effective capacitance?",
    options: ["4 μF", "9 μF", "18 μF", "72 μF"],
    correctAnswer: "A",
    explanation: "In series, 1/C = 1/6 + 1/12 = 3/12 = 1/4, so C = 4 μF.",
    underlyingConcept: "Series capacitor addition mirrors parallel resistors.",
    distractorNotes: [
      "Correct: (6 × 12)/(6 + 12) = 72/18 = 4 μF.",
      "9 μF takes the arithmetic mean.",
      "18 μF treats them as parallel (C₁ + C₂).",
      "72 μF forgets to divide by 18."
    ],
    furtherPracticeTip: "Capacitors add in parallel and combine reciprocally in series—opposite of resistors.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-039",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Radioactivity & Photoelectric Effect",
    learningObjective: "Calculate remaining mass using half-life.",
    question: "A radioactive isotope has a half-life of 6 hours. Starting with 80 g, how much remains undecayed after 24 hours?",
    options: ["5 g", "10 g", "20 g", "40 g"],
    correctAnswer: "A",
    explanation: "Number of half-lives n = 24 / 6 = 4. Remaining mass = 80 × (1/2)⁴ = 80 / 16 = 5 g.",
    underlyingConcept: "Exponential decay N = N₀(1/2)^(t / t_{1/2}).",
    distractorNotes: [
      "Correct: 80 → 40 → 20 → 10 → 5 g over 4 half-lives.",
      "10 g corresponds to 3 half-lives (18 hours).",
      "20 g corresponds to 2 half-lives (12 hours).",
      "40 g corresponds to 1 half-life (6 hours)."
    ],
    furtherPracticeTip: "Count half-life intervals sequentially: N₀ -> N₀/2 -> N₀/4 -> ...",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-040",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Radioactivity & Photoelectric Effect",
    learningObjective: "Apply Einstein's photoelectric equation.",
    question: "Light photons of energy 4.2 eV strike a metal whose work function is 2.3 eV. Find the maximum kinetic energy of emitted photoelectrons.",
    mathExpression: "K_{\\max} = hf - \\phi",
    options: ["1.9 eV", "2.3 eV", "4.2 eV", "6.5 eV"],
    correctAnswer: "A",
    explanation: "K_max = hf - φ = 4.2 eV - 2.3 eV = 1.9 eV.",
    underlyingConcept: "Conservation of photon energy in photoelectric emission.",
    distractorNotes: [
      "Correct: 4.2 - 2.3 = 1.9 eV.",
      "2.3 eV is the work function.",
      "4.2 eV is the incident photon energy.",
      "6.5 eV adds instead of subtracting."
    ],
    furtherPracticeTip: "Ensure incident photon energy exceeds work function before emission occurs.",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-041",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Electromagnetic Induction",
    learningObjective: "Understand Lenz's Law and energy conservation.",
    question: "Lenz's Law of electromagnetic induction is a direct consequence of which fundamental conservation principle?",
    options: [
      "Conservation of electric charge",
      "Conservation of energy",
      "Conservation of linear momentum",
      "Conservation of angular momentum"
    ],
    correctAnswer: "B",
    explanation: "Lenz's Law states induced current opposes the flux change causing it, meaning mechanical work must be done against magnetic opposition to generate electrical energy—preserving energy conservation.",
    underlyingConcept: "Physical basis of Lenz's Law.",
    distractorNotes: [
      "Kirchhoff's current law embodies charge conservation.",
      "Correct: Opposing the motion prevents free perpetual energy creation.",
      "Momentum conservation governs collisions.",
      "Angular momentum governs rotational systems."
    ],
    furtherPracticeTip: "Remember: opposition in Lenz's law = mechanical work input equals electrical output.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-042",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Ohm's Law & Circuits",
    learningObjective: "Calculate AC impedance in an RL series circuit.",
    question: "A 6 Ω resistor is connected in series with an inductor of inductive reactance 8 Ω across an AC supply. What is the circuit impedance?",
    mathExpression: "Z = \\sqrt{R^2 + X_L^2}",
    options: ["2 Ω", "10 Ω", "14 Ω", "48 Ω"],
    correctAnswer: "B",
    explanation: "Impedance Z = √(R² + X_L²) = √(6² + 8²) = √100 = 10 Ω.",
    underlyingConcept: "Phasor impedance in series RL AC circuits.",
    distractorNotes: [
      "2 Ω subtracts X_L - R.",
      "Correct: √(36 + 64) = 10 Ω.",
      "14 Ω adds R + X_L linearly (ignoring 90° phase shift).",
      "48 Ω multiplies R × X_L."
    ],
    furtherPracticeTip: "Use Z = √(R² + (X_L - X_C)²) for full RLC series circuits.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-043",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Radioactivity & Photoelectric Effect",
    learningObjective: "Balance nuclear decay equations for alpha emission.",
    question: "When Uranium-238 (atomic number 92) emits one alpha particle (⁴₂He), what are the mass number and atomic number of the daughter nucleus?",
    options: ["234 and 90", "238 and 93", "234 and 92", "236 and 88"],
    correctAnswer: "A",
    explanation: "Alpha decay removes 4 nucleons (238 - 4 = 234) and 2 protons (92 - 2 = 90), producing Thorium-234.",
    underlyingConcept: "Conservation of nucleon and proton numbers in alpha decay.",
    distractorNotes: [
      "Correct: A drops by 4, Z drops by 2.",
      "238 and 93 corresponds to beta-minus emission.",
      "Leaves Z unchanged incorrectly.",
      "Subtracts wrong counts."
    ],
    furtherPracticeTip: "Alpha (-4, -2); Beta-minus (0, +1); Gamma (0, 0).",
    difficulty: "easy",
    syllabusReference: "JAMB-PHY-04"
  },
  {
    id: "jamb-phy-044",
    topic: "Electricity, Magnetism & Modern Physics",
    subtopic: "Electromagnetic Induction",
    learningObjective: "Calculate magnetic force on a current-carrying conductor.",
    question: "A straight wire 0.5 m long carries 4 A perpendicular to a uniform magnetic field of flux density 0.3 T. Calculate the magnetic force on the wire.",
    mathExpression: "F = BIL\\sin\\theta",
    options: ["0.6 N", "1.2 N", "2.4 N", "6.0 N"],
    correctAnswer: "A",
    explanation: "F = B I L sin 90° = 0.3 × 4 × 0.5 × 1 = 0.6 N.",
    underlyingConcept: "Lorentz magnetic force F = BIL sin θ.",
    distractorNotes: [
      "Correct: 0.3 × 4 × 0.5 = 0.6 N.",
      "1.2 N omits L = 0.5 m.",
      "2.4 N doubles 1.2.",
      "6.0 N misplaces the decimal point."
    ],
    furtherPracticeTip: "Perpendicular means sin 90° = 1; parallel means force = 0.",
    difficulty: "medium",
    syllabusReference: "JAMB-PHY-04"
  }
];

export const JAMB_PHYSICS_BANK = buildJambSubjectBank("physics", PHYSICS_SEEDS);
