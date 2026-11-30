import { JambQuestionRecord } from "../../types/jambCbt";
import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const COMMERCE_SEED: RawJambSeedItem[] = [
  {
    id: "jamb-com-001",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Home vs Foreign Trade",
    learningObjective: "Classify branches of production and aids to trade.",
    question: "Which of the following is classified under DIRECT (personal) services rather than commercial aids to trade?",
    options: ["Marine insurance", "Warehousing", "Medical treatment by a surgeon", "Commercial banking"],
    correctAnswer: "C",
    explanation: "Direct services are rendered personally to final consumers (doctors, teachers, barbers), whereas banking, insurance, transport, and warehousing facilitate commerce as aids to trade.",
    underlyingConcept: "Occupational classification: industry, commerce (trade + aids to trade), and direct services.",
    distractorNotes: [
      "Marine insurance is an aid to trade protecting goods in transit.",
      "Warehousing is an aid to trade storing goods until needed.",
      "Correct: surgery is a personal direct service to the patient.",
      "Banking facilitates payments and credit as an aid to trade."
    ],
    furtherPracticeTip: "Remember the 6 major aids to trade: Banking, Insurance, Transport, Warehousing, Advertising, Communication.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-002",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Home vs Foreign Trade",
    learningObjective: "Distinguish entrepôt trade from domestic trade.",
    question: "When a Nigerian merchant imports machinery from Japan and subsequently re-exports it to Togo without further processing, the transaction is known as:",
    options: ["Barter trade", "Counter trade", "Entrepôt trade", "Retail distribution"],
    correctAnswer: "C",
    explanation: "Entrepôt (re-export) trade involves importing goods into a country specifically for re-export to a third country.",
    underlyingConcept: "Foreign trade categories: import, export, and entrepôt.",
    distractorNotes: [
      "Barter exchanges goods directly without money.",
      "Counter trade links reciprocal export-import obligations.",
      "Correct: importing for subsequent re-export is entrepôt trade.",
      "Retail sells small quantities to domestic end consumers."
    ],
    furtherPracticeTip: "Entrepôt ports (like Singapore or Rotterdam) specialize in hub re-exporting.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-003",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Wholesalers & Retailers",
    learningObjective: "Identify functions performed by wholesalers for manufacturers.",
    question: "A key function performed by a merchant wholesaler specifically for the MANUFACTURER is:",
    options: [
      "Selling single biscuits to schoolchildren",
      "Buying in bulk and freeing up factory storage and working capital",
      "Issuing legal tender currency",
      "Auditing the manufacturer's annual tax returns"
    ],
    correctAnswer: "B",
    explanation: "Wholesalers place large bulk orders, pay promptly, store inventory in their own warehouses, and clear production lines for manufacturers.",
    underlyingConcept: "Distribution intermediary value between producer and retailer.",
    distractorNotes: [
      "Single-unit consumer sales are retail functions.",
      "Correct: bulk buying relieves manufacturers' storage and cash-flow pressure.",
      "Only the Central Bank issues legal tender.",
      "External auditors check tax and statutory statements."
    ],
    furtherPracticeTip: "Separate wholesaler services to producers (bulk clearance, market feedback) from services to retailers (breaking bulk, credit).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-004",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Documents in Trade",
    learningObjective: "Differentiate commercial invoices, pro-forma invoices, and credit notes.",
    question: "A seller issues a CREDIT NOTE to a trade customer when:",
    options: [
      "The buyer was undercharged on the original invoice",
      "Damaged goods are returned by the buyer or an overcharge occurred",
      "Requesting advance payment before shipping",
      "Goods are loaded onto a ship"
    ],
    correctAnswer: "B",
    explanation: "A credit note reduces the amount owed by the buyer—issued for returns inwards, damaged items, or invoice overcharges.",
    underlyingConcept: "Commercial billing corrections via debit vs credit notes.",
    distractorNotes: [
      "An undercharge requires a debit note to increase the buyer's balance.",
      "Correct: credit notes adjust the buyer's payable balance downward.",
      "Advance payment requests use a pro-forma invoice.",
      "Loading onto a ship is evidenced by a bill of lading."
    ],
    furtherPracticeTip: "Debit note = 'Due more' (undercharge); Credit note = 'Cut bill' (returns/overcharge).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-005",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Documents in Trade",
    learningObjective: "Identify foreign trade shipping documents.",
    question: "Which international shipping document serves simultaneously as a receipt for goods shipped, a contract of carriage, and a negotiable document of title?",
    options: ["Consular invoice", "Bill of lading", "Certificate of origin", "Indent"],
    correctAnswer: "B",
    explanation: "The bill of lading issued by a shipping company certifies receipt on board, states carriage terms, and transfers title to the goods.",
    underlyingConcept: "Core maritime title and transport documentation.",
    distractorNotes: [
      "Consular invoice authenticates export value before the importer's embassy/consul.",
      "Correct: the bill of lading fulfills all three legal roles in sea freight.",
      "Certificate of origin declares where the goods were manufactured.",
      "An indent is an overseas purchase order."
    ],
    furtherPracticeTip: "Air freight uses an Air Waybill, which is NOT a negotiable document of title.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-006",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Documents in Trade",
    learningObjective: "Interpret Incoterms (FOB, CIF, Ex-Works).",
    question: "A quotation marked 'CIF Lagos' means the quoted price covers:",
    options: [
      "Cost of goods at factory gate only",
      "Cost of goods, marine insurance, and freight to Lagos port",
      "Customs import duties inside Nigeria only",
      "Cash immediately freed from customs"
    ],
    correctAnswer: "B",
    explanation: "CIF stands for Cost, Insurance, and Freight up to the named destination port (Lagos); local import duty and clearing remain the buyer's responsibility.",
    underlyingConcept: "Foreign trade pricing terms allocation of risk and cost.",
    distractorNotes: [
      "Factory gate pricing is Ex-Works (EXW).",
      "Correct: CIF = Cost + Insurance + Freight to port of destination.",
      "Duty Paid is DDP (Delivered Duty Paid).",
      "Incorrect expansion of the acronym."
    ],
    furtherPracticeTip: "Know: Ex-Works < FAS < FOB < C&F < CIF < DDP.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-007",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Wholesalers & Retailers",
    learningObjective: "Compare modern large-scale retail formats.",
    question: "A large retail store selling food and household items strictly on self-service with checkout counters and trolleys is a:",
    options: ["Department store", "Supermarket", "Hawker stall", "Tied shop"],
    correctAnswer: "B",
    explanation: "Supermarkets specialize in groceries and household consumables arranged for self-service selection and centralized checkout.",
    underlyingConcept: "Retail format features: self-service vs departmentalization.",
    distractorNotes: [
      "Department stores house diverse distinct sections (clothing, furniture, cosmetics) under one roof, often with sales assistants.",
      "Correct: supermarkets use self-service aisles for household/food lines.",
      "Hawkers are small mobile itinerant retailers.",
      "Tied shops sell exclusively one manufacturer's brand (e.g., fuel stations)."
    ],
    furtherPracticeTip: "Chain/Multiple stores have many identical branches under centralized management.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-008",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Documents in Trade",
    learningObjective: "Compute trade and cash discounts accurately.",
    question: "Goods with a catalogue list price of ₦50,000 carry a 20% trade discount and a 5% cash discount if paid within 7 days. How much does a buyer paying on day 4 pay?",
    options: ["₦37,500", "₦38,000", "₦40,000", "₦42,500"],
    correctAnswer: "B",
    explanation: "First deduct 20% trade discount: ₦50,000 × 0.80 = ₦40,000 invoice price. Next deduct 5% cash discount: ₦40,000 × 0.95 = ₦38,000.",
    underlyingConcept: "Sequential deduction: trade discount first, then cash discount on net balance.",
    distractorNotes: [
      "Adds 20% + 5% = 25% directly to ₦50,000 instead of applying cash discount to the net ₦40,000.",
      "Correct: 50,000 - 10,000 = 40,000; 40,000 - 2,000 = ₦38,000.",
      "₦40,000 ignores the 5% early settlement cash discount.",
      "Overstates the net payable amount."
    ],
    furtherPracticeTip: "Never add trade and cash discount percentages together—apply trade discount first!",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-009",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Wholesalers & Retailers",
    learningObjective: "Identify reasons wholesalers may be bypassed.",
    question: "A manufacturer is most likely to bypass wholesalers and sell directly to consumers or large retailers when:",
    options: [
      "The goods are highly perishable (like fresh bread) or custom-built",
      "The producer has zero transport vehicles",
      "Thousands of tiny rural kiosks must be reached",
      "Producers want longer credit periods"
    ],
    correctAnswer: "A",
    explanation: "Perishable items, custom technical goods, and large supermarket orders bypass wholesalers to preserve freshness, customization, and speed.",
    underlyingConcept: "Channel shortening economics.",
    distractorNotes: [
      "Correct: perishables and technical custom orders favor direct channels.",
      "Lacking logistics makes producers rely MORE on wholesalers.",
      "Fragmented small retailers require wholesalers to break bulk.",
      "Direct sales require self-financing rather than wholesale bulk cash."
    ],
    furtherPracticeTip: "Remember: Perishable, Fragile, Technical, or Branded-large-retail = short channel.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-010",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Home vs Foreign Trade",
    learningObjective: "Identify functions of customs authorities.",
    question: "Which agency is statutorily responsible for collecting import/export duties and curbing smuggling at Nigeria's borders?",
    options: [
      "Corporate Affairs Commission (CAC)",
      "Nigeria Customs Service (NCS)",
      "Standards Organisation of Nigeria (SON)",
      "Securities and Exchange Commission (SEC)"
    ],
    correctAnswer: "B",
    explanation: "The Nigeria Customs Service assesses and collects customs and excise duties and enforces anti-smuggling border controls.",
    underlyingConcept: "Institutional trade and regulatory agencies.",
    distractorNotes: [
      "CAC registers companies and business names.",
      "Correct: NCS handles customs duties and border enforcement.",
      "SON sets and inspects industrial product quality standards.",
      "SEC regulates the Nigerian capital market."
    ],
    furtherPracticeTip: "Match agencies: CAC (companies), SON (quality), NAFDAC (food/drugs), NCS (borders/tariffs).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-011",
    topic: "Business Units & Capital Structure",
    subtopic: "Sole Proprietorship & Partnership",
    learningObjective: "Contrast unlimited liability in sole proprietorships and general partnerships.",
    question: "Unlimited liability in a sole proprietorship means that if the business fails with unpaid debts:",
    options: [
      "Creditors can claim only the owner's business cash register",
      "The owner's personal assets (such as house or car) may be seized to settle business debts",
      "The government pays off all private business debts",
      "The business continues indefinitely after the owner's death"
    ],
    correctAnswer: "B",
    explanation: "Because a sole proprietorship has no separate legal personality, the owner is personally liable up to private property for business obligations.",
    underlyingConcept: "Absence of separate corporate veil creates unlimited personal liability.",
    distractorNotes: [
      "Limited liability caps loss at invested capital, not unlimited liability.",
      "Correct: personal property is exposed to business creditors.",
      "Government does not guarantee private sole traders.",
      "A sole proprietorship lacks perpetual succession."
    ],
    furtherPracticeTip: "Only incorporated companies (Ltd/Plc) enjoy separate legal entity and limited liability.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-012",
    topic: "Business Units & Capital Structure",
    subtopic: "Sole Proprietorship & Partnership",
    learningObjective: "Identify partnership deed rules and dormant partners.",
    question: "A partner who contributes capital to a partnership, shares in profits/losses, yet takes NO active part in daily management is called a:",
    options: ["Nominal partner", "Active partner", "Dormant (sleeping) partner", "Minor partner"],
    correctAnswer: "C",
    explanation: "A dormant or sleeping partner invests capital and shares profits/losses without participating in operational management.",
    underlyingConcept: "Classification of partnership roles.",
    distractorNotes: [
      "Nominal partners lend their name/reputation without contributing capital.",
      "Active partners manage daily operations.",
      "Correct: contributes capital without managing = sleeping/dormant partner.",
      "Minors lack full contractual capacity in general partnerships."
    ],
    furtherPracticeTip: "In the absence of a partnership deed, the Partnership Act splits profits/losses equally.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-013",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Compare Private Limited (Ltd) and Public Limited (Plc) companies.",
    question: "A major legal distinction between a Private Limited Company (Ltd) and a Public Limited Company (Plc) is that a Plc:",
    options: [
      "Has unlimited liability for directors",
      "Can invite the general public to subscribe for its shares and list on the stock exchange",
      "Needs no Memorandum of Association",
      "Cannot employ more than 10 workers"
    ],
    correctAnswer: "B",
    explanation: "Public limited companies (Plc) may issue a prospectus inviting public share subscriptions and permit free share transfer on a stock exchange, unlike private companies.",
    underlyingConcept: "Capital-raising access and share transferability.",
    distractorNotes: [
      "Shareholders of both Ltd and Plc enjoy limited liability.",
      "Correct: public offer + free share transferability distinguish a Plc.",
      "Both require Memorandum and Articles of Association.",
      "Employee count is not capped at 10; private companies cap membership (50 under CAMA excluding employees)."
    ],
    furtherPracticeTip: "Remember: Memorandum = external relations with the world; Articles = internal governance rules.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-014",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Distinguish Ordinary Shares, Preference Shares, and Debentures.",
    question: "Holders of DEBENTURES in a public company are legally classified as:",
    options: [
      "Part-owners with voting rights at AGMs",
      "Secured or unsecured long-term creditors entitled to fixed interest",
      "Dividend-only residual claimants",
      "Executive directors"
    ],
    correctAnswer: "B",
    explanation: "Debentures are long-term debt instruments; holders are company creditors paid fixed interest regardless of profit, without ownership or voting rights.",
    underlyingConcept: "Debt finance (creditors/interest) versus equity finance (shareholders/dividends).",
    distractorNotes: [
      "Ordinary shareholders are owners with voting rights.",
      "Correct: debenture holders are creditors earning fixed interest.",
      "Shareholders receive dividends only out of profits.",
      "Directors govern operations regardless of holding debentures."
    ],
    furtherPracticeTip: "Debenture = Debt = Creditor + Fixed Interest (paid before dividends).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-015",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Contrast Memorandum and Articles of Association.",
    question: "Which incorporation document states a company's name, registered office, objects clause, and authorized share capital?",
    options: [
      "Articles of Association",
      "Memorandum of Association",
      "Prospectus",
      "Certificate of Trading"
    ],
    correctAnswer: "B",
    explanation: "The Memorandum of Association serves as the company's external charter defining its name, domicile, objectives, limited liability, and share capital.",
    underlyingConcept: "Statutory company formation documents.",
    distractorNotes: [
      "Articles regulate internal rules (voting, board meetings, dividend procedures).",
      "Correct: Memorandum states external charter clauses including objects and capital.",
      "A prospectus invites the public to buy shares.",
      "Certificate of trading permits a Plc to commence business after minimum subscription."
    ],
    furtherPracticeTip: "Acts outside the Memorandum's objects clause are historically termed 'ultra vires'.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-016",
    topic: "Business Units & Capital Structure",
    subtopic: "Public Enterprises & Cooperatives",
    learningObjective: "Identify democratic control in cooperative societies.",
    question: "Unlike public companies where voting power depends on number of shares held, voting in a cooperative society follows the rule of:",
    options: [
      "One share, one vote",
      "One member, one vote",
      "Founder veto only",
      "Weighted voting by age"
    ],
    correctAnswer: "B",
    explanation: "Cooperatives adhere to democratic member control: each member casts one equal vote regardless of capital contribution.",
    underlyingConcept: "Cooperative principles: open membership, democratic control, patronage surplus sharing.",
    distractorNotes: [
      "One share, one vote applies to joint-stock limited companies.",
      "Correct: cooperative democracy gives every member one vote.",
      "No single founder holds absolute veto.",
      "Age does not multiply votes."
    ],
    furtherPracticeTip: "Cooperative surplus is distributed chiefly as patronage rebates based on member transactions.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-017",
    topic: "Business Units & Capital Structure",
    subtopic: "Public Enterprises & Cooperatives",
    learningObjective: "Distinguish privatization from commercialization.",
    question: "Transferring ownership and equity control of a state-owned enterprise to private investors is called:",
    options: ["Nationalization", "Privatization", "Indigenization", "Municipalization"],
    correctAnswer: "B",
    explanation: "Privatization sells government ownership stakes to private shareholders, whereas commercialization leaves state ownership intact while mandating profit-oriented operations.",
    underlyingConcept: "Public-sector reform mechanisms.",
    distractorNotes: [
      "Nationalization is state takeover of private businesses.",
      "Correct: privatization transfers ownership to private sector.",
      "Indigenization restricts foreign ownership in favor of local citizens.",
      "Municipalization transfers control to local city authorities."
    ],
    furtherPracticeTip: "Commercialization = state keeps ownership; Privatization = ownership moves to private sector.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-018",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Understand business combinations (vertical/horizontal mergers).",
    question: "When a flour mill acquires a wheat farm to secure its raw-material supply chain, this expansion is an example of:",
    options: [
      "Horizontal integration",
      "Backward vertical integration",
      "Conglomerate merger",
      "Lateral integration"
    ],
    correctAnswer: "B",
    explanation: "Acquiring a supplier at an earlier stage of the same supply chain is backward vertical integration (whereas acquiring a retail distributor is forward vertical integration).",
    underlyingConcept: "Directional corporate integration strategies.",
    distractorNotes: [
      "Horizontal merges two firms at the same stage (e.g., two flour mills).",
      "Correct: moving upstream toward raw materials = backward vertical integration.",
      "Conglomerates merge unrelated industries.",
      "Lateral links related products not directly competing."
    ],
    furtherPracticeTip: "Back = supplier; Forward = distributor/retailer; Sideways = competitor (horizontal).",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-019",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Identify Stock Exchange operators (bulls, bears, stags).",
    question: "On the Nigerian Exchange (NGX), a speculator who buys newly issued shares hoping to sell them quickly at a higher listing price is called a:",
    options: ["Bear", "Bull", "Stag", "Jobber"],
    correctAnswer: "C",
    explanation: "A stag subscribes to initial public offers (IPOs) purely to flip them for quick capital gains upon listing, whereas bulls anticipate rising market prices and bears anticipate falling prices.",
    underlyingConcept: "Capital market participant terminology.",
    distractorNotes: [
      "A bear expects prices to fall and sells short.",
      "A bull buys existing shares expecting prices to rise.",
      "Correct: a stag targets quick profits from new IPO issues.",
      "Jobbers acted as wholesale market-makers dealing with brokers."
    ],
    furtherPracticeTip: "Bull = charges Up; Bear = swipes Down; Stag = leaps into IPOs.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-020",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Calculate working capital.",
    question: "A business has Cash ₦80,000, Inventory ₦120,000, Receivables ₦50,000, Payables ₦90,000, and Long-term Mortgage ₦400,000. Its Working Capital is:",
    mathExpression: "\\text{Working Capital} = \\text{Current Assets} - \\text{Current Liabilities}",
    options: ["₦160,000", "₦250,000", "₦(240,000)", "₦90,000"],
    correctAnswer: "A",
    explanation: "Current Assets = 80,000 + 120,000 + 50,000 = ₦250,000. Current Liabilities = Payables ₦90,000 (excluding long-term mortgage). Working Capital = 250,000 - 90,000 = ₦160,000.",
    underlyingConcept: "Short-term liquidity buffer excluding long-term liabilities.",
    distractorNotes: [
      "Correct: 250,000 - 90,000 = ₦160,000.",
      "₦250,000 is total current assets without deducting payables.",
      "Wrongly deducts the long-term mortgage as a current liability.",
      "₦90,000 is current liabilities only."
    ],
    furtherPracticeTip: "Always exclude fixed assets and long-term loans when computing Working Capital.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-021",
    topic: "Banking, Insurance & Credit",
    subtopic: "Commercial & Central Banks",
    learningObjective: "Distinguish central bank and commercial bank roles.",
    question: "Which banking service is offered exclusively by the Central Bank rather than commercial banks?",
    options: [
      "Accepting savings deposits from students",
      "Acting as lender of last resort to distressed commercial banks",
      "Issuing ATM debit cards",
      "Discounting retail trade bills"
    ],
    correctAnswer: "B",
    explanation: "Only the Central Bank serves as banker to commercial banks and lender of last resort during systemic liquidity shortages.",
    underlyingConcept: "Apex monetary authority functions.",
    distractorNotes: [
      "Commercial and microfinance banks hold retail savings accounts.",
      "Correct: lender of last resort is a core Central Bank role.",
      "Commercial banks issue retail payment cards.",
      "Commercial and merchant banks discount commercial trade bills."
    ],
    furtherPracticeTip: "Central Bank = Banker's bank, Government's bank, Currency issuer, Monetary controller.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-022",
    topic: "Banking, Insurance & Credit",
    subtopic: "Negotiable Instruments",
    learningObjective: "Identify consequences of crossing a cheque.",
    question: "Drawing two parallel transverse lines across the face of a cheque ('crossing' it) instructs the paying bank to:",
    options: [
      "Pay cash immediately over the counter",
      "Pay the amount only through a bank account, not over the counter in cash",
      "Cancel the cheque automatically",
      "Double the face value"
    ],
    correctAnswer: "B",
    explanation: "A crossed cheque enhances security by requiring deposit into a bank account so funds leave an audit trail rather than being cashed anonymously over the counter.",
    underlyingConcept: "Cheque security endorsements and crossings.",
    distractorNotes: [
      "Open (uncrossed) cheques are payable in cash over the counter.",
      "Correct: crossed cheques must be cleared into a bank account.",
      "Crossing protects rather than voids the cheque.",
      "Crossing never alters the face amount."
    ],
    furtherPracticeTip: "'Account Payee Only' restricts deposit solely to the named payee's account.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-023",
    topic: "Banking, Insurance & Credit",
    subtopic: "Negotiable Instruments",
    learningObjective: "Identify reasons a bank dishonors a cheque.",
    question: "A bank may rightfully mark a cheque 'R/D' (Refer to Drawer) and dishonor it when:",
    options: [
      "The payee wears casual clothes",
      "There are insufficient funds in the drawer's current account",
      "The cheque is dated today",
      "The cheque is crossed"
    ],
    correctAnswer: "B",
    explanation: "'Refer to Drawer' politely indicates insufficient funds (or unarranged overdraft) in the issuer's account, though stale dates (>6 months) or signature mismatch also cause dishonor.",
    underlyingConcept: "Banking conditions for dishonoring payment instruments.",
    distractorNotes: [
      "Dress code never invalidates a negotiable instrument.",
      "Correct: insufficient funds trigger 'Refer to Drawer'.",
      "Current-dated cheques are valid.",
      "Crossed cheques are honored via clearing into accounts."
    ],
    furtherPracticeTip: "Other bounce reasons: words/figures differ, post-dated, stale (>6 months), drawer deceased.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-024",
    topic: "Banking, Insurance & Credit",
    subtopic: "Principles of Insurance",
    learningObjective: "Apply indemnity, subrogation, and contribution.",
    question: "Under the insurance principle of SUBROGATION, once an insurer fully compensates a policyholder for a wrecked car, who holds the legal right to recover damages from the negligent third party or keep the wreck scrap?",
    options: [
      "The policyholder keeps both full compensation and the wreck proceeds",
      "The insurer steps into the policyholder's shoes to pursue the third party and salvage",
      "The traffic police retain the payout",
      "The policy becomes void retroactively"
    ],
    correctAnswer: "B",
    explanation: "Subrogation reinforces indemnity by preventing the insured from profiting twice: after paying full loss, the insurer acquires rights over salvage and third-party recovery.",
    underlyingConcept: "Indemnity prevents profiting from a loss.",
    distractorNotes: [
      "Double recovery violates indemnity.",
      "Correct: subrogation transfers recovery and salvage rights to the insurer.",
      "Police do not take civil insurance salvage.",
      "Subrogation takes effect because the policy is valid and paid out."
    ],
    furtherPracticeTip: "Indemnity = restore original position; Contribution = shared policies split payout; Subrogation = insurer steps into insured's rights.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-025",
    topic: "Banking, Insurance & Credit",
    subtopic: "Principles of Insurance",
    learningObjective: "Calculate pro-rata Contribution across insurers.",
    question: "A warehouse valued at ₦10,000,000 is insured for ₦6,000,000 with Insurer X and ₦4,000,000 with Insurer Y. Fire causes ₦2,000,000 damage. How much does Insurer X contribute?",
    options: ["₦2,000,000", "₦1,200,000", "₦1,000,000", "₦800,000"],
    correctAnswer: "B",
    explanation: "Under Contribution, insurers share the actual ₦2,000,000 loss in proportion to sums insured: X pays (6/10) × ₦2,000,000 = ₦1,200,000 (and Y pays ₦800,000).",
    underlyingConcept: "Pro-rata contribution across double insurance.",
    distractorNotes: [
      "Claiming ₦2m from each would yield ₦4m on a ₦2m loss, violating indemnity.",
      "Correct: 60% of ₦2,000,000 = ₦1,200,000.",
      "Splits 50/50 instead of 60/40 sum-insured ratio.",
      "₦800,000 is Insurer Y's share."
    ],
    furtherPracticeTip: "Note: Life assurance is NOT a contract of indemnity—beneficiaries can claim from multiple life policies.",
    difficulty: "hard",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-026",
    topic: "Banking, Insurance & Credit",
    subtopic: "Principles of Insurance",
    learningObjective: "Explain Uberrimae Fidei and Insurable Interest.",
    question: "Failing to disclose a known heart condition when applying for life assurance violates the insurance principle of:",
    options: ["Proximate cause", "Utmost good faith (Uberrimae fidei)", "Average clause", "Subrogation"],
    correctAnswer: "B",
    explanation: "Uberrimae fidei obligates both proposer and insurer to disclose all material facts truthfully; concealment renders the contract voidable.",
    underlyingConcept: "Asymmetric risk information requires full material disclosure.",
    distractorNotes: [
      "Proximate cause asks which direct peril triggered the loss.",
      "Correct: withholding material medical history breaches Utmost Good Faith.",
      "Average clause penalizes under-insurance in property claims.",
      "Subrogation concerns post-claim recovery rights."
    ],
    furtherPracticeTip: "Material fact = any fact that would influence a prudent underwriter's premium or acceptance.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-027",
    topic: "Banking, Insurance & Credit",
    subtopic: "Commercial & Central Banks",
    learningObjective: "Differentiate Hire Purchase and Credit Sale.",
    question: "Under a HIRE PURCHASE agreement, legal ownership of a refrigerator passes to the buyer:",
    options: [
      "Immediately on signing the contract",
      "Upon payment of the first deposit",
      "Only after payment of the final installment",
      "Never, even after all payments"
    ],
    correctAnswer: "C",
    explanation: "In hire purchase, the customer hires the asset while paying installments and acquires legal title only upon completing the last installment (plus any nominal option fee).",
    underlyingConcept: "Credit sale transfers ownership immediately; hire purchase delays ownership until final payment.",
    distractorNotes: [
      "Immediate title transfer describes an ordinary credit sale (deferred payment).",
      "First deposit gives possession, not title.",
      "Correct: ownership transfers only on final installment.",
      "Completion of installments conveys full ownership."
    ],
    furtherPracticeTip: "Because ownership stays with the seller during payments, the buyer cannot legally resell the item mid-contract.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-028",
    topic: "Banking, Insurance & Credit",
    subtopic: "Commercial & Central Banks",
    learningObjective: "Distinguish standing order and direct debit.",
    question: "A fixed monthly instruction given by a bank customer to pay ₦25,000 on the 1st of every month to a cooperative society is a:",
    options: ["Direct debit", "Standing order", "Bank draft", "Dishonored bill"],
    correctAnswer: "B",
    explanation: "A standing order is initiated by the payer for a fixed recurring amount on fixed dates, whereas a direct debit authorizes the payee to collect varying amounts.",
    underlyingConcept: "Automated current-account payment instructions.",
    distractorNotes: [
      "Direct debit is initiated by the creditor/payee and amounts can vary (e.g., utility bills).",
      "Correct: customer-initiated fixed recurring payment = standing order.",
      "A bank draft is a single guaranteed cheque drawn by a bank on itself.",
      "Refers to an unpaid instrument."
    ],
    furtherPracticeTip: "Standing Order = Payer-pushed FIXED sum; Direct Debit = Payee-pulled VARIABLE sum.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-029",
    topic: "Banking, Insurance & Credit",
    subtopic: "Principles of Insurance",
    learningObjective: "Identify non-insurable risks.",
    question: "Which risk is generally NON-INSURABLE because it depends on market fluctuations and lacks predictable historical probability tables?",
    options: [
      "Fire damage to a bakery",
      "Loss of goods at sea",
      "Losses from a sudden shift in fashion trends or poor business management",
      "Burglary of office computers"
    ],
    correctAnswer: "C",
    explanation: "Speculative business risks like changing consumer fashion or managerial incompetence affect prices/demand unpredictably and cannot be pooled via actuarial probability.",
    underlyingConcept: "Pure (insurable) versus speculative (non-insurable) risk.",
    distractorNotes: [
      "Fire is a classic pure insurable risk.",
      "Marine cargo loss is insurable.",
      "Correct: fashion shifts and management failure are speculative business risks.",
      "Theft/burglary is insurable."
    ],
    furtherPracticeTip: "Pure risk has only loss or break-even outcomes; speculative risk carries profit vs loss.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-030",
    topic: "Banking, Insurance & Credit",
    subtopic: "Negotiable Instruments",
    learningObjective: "Define dishonored bill and grace/noting.",
    question: "A negotiable instrument ordered in writing by a creditor directing a debtor to pay a fixed sum at a specified future date is a:",
    options: ["Receipt", "Bill of exchange", "Delivery note", "Quotation"],
    correctAnswer: "B",
    explanation: "A bill of exchange is an unconditional order in writing addressed by one person (drawer) to another (drawee) requiring payment on demand or at a fixed future date.",
    underlyingConcept: "Bill of Exchange vs Promissory Note (order vs promise).",
    distractorNotes: [
      "A receipt acknowledges past payment.",
      "Correct: written unconditional order to pay = bill of exchange.",
      "A delivery note accompanies goods for signature.",
      "A quotation states price terms prior to an order."
    ],
    furtherPracticeTip: "Bill of Exchange = Order by creditor; Promissory Note = Promise by debtor.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-031",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Bonded Warehouses",
    learningObjective: "Explain the purpose of bonded warehouses.",
    question: "Imported dutiable goods are stored in a BONDED WAREHOUSE primarily so that:",
    options: [
      "Customs officers can destroy them immediately",
      "Importers can defer paying customs duties until goods are cleared for local sale or re-exported duty-free",
      "Retailers can live inside the port",
      "No records of inventory are kept"
    ],
    correctAnswer: "B",
    explanation: "Bonded warehouses hold dutiable imports under customs seal, allowing importers to grade, blend, sell in small lots, or re-export without paying upfront import duty.",
    underlyingConcept: "Cash-flow and entrepôt advantages of customs-bonded storage.",
    distractorNotes: [
      "Goods are preserved safely under bond, not destroyed.",
      "Correct: defers duty payment until removal for home consumption (or none if re-exported).",
      "Warehouses are commercial storage facilities.",
      "Strict customs ledger records are mandatory."
    ],
    furtherPracticeTip: "Compare: Public warehouse (open for rent), Private warehouse (manufacturer-owned), Bonded warehouse (unpaid duty).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-032",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Modes of Transport",
    learningObjective: "Select optimal transport modes by cargo type.",
    question: "Which mode of transport is most economical and continuous for moving crude oil and natural gas across long overland distances?",
    options: ["Air freight", "Road haulage", "Pipeline transport", "Tramp shipping"],
    correctAnswer: "C",
    explanation: "Pipelines offer low operating cost, continuous 24-hour flow, minimal weather disruption, and zero return-trip empty haulage for liquid/gas bulk.",
    underlyingConcept: "Modal suitability based on cargo state, distance, and unit cost.",
    distractorNotes: [
      "Air freight is fastest and suited to perishables/high-value light goods.",
      "Road tankers incur high fuel, driver, and maintenance cost over long runs.",
      "Correct: pipelines excel for continuous liquid and gaseous transport.",
      "Tramp ships carry dry/liquid sea cargo rather than overland transport."
    ],
    furtherPracticeTip: "Contrast Tramp ships (no fixed route, chartered) vs Cargo Liners (fixed schedule and published tariff).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-033",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Consumer Protection & Contracts",
    learningObjective: "Identify essential elements of a valid contract.",
    question: "An agreement made without 'consideration' (something of value exchanged between the parties) is generally unenforceable at law unless:",
    options: [
      "It is shouted in a market",
      "It is executed as a formal contract under seal (deed)",
      "Both parties are minors",
      "It involves illegal goods"
    ],
    correctAnswer: "B",
    explanation: "A valid simple contract requires offer, acceptance, intention to create legal relations, capacity, legality, and consideration—only a formal deed under seal binds without consideration.",
    underlyingConcept: "Core legal pillars of enforceable commercial contracts.",
    distractorNotes: [
      "Oral loudness confers no enforceability without consideration.",
      "Correct: a formal deed under seal is enforceable without consideration.",
      "Minors lack general contractual capacity except for necessaries.",
      "Illegal agreements are void ab initio."
    ],
    furtherPracticeTip: "Note that a shop display with a price tag is an 'invitation to treat', NOT a binding offer.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-034",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Consumer Protection & Contracts",
    learningObjective: "Identify Nigerian consumer protection institutions.",
    question: "In Nigeria, the statutory body empowered to protect consumers against hazardous practices, unfair trade claims, and enforce product recalls is the:",
    options: [
      "Federal Competition and Consumer Protection Commission (FCCPC)",
      "Federal Inland Revenue Service (FIRS)",
      "Nigerian Ports Authority (NPA)",
      "Debt Management Office (DMO)"
    ],
    correctAnswer: "A",
    explanation: "The FCCPC (formerly CPC) champions consumer rights, investigates deceptive market practices, and promotes fair competition across Nigeria.",
    underlyingConcept: "Statutory consumer protection framework.",
    distractorNotes: [
      "Correct: FCCPC enforces competition and consumer protection statutes.",
      "FIRS administers federal taxes.",
      "NPA manages sea ports.",
      "DMO manages public debt."
    ],
    furtherPracticeTip: "Remember: caveat emptor ('let the buyer beware') has been moderated by statutory warranties of merchantable quality.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-035",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Modes of Transport",
    learningObjective: "Distinguish Charter Party types.",
    question: "A legal agreement whereby an exporter hires an entire cargo ship for a single journey from Port Harcourt to Rotterdam is a:",
    options: ["Time charter", "Voyage charter", "Consignment note", "Waybill"],
    correctAnswer: "B",
    explanation: "A voyage charter hires a vessel for a specified trip, whereas a time charter leases the vessel for a fixed calendar period.",
    underlyingConcept: "Maritime tramp shipping charter contracts.",
    distractorNotes: [
      "Time charter covers a fixed duration (e.g., 12 months) rather than one specific voyage.",
      "Correct: single trip hire = voyage charter.",
      "Consignment note accompanies road/rail freight.",
      "Waybill is a non-negotiable transport receipt."
    ],
    furtherPracticeTip: "Time = duration; Voyage = route A-to-B.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-036",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Wholesalers & Retailers",
    learningObjective: "Identify specialist wholesale middlemen.",
    question: "An agent who receives goods from a principal and guarantees payment by the buyers in return for an extra commission is a:",
    options: ["Broker", "Del credere agent", "Factor", "Jobber"],
    correctAnswer: "B",
    explanation: "A del credere agent assumes credit risk by guaranteeing to pay the principal if a buyer defaults, earning an extra del credere commission.",
    underlyingConcept: "Mercantile agency types and risk allocation.",
    distractorNotes: [
      "Brokers bring buyers and sellers together without holding goods or guaranteeing debt.",
      "Correct: del credere agent guarantees buyer solvency for extra commission.",
      "Factors possess and sell goods in their own name without necessarily guaranteeing credit unless del credere.",
      "Jobbers are wholesale securities dealers."
    ],
    furtherPracticeTip: "Broker = no possession; Factor = holds possession; Del credere = guarantees payment.",
    difficulty: "hard",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-037",
    topic: "Business Units & Capital Structure",
    subtopic: "Limited Companies",
    learningObjective: "Distinguish authorized, issued, and paid-up capital.",
    question: "The maximum share capital a limited company is legally permitted to raise under its Memorandum of Association is its:",
    options: [
      "Paid-up capital",
      "Called-up capital",
      "Authorized (nominal) capital",
      "Working capital"
    ],
    correctAnswer: "C",
    explanation: "Authorized (nominal/registered) capital is the ceiling stated in the Memorandum, of which only a fraction may be issued and paid up.",
    underlyingConcept: "Hierarchy of corporate equity capital stages.",
    distractorNotes: [
      "Paid-up capital is the cash actually received from shareholders.",
      "Called-up capital is the portion requested from allotted shareholders.",
      "Correct: legal ceiling in the Memorandum = authorized/nominal capital.",
      "Working capital equals Current Assets minus Current Liabilities."
    ],
    furtherPracticeTip: "Order from broadest to cash received: Authorized >= Issued >= Subscribed >= Called-up >= Paid-up.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-038",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Consumer Protection & Contracts",
    learningObjective: "Understand advertising functions and ethics.",
    question: "Advertising aimed at encouraging consumers to choose a specific brand of toothpaste over competing brands is called:",
    options: ["Informative advertising", "Competitive (persuasive) advertising", "Generic advertising", "Public-service notice"],
    correctAnswer: "B",
    explanation: "Competitive advertising promotes brand loyalty and differentiates a firm's branded product against direct rivals.",
    underlyingConcept: "Types of commercial promotion.",
    distractorNotes: [
      "Informative ads announce facts, specifications, or new availability.",
      "Correct: persuasive/competitive ads promote one brand over rivals.",
      "Generic ads promote an entire product category (e.g., 'Drink Milk').",
      "Public notices communicate civic information."
    ],
    furtherPracticeTip: "Contrast Competitive (Brand X vs Y) with Generic (entire industry).",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-039",
    topic: "Banking, Insurance & Credit",
    subtopic: "Commercial & Central Banks",
    learningObjective: "Calculate stock turnover rate.",
    question: "A retail shop had opening stock of ₦60,000, closing stock of ₦100,000, and Cost of Goods Sold of ₦400,000. Its rate of stock turnover is:",
    mathExpression: "\\text{Turnover} = \\frac{\\text{COGS}}{\\text{Average Stock}}",
    options: ["4 times", "5 times", "6.67 times", "2.5 times"],
    correctAnswer: "B",
    explanation: "Average Stock = (60,000 + 100,000) / 2 = ₦80,000. Rate of Stock Turnover = 400,000 / 80,000 = 5 times.",
    underlyingConcept: "Inventory velocity efficiency metric.",
    distractorNotes: [
      "Divides by closing stock (100,000) instead of average stock.",
      "Correct: 400,000 / 80,000 = 5 times.",
      "Divides by opening stock (60,000).",
      "Divides by sum of opening and closing stock without halving."
    ],
    furtherPracticeTip: "Always use AVERAGE stock = (Opening + Closing) / 2 unless told otherwise.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-040",
    topic: "Business Units & Capital Structure",
    subtopic: "Public Enterprises & Cooperatives",
    learningObjective: "Understand franchising commercial model.",
    question: "When an international fast-food brand permits a Nigerian entrepreneur to use its trademark, recipes, and store system in exchange for an initial fee and royalties, this arrangement is a:",
    options: ["Franchise", "Syndicate", "Cartel", "Holding trust"],
    correctAnswer: "A",
    explanation: "Franchising grants an independent franchisee licensed rights to operate using the franchisor's established brand, systems, and supply standards.",
    underlyingConcept: "Licensed brand expansion model.",
    distractorNotes: [
      "Correct: brand/system licensing for fee + royalties = franchise.",
      "A syndicate is a temporary underwriting or buying group.",
      "A cartel is a collusive price/output agreement among rival producers.",
      "A holding company owns controlling equity stakes in subsidiaries."
    ],
    furtherPracticeTip: "Franchisor = brand owner; Franchisee = local licensed operator.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-02"
  },
  {
    id: "jamb-com-041",
    topic: "Banking, Insurance & Credit",
    subtopic: "Commercial & Central Banks",
    learningObjective: "Distinguish bank loan and bank overdraft.",
    question: "A crucial advantage of a BANK OVERDRAFT over a fixed term bank loan is that:",
    options: [
      "Interest is charged only on the actual overdrawn daily balance used",
      "Overdrafts require no bank account",
      "Overdrafts are always interest-free",
      "Overdrafts are repaid over 30 years"
    ],
    correctAnswer: "A",
    explanation: "An overdraft is a flexible current-account credit limit where interest applies solely to the exact amount overdrawn each day, unlike a fixed loan charged on the entire principal.",
    underlyingConcept: "Short-term working-capital finance flexibility.",
    distractorNotes: [
      "Overdrafts operate specifically on a current account.",
      "Overdrafts carry interest—often higher annual rates—on utilized balances.",
      "Overdrafts are short-term and repayable on demand.",
      "Correct: interest applies only to the drawn daily deficit."
    ],
    furtherPracticeTip: "Match term to asset: Overdraft -> inventory/working capital; Long loan/debenture -> factory/machinery.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-03"
  },
  {
    id: "jamb-com-042",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Consumer Protection & Contracts",
    learningObjective: "Understand communication and electronic commerce aids.",
    question: "Electronic commerce (e-commerce) between a Nigerian manufacturer and retail storefronts in neighboring cities is an example of:",
    options: ["B2C", "B2B", "C2C", "G2C"],
    correctAnswer: "B",
    explanation: "Transactions conducted electronically between businesses (manufacturer to retailer) are Business-to-Business (B2B).",
    underlyingConcept: "E-commerce counterparty classification.",
    distractorNotes: [
      "B2C is Business-to-Consumer (retailer to end buyer).",
      "Correct: Manufacturer-to-Retailer = Business-to-Business (B2B).",
      "C2C connects individual consumers (e.g., peer classifieds).",
      "G2C covers government-to-citizen e-services."
    ],
    furtherPracticeTip: "Identify both buyer and seller before picking B2B vs B2C.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-04"
  },
  {
    id: "jamb-com-043",
    topic: "Occupation, Production & Trade Channels",
    subtopic: "Documents in Trade",
    learningObjective: "Interpret payment terms '2/10, net 30'.",
    question: "An invoice states credit terms '2/10, net 30'. This means the buyer:",
    options: [
      "Must pay within 2 days or forfeit 10%",
      "Receives a 2% cash discount if paid within 10 days; otherwise the full amount is due in 30 days",
      "Gets 10% off if paid within 2 days",
      "Must pay 30% upfront"
    ],
    correctAnswer: "B",
    explanation: "Standard shorthand 'd/n, net M' grants a d% cash discount if settled within n days, with full net balance due by day M.",
    underlyingConcept: "Commercial invoice settlement shorthand.",
    distractorNotes: [
      "Reverses discount percentage and days.",
      "Correct: 2% discount within 10 days; full net within 30 days.",
      "Swaps 2 and 10.",
      "Net 30 refers to the final 30-day credit deadline."
    ],
    furtherPracticeTip: "Read left-to-right: Discount % / Discount days, Net credit days.",
    difficulty: "medium",
    syllabusReference: "JAMB-COM-01"
  },
  {
    id: "jamb-com-044",
    topic: "Warehousing, Transport & Consumer Law",
    subtopic: "Consumer Protection & Contracts",
    learningObjective: "Identify intellectual property protections in commerce.",
    question: "A distinctive logo, brand word, or symbol registered to distinguish one company's goods from competitors is legally protected as a:",
    options: ["Patent", "Copyright", "Trademark", "Debenture"],
    correctAnswer: "C",
    explanation: "A trademark protects distinctive commercial brand identifiers (names, logos, slogans), whereas patents protect inventions and copyright protects literary/artistic works.",
    underlyingConcept: "Commercial intellectual property categories.",
    distractorNotes: [
      "Patents protect novel technical inventions and processes.",
      "Copyright protects original creative expression (books, music, software).",
      "Correct: brand marks and logos are trademarks.",
      "A debenture is a corporate debt instrument."
    ],
    furtherPracticeTip: "Invention = Patent; Art/Book = Copyright; Brand/Logo = Trademark.",
    difficulty: "easy",
    syllabusReference: "JAMB-COM-04"
  }
];

export const COMMERCE_JAMB_BANK: JambQuestionRecord[] = buildJambSubjectBank(
  "commerce",
  COMMERCE_SEED
);
