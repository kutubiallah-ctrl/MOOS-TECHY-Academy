import { JambQuestionRecord } from "../../types/jambCbt";
import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const ECONOMICS_SEED: RawJambSeedItem[] = [
  {
    id: "jamb-eco-001",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Scarcity & Opportunity Cost",
    learningObjective: "Apply the concept of opportunity cost to choices.",
    question: "A student has ₦5,000 and ranks three choices: textbook (₦5,000), headphones (₦5,000), and football boots (₦5,000). If she buys the textbook, the opportunity cost is:",
    options: [
      "₦5,000 spent",
      "Both the headphones and football boots",
      "The headphones only (next best forgone alternative)",
      "Zero because she wanted the textbook most"
    ],
    correctAnswer: "C",
    explanation: "Opportunity cost is the value of the next highest-ranked alternative sacrificed when making a choice—here, the headphones.",
    underlyingConcept: "Scarcity forces trade-offs measured by the next best alternative forgone.",
    distractorNotes: [
      "₦5,000 is the money cost, whereas opportunity cost is the real alternative forgone.",
      "She could only afford one item, so she did not give up both simultaneously.",
      "Correct: the single next best alternative forgone is the headphones.",
      "Every scarce choice carries a real opportunity cost."
    ],
    furtherPracticeTip: "On a scale of preference, opportunity cost is always item #2 when you pick item #1.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-002",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Price Elasticity",
    learningObjective: "Calculate Price Elasticity of Demand (PED).",
    question: "When the price of garri falls from ₦400 to ₦320 per measure, quantity demanded rises from 50 to 65 measures. What is the price elasticity of demand (absolute value)?",
    mathExpression: "E_d = \\left|\\frac{\\%\\Delta Q}{\\%\\Delta P}\\right|",
    options: ["0.67", "1.50", "1.25", "2.00"],
    correctAnswer: "B",
    explanation: "%ΔQ = (65 - 50)/50 × 100 = +30%. %ΔP = (320 - 400)/400 × 100 = -20%. |PED| = 30% / 20% = 1.50 (elastic).",
    underlyingConcept: "Ratio of percentage quantity response to percentage price change.",
    distractorNotes: [
      "0.67 inverts %ΔP / %ΔQ.",
      "Correct: 30% / 20% = 1.50.",
      "Uses midpoint denominator inconsistently.",
      "Overstates the percentage quantity change."
    ],
    furtherPracticeTip: "Check total revenue: price fell (400->320) while TR rose (20,000 -> 20,800), confirming |PED| > 1.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-003",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Price Elasticity",
    learningObjective: "Interpret cross-price elasticity of demand.",
    question: "If a 10% rise in the price of butter causes a 15% increase in the quantity demanded of margarine, butter and margarine are:",
    options: ["Complements", "Substitutes", "Inferior goods", "Giffen goods"],
    correctAnswer: "B",
    explanation: "A positive cross-price elasticity (+15% / +10% = +1.5) shows consumers switch toward margarine when butter becomes pricier, identifying them as substitutes.",
    underlyingConcept: "Sign of cross elasticity distinguishes substitutes (+) from complements (-).",
    distractorNotes: [
      "Complements have negative cross-price elasticity (e.g., cars and petrol).",
      "Correct: positive cross elasticity indicates substitute goods.",
      "Inferior goods are defined by negative income elasticity.",
      "Giffen goods refer to an upward-sloping own-price demand curve."
    ],
    furtherPracticeTip: "XED > 0 -> Substitutes; XED < 0 -> Complements; YED < 0 -> Inferior.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-004",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Consumer Utility",
    learningObjective: "Apply the law of diminishing marginal utility.",
    question: "Total utility reaches its maximum at the exact point where marginal utility (MU) is:",
    options: ["At its maximum", "Negative", "Equal to zero", "Increasing rapidly"],
    correctAnswer: "C",
    explanation: "Each extra unit adds to total utility while MU > 0. Total utility peaks at saturation when MU = 0, and falls once MU turns negative.",
    underlyingConcept: "Marginal value is the slope/derivative of total utility.",
    distractorNotes: [
      "Total utility is still climbing sharply where MU peaks.",
      "Negative MU reduces total utility below its peak.",
      "Correct: TU is maximized when MU = 0.",
      "Rising MU means TU is increasing at an increasing rate."
    ],
    furtherPracticeTip: "The same relationship holds between Total Product (TP) and Marginal Product (MP).",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-005",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Scarcity & Opportunity Cost",
    learningObjective: "Distinguish movements along versus shifts of demand.",
    question: "Which factor causes a rightward SHIFT of the demand curve for smartphones rather than a movement along it?",
    options: [
      "A fall in the retail price of smartphones",
      "An increase in consumers' disposable income",
      "A fall in smartphone manufacturing costs",
      "A temporary surplus at current price"
    ],
    correctAnswer: "B",
    explanation: "Changes in non-price demand determinants (income, tastes, population, price of related goods) shift the demand curve; own-price changes cause movement along it.",
    underlyingConcept: "Demand curve shift vs quantity demanded movement.",
    distractorNotes: [
      "Own-price changes move along the existing demand curve.",
      "Correct: higher income shifts demand rightward for a normal good.",
      "Manufacturing cost shifts the supply curve, not demand.",
      "Surpluses create downward price pressure along curves."
    ],
    furtherPracticeTip: "Own price = movement along curve; any other determinant = shift.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-006",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Price Elasticity",
    learningObjective: "Calculate market equilibrium from linear equations.",
    question: "Given demand Qd = 100 - 4P and supply Qs = 20 + 6P, find the equilibrium price and quantity.",
    mathExpression: "100 - 4P = 20 + 6P",
    options: ["P = ₦8, Q = 68", "P = ₦10, Q = 60", "P = ₦12, Q = 52", "P = ₦6, Q = 76"],
    correctAnswer: "A",
    explanation: "100 - 4P = 20 + 6P => 80 = 10P => P = 8. Substituting P = 8 gives Q = 100 - 32 = 68.",
    underlyingConcept: "Market clearing occurs where quantity demanded equals quantity supplied.",
    distractorNotes: [
      "Correct: P = 8 and Q = 68 satisfy both equations.",
      "At P = 10, Qd = 60 while Qs = 80 (excess supply).",
      "At P = 12, Qd = 52 while Qs = 92.",
      "At P = 6, Qd = 76 while Qs = 56 (excess demand)."
    ],
    furtherPracticeTip: "Plug your candidate P back into BOTH Qd and Qs to confirm equality.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-007",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Price Elasticity",
    learningObjective: "Analyze incidence of specific taxation.",
    question: "When demand for a commodity (such as table salt) is highly price inelastic and a specific sales tax is imposed, the greater burden of the tax is borne by:",
    options: ["Producers alone", "Consumers", "Exporters", "Tax collectors"],
    correctAnswer: "B",
    explanation: "When demand is more inelastic than supply, consumers do not cut purchases significantly when prices rise, so producers pass most of the tax forward onto consumers.",
    underlyingConcept: "Tax incidence falls more heavily on the less elastic side of the market.",
    distractorNotes: [
      "Producers bear most tax only when demand is highly elastic or supply is inelastic.",
      "Correct: inelastic demand shifts most tax incidence to buyers.",
      "Domestic sales tax is not automatically borne by exporters.",
      "Tax collectors administer revenue rather than bearing economic incidence."
    ],
    furtherPracticeTip: "Remember: Inelastic side pays more!",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-008",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Scarcity & Opportunity Cost",
    learningObjective: "Interpret Production Possibility Frontier (PPF).",
    question: "A point lying strictly INSIDE a country's Production Possibility Curve (PPC) indicates:",
    options: [
      "Full employment and productive efficiency",
      "Unattainable output with current resources",
      "Unemployment or underutilization of available resources",
      "Zero opportunity cost of capital goods"
    ],
    correctAnswer: "C",
    explanation: "Points on the PPC boundary represent full efficient employment; points strictly inside indicate idle labor/capital or technical inefficiency.",
    underlyingConcept: "PPC boundary efficiency, interior slack, and exterior unattainability.",
    distractorNotes: [
      "Full efficiency lies ON the PPC curve.",
      "Unattainable combinations lie OUTSIDE the PPC.",
      "Correct: interior points show unemployed or underused resources.",
      "Opportunity cost applies along the boundary when moving between goods."
    ],
    furtherPracticeTip: "Outward shift of the entire PPC represents long-run economic growth.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-009",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Consumer Utility",
    learningObjective: "Apply equimarginal principle of consumer equilibrium.",
    question: "A rational consumer spending income across goods X and Y maximizes satisfaction when:",
    mathExpression: "\\frac{MU_x}{P_x} = \\frac{MU_y}{P_y}",
    options: [
      "MUx = MUy regardless of prices",
      "MUx / Px = MUy / Py (and income is exhausted)",
      "Px = Py",
      "TUx = 0"
    ],
    correctAnswer: "B",
    explanation: "Consumer equilibrium occurs when the last naira spent on each good yields equal marginal utility per naira: MUx/Px = MUy/Py.",
    underlyingConcept: "Law of equimarginal utility.",
    distractorNotes: [
      "Ignores price differences between goods.",
      "Correct: marginal utility per unit of currency must equalize across goods.",
      "Market prices rarely equal each other.",
      "TUx = 0 would mean zero benefit from good X."
    ],
    furtherPracticeTip: "If MUx/Px > MUy/Py, buy more of X and less of Y.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-010",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Price Elasticity",
    learningObjective: "Analyze price ceilings and price floors.",
    question: "If the government sets an effective minimum wage (price floor) ABOVE the market equilibrium wage, the immediate labor-market result is:",
    options: [
      "Excess demand for labor",
      "Excess supply of labor (surplus unemployment)",
      "Zero change in employment",
      "Elimination of all labor unions"
    ],
    correctAnswer: "B",
    explanation: "A binding price floor above equilibrium raises quantity of labor supplied above quantity demanded, creating a labor surplus.",
    underlyingConcept: "Minimum price floors create surpluses; maximum price ceilings create shortages.",
    distractorNotes: [
      "Price ceilings below equilibrium create shortages (excess demand).",
      "Correct: binding floor above equilibrium causes surplus supply.",
      "A non-binding floor below equilibrium leaves equilibrium unchanged, not one above.",
      "Unions are unrelated to the immediate supply-demand gap."
    ],
    furtherPracticeTip: "Floor above -> Surplus; Ceiling below -> Shortage.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-011",
    topic: "Production, Cost & Market Structures",
    subtopic: "Diminishing Returns",
    learningObjective: "Distinguish short-run diminishing returns from long-run returns to scale.",
    question: "The law of diminishing marginal returns operates in the:",
    options: [
      "Long run when all inputs vary proportionally",
      "Short run when at least one factor of production is fixed",
      "Very long run after technological revolution",
      "Monopoly market only"
    ],
    correctAnswer: "B",
    explanation: "Diminishing returns occurs in the short run when successive units of a variable factor (e.g., labor) are combined with a fixed factor (e.g., land/machinery).",
    underlyingConcept: "Short-run factor proportion variation versus long-run returns to scale.",
    distractorNotes: [
      "When all inputs vary in the long run, returns to scale apply.",
      "Correct: short-run fixed factor causes marginal product eventually to fall.",
      "Technology shifts the production function upward.",
      "Production physics applies across all market structures."
    ],
    furtherPracticeTip: "Short run = diminishing marginal returns; Long run = economies/diseconomies of scale.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-012",
    topic: "Production, Cost & Market Structures",
    subtopic: "Marginal Cost & Revenue",
    learningObjective: "Calculate Total Cost, Average Cost, and Marginal Cost.",
    question: "A bakery's fixed cost is ₦10,000. At 200 loaves, total variable cost is ₦30,000; at 201 loaves, total cost is ₦40,180. What is the marginal cost of the 201st loaf?",
    options: ["₦200", "₦180", "₦150", "₦40,180"],
    correctAnswer: "B",
    explanation: "At 200 loaves, TC = FC + TVC = 10,000 + 30,000 = ₦40,000. At 201 loaves, TC = ₦40,180. MC = ΔTC/ΔQ = 40,180 - 40,000 = ₦180.",
    underlyingConcept: "Marginal cost depends only on the change in total (or variable) cost.",
    distractorNotes: [
      "₦200 is the average total cost at 200 loaves (40,000/200).",
      "Correct: ΔTC = 40,180 - 40,000 = ₦180.",
      "₦150 is average variable cost at 200 loaves (30,000/200).",
      "₦40,180 is total cost, not marginal cost."
    ],
    furtherPracticeTip: "Fixed costs cancel out when computing marginal cost.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-013",
    topic: "Production, Cost & Market Structures",
    subtopic: "Marginal Cost & Revenue",
    learningObjective: "Identify the relationship between MC, ATC, and AVC.",
    question: "The Marginal Cost (MC) curve always intersects the Average Total Cost (ATC) curve at:",
    options: [
      "The maximum point of ATC",
      "The minimum point of ATC",
      "Where ATC equals zero",
      "The y-intercept"
    ],
    correctAnswer: "B",
    explanation: "Whenever MC < ATC, ATC falls; whenever MC > ATC, ATC rises. Therefore MC cuts ATC from below precisely at ATC's minimum.",
    underlyingConcept: "Average–marginal mathematical relationship.",
    distractorNotes: [
      "ATC is U-shaped with a minimum, not a central peak.",
      "Correct: MC passes through the minimum of both AVC and ATC.",
      "ATC with positive costs never equals zero.",
      "ATC approaches infinity near Q = 0 due to AFC."
    ],
    furtherPracticeTip: "Think of class average grade: a new score below average pulls the average down; above pulls it up.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-014",
    topic: "Production, Cost & Market Structures",
    subtopic: "Monopoly vs Perfect Competition",
    learningObjective: "Determine profit-maximizing rule across firms.",
    question: "Every profit-maximizing firm—whether in perfect competition or monopoly—chooses output where:",
    options: [
      "Total Revenue is at its maximum",
      "Price equals Average Fixed Cost",
      "Marginal Revenue equals Marginal Cost (with MC rising)",
      "Average Cost equals zero"
    ],
    correctAnswer: "C",
    explanation: "Profit is maximized where marginal profit (MR - MC) reaches zero—i.e., MR = MC (provided MC cuts MR from below).",
    underlyingConcept: "Universal MR = MC profit maximization condition.",
    distractorNotes: [
      "Maximizing revenue ignores production costs.",
      "AFC falls continuously and does not determine profit peak.",
      "Correct: MR = MC defines profit-maximizing output.",
      "Costs are positive at positive output."
    ],
    furtherPracticeTip: "In perfect competition, P = MR, so P = MC; in monopoly, P > MR = MC.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-015",
    topic: "Production, Cost & Market Structures",
    subtopic: "Monopoly vs Perfect Competition",
    learningObjective: "Compare perfect competition and monopoly.",
    question: "In long-run equilibrium under perfect competition, firms earn only normal profit primarily because:",
    options: [
      "Governments confiscate all profits",
      "There is free entry and exit of firms into the industry",
      "Marginal cost is always zero",
      "Firms sell differentiated luxury brands"
    ],
    correctAnswer: "B",
    explanation: "Supernormal profits attract new entrants, shifting market supply right and lowering price until P = minimum LAC (zero economic/supernormal profit).",
    underlyingConcept: "Free entry and exit erodes long-run economic profit.",
    distractorNotes: [
      "No confiscation is assumed in perfect competition.",
      "Correct: free entry competes away supernormal profit in the long run.",
      "Marginal cost is positive.",
      "Perfect competitors sell homogeneous, identical products."
    ],
    furtherPracticeTip: "Normal profit is included inside economic Total Cost (opportunity cost of entrepreneurship).",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-016",
    topic: "Production, Cost & Market Structures",
    subtopic: "Monopoly vs Perfect Competition",
    learningObjective: "Identify market structure features.",
    question: "A market characterized by a few dominant interdependent firms (such as major telecommunications networks in Nigeria) is:",
    options: ["Perfect competition", "Monopolistic competition", "Oligopoly", "Monopsony"],
    correctAnswer: "C",
    explanation: "Oligopoly exists when a small number of large firms dominate market share and must anticipate rivals' pricing and output reactions.",
    underlyingConcept: "Strategic interdependence in concentrated markets.",
    distractorNotes: [
      "Perfect competition requires very many tiny price-taking firms.",
      "Monopolistic competition has many small firms with differentiated products.",
      "Correct: few dominant interdependent sellers = oligopoly.",
      "Monopsony refers to a single buyer, not a few sellers."
    ],
    furtherPracticeTip: "Remember: Mono- = 1 seller; Oligo- = few sellers; Monopsony = 1 buyer.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-017",
    topic: "Production, Cost & Market Structures",
    subtopic: "Diminishing Returns",
    learningObjective: "Distinguish internal vs external economies of scale.",
    question: "Bulk-buying discounts on raw materials obtained directly by a rapidly expanding automobile factory are an example of:",
    options: [
      "Internal marketing/purchasing economies of scale",
      "External diseconomies of scale",
      "Short-run diminishing returns",
      "Horizontal price fixing"
    ],
    correctAnswer: "A",
    explanation: "Cost advantages arising from the growth of the individual firm itself (bulk purchasing, specialized machinery, managerial division) are internal economies of scale.",
    underlyingConcept: "Internal scale economies depend on firm size; external economies depend on industry cluster size.",
    distractorNotes: [
      "Correct: bulk purchasing lower unit cost is an internal economy of scale.",
      "Diseconomies raise average cost.",
      "Diminishing returns is a short-run fixed-input phenomenon.",
      "Discounts reflect volume efficiency, not collusion."
    ],
    furtherPracticeTip: "Internal -> inside the firm; External -> benefits shared by all firms in an industrial hub.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-018",
    topic: "Production, Cost & Market Structures",
    subtopic: "Marginal Cost & Revenue",
    learningObjective: "Identify shut-down condition in the short run.",
    question: "In the short run, a competitive firm should continue operating even at a loss so long as price covers:",
    options: [
      "Average Fixed Cost (AFC) only",
      "Average Variable Cost (AVC)",
      "Total Fixed Cost twice",
      "Zero"
    ],
    correctAnswer: "B",
    explanation: "If P ≥ AVC, revenue covers all variable costs and contributes toward unavoidable fixed costs; shutting down loses the entire fixed cost.",
    underlyingConcept: "Short-run shut-down rule: P < min AVC.",
    distractorNotes: [
      "Fixed costs are sunk in the short run; failing to cover variable costs worsens loss.",
      "Correct: covering AVC minimizes short-run loss.",
      "Unnecessary condition for short-run continuation.",
      "Zero price loses all variable costs if output continues."
    ],
    furtherPracticeTip: "Long-run exit occurs if P < ATC; short-run shut-down occurs if P < AVC.",
    difficulty: "hard",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-019",
    topic: "Production, Cost & Market Structures",
    subtopic: "Monopoly vs Perfect Competition",
    learningObjective: "Identify conditions for price discrimination.",
    question: "For a monopolist (e.g., an airline or cinema) to practice profitable price discrimination successfully, which condition is essential?",
    options: [
      "Consumers can freely resell tickets among themselves",
      "All sub-markets have identical price elasticity of demand",
      "Sub-markets can be separated with no resale and have different demand elasticities",
      "The government enforces a single fixed price"
    ],
    correctAnswer: "C",
    explanation: "Price discrimination requires market power, ability to prevent arbitrage/resale across segments, and differing elasticities (charging higher prices to less elastic buyers).",
    underlyingConcept: "Third-degree price discrimination economics.",
    distractorNotes: [
      "Free resale destroys price differentials via arbitrage.",
      "Identical elasticity leaves the profit-maximizing price equal in both segments.",
      "Correct: segment separation (no resale) + differing PEDs.",
      "A single fixed price prevents charging differential rates."
    ],
    furtherPracticeTip: "Higher price goes to the inelastic group (business travellers); lower price to the elastic group (students).",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-020",
    topic: "Production, Cost & Market Structures",
    subtopic: "Diminishing Returns",
    learningObjective: "Distinguish fixed and variable costs.",
    question: "Which of the following is a FIXED cost for a garment factory in the short run?",
    options: [
      "Cotton fabric purchased per shirt",
      "Piece-rate wages paid per stitched dress",
      "Annual factory building rent",
      "Packaging bags per order"
    ],
    correctAnswer: "C",
    explanation: "Factory building rent remains constant regardless of short-run monthly output volume, whereas fabric, piece-rate wages, and packaging vary directly with output.",
    underlyingConcept: "Fixed costs do not vary with short-run output (at least over the relevant range).",
    distractorNotes: [
      "Fabric varies with number of shirts produced.",
      "Piece-rate labor varies directly with output.",
      "Correct: annual lease/rent is a short-run fixed cost.",
      "Packaging varies directly with orders."
    ],
    furtherPracticeTip: "Check: 'If output drops to zero this week, must the firm still pay it?' -> Fixed cost.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-021",
    topic: "National Income, Money & Public Finance",
    subtopic: "GDP/GNP & Multiplier",
    learningObjective: "Distinguish GDP and GNP.",
    question: "Gross National Product (GNP) is obtained from Gross Domestic Product (GDP) by:",
    options: [
      "Subtracting indirect taxes",
      "Adding net factor income from abroad",
      "Subtracting depreciation only",
      "Adding government transfer payments"
    ],
    correctAnswer: "B",
    explanation: "GNP = GDP + Net Factor Income from Abroad (income earned by citizens abroad minus factor income paid to foreigners domestically).",
    underlyingConcept: "Domestic (territorial) output vs National (citizenship-owned factor) income.",
    distractorNotes: [
      "Indirect taxes minus subsidies converts market prices to factor cost.",
      "Correct: GNP = GDP + Net Property/Factor Income from Abroad.",
      "Subtracting depreciation yields Net National/Domestic Product (NNP/NDP).",
      "Transfer payments (e.g., pensions, gifts) are excluded from national income."
    ],
    furtherPracticeTip: "Remember: D = Domestic (territory), N = National (citizens' factors anywhere).",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-022",
    topic: "National Income, Money & Public Finance",
    subtopic: "GDP/GNP & Multiplier",
    learningObjective: "Avoid double counting and excluded items in national income.",
    question: "Which item is EXCLUDED when calculating Nigeria's Gross Domestic Product using the expenditure approach?",
    options: [
      "Construction of a new public hospital",
      "Household purchase of newly baked bread",
      "Purchase of second-hand shares on the stock exchange",
      "Net exports of cocoa beans"
    ],
    correctAnswer: "C",
    explanation: "Financial transfers and resale of existing securities represent changes in asset ownership rather than current production of goods and services.",
    underlyingConcept: "GDP counts only current final output to prevent non-production inflation and double counting.",
    distractorNotes: [
      "New public hospital construction counts under government investment expenditure (G/I).",
      "Final consumer food purchases count under C.",
      "Correct: trading existing financial assets creates no new physical output.",
      "Net exports (X - M) are part of GDP expenditure."
    ],
    furtherPracticeTip: "Transfer payments, illegal trades, and second-hand resales are excluded from GDP.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-023",
    topic: "National Income, Money & Public Finance",
    subtopic: "GDP/GNP & Multiplier",
    learningObjective: "Compute the Keynesian spending multiplier.",
    question: "In a simple closed economy with no taxes, if the Marginal Propensity to Consume (MPC) is 0.75, an autonomous investment increase of ₦200 million raises equilibrium national income by:",
    mathExpression: "k = \\frac{1}{1 - MPC}",
    options: ["₦200 million", "₦400 million", "₦800 million", "₦150 million"],
    correctAnswer: "C",
    explanation: "Multiplier k = 1 / (1 - 0.75) = 1 / 0.25 = 4. Total income increase ΔY = k × ΔI = 4 × ₦200m = ₦800 million.",
    underlyingConcept: "Successive rounds of re-spending amplify autonomous expenditure.",
    distractorNotes: [
      "Ignores the multiplier effect (k = 1).",
      "Uses k = 2 instead of 4.",
      "Correct: k = 4, so 4 × 200 = ₦800 million.",
      "Computes 0.75 × 200 = 150."
    ],
    furtherPracticeTip: "Note: MPC + MPS = 1, so k = 1 / MPS.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-024",
    topic: "National Income, Money & Public Finance",
    subtopic: "Central Bank & Inflation",
    learningObjective: "Identify contractionary monetary policy tools.",
    question: "To curb demand-pull inflation, the Central Bank of Nigeria (CBN) can contract money supply by:",
    options: [
      "Buying government treasury bills in the open market",
      "Lowering the cash reserve ratio (CRR)",
      "Raising the Monetary Policy Rate (MPR) and selling government securities",
      "Printing additional high-denomination banknotes"
    ],
    correctAnswer: "C",
    explanation: "Raising the benchmark policy rate (MPR) makes commercial bank borrowing costlier, and selling treasury bills drains excess liquidity from commercial banks.",
    underlyingConcept: "Contractionary open market operations and interest rate tightening.",
    distractorNotes: [
      "Buying securities injects cash into banks (expansionary).",
      "Lowering CRR increases banks' lending capacity (expansionary).",
      "Correct: higher MPR + open-market bond sales tighten liquidity.",
      "Printing money fuels inflation further."
    ],
    furtherPracticeTip: "Sell bonds = Suck cash out of economy; Buy bonds = Boost cash in economy.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-025",
    topic: "National Income, Money & Public Finance",
    subtopic: "Central Bank & Inflation",
    learningObjective: "Apply the Fisher quantity theory of money.",
    question: "According to the quantity equation MV = PT, if velocity (V) and transaction volume (T) remain constant while money supply (M) doubles, the general price level (P) will:",
    mathExpression: "MV = PT",
    options: ["Halve", "Remain unchanged", "Double", "Quadruple"],
    correctAnswer: "C",
    explanation: "With V and T fixed, P = (V/T)M is directly proportional to M; doubling M doubles P.",
    underlyingConcept: "Classical proportional link between money stock and nominal prices.",
    distractorNotes: [
      "Halving P would occur if M halved.",
      "Only real variables stay constant; nominal price P changes.",
      "Correct: P doubles alongside M.",
      "Quadrupling occurs only if both M and V double."
    ],
    furtherPracticeTip: "MV = PT links money supply directly to nominal expenditure.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-026",
    topic: "National Income, Money & Public Finance",
    subtopic: "Central Bank & Inflation",
    learningObjective: "Identify functions and motives for holding money.",
    question: "Holding cash balances specifically to take advantage of unexpected bargains or price drops in bonds represents Keynes's:",
    options: [
      "Transactions motive",
      "Precautionary motive",
      "Speculative motive",
      "Barter motive"
    ],
    correctAnswer: "C",
    explanation: "Keynes identified three motives for liquidity preference: transactions (daily trade), precautionary (emergencies), and speculative (waiting for favorable asset prices/interest changes).",
    underlyingConcept: "Speculative demand for money varies inversely with interest rates.",
    distractorNotes: [
      "Transactions motive covers planned routine purchases.",
      "Precautionary motive covers unexpected emergencies/illness.",
      "Correct: speculative motive targets financial asset price/rate movements.",
      "Barter does not use money."
    ],
    furtherPracticeTip: "Link interest rate sensitivity primarily to the speculative motive.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-027",
    topic: "National Income, Money & Public Finance",
    subtopic: "Taxation & Fiscal Policy",
    learningObjective: "Classify progressive, proportional, and regressive taxes.",
    question: "A tax system where lower-income households pay a higher percentage of their income in tax than wealthy households (such as flat-rate Value Added Tax on basic food) is:",
    options: ["Progressive", "Regressive", "Proportional", "Poll-exempt"],
    correctAnswer: "B",
    explanation: "When the average tax rate (Tax / Income) falls as income rises, the tax is regressive—flat consumption taxes take a larger share of poor households' income.",
    underlyingConcept: "Effective tax rate incidence relative to income.",
    distractorNotes: [
      "Progressive taxes (like PAYE brackets) charge higher rates on higher incomes.",
      "Correct: declining effective tax share as income rises is regressive.",
      "Proportional taxes keep Tax / Income constant across all incomes.",
      "Poll taxes are also regressive in income terms."
    ],
    furtherPracticeTip: "Always test tax type by computing (Tax Paid ÷ Total Income) for low vs high earners.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-028",
    topic: "National Income, Money & Public Finance",
    subtopic: "Taxation & Fiscal Policy",
    learningObjective: "Distinguish fiscal policy instruments.",
    question: "During an economic recession with high unemployment, expansionary fiscal policy typically recommends:",
    options: [
      "Raising income tax rates and cutting capital budgets",
      "Increasing government infrastructure spending and/or cutting tax rates",
      "Raising bank reserve ratios",
      "Banning all private investment"
    ],
    correctAnswer: "B",
    explanation: "Fiscal policy operates via government expenditure (G) and taxation (T). Raising G and cutting T injects aggregate demand during recessions.",
    underlyingConcept: "Counter-cyclical Keynesian fiscal stimulus.",
    distractorNotes: [
      "Higher taxes and lower spending are contractionary and deepen recessions.",
      "Correct: higher public spending and tax cuts boost aggregate demand.",
      "Reserve ratios are monetary policy tools of the Central Bank, not fiscal policy.",
      "Private investment drives growth and is encouraged, not banned."
    ],
    furtherPracticeTip: "Fiscal policy = Government Budget (Tax + Spending); Monetary policy = Central Bank (Money + Rates).",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-029",
    topic: "National Income, Money & Public Finance",
    subtopic: "Central Bank & Inflation",
    learningObjective: "Calculate commercial bank credit creation.",
    question: "If commercial banks receive a fresh cash deposit of ₦100,000 and maintain a statutory reserve ratio of 20% with zero cash leakage, the maximum total deposits created equals:",
    mathExpression: "D_{max} = \\frac{\\text{Initial Deposit}}{r}",
    options: ["₦200,000", "₦500,000", "₦1,000,000", "₦120,000"],
    correctAnswer: "B",
    explanation: "Credit multiplier = 1 / 0.20 = 5. Maximum total deposits = 5 × ₦100,000 = ₦500,000 (representing ₦400,000 in newly created loans).",
    underlyingConcept: "Fractional reserve deposit expansion.",
    distractorNotes: [
      "Uses multiplier 2 instead of 1/0.20 = 5.",
      "Correct: 100,000 / 0.20 = ₦500,000.",
      "Uses reserve ratio 10% instead of 20%.",
      "Adds only one round of 20%."
    ],
    furtherPracticeTip: "Watch whether the question asks for 'total deposits' (₦500k) or 'new credit created' (₦400k).",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-030",
    topic: "National Income, Money & Public Finance",
    subtopic: "Central Bank & Inflation",
    learningObjective: "Distinguish cost-push and demand-pull inflation.",
    question: "Inflation triggered by sharp rises in diesel prices, electricity tariffs, and imported spare parts without excess consumer demand is called:",
    options: [
      "Demand-pull inflation",
      "Cost-push inflation",
      "Deflation",
      "Hyper-deflation"
    ],
    correctAnswer: "B",
    explanation: "Rising input and production costs shift aggregate supply leftward, raising general price levels even when demand is sluggish—cost-push inflation.",
    underlyingConcept: "Supply-side cost shocks push prices up and output down.",
    distractorNotes: [
      "Demand-pull stems from 'too much money chasing too few goods'.",
      "Correct: input cost surges cause cost-push inflation.",
      "Deflation is a sustained fall in the general price level.",
      "Not a falling-price phenomenon."
    ],
    furtherPracticeTip: "Who loses in inflation? Fixed-income earners and creditors; debtors gain if rates lag inflation.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-031",
    topic: "National Income, Money & Public Finance",
    subtopic: "Taxation & Fiscal Policy",
    learningObjective: "Evaluate Adam Smith's canons of taxation.",
    question: "A tax whose collection and administrative costs consume only a tiny fraction of the total revenue raised satisfies Adam Smith's canon of:",
    options: ["Equity", "Certainty", "Convenience", "Economy"],
    correctAnswer: "D",
    explanation: "The canon of economy requires that tax administration costs remain low relative to revenue collected.",
    underlyingConcept: "Classical principles of sound tax design.",
    distractorNotes: [
      "Equity concerns fairness according to ability to pay.",
      "Certainty requires taxpayers to know amount, timing, and method clearly.",
      "Convenience means timing and mode suit the taxpayer (e.g., PAYE at payday).",
      "Correct: economy minimizes administrative collection costs."
    ],
    furtherPracticeTip: "Memorize the 4 classic canons: Equity, Certainty, Convenience, Economy.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-032",
    topic: "International Trade & Development",
    subtopic: "Comparative Advantage",
    learningObjective: "Apply Ricardo's comparative advantage principle.",
    question: "Even if Country A produces BOTH textiles and laptops with fewer labor hours than Country B, mutually beneficial trade still occurs if each specializes where it holds:",
    options: [
      "Absolute disadvantage in both goods",
      "Lower opportunity cost (comparative advantage)",
      "Identical domestic price ratios",
      "Prohibitive import tariffs"
    ],
    correctAnswer: "B",
    explanation: "David Ricardo proved that gains from trade depend on differences in relative opportunity costs (comparative advantage), not absolute productivity.",
    underlyingConcept: "Comparative advantage maximizes combined global output.",
    distractorNotes: [
      "No country has comparative disadvantage in every good unless price ratios are identical.",
      "Correct: specializing in the good with lower opportunity cost creates mutual gains.",
      "Identical price ratios eliminate comparative advantage.",
      "Prohibitive tariffs block trade."
    ],
    furtherPracticeTip: "Check opportunity cost ratio (A/B) in each country—whoever gives up less of the other good exports it.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-033",
    topic: "International Trade & Development",
    subtopic: "Balance of Payments",
    learningObjective: "Distinguish Balance of Trade from Balance of Payments.",
    question: "Which transaction belongs to the INVISIBLE trade section of the Current Account?",
    options: [
      "Export of Nigerian crude oil",
      "Import of tractors from Germany",
      "Freight insurance and tourism services paid to foreign carriers",
      "Foreign direct investment building a new refinery"
    ],
    correctAnswer: "C",
    explanation: "Visible trade records physical merchandise goods; invisible trade records services such as shipping, insurance, banking, and tourism.",
    underlyingConcept: "Balance of Payments Current Account components.",
    distractorNotes: [
      "Crude oil is a tangible physical good (visible export).",
      "Tractors are tangible goods (visible import).",
      "Correct: shipping insurance and tourism are cross-border services (invisibles).",
      "FDI belongs in the Capital/Financial Account."
    ],
    furtherPracticeTip: "Visible = Goods you can drop on your foot; Invisible = Services.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-034",
    topic: "International Trade & Development",
    subtopic: "ECOWAS & Exchange Rates",
    learningObjective: "Calculate Terms of Trade index.",
    question: "If a country's export price index rises to 120 while its import price index rises to 150 (base year = 100), its Terms of Trade index is:",
    mathExpression: "TOT = \\frac{P_X}{P_M} \\times 100",
    options: ["125", "80", "100", "30"],
    correctAnswer: "B",
    explanation: "TOT = (120 / 150) × 100 = 0.8 × 100 = 80, meaning Terms of Trade deteriorated relative to the base year (100).",
    underlyingConcept: "Terms of Trade measure export purchasing power over imports.",
    distractorNotes: [
      "125 reverses the ratio (150/120 × 100).",
      "Correct: (120/150) × 100 = 80.",
      "100 would hold only if export and import prices moved equally.",
      "30 simply subtracts 150 - 120."
    ],
    furtherPracticeTip: "TOT > 100 = favorable improvement; TOT < 100 = unfavorable deterioration.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-035",
    topic: "International Trade & Development",
    subtopic: "ECOWAS & Exchange Rates",
    learningObjective: "Identify effects of currency devaluation/depreciation.",
    question: "When a country devalues its currency (making foreign currency more expensive per unit of domestic currency), the expected short-run trade effect is to:",
    options: [
      "Make exports cheaper abroad and imports costlier domestically",
      "Make imports cheaper and exports costlier abroad",
      "Eliminate all domestic inflation instantly",
      "Force foreign countries to adopt the domestic currency"
    ],
    correctAnswer: "A",
    explanation: "Depreciation/devaluation lowers the foreign-currency price of domestic exports (boosting export demand) while raising the domestic price of imports (discouraging imports).",
    underlyingConcept: "Exchange-rate competitiveness mechanism (Marshall–Lerner condition).",
    distractorNotes: [
      "Correct: exports become cheaper to foreigners; imports become costlier at home.",
      "Describes currency appreciation/revaluation.",
      "Devaluation can actually raise imported-input inflation.",
      "Does not alter foreign legal tender."
    ],
    furtherPracticeTip: "Devaluation works best when combined elasticities of export and import demand exceed 1.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-036",
    topic: "International Trade & Development",
    subtopic: "ECOWAS & Exchange Rates",
    learningObjective: "Identify objectives of ECOWAS and regional blocs.",
    question: "A key economic objective of the Economic Community of West African States (ECOWAS) is:",
    options: [
      "Imposing customs duties between West African members",
      "Promoting free movement of people, goods, and regional trade integration",
      "Replacing the African Development Bank with a European tariff wall",
      "Restricting agricultural exports among neighbors"
    ],
    correctAnswer: "B",
    explanation: "Established in 1975 under the Treaty of Lagos, ECOWAS aims to abolish intra-regional trade barriers, harmonize policies, and foster free movement across West Africa.",
    underlyingConcept: "Regional economic integration and customs-union progression.",
    distractorNotes: [
      "ECOWAS seeks to eliminate internal tariffs, not impose them.",
      "Correct: trade liberalization and free regional movement.",
      "AfDB serves African development financing.",
      "Regional blocs encourage cross-border trade."
    ],
    furtherPracticeTip: "Know headquarters/roles: ECOWAS (Abuja), AfDB (Abidjan), WTO (Geneva), IMF/World Bank (Washington).",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-037",
    topic: "International Trade & Development",
    subtopic: "Balance of Payments",
    learningObjective: "Distinguish trade protection tools.",
    question: "Unlike a tariff which raises revenue through a tax per unit imported, an import quota restricts trade by:",
    options: [
      "Setting a legal maximum physical quantity that may enter the country",
      "Paying subsidies to foreign exporters",
      "Abolishing customs clearance completely",
      "Lowering domestic consumer prices"
    ],
    correctAnswer: "A",
    explanation: "An import quota places a direct quantitative cap on physical units allowed into the domestic market within a period.",
    underlyingConcept: "Price-based (tariff) versus quantity-based (quota) trade restrictions.",
    distractorNotes: [
      "Correct: quota = physical volume ceiling.",
      "Export subsidies support domestic producers, not foreign exporters.",
      "Quotas require stricter customs licensing, not abolition.",
      "Both tariffs and quotas raise domestic prices of protected goods."
    ],
    furtherPracticeTip: "Embargo = total ban on trade with a country or product.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-038",
    topic: "Production, Cost & Market Structures",
    subtopic: "Diminishing Returns",
    learningObjective: "Compute labor productivity and division of labor limits.",
    question: "A critical factor limiting how far Adam Smith's division of labor can be carried in a small rural workshop is:",
    options: [
      "The extent (size) of the market",
      "Excessive global shipping",
      "High literacy rates",
      "Availability of electricity alone"
    ],
    correctAnswer: "A",
    explanation: "Division of labor is limited by the extent of the market: specialized tasks only pay off when demand is large enough to absorb mass output.",
    underlyingConcept: "Adam Smith's market-size constraint on specialization.",
    distractorNotes: [
      "Correct: small local demand cannot sustain hyper-specialized workers.",
      "Wider shipping expands the market rather than limiting specialization.",
      "Higher literacy supports specialization.",
      "Market size is the classic theoretical constraint."
    ],
    furtherPracticeTip: "Remember Smith's famous maxim: 'Division of labor is limited by the extent of the market.'",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-039",
    topic: "National Income, Money & Public Finance",
    subtopic: "GDP/GNP & Multiplier",
    learningObjective: "Calculate per capita income and distinguish nominal vs real GDP.",
    question: "If nominal GDP rises by 10% in a year while the general price level rises by 10% over the same period, Real GDP has:",
    options: [
      "Risen by 20%",
      "Risen by 10%",
      "Remained approximately unchanged",
      "Fallen by 10%"
    ],
    correctAnswer: "C",
    explanation: "Real GDP adjusts nominal output for inflation (Real growth ≈ Nominal growth − Inflation = 10% − 10% = 0%).",
    underlyingConcept: "Deflating nominal income to isolate physical volume growth.",
    distractorNotes: [
      "Adds inflation instead of removing it.",
      "Confuses nominal GDP growth with real physical output growth.",
      "Correct: price rise accounts for all nominal growth, leaving real output flat.",
      "Real GDP only falls if inflation exceeds nominal GDP growth."
    ],
    furtherPracticeTip: "Real GDP = (Nominal GDP / Price Index) × 100.",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-040",
    topic: "Production, Cost & Market Structures",
    subtopic: "Monopoly vs Perfect Competition",
    learningObjective: "Identify demographic dependency ratio.",
    question: "In population economics, a high proportion of citizens aged 0–14 and 65+ relative to the working-age population (15–64) indicates a high:",
    options: ["Sex ratio", "Dependency ratio", "Urbanization rate", "Labor participation rate"],
    correctAnswer: "B",
    explanation: "Dependency ratio = [(Population < 15 + Population > 64) / Working-age Population (15–64)] × 100.",
    underlyingConcept: "Age structure burden on active working taxpayers and households.",
    distractorNotes: [
      "Sex ratio compares number of males per 100 females.",
      "Correct: high non-working youth/elderly share raises the dependency ratio.",
      "Urbanization measures city share of total population.",
      "Labor participation measures active workforce share within working age."
    ],
    furtherPracticeTip: "High dependency ratios increase demand for schools/healthcare while constraining household savings.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-02"
  },
  {
    id: "jamb-eco-041",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Consumer Utility",
    learningObjective: "Distinguish positive and normative economics.",
    question: "Which of the following is a NORMATIVE economic statement?",
    options: [
      "When interest rates rise, bond prices fall",
      "Nigeria's inflation rate increased last quarter",
      "The government ought to raise taxes on luxury cars to fund rural clinics",
      "A fall in cocoa supply raises its equilibrium price"
    ],
    correctAnswer: "C",
    explanation: "Normative statements express value judgments about what 'ought' or 'should' be done and cannot be tested purely by empirical data alone.",
    underlyingConcept: "Positive (testable fact/causality) versus Normative (value-laden prescription).",
    distractorNotes: [
      "Testable positive relationship in finance.",
      "Positive empirical claim verifiable from statistics.",
      "Correct: 'ought to' signals a normative policy value judgment.",
      "Positive supply-demand prediction."
    ],
    furtherPracticeTip: "Look for normative keywords: should, ought to, fair, unfair, better.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-01"
  },
  {
    id: "jamb-eco-042",
    topic: "National Income, Money & Public Finance",
    subtopic: "Taxation & Fiscal Policy",
    learningObjective: "Distinguish budget surplus, deficit, and national debt.",
    question: "When planned government expenditure exceeds projected tax and non-tax revenues for a fiscal year, the government runs a:",
    options: ["Balanced budget", "Budget surplus", "Budget deficit", "Trade surplus"],
    correctAnswer: "C",
    explanation: "A budget deficit occurs when fiscal spending (G + transfers) > fiscal revenue (T), requiring domestic/external borrowing or reserve drawdown.",
    underlyingConcept: "Annual fiscal balance versus accumulated public debt.",
    distractorNotes: [
      "Balanced budget has revenue equal to expenditure.",
      "Budget surplus has revenue exceeding expenditure.",
      "Correct: spending > revenue = budget deficit.",
      "Trade surplus concerns exports exceeding imports."
    ],
    furtherPracticeTip: "Budget deficit = annual flow gap; National debt = cumulative stock of unpaid borrowing.",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-03"
  },
  {
    id: "jamb-eco-043",
    topic: "International Trade & Development",
    subtopic: "Balance of Payments",
    learningObjective: "Diagnose causes of persistent Balance of Payments deficits.",
    question: "Which policy is a long-term structural measure to correct a persistent Balance of Payments current account deficit?",
    options: [
      "Expanding luxury consumer imports",
      "Diversifying domestic manufacturing and non-oil export capacity",
      "Overvaluing the local currency permanently",
      "Abolishing all quality standards on exports"
    ],
    correctAnswer: "B",
    explanation: "Import substitution via competitive local production and non-oil export diversification sustainably increases foreign exchange earnings and trims import dependence.",
    underlyingConcept: "Structural export competitiveness over short-term stopgap borrowing.",
    distractorNotes: [
      "Higher luxury imports widen the deficit.",
      "Correct: export diversification and competitive domestic production strengthen the current account.",
      "Overvaluation artificially subsidizes imports and hurts exports.",
      "Lowering quality reduces export demand."
    ],
    furtherPracticeTip: "Separate short-term financing (IMF/reserves) from structural correction (export diversification).",
    difficulty: "easy",
    syllabusReference: "JAMB-ECO-04"
  },
  {
    id: "jamb-eco-044",
    topic: "Basic Concepts, Demand & Elasticity",
    subtopic: "Price Elasticity",
    learningObjective: "Identify abnormal Giffen and Veblen demand exceptions.",
    question: "A luxury diamond watch whose quantity demanded rises when its price rises because wealthy buyers prize its prestige exhibits the:",
    options: ["Giffen effect", "Veblen (ostentatious) effect", "Income effect of an inferior good", "Cobweb theorem"],
    correctAnswer: "B",
    explanation: "Veblen goods derive prestige value from high prices, causing snob appeal to produce an upward-sloping demand segment at high price levels.",
    underlyingConcept: "Prestige-driven exceptions to the law of demand.",
    distractorNotes: [
      "Giffen goods are cheap staple inferior goods bought by low-income households when staple prices rise.",
      "Correct: Veblen effect reflects conspicuous consumption / prestige.",
      "Veblen goods are normal/luxury goods, not inferior goods.",
      "Cobweb theorem models lagged agricultural supply cycles."
    ],
    furtherPracticeTip: "Giffen = poor-household staple (inferior); Veblen = status luxury (prestigious).",
    difficulty: "medium",
    syllabusReference: "JAMB-ECO-01"
  }
];

export const ECONOMICS_JAMB_BANK: JambQuestionRecord[] = buildJambSubjectBank(
  "economics",
  ECONOMICS_SEED
);
