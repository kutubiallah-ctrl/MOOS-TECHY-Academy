import { JambQuestionRecord } from "../../types/jambCbt";
import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const BIOLOGY_SEED: RawJambSeedItem[] = [
  {
    id: "jamb-bio-001",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Organelles & Microscopy",
    learningObjective: "Identify organelle functions in eukaryotic cells.",
    question: "Which organelle modifies, sorts, and packages proteins into vesicles for secretion out of a eukaryotic cell?",
    options: ["Ribosome", "Golgi apparatus", "Lysosome", "Centriole"],
    correctAnswer: "B",
    explanation: "The Golgi apparatus receives proteins from the endoplasmic reticulum, modifies them (e.g., glycosylation), and packages them into secretory vesicles.",
    underlyingConcept: "Endomembrane protein trafficking from rough ER through Golgi cisternae to exocytosis.",
    distractorNotes: [
      "Ribosomes synthesize polypeptides rather than packaging them.",
      "Correct: Golgi apparatus modifies, sorts, and packages proteins.",
      "Lysosomes contain hydrolytic enzymes for intracellular digestion.",
      "Centrioles organize spindle microtubules during animal cell division."
    ],
    furtherPracticeTip: "Contrast rough ER, smooth ER, Golgi apparatus, and lysosomes in a one-line table.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-002",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Organelles & Microscopy",
    learningObjective: "Distinguish prokaryotic and eukaryotic cell structures.",
    question: "A feature shared by both prokaryotic bacterial cells and eukaryotic plant cells is the presence of:",
    options: ["Nuclear membrane", "Mitochondria", "Ribosomes", "Chloroplasts"],
    correctAnswer: "C",
    explanation: "Both prokaryotes (70S) and eukaryotes (80S) require ribosomes to translate mRNA into proteins, whereas membrane-bound nuclei, mitochondria, and chloroplasts are absent in prokaryotes.",
    underlyingConcept: "Universal requirement for translation machinery across all cellular domains.",
    distractorNotes: [
      "Prokaryotes lack a true membrane-bound nucleus.",
      "Prokaryotes lack membrane-bound mitochondria.",
      "Correct: both domains possess ribosomes for protein synthesis.",
      "Chloroplasts are eukaryotic organelles absent in bacteria."
    ],
    furtherPracticeTip: "Check which organelles have double membranes (nucleus, mitochondrion, chloroplast).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-003",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Diffusion, Osmosis & Active Transport",
    learningObjective: "Predict osmotic effects on plant cells.",
    question: "When a peeled potato cylinder is placed in a concentrated sucrose solution, it becomes flaccid and loses mass because:",
    options: [
      "Sucrose enters the cell vacuole by osmosis",
      "Water moves out of the cell vacuole into the hypertonic solution",
      "Cellulose cell walls dissolve in sugar solution",
      "Active transport pumps water inward"
    ],
    correctAnswer: "B",
    explanation: "A concentrated sucrose solution is hypertonic relative to cell sap, so water moves out across the selectively permeable membrane down its water potential gradient (exosmosis).",
    underlyingConcept: "Osmosis moves water from higher water potential to lower water potential.",
    distractorNotes: [
      "Osmosis strictly refers to solvent (water) movement, not sucrose.",
      "Correct: exosmosis occurs into the hypertonic surroundings.",
      "Cellulose walls are tough and do not dissolve in sucrose.",
      "Water is not pumped inward by active transport in hypertonic media."
    ],
    furtherPracticeTip: "Link hypertonic -> plasmolysis/flaccidity and hypotonic -> turgidity.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-004",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Diffusion, Osmosis & Active Transport",
    learningObjective: "Distinguish active transport from passive movement.",
    question: "Root hair cells absorb nitrate ions from soil even when nitrate concentration inside the cell exceeds that in soil water by means of:",
    options: ["Simple diffusion", "Osmosis", "Active transport", "Imbibition"],
    correctAnswer: "C",
    explanation: "Moving mineral ions against a concentration gradient requires carrier proteins and ATP derived from cellular respiration—active transport.",
    underlyingConcept: "ATP-driven uphill solute transport across biological membranes.",
    distractorNotes: [
      "Diffusion only moves solutes down a concentration gradient.",
      "Osmosis applies exclusively to water movement.",
      "Correct: active transport moves ions against the gradient using ATP.",
      "Imbibition is surface water uptake by dry colloids such as seeds."
    ],
    furtherPracticeTip: "Note that waterlogging reduces soil O2, halting respiration and mineral active transport.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-005",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Cell Division",
    learningObjective: "Sequence stages of mitosis and meiosis.",
    question: "During which stage of meiosis does crossing over between homologous non-sister chromatids occur?",
    options: ["Prophase I", "Metaphase I", "Anaphase II", "Telophase I"],
    correctAnswer: "A",
    explanation: "Homologous chromosomes pair up (synapsis) and exchange genetic segments at chiasmata during Prophase I of meiosis.",
    underlyingConcept: "Meiotic recombination generates genetic variation before segregation.",
    distractorNotes: [
      "Correct: synapsis and chiasma exchange happen in Prophase I.",
      "Metaphase I aligns bivalents along the equatorial plate.",
      "Anaphase II separates sister chromatids.",
      "Telophase I reforms two haploid nuclei."
    ],
    furtherPracticeTip: "Differentiate Anaphase I (separates homologs) from Anaphase II (separates sister chromatids).",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-006",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Cell Division",
    learningObjective: "Compare chromosome numbers after mitosis and meiosis.",
    question: "If a diploid somatic cell of an organism has 2n = 24 chromosomes, how many chromosomes are present in each daughter cell after mitosis and after meiosis respectively?",
    options: ["24 and 12", "12 and 24", "48 and 24", "24 and 6"],
    correctAnswer: "A",
    explanation: "Mitosis is equational division preserving 2n = 24, whereas meiosis is reductional division halving the count to haploid n = 12.",
    underlyingConcept: "Mitosis maintains ploidy for growth/repair; meiosis produces haploid gametes.",
    distractorNotes: [
      "Correct: 24 after mitosis (diploid) and 12 after meiosis (haploid).",
      "Reverses the outcomes of mitosis and meiosis.",
      "48 would only occur transiently as chromatid doubling fails to separate.",
      "Meiosis halves chromosome number once, not to n/2."
    ],
    furtherPracticeTip: "Always track chromosome number by counting centromeres.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-007",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Organelles & Microscopy",
    learningObjective: "Calculate microscope magnification.",
    question: "A specimen whose actual diameter is 0.05 mm appears 20 mm wide when drawn. What is the magnification of the drawing?",
    mathExpression: "M = \\frac{\\text{Drawing size}}{\\text{Actual size}}",
    options: ["×40", "×400", "×4000", "×100"],
    correctAnswer: "B",
    explanation: "Magnification = 20 mm / 0.05 mm = 20 / (5/100) = 400 (×400).",
    underlyingConcept: "Magnification equals image size divided by object size in matching units.",
    distractorNotes: [
      "20 / 0.5 gives 40, misreading 0.05.",
      "Correct: 20 / 0.05 = 400.",
      "Adds an extra factor of 10.",
      "20 × 5 is not division by 0.05."
    ],
    furtherPracticeTip: "Convert μm and mm into the same unit before dividing.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-008",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Organelles & Microscopy",
    learningObjective: "Compare plant and animal cells.",
    question: "Which structure prevents an animal red blood cell from behaving like a plant cell in distilled water?",
    options: [
      "Absence of a rigid cellulose cell wall",
      "Absence of a plasma membrane",
      "Presence of a large central vacuole",
      "Presence of haemoglobin inside the nucleus"
    ],
    correctAnswer: "A",
    explanation: "Without a rigid cellulose wall to generate opposing turgor pressure, a red blood cell swells and bursts (haemolysis) in distilled water.",
    underlyingConcept: "Cell wall mechanical resistance limits osmotic expansion in plant cells.",
    distractorNotes: [
      "Correct: animal cells lack a cell wall, so osmotic lysis occurs in hypotonic media.",
      "Red blood cells do possess a plasma membrane.",
      "Large central vacuoles belong to mature plant cells.",
      "Mature mammalian erythrocytes lack a nucleus."
    ],
    furtherPracticeTip: "Recall haemolysis (RBCs bursting) vs crenation (RBCs shrinking).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-009",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Organelles & Microscopy",
    learningObjective: "Identify specialized tissue types in plants and animals.",
    question: "The vascular tissue in flowering plants responsible for translocating manufactured sucrose from leaves to roots is:",
    options: ["Xylem", "Phloem", "Cambium", "Collenchyma"],
    correctAnswer: "B",
    explanation: "Phloem sieve tubes and companion cells transport organic assimilates (sucrose and amino acids) from sources to sinks.",
    underlyingConcept: "Bidirectional phloem translocation versus unidirectional xylem water flow.",
    distractorNotes: [
      "Xylem conducts water and dissolved mineral salts upward.",
      "Correct: phloem translocates organic food substances.",
      "Cambium is meristematic tissue producing secondary xylem and phloem.",
      "Collenchyma provides flexible mechanical support."
    ],
    furtherPracticeTip: "Remember: Xylem = water/minerals; Phloem = food (Ph -> Food).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-010",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Diffusion, Osmosis & Active Transport",
    learningObjective: "Interpret animal osmoregulation structures.",
    question: "In freshwater Amoeba proteus, excess water entering continuously by osmosis is expelled by the:",
    options: ["Food vacuole", "Contractile vacuole", "Pseudopodium", "Pellicle"],
    correctAnswer: "B",
    explanation: "Freshwater protozoa maintain osmotic balance by collecting excess endosmotic water in a contractile vacuole and expelling it periodically.",
    underlyingConcept: "Osmoregulation prevents lysis in hypotonic freshwater habitats.",
    distractorNotes: [
      "Food vacuoles digest engulfed prey via phagocytosis.",
      "Correct: the contractile vacuole regulates water content.",
      "Pseudopodia function in locomotion and feeding.",
      "Amoeba lacks a rigid pellicle (Euglena/Paramecium possess pellicles)."
    ],
    furtherPracticeTip: "Marine amoebae are nearly isotonic with seawater and rarely need contractile vacuoles.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-011",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Organelles & Microscopy",
    learningObjective: "Identify structural levels of organization.",
    question: "Which sequence correctly lists levels of biological organization from simplest to most complex?",
    options: [
      "Cell -> Organ -> Tissue -> System",
      "Tissue -> Cell -> Organ -> System",
      "Cell -> Tissue -> Organ -> System",
      "Organelle -> Tissue -> Cell -> Organ"
    ],
    correctAnswer: "C",
    explanation: "Cells group into tissues, tissues combine into organs, organs coordinate into organ systems, and systems form an organism.",
    underlyingConcept: "Hierarchical biological complexity.",
    distractorNotes: [
      "Tissues precede organs.",
      "Cells precede tissues.",
      "Correct ascending hierarchy: Cell -> Tissue -> Organ -> System.",
      "Cells contain organelles and compose tissues."
    ],
    furtherPracticeTip: "Give one Nigerian biology example at each level (e.g., Hydra = tissue, Onion bulb = organ).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  },
  {
    id: "jamb-bio-012",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Photosynthesis & Enzymes",
    learningObjective: "Explain light-dependent and light-independent stages of photosynthesis.",
    question: "During photosynthesis, the oxygen gas released to the atmosphere originates directly from:",
    options: [
      "Reduction of carbon dioxide",
      "Photolysis of water molecules",
      "Breakdown of glucose in respiration",
      "Decomposition of chlorophyll"
    ],
    correctAnswer: "B",
    explanation: "In the light-dependent stage, light energy splits water molecules (photolysis: 2H2O -> 4H+ + 4e- + O2), releasing molecular oxygen.",
    underlyingConcept: "Photolysis supplies electrons and protons while liberating O2.",
    distractorNotes: [
      "Carbon dioxide provides C and O atoms incorporated into carbohydrate.",
      "Correct: O2 comes from splitting water during photolysis.",
      "Respiration consumes O2 rather than generating photosynthetic O2.",
      "Chlorophyll is a catalyst/pigment, not consumed to yield O2."
    ],
    furtherPracticeTip: "Isotope labeling with H2(18O) proves liberated O2 originates from water.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-013",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Photosynthesis & Enzymes",
    learningObjective: "Identify enzyme specificity and optimal pH.",
    question: "Pepsin secreted in the human stomach acts efficiently only when the medium is:",
    options: ["Strongly alkaline", "Neutral at pH 7.0", "Acidic due to HCl", "Emulsified by bile"],
    correctAnswer: "C",
    explanation: "Gastric parietal cells secrete hydrochloric acid (pH ~1.5–2.5), which activates pepsinogen to pepsin and provides its acidic optimum.",
    underlyingConcept: "Enzyme tertiary structure and active-site ionization depend on optimal pH.",
    distractorNotes: [
      "Trypsin and pancreatic amylase act in alkaline duodenal juice, not pepsin.",
      "Salivary amylase prefers near-neutral pH.",
      "Correct: pepsin requires acidic gastric juice from HCl.",
      "Bile emulsifies fats in the duodenum."
    ],
    furtherPracticeTip: "Compare optimum pH: Salivary amylase (~6.8), Pepsin (~2.0), Trypsin (~8.0).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-014",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Photosynthesis & Enzymes",
    learningObjective: "Analyze mineral deficiencies in plants and humans.",
    question: "Chlorosis (yellowing of leaves) combined with stunted plant growth most directly indicates a deficiency of:",
    options: ["Sodium and chlorine", "Magnesium and nitrogen", "Calcium and silicon", "Iodine and fluorine"],
    correctAnswer: "B",
    explanation: "Magnesium forms the central atom of the chlorophyll ring, and nitrogen is required for chlorophyll pyrrole rings and amino acids.",
    underlyingConcept: "Macronutrient roles in chlorophyll biosynthesis.",
    distractorNotes: [
      "Na and Cl are not primary structural atoms of chlorophyll.",
      "Correct: magnesium and nitrogen deficiencies cause chlorosis.",
      "Calcium forms middle lamella pectates (stunting root tips).",
      "Iodine and fluorine are primarily animal trace needs (thyroxine/enamel)."
    ],
    furtherPracticeTip: "Remember: Mg sits right at the core of every chlorophyll molecule.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-015",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Photosynthesis & Enzymes",
    learningObjective: "Identify biochemical food tests.",
    question: "When a food extract turns brick-red upon heating with Benedict's solution, it confirms the presence of:",
    options: ["Starch", "Reducing sugar", "Protein", "Lipid"],
    correctAnswer: "B",
    explanation: "Benedict's reagent (alkaline Cu2+) is reduced by reducing sugars such as glucose or maltose upon heating to form an insoluble brick-red Cu2O precipitate.",
    underlyingConcept: "Qualitative redox detection of free aldehyde/ketone reducing groups.",
    distractorNotes: [
      "Starch gives a blue-black color with iodine solution.",
      "Correct: reducing sugars yield green -> orange -> brick-red precipitate.",
      "Proteins give a violet/purple color in the Biuret test.",
      "Lipids form a translucent spot on paper or milky emulsion in ethanol."
    ],
    furtherPracticeTip: "Note that sucrose is a non-reducing sugar unless hydrolyzed first with dilute HCl.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-016",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Aerobic/Anaerobic Respiration",
    learningObjective: "Compare aerobic and anaerobic respiration products.",
    question: "During strenuous sprinting, oxygen supply to skeletal muscles becomes insufficient, leading to the accumulation of:",
    options: ["Ethanol", "Lactic acid", "Uric acid", "Acetic acid"],
    correctAnswer: "B",
    explanation: "Mammalian muscle cells switch partially to anaerobic glycolysis, reducing pyruvate to lactic acid, which causes muscle fatigue and oxygen debt.",
    underlyingConcept: "Animal lactic acid fermentation versus yeast alcoholic fermentation.",
    distractorNotes: [
      "Ethanol + CO2 are produced during anaerobic respiration in yeast and plants.",
      "Correct: lactic acid accumulates in oxygen-starved animal muscles.",
      "Uric acid is a nitrogenous excretory waste in birds and reptiles.",
      "Acetic acid is produced by Acetobacter oxidation of ethanol."
    ],
    furtherPracticeTip: "After exercise, extra O2 is used in the liver to oxidize/convert lactic acid (oxygen debt).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-017",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Aerobic/Anaerobic Respiration",
    learningObjective: "Identify respiratory gas exchange adaptations.",
    question: "Which feature is essential for ALL efficient respiratory surfaces across fish gills, insect tracheoles, and mammalian alveoli?",
    options: [
      "Thick keratinized layer",
      "Dry impermeable surface",
      "Thin moist epithelium with rich diffusion gradient",
      "Presence of haemoglobin inside epithelial cells"
    ],
    correctAnswer: "C",
    explanation: "Gases diffuse across biological membranes only when dissolved in moisture, aided by a thin wall (short diffusion path), large surface area, and steep gradient.",
    underlyingConcept: "Fick's law of diffusion applied to gas exchange organs.",
    distractorNotes: [
      "Thick keratinized barriers slow diffusion dramatically.",
      "Respiratory gases must dissolve in water before diffusing across membranes.",
      "Correct: thin, moist, large surface area with continuous gradient maintenance.",
      "Insects transport O2 directly via air-filled tracheoles without haemoglobin."
    ],
    furtherPracticeTip: "Verify surface area, thinness, moisture, and ventilation/blood supply.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-018",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Excretion & Coordination",
    learningObjective: "Describe mammalian kidney nephron filtration and reabsorption.",
    question: "In the mammalian nephron, selective reabsorption of all glucose and amino acids normally occurs in the:",
    options: [
      "Bowman's capsule",
      "Proximal convoluted tubule",
      "Collecting duct",
      "Ureter"
    ],
    correctAnswer: "B",
    explanation: "Ultrafiltration happens in the glomerulus/Bowman's capsule, and the proximal convoluted tubule reabsorbs 100% of glucose and amino acids via active co-transport.",
    underlyingConcept: "Compartmentalized nephron functions: filtration -> reabsorption -> osmoregulation.",
    distractorNotes: [
      "Bowman's capsule receives glomerular filtrate.",
      "Correct: proximal convoluted tubule reabsorbs glucose, amino acids, and much water.",
      "Collecting duct fine-tunes water reabsorption under ADH control.",
      "The ureter simply conveys urine to the bladder."
    ],
    furtherPracticeTip: "Appearance of glucose in urine (glycosuria) signals diabetes mellitus.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-019",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Excretion & Coordination",
    learningObjective: "Explain hormonal blood glucose and water homeostasis.",
    question: "When a person becomes dehydrated after sweating heavily, the posterior pituitary releases more ADH, which:",
    options: [
      "Decreases permeability of collecting ducts to water",
      "Increases permeability of collecting ducts so more water is reabsorbed",
      "Stimulates glycogenolysis in skeletal muscles",
      "Increases sodium excretion in sweat"
    ],
    correctAnswer: "B",
    explanation: "Antidiuretic hormone (ADH/vasopressin) inserts aquaporins into distal and collecting duct walls, increasing water reabsorption and producing smaller volumes of concentrated urine.",
    underlyingConcept: "Negative feedback osmoregulation via hypothalamic osmoreceptors and ADH.",
    distractorNotes: [
      "Low ADH (e.g., overhydration) decreases collecting duct permeability.",
      "Correct: high ADH promotes water retention and concentrated urine.",
      "Glucagon and adrenaline stimulate liver glycogenolysis.",
      "Aldosterone promotes renal Na+ retention, not sweat Na+ loss."
    ],
    furtherPracticeTip: "Remember: ADH = Anti-Diuretic = conserves water inside the body.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-020",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Excretion & Coordination",
    learningObjective: "Explain plant tropisms and auxin distribution.",
    question: "When a seedling stem is illuminated from one side only, it bends toward the light because auxins:",
    options: [
      "Accumulate on the illuminated side and inhibit growth there",
      "Migrate to the shaded side and stimulate faster cell elongation there",
      "Are destroyed completely throughout the entire shoot",
      "Cause root cells to contract"
    ],
    correctAnswer: "B",
    explanation: "Unilateral light causes auxin (IAA) to redistribute laterally to the shaded side of the shoot, where higher auxin promotes faster cell elongation, curving the tip toward light.",
    underlyingConcept: "Differential cell elongation in positive phototropism.",
    distractorNotes: [
      "Auxins accumulate on the shaded side, not the lit side.",
      "Correct: higher auxin on the shaded side accelerates shoot elongation.",
      "Auxin is redistributed, not totally destroyed.",
      "Shoot phototropism bends the stem, not via root contraction."
    ],
    furtherPracticeTip: "Note the opposite effect in roots: high auxin inhibits root elongation.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-021",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Excretion & Coordination",
    learningObjective: "Identify mammalian heart chambers and blood vessels.",
    question: "Which blood vessel carries oxygenated blood from the lungs back to the left atrium of the human heart?",
    options: ["Pulmonary artery", "Pulmonary vein", "Superior vena cava", "Aorta"],
    correctAnswer: "B",
    explanation: "All veins carry blood toward the heart; the pulmonary vein uniquely carries oxygenated blood from the alveolar capillaries to the left atrium.",
    underlyingConcept: "Double circulation: pulmonary circuit oxygenates blood before systemic pumping.",
    distractorNotes: [
      "Pulmonary artery carries deoxygenated blood from the right ventricle to the lungs.",
      "Correct: pulmonary vein returns oxygenated blood to the left atrium.",
      "Vena cava returns deoxygenated systemic blood to the right atrium.",
      "Aorta distributes oxygenated blood from the left ventricle to the body."
    ],
    furtherPracticeTip: "Arteries carry blood AWAY from the heart; veins return blood TO the heart regardless of O2 content.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-022",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Excretion & Coordination",
    learningObjective: "Trace nerve impulse pathway in a reflex arc.",
    question: "In a simple spinal reflex arc (such as pulling a hand away from a hot object), the correct impulse sequence is:",
    options: [
      "Effector -> Motor neurone -> Relay neurone -> Sensory neurone -> Receptor",
      "Receptor -> Sensory neurone -> Relay neurone -> Motor neurone -> Effector",
      "Receptor -> Motor neurone -> Brain cortex -> Sensory neurone -> Effector",
      "Sensory neurone -> Receptor -> Motor neurone -> Effector"
    ],
    correctAnswer: "B",
    explanation: "Stimulus activates a receptor, generating impulses along sensory neurone -> spinal relay interneurone -> motor neurone -> effector muscle.",
    underlyingConcept: "Rapid involuntary reflex pathway bypasses conscious cerebral delay.",
    distractorNotes: [
      "Direction is reversed.",
      "Correct: Receptor -> Sensory -> Relay -> Motor -> Effector.",
      "Motor neurones carry efferent signals to effectors, not afferent signals from receptors.",
      "Receptor must detect the stimulus before sensory neurone firing."
    ],
    furtherPracticeTip: "Remember 'R-S-R-M-E' for reflex arc flow.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-023",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Excretion & Coordination",
    learningObjective: "Explain eye accommodation and visual defects.",
    question: "A student who can read a book clearly up close but sees distant chalkboard writing blurred has myopia, which is corrected using:",
    options: ["Convex (converging) lens", "Concave (diverging) lens", "Cylindrical lens", "Bifocal opaque shield"],
    correctAnswer: "B",
    explanation: "In myopia (short-sightedness), light from distant objects focuses in front of the retina; a concave diverging lens spreads rays slightly so they focus onto the retina.",
    underlyingConcept: "Refractive correction of axial or corneal over-convergence.",
    distractorNotes: [
      "Convex lenses correct hypermetropia (long-sightedness).",
      "Correct: concave (diverging) lenses correct myopia.",
      "Cylindrical lenses correct astigmatism.",
      "Opaque shields block vision rather than correcting focus."
    ],
    furtherPracticeTip: "Myopia = short-sighted -> diverges with Concave; Hypermetropia = long-sighted -> Convex.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-024",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Mendelian Crosses",
    learningObjective: "Calculate monohybrid Mendelian phenotypic ratios.",
    question: "In pea plants, tall stem (T) is dominant over dwarf stem (t). Crossing two heterozygous tall plants (Tt × Tt) produces offspring in the phenotypic ratio:",
    options: ["1 tall : 1 dwarf", "3 tall : 1 dwarf", "2 tall : 1 dwarf", "All tall"],
    correctAnswer: "B",
    explanation: "Crossing Tt × Tt yields genotypes 1 TT : 2 Tt : 1 tt. Since TT and Tt both express tall, the phenotypic ratio is 3 tall : 1 dwarf.",
    underlyingConcept: "Mendel's First Law of Segregation in a monohybrid cross.",
    distractorNotes: [
      "1:1 occurs in a test cross (Tt × tt).",
      "Correct: 3/4 tall (TT, Tt) and 1/4 dwarf (tt).",
      "2:1 occurs only with homozygous lethal alleles.",
      "All tall occurs if at least one parent is homozygous dominant TT."
    ],
    furtherPracticeTip: "Always distinguish genotypic ratio (1:2:1) from phenotypic ratio (3:1).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-025",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Mendelian Crosses",
    learningObjective: "Apply test-cross logic to identify unknown genotypes.",
    question: "A black guinea pig of unknown genotype is crossed with a white guinea pig (bb). Half of the offspring are black and half are white. The black parent's genotype is:",
    options: ["BB", "Bb", "bb", "BBbb"],
    correctAnswer: "B",
    explanation: "Producing white (bb) offspring proves the black parent contributed a recessive b allele, while producing black offspring confirms it carries dominant B—hence Bb.",
    underlyingConcept: "Test crosses with homozygous recessive individuals reveal hidden heterozygosity.",
    distractorNotes: [
      "BB × bb yields 100% black (Bb) offspring.",
      "Correct: Bb × bb gives 50% Bb (black) and 50% bb (white).",
      "bb would make the parent white, not black.",
      "Guinea pigs are diploid, not tetraploid."
    ],
    furtherPracticeTip: "A single recessive offspring immediately rules out homozygous dominance.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-026",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Blood Groups & Sex Linkage",
    learningObjective: "Determine ABO blood group inheritance probabilities.",
    question: "A father with blood group A (genotype Iᴬi) and a mother with blood group B (genotype Iᴮi) can have children with which blood groups?",
    options: ["Only A and B", "Only AB and O", "A, B, AB, or O", "Only A, B, and AB"],
    correctAnswer: "C",
    explanation: "Gametes Iᴬ, i × Iᴮ, i yield IᴬIᴮ (AB), Iᴬi (A), Iᴮi (B), and ii (O)—all four ABO phenotypes are possible.",
    underlyingConcept: "Codominance (Iᴬ and Iᴮ) combined with recessive allele i.",
    distractorNotes: [
      "Overlooks codominant AB and homozygous recessive O.",
      "Overlooks heterozygous A and B combinations.",
      "Correct: all four blood groups (A, B, AB, O) have a 25% chance each.",
      "Forgets that two heterozygous carriers can produce ii (group O)."
    ],
    furtherPracticeTip: "Draw the 2×2 Punnett square whenever both parents carry an 'i' allele.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-027",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Blood Groups & Sex Linkage",
    learningObjective: "Predict sex-linked X-chromosome trait inheritance.",
    question: "Haemophilia is an X-linked recessive condition. If a carrier mother (XᴴXʰ) marries a normal father (XᴴY), what is the probability that a son will be haemophilic?",
    options: ["0%", "25% of sons", "50% of sons", "100% of sons"],
    correctAnswer: "C",
    explanation: "Sons inherit Y from their father and either Xᴴ or Xʰ (each with probability 1/2) from their mother. Thus 50% of sons are expected to be XʰY (haemophilic).",
    underlyingConcept: "Hemizygous males express any X-linked recessive allele inherited from the mother.",
    distractorNotes: [
      "Carrier mothers can pass Xʰ to sons.",
      "25% is the probability among ALL children (including daughters), whereas the question asks specifically for a son.",
      "Correct: among sons, half receive Xʰ and half receive Xᴴ -> 50%.",
      "100% would require the mother to be homozygous XʰXʰ."
    ],
    furtherPracticeTip: "Read carefully whether the denominator is 'all children' or 'all sons'.",
    difficulty: "hard",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-028",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Blood Groups & Sex Linkage",
    learningObjective: "Analyze sickle-cell inheritance.",
    question: "Two sickle-cell trait carriers (HbᴬHbˢ × HbᴬHbˢ) marry. What percentage of their pregnancies are expected to result in a normal non-carrier (HbᴬHbᴬ) child?",
    options: ["25%", "50%", "75%", "0%"],
    correctAnswer: "A",
    explanation: "HbᴬHbˢ × HbᴬHbˢ gives 1 HbᴬHbᴬ (25% normal), 2 HbᴬHbˢ (50% carrier), and 1 HbˢHbˢ (25% sickle-cell anaemia).",
    underlyingConcept: "Codominant autosomal haemoglobin alleles.",
    distractorNotes: [
      "Correct: 1 out of 4 outcomes is homozygous normal HbᴬHbᴬ (25%).",
      "50% represents the carrier genotype HbᴬHbˢ.",
      "75% represents phenotypically non-sickling (HbᴬHbᴬ + HbᴬHbˢ).",
      "Two carriers can still pass normal Hbᴬ alleles from both parents."
    ],
    furtherPracticeTip: "Genetic counselling identifies AS × AS risk before marriage.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-029",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Natural Selection",
    learningObjective: "Distinguish continuous and discontinuous variation.",
    question: "Which human trait is an example of DISCONTINUOUS variation?",
    options: ["Adult height", "Body weight", "ABO blood group", "Skin pigmentation shade"],
    correctAnswer: "C",
    explanation: "ABO blood groups fall into four discrete, non-overlapping categories controlled by a single gene locus, whereas height, weight, and skin shade show continuous polygenic gradients.",
    underlyingConcept: "Monogenic discrete traits versus polygenic continuous distributions.",
    distractorNotes: [
      "Height varies continuously across a bell curve.",
      "Body weight shows continuous variation influenced by diet and multiple genes.",
      "Correct: ABO blood group has sharp distinct classes (A, B, AB, O).",
      "Skin pigmentation spans a continuous spectrum."
    ],
    furtherPracticeTip: "Other discontinuous traits: tongue rolling, fingerprints, Rhesus factor.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-030",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Natural Selection",
    learningObjective: "Apply Darwinian natural selection principles.",
    question: "Overuse of an insecticide often leaves later pest populations resistant because:",
    options: [
      "Individual insects consciously mutate to survive the spray",
      "A few pre-existing resistant variants survive and pass resistance alleles to offspring",
      "The insecticide converts into insect growth hormone",
      "Lamarckian acquired immunity is inherited directly"
    ],
    correctAnswer: "B",
    explanation: "Natural selection acts on pre-existing heritable variation: resistant mutants survive exposure and reproduce disproportionately, increasing resistance allele frequency.",
    underlyingConcept: "Differential survival and reproduction under selective pressure.",
    distractorNotes: [
      "Mutations arise randomly before selection, not consciously on demand.",
      "Correct: pre-existing resistant genotypes survive and multiply.",
      "Insecticides do not turn into growth hormones.",
      "Selection of heritable variation, not Lamarckian use-disuse, explains resistance."
    ],
    furtherPracticeTip: "Variation comes BEFORE selection—never write that organisms mutate 'in order to adapt'.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-031",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Mendelian Crosses",
    learningObjective: "Apply base pairing rules in DNA structure.",
    question: "If a double-stranded DNA molecule contains 22% adenine (A), what percentage of cytosine (C) does it contain?",
    options: ["22%", "28%", "44%", "56%"],
    correctAnswer: "B",
    explanation: "By Chargaff's rules, A = T = 22%, so A + T = 44%. The remaining 56% is split equally between G and C: C = 56% / 2 = 28%.",
    underlyingConcept: "Complementary Watson–Crick pairing (A-T and G-C).",
    distractorNotes: [
      "22% is thymine (T), not cytosine.",
      "Correct: (100 - 2×22)/2 = 28%.",
      "44% equals A + T combined.",
      "56% equals G + C combined."
    ],
    furtherPracticeTip: "In any double-stranded DNA, A + G = 50% and C + T = 50%.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-032",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Natural Selection",
    learningObjective: "Identify evidence for evolution.",
    question: "The pentadactyl forelimb pattern shared by human arms, bat wings, and whale flippers provides evolutionary evidence known as:",
    options: ["Vestigial structures", "Homologous structures", "Analogous structures", "Artificial selection"],
    correctAnswer: "B",
    explanation: "Homologous structures share a common ancestral anatomical plan modified for diverse functions through divergent evolution.",
    underlyingConcept: "Common ancestry evidenced by conserved bone homology.",
    distractorNotes: [
      "Vestigial structures are reduced remnants like the human appendix.",
      "Correct: same evolutionary origin modified for different roles = homology.",
      "Analogous structures have similar function from different origins (insect vs bird wing).",
      "Artificial selection is selective breeding by humans."
    ],
    furtherPracticeTip: "Homologous = Same origin, divergent function; Analogous = Different origin, convergent function.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-033",
    topic: "Genetics, Variation & Evolution",
    subtopic: "Mendelian Crosses",
    learningObjective: "Understand human sex determination.",
    question: "Which gamete determines the biological sex of a human zygote at fertilization?",
    options: [
      "The ovum, which may carry X or Y",
      "The spermatozoon, which carries either an X or a Y chromosome",
      "Mitochondrial DNA from the egg",
      "Autosomal chromosome 21"
    ],
    correctAnswer: "B",
    explanation: "Females are homogametic (XX), so every normal ovum carries X; males are heterogametic (XY), producing X-bearing or Y-bearing sperm.",
    underlyingConcept: "XX/XY chromosomal sex determination.",
    distractorNotes: [
      "Normal human ova carry only X chromosomes.",
      "Correct: sperm bearing X yields XX (female), Y yields XY (male).",
      "Mitochondrial DNA does not determine biological sex.",
      "Chromosome 21 is an autosome, not a sex chromosome."
    ],
    furtherPracticeTip: "50% theoretical sex ratio arises from equal segregation of X and Y sperm.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-03"
  },
  {
    id: "jamb-bio-034",
    topic: "Ecology & Conservation",
    subtopic: "Trophic Levels & Nutrient Cycles",
    learningObjective: "Trace energy loss across trophic levels.",
    question: "Only about 10% of chemical energy at one trophic level is incorporated into the next level primarily because:",
    options: [
      "Herbivores absorb nitrogen instead of carbon",
      "Energy is lost as heat in respiration, undigested waste, and uneaten parts",
      "Producers destroy solar energy during night hours",
      "Decomposers convert heat back into sunlight"
    ],
    correctAnswer: "B",
    explanation: "At each trophic step, organisms expend most assimilated energy on cellular respiration (heat), movement, excretion, and unassimilated egesta.",
    underlyingConcept: "Unidirectional energy dissipation limits food chain length to 4–5 levels.",
    distractorNotes: [
      "Carbon carbohydrates/lipids supply trophic energy.",
      "Correct: metabolic heat loss and non-assimilation limit trophic efficiency.",
      "Producers respire at night, not 'destroy' energy.",
      "Energy does not recycle back into sunlight."
    ],
    furtherPracticeTip: "Energy flows one way; nutrients (C, N, water) cycle continuously.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-035",
    topic: "Ecology & Conservation",
    subtopic: "Trophic Levels & Nutrient Cycles",
    learningObjective: "Identify bacteria in the nitrogen cycle.",
    question: "In the nitrogen cycle, Rhizobium bacteria living in root nodules of legumes carry out:",
    options: ["Denitrification", "Nitrogen fixation", "Nitrification of nitrite to nitrate", "Putrefaction of urea"],
    correctAnswer: "B",
    explanation: "Symbiotic Rhizobium reduces atmospheric dinitrogen (N2) into ammonia/ammonium compounds usable by the leguminous host plant.",
    underlyingConcept: "Mutualistic nitrogen fixation replenishes usable soil nitrogen.",
    distractorNotes: [
      "Denitrifying bacteria (e.g., Pseudomonas) convert nitrates back to N2 gas.",
      "Correct: Rhizobium fixes atmospheric N2 into fixed ammonium.",
      "Nitrobacter oxidizes nitrite (NO2-) to nitrate (NO3-).",
      "Putrefying bacteria ammonify organic proteins/urea."
    ],
    furtherPracticeTip: "Know all 4 nitrogen players: Rhizobium/Azotobacter (fix), Nitrosomonas (NH4->NO2), Nitrobacter (NO2->NO3), Pseudomonas (denitrify).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-036",
    topic: "Ecology & Conservation",
    subtopic: "Population Sampling",
    learningObjective: "Apply capture-recapture and quadrat ecological tools.",
    question: "A biologist uses a 1 m² quadrat 10 times in a school field and counts 5, 3, 4, 6, 2, 0, 4, 5, 1, and 0 Tridax plants. What is the estimated population density?",
    options: ["3 plants/m²", "30 plants/m²", "0.3 plants/m²", "10 plants/m²"],
    correctAnswer: "A",
    explanation: "Total counted = 5+3+4+6+2+0+4+5+1+0 = 30 plants across 10 m² total area -> density = 30 / 10 = 3 plants/m².",
    underlyingConcept: "Quadrat mean density estimation for sessile plants.",
    distractorNotes: [
      "Correct: total 30 plants divided by 10 quadrats of 1 m² = 3 plants/m².",
      "30 is the sum across all 10 quadrats, not the mean per m².",
      "Divides by 100 instead of 10.",
      "10 is the number of throws, not the density."
    ],
    furtherPracticeTip: "Use quadrats for stationary plants and capture-recapture (Lincoln index) for motile animals.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-037",
    topic: "Ecology & Conservation",
    subtopic: "Trophic Levels & Nutrient Cycles",
    learningObjective: "Classify symbiotic ecological relationships.",
    question: "The relationship between a cattle egret feeding on insects flushed out by grazing cattle without harming or benefiting the cattle substantially is:",
    options: ["Parasitism", "Mutualism", "Commensalism", "Predation"],
    correctAnswer: "C",
    explanation: "In commensalism, one organism (egret) benefits while the host/partner (cattle) is neither significantly harmed nor helped.",
    underlyingConcept: "Classification of (+, 0) versus (+, +) and (+, -) symbioses.",
    distractorNotes: [
      "Parasitism harms the host (+, -).",
      "Mutualism benefits both partners (+, +).",
      "Correct: egret gains food (+), cattle remain unaffected (0).",
      "Predation involves killing and eating prey."
    ],
    furtherPracticeTip: "Compare (+,0) commensalism with (+,+) tick-bird/oxpecker mutualism.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-038",
    topic: "Ecology & Conservation",
    subtopic: "Biomes & Pollution",
    learningObjective: "Recognize ecological biomes in Nigeria.",
    question: "Which Nigerian vegetation belt is characterized by tall grasses, scattered fire-resistant trees like baobab and shea butter, and distinct wet and dry seasons?",
    options: ["Mangrove swamp", "Tropical rainforest", "Guinea savanna", "Afro-alpine tundra"],
    correctAnswer: "C",
    explanation: "The Guinea (and Sudan) savanna spans central/northern Nigeria with tall grasses, seasonal rainfall, and drought/fire-adapted trees like baobab and shea.",
    underlyingConcept: "Rainfall gradient drives Nigerian biome transitions from coast inland.",
    distractorNotes: [
      "Mangrove swamps occupy coastal brackish estuaries with stilt roots.",
      "Tropical rainforest has dense multi-storey evergreen canopies.",
      "Correct: Guinea savanna combines tall grasses and scattered deciduous trees.",
      "Tundra does not occur in Nigeria."
    ],
    furtherPracticeTip: "Order Nigeria south-to-north: Mangrove -> Rainforest -> Derived/Guinea Savanna -> Sudan -> Sahel.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-039",
    topic: "Ecology & Conservation",
    subtopic: "Biomes & Pollution",
    learningObjective: "Explain eutrophication and aquatic oxygen depletion.",
    question: "Excessive runoff of nitrate and phosphate fertilizers into a freshwater pond leads to fish death primarily because:",
    options: [
      "Fertilizers freeze the pond water",
      "Algal blooms die and aerobic bacterial decomposition depletes dissolved oxygen",
      "Nitrates turn water pH to 14 immediately",
      "Fish consume solid nitrogen crystals"
    ],
    correctAnswer: "B",
    explanation: "Nutrient enrichment causes rapid algal overgrowth; when algae die and block sunlight, aerobic saprophytic bacteria proliferate and consume dissolved oxygen (eutrophication).",
    underlyingConcept: "Biochemical oxygen demand (BOD) spike following eutrophication.",
    distractorNotes: [
      "Fertilizers do not freeze pond water.",
      "Correct: bacterial decay of dead algal blooms strips dissolved O2, suffocating fish.",
      "Nitrates do not raise water pH to 14.",
      "Dissolved nitrates are ions, not suffocating crystals."
    ],
    furtherPracticeTip: "Follow the chain: excess NPK -> algal bloom -> light blocked -> decay -> O2 drop -> fish kill.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-040",
    topic: "Ecology & Conservation",
    subtopic: "Population Sampling",
    learningObjective: "Identify ecological measurement instruments.",
    question: "Which instrument measures wind speed in a terrestrial ecological habitat?",
    options: ["Hygrometer", "Anemometer", "Secchi disc", "Rain gauge"],
    correctAnswer: "B",
    explanation: "An anemometer uses rotating cups or vanes to measure wind speed, influencing transpiration and seed dispersal.",
    underlyingConcept: "Abiotic factor instrumentation in field ecology.",
    distractorNotes: [
      "Hygrometer measures relative humidity.",
      "Correct: anemometer measures wind speed.",
      "Secchi disc measures water transparency/turbidity.",
      "Rain gauge measures precipitation depth."
    ],
    furtherPracticeTip: "Also remember: Wind vane = direction; Barometer = air pressure; Photometer/Light meter = light intensity.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-041",
    topic: "Ecology & Conservation",
    subtopic: "Biomes & Pollution",
    learningObjective: "Identify adaptive features of xerophytes and hydrophytes.",
    question: "Sunken stomata, thick waxy cuticles, and needle-like leaves are structural adaptations typical of:",
    options: ["Hydrophytes", "Mesophytes", "Xerophytes", "Epiphytes"],
    correctAnswer: "C",
    explanation: "Xerophytes inhabit arid environments and minimize water loss by trapping humid air in sunken stomatal pits and reducing leaf surface area.",
    underlyingConcept: "Morphological water conservation in desert plants.",
    distractorNotes: [
      "Hydrophytes live in water and feature aerenchyma and thin cuticles.",
      "Mesophytes grow in moderate moisture without extreme water-saving structures.",
      "Correct: xerophytes minimize transpiration via sunken stomata and thick cuticles.",
      "Epiphytes perch on trees for light."
    ],
    furtherPracticeTip: "Pair Hydrophytes (aerenchyma) vs Xerophytes (sunken stomata, succulent stems).",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-042",
    topic: "Ecology & Conservation",
    subtopic: "Trophic Levels & Nutrient Cycles",
    learningObjective: "Identify the role of decomposers in ecosystems.",
    question: "Fungi and saprophytic bacteria are ecologically indispensable because they:",
    options: [
      "Fix solar radiation directly into glucose",
      "Mineralize dead organic matter into inorganic nutrients for producers",
      "Serve as apex predators in every biome",
      "Increase atmospheric carbon monoxide levels"
    ],
    correctAnswer: "B",
    explanation: "Decomposers secrete extracellular enzymes onto dead organisms and wastes, recycling mineral ions (NO3-, PO4^3-, SO4^2-) back into soil and releasing CO2.",
    underlyingConcept: "Biogeochemical nutrient recycling closes ecosystem matter loops.",
    distractorNotes: [
      "Only photoautotrophs convert sunlight into glucose.",
      "Correct: decomposers mineralize organic matter back into inorganic plant nutrients.",
      "Decomposers break down detritus across all trophic levels.",
      "Aerobic decay releases CO2, not primarily CO."
    ],
    furtherPracticeTip: "Without decomposers, nutrients would remain locked inside dead bodies indefinitely.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-04"
  },
  {
    id: "jamb-bio-043",
    topic: "Nutrition, Respiration & Homeostasis",
    subtopic: "Photosynthesis & Enzymes",
    learningObjective: "Interpret limiting factors in photosynthesis.",
    question: "If a green water plant is kept under saturating light intensity and optimal temperature, increasing carbon dioxide concentration initially increases the rate of oxygen evolution until:",
    options: [
      "Light or enzyme capacity becomes limiting",
      "Chlorophyll turns into starch",
      "Water freezes at optimal temperature",
      "Oxygen stops diffusing out"
    ],
    correctAnswer: "A",
    explanation: "According to Blackman's law of limiting factors, a physiological rate rises with one factor until another internal or environmental factor becomes limiting.",
    underlyingConcept: "Rate-limiting plateaus in multi-factor metabolic processes.",
    distractorNotes: [
      "Correct: once CO2 saturates Rubisco/light supply, another factor limits the rate.",
      "Chlorophyll does not convert into starch.",
      "Optimal temperature is warm (~25–30 °C), not freezing.",
      "Oxygen continues to evolve at the plateau rate."
    ],
    furtherPracticeTip: "Identify the limiting factor as whichever factor causes the graph to climb when increased.",
    difficulty: "medium",
    syllabusReference: "JAMB-BIO-02"
  },
  {
    id: "jamb-bio-044",
    topic: "Cell Biology & Transport Processes",
    subtopic: "Diffusion, Osmosis & Active Transport",
    learningObjective: "Explain plant transpiration drivers.",
    question: "Which environmental change will DECREASE the rate of transpiration from a leafy shoot?",
    options: [
      "Increasing wind speed",
      "Increasing air temperature",
      "Increasing atmospheric relative humidity",
      "Increasing light intensity"
    ],
    correctAnswer: "C",
    explanation: "High external humidity flattens the water vapor concentration gradient between the substomatal air spaces and surrounding air, slowing diffusion out of stomata.",
    underlyingConcept: "Transpiration rate is proportional to the water vapor gradient.",
    distractorNotes: [
      "Wind blows away humid boundary layers, accelerating transpiration.",
      "Higher temperature raises kinetic evaporation and lowers external RH.",
      "Correct: higher humidity reduces the vapor gradient and slows water loss.",
      "Light stimulates stomatal opening, raising transpiration."
    ],
    furtherPracticeTip: "Only elevated humidity lowers transpiration among those four standard potometer factors.",
    difficulty: "easy",
    syllabusReference: "JAMB-BIO-01"
  }
];

export const BIOLOGY_JAMB_BANK: JambQuestionRecord[] = buildJambSubjectBank(
  "biology",
  BIOLOGY_SEED
);
