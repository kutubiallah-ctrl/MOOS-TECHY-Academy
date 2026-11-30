import { JambQuestionRecord } from "../../types/jambCbt";
import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const ACCOUNTING_SEED: RawJambSeedItem[] = [
  {
    id: "jamb-acc-001",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Accounting Conventions",
    learningObjective: "Apply prudence, accruals, and business entity concepts.",
    question: "Valuing closing inventory at the LOWER of cost and net realizable value directly applies the accounting concept of:",
    options: ["Going concern", "Prudence (conservatism)", "Business entity", "Money measurement"],
    correctAnswer: "B",
    explanation: "The prudence convention requires accountants not to overstate assets or profits and to provide for foreseeable losses while recognizing gains only when realized.",
    underlyingConcept: "Conservatism prevents inflated inventory and profit reporting.",
    distractorNotes: [
      "Going concern assumes the business will continue operating for the foreseeable future.",
      "Correct: lower of cost and NRV prevents overstating asset value (prudence).",
      "Business entity separates owner personal affairs from enterprise books.",
      "Money measurement restricts records to monetary quantifiable events."
    ],
    furtherPracticeTip: "Prudence also underpins Allowance for Doubtful Debts.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-002",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Accounting Conventions",
    learningObjective: "Identify the Business Entity concept.",
    question: "When a sole trader withdraws ₦45,000 cash from the business till to pay his child's school fees, the entry treats the ₦45,000 as Drawings rather than business expense under the:",
    options: ["Consistency concept", "Dual aspect concept", "Business entity concept", "Materiality concept"],
    correctAnswer: "C",
    explanation: "Under the business entity concept, the enterprise and its owner are distinct accounting units; personal withdrawals reduce owner's equity via Drawings.",
    underlyingConcept: "Strict separation between personal proprietor spending and enterprise operating expenses.",
    distractorNotes: [
      "Consistency requires uniform accounting policies across periods.",
      "Dual aspect requires Dr = Cr for every transaction.",
      "Correct: business entity separates owner personal outlays from business expenses.",
      "Materiality allows omitting trivial items from separate disclosure."
    ],
    furtherPracticeTip: "Drawings reduce Capital on the Balance Sheet, never Net Profit in the P&L.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-003",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Ledger Posting",
    learningObjective: "Apply the accounting equation.",
    question: "At year-start, a business has Assets ₦650,000 and Liabilities ₦210,000. During the year it earns Net Profit ₦140,000 and the owner withdraws ₦50,000 cash. Closing Capital is:",
    mathExpression: "\\text{Assets} = \\text{Capital} + \\text{Liabilities}",
    options: ["₦440,000", "₦530,000", "₦580,000", "₦630,000"],
    correctAnswer: "B",
    explanation: "Opening Capital = 650,000 - 210,000 = ₦440,000. Closing Capital = 440,000 + 140,000 (Profit) - 50,000 (Drawings) = ₦530,000.",
    underlyingConcept: "Capital roll-forward linking Balance Sheet equity and Profit/Drawings.",
    distractorNotes: [
      "₦440,000 is Opening Capital before profit and drawings.",
      "Correct: 440,000 + 140,000 - 50,000 = ₦530,000.",
      "Forgets to deduct ₦50,000 drawings.",
      "Adds drawings instead of subtracting them."
    ],
    furtherPracticeTip: "Formula: Closing Capital = Opening Capital + Net Profit + Additional Capital - Drawings.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-004",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Cash Book & Subsidiary Books",
    learningObjective: "Match source documents to books of original entry.",
    question: "Goods returned TO a supplier because they were defective are recorded first from a debit note/credit note into the:",
    options: [
      "Returns Inwards Journal",
      "Returns Outwards (Purchases Returns) Journal",
      "Sales Day Book",
      "Petty Cash Book"
    ],
    correctAnswer: "B",
    explanation: "Goods sent back out to suppliers are recorded in the Returns Outwards Journal (crediting Purchases Returns and debiting the supplier's personal account).",
    underlyingConcept: "Books of prime entry mapping.",
    distractorNotes: [
      "Returns Inwards records goods sent back BY customers.",
      "Correct: goods returned to suppliers go into the Returns Outwards Journal.",
      "Sales Day Book records credit sales to customers.",
      "Petty Cash Book records minor cash expenses."
    ],
    furtherPracticeTip: "Remember: Purchases -> Returns Outwards; Sales -> Returns Inwards.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-005",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Cash Book & Subsidiary Books",
    learningObjective: "Identify contra entries in the three-column Cash Book.",
    question: "When ₦80,000 cash from the office safe is deposited into the business bank account, the double entry in the three-column Cash Book is a:",
    options: [
      "Debit Cash, Credit Bank (Contra)",
      "Debit Bank, Credit Cash (Contra)",
      "Debit Bank, Credit Sales",
      "Debit Capital, Credit Bank"
    ],
    correctAnswer: "B",
    explanation: "Bank (an asset) increases -> Debit Bank ₦80,000; Cash in hand decreases -> Credit Cash ₦80,000. Both sides appear inside the Cash Book, marked 'C' for Contra.",
    underlyingConcept: "Contra entries move funds internally between cash till and bank account.",
    distractorNotes: [
      "Dr Cash, Cr Bank represents withdrawing cash FROM the bank for office use.",
      "Correct: Dr Bank (increase), Cr Cash (decrease), folio 'C'.",
      "No sale occurred.",
      "No new owner capital was introduced."
    ],
    furtherPracticeTip: "Discount columns in a three-column cash book are memorandum totals—never balanced as contra!",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-006",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Cash Book & Subsidiary Books",
    learningObjective: "Calculate Petty Cash Imprest reimbursement.",
    question: "A petty cashier operates an imprest float of ₦30,000. During May, valid vouchers paid total ₦24,600. How much cash must be reimbursed on 1 June to restore the imprest?",
    options: ["₦5,400", "₦24,600", "₦30,000", "₦54,600"],
    correctAnswer: "B",
    explanation: "Remaining cash = 30,000 - 24,600 = ₦5,400. To restore the fixed float back to ₦30,000, the exact amount spent (₦24,600) is reimbursed.",
    underlyingConcept: "Imprest system restores petty cash to its exact fixed ceiling.",
    distractorNotes: [
      "₦5,400 is the unspent cash balance remaining in the box.",
      "Correct: reimbursement equals total expenses paid = ₦24,600.",
      "Giving ₦30,000 would raise cash on hand to ₦35,400.",
      "Adds float and expenses wrongly."
    ],
    furtherPracticeTip: "At any instant, Petty Cash in hand + Unreimbursed Vouchers = Imprest Float.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-007",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Ledger Posting",
    learningObjective: "Classify Personal, Real, and Nominal accounts.",
    question: "Which account is classified as a NOMINAL account?",
    options: ["Land and Buildings", "Adaora (Trade Receivable)", "Electricity Expense", "Delivery Van"],
    correctAnswer: "C",
    explanation: "Nominal accounts record revenues, expenses, gains, and losses (transferred to P&L at year-end), whereas Real accounts cover tangible assets and Personal accounts cover people/firms.",
    underlyingConcept: "Traditional account classification: Real, Personal, Nominal.",
    distractorNotes: [
      "Land and Buildings is a tangible Real account.",
      "Adaora is a customer Personal account.",
      "Correct: Electricity Expense is a Nominal account.",
      "Delivery Van is a tangible Real account."
    ],
    furtherPracticeTip: "Real & Personal balances carry forward on the Balance Sheet; Nominal accounts close to P&L.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-008",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Accounting Conventions",
    learningObjective: "Distinguish Capital Expenditure from Revenue Expenditure.",
    question: "Which outlay should be capitalized as CAPITAL EXPENDITURE rather than expensed immediately in the Profit and Loss Account?",
    options: [
      "Annual motor vehicle road tax and petrol",
      "Installing a permanent freight elevator inside an existing warehouse",
      "Repainting cracked interior office walls",
      "Replacing broken printer toner cartridges"
    ],
    correctAnswer: "B",
    explanation: "Adding a permanent freight elevator increases the useful capacity/value of a non-current asset beyond one year (Capital Expenditure), whereas routine maintenance is Revenue Expenditure.",
    underlyingConcept: "Asset acquisition/enhancement vs routine upkeep.",
    distractorNotes: [
      "Fuel and road tax are recurring Revenue Expenses.",
      "Correct: adding new structural capability is Capital Expenditure.",
      "Repainting maintains existing condition (Revenue).",
      "Consumable supplies are Revenue Expenditure."
    ],
    furtherPracticeTip: "Note: Legal fees and installation costs to put a new machine into working order ARE capitalized with the machine!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-009",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Ledger Posting",
    learningObjective: "Determine normal debit/credit balances of accounts.",
    question: "In a standard Trial Balance, which pair of accounts BOTH normally carry CREDIT balances?",
    options: [
      "Purchases and Carriage Inwards",
      "Sales and Allowance for Doubtful Debts",
      "Returns Inwards and Drawings",
      "Inventory and Rent Prepaid"
    ],
    correctAnswer: "B",
    explanation: "Revenues (Sales) and contra-asset valuation provisions (Allowance for Doubtful Debts) both carry credit balances.",
    underlyingConcept: "DEAL-CLIP rule: Debits (Dividends/Drawings, Expenses, Assets, Losses) vs Credits (Liabilities, Income/Provisions, Capital).",
    distractorNotes: [
      "Purchases and Carriage Inwards are both Debit balances.",
      "Correct: Sales (revenue) and Allowance for Doubtful Debts (contra-asset) are Credits.",
      "Returns Inwards and Drawings are both Debit balances.",
      "Inventory and Prepaid Rent are both Debit asset balances."
    ],
    furtherPracticeTip: "Contra-assets (Accumulated Depreciation, Provision for Bad Debts) ALWAYS carry Credit balances.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-010",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Cash Book & Subsidiary Books",
    learningObjective: "Use the Journal Proper correctly.",
    question: "Which transaction is appropriately recorded in the GENERAL JOURNAL (Journal Proper) rather than a specialized day book?",
    options: [
      "Credit purchase of resale goods",
      "Credit sale of trading stock",
      "Purchase of office machinery on credit and year-end error corrections",
      "Cash receipts from customers"
    ],
    correctAnswer: "C",
    explanation: "The Journal Proper handles non-routine entries such as credit purchases/sales of fixed assets, opening/closing entries, depreciation, and rectification of errors.",
    underlyingConcept: "Subsidiary book scope: Purchases/Sales Day Books cover trading inventory ONLY.",
    distractorNotes: [
      "Resale goods bought on credit go to the Purchases Day Book.",
      "Resale goods sold on credit go to the Sales Day Book.",
      "Correct: fixed-asset credit purchases and error corrections go into the General Journal.",
      "Cash receipts go directly to the Cash Book."
    ],
    furtherPracticeTip: "Purchases Journal is ONLY for inventory bought for resale—never for office vans or machinery!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-011",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Suspense & Error Correction",
    learningObjective: "Identify errors that do NOT affect Trial Balance agreement.",
    question: "A bookkeeper entered a credit sale of ₦18,500 to Musa into Musa's account correctly, wait—actually entered ₦18,500 into Tunde's personal account instead of Musa's, with Sales credited ₦18,500. This is an:",
    options: [
      "Error of omission",
      "Error of commission",
      "Error of principle",
      "Error of original entry affecting Trial Balance totals"
    ],
    correctAnswer: "B",
    explanation: "Posting an amount to the wrong personal account of the same class (wrong debtor Tunde instead of Musa) is an Error of Commission; Trial Balance totals still agree.",
    underlyingConcept: "Six classic accounting errors not revealed by a Trial Balance.",
    distractorNotes: [
      "Omission skips the entire transaction altogether.",
      "Correct: wrong customer account of same class = Error of Commission.",
      "Error of principle posts to the wrong class of account (e.g., Motor Van posted to Motor Repairs expense).",
      "Debits and credits still both equal ₦18,500, so Trial Balance balances."
    ],
    furtherPracticeTip: "Principle = wrong CLASS (Asset vs Expense); Commission = wrong PERSON/item of SAME class.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-012",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Suspense & Error Correction",
    learningObjective: "Identify Error of Principle.",
    question: "Debiting Motor Vehicles Repairs (an expense) with ₦350,000 paid to buy a brand-new delivery motorcycle is an:",
    options: [
      "Error of commission",
      "Error of principle",
      "Compensating error",
      "Complete reversal of entries"
    ],
    correctAnswer: "B",
    explanation: "Treating a Capital Asset purchase as a Revenue Expense violates fundamental accounting classification—an Error of Principle.",
    underlyingConcept: "Mixing asset vs expense account classes.",
    distractorNotes: [
      "Commission uses a wrong account of the same class.",
      "Correct: mixing Capital Asset and Revenue Expense = Error of Principle.",
      "Compensating errors cancel two unrelated numerical mistakes.",
      "Reversal swaps Dr and Cr of the right two accounts."
    ],
    furtherPracticeTip: "To fix: Dr Motor Vehicles ₦350,000; Cr Motor Repairs ₦350,000 (Suspense not needed).",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-013",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Suspense & Error Correction",
    learningObjective: "Clear a Suspense Account with correcting journals.",
    question: "The Sales Day Book was undercast by ₦12,000, creating a Suspense difference. What journal entry corrects this error?",
    options: [
      "Dr Sales ₦12,000; Cr Suspense ₦12,000",
      "Dr Suspense ₦12,000; Cr Sales ₦12,000",
      "Dr Debtors ₦12,000; Cr Sales ₦12,000",
      "Dr Cash ₦12,000; Cr Suspense ₦12,000"
    ],
    correctAnswer: "B",
    explanation: "Sales (credit) was ₦12,000 too low, so Trial Balance credits fell short (Suspense held a credit difference of ₦12,000). Fixing it requires Cr Sales ₦12,000 and Dr Suspense ₦12,000.",
    underlyingConcept: "Single-sided casting error rectification using Suspense.",
    distractorNotes: [
      "Debiting Sales would reduce Sales further.",
      "Correct: Cr Sales increases Sales by ₦12,000 and Dr Suspense clears the credit suspense balance.",
      "Individual debtor postings from invoices were already correct.",
      "Cash was unaffected by a Sales Day Book total undercast."
    ],
    furtherPracticeTip: "Rule: Whatever side (Dr or Cr) the wrongly totaled account needs to be fixed, Suspense takes the opposite side.",
    difficulty: "hard",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-014",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Bank Reconciliation Statements",
    learningObjective: "Reconcile Adjusted Cash Book and Bank Statement.",
    question: "On 31 Dec, a firm's Cash Book shows a debit bank balance of ₦140,000. The Bank Statement reveals ₦2,500 bank charges and a ₦15,000 standing order not yet in the Cash Book, plus unpresented cheques of ₦30,000. What is the Adjusted Cash Book balance?",
    options: ["₦122,500", "₦152,500", "₦125,000", "₦170,000"],
    correctAnswer: "A",
    explanation: "Adjusted Cash Book updates only items missing from the Cash Book: ₦140,000 - ₦2,500 (charges) - ₦15,000 (standing order) = ₦122,500. Unpresented cheques go on the Bank Reconciliation Statement, not Adjusted Cash Book.",
    underlyingConcept: "Items known only to the bank update the Cash Book; timing differences (unpresented/uncredited) reconcile to the Bank Statement.",
    distractorNotes: [
      "Correct: 140,000 - 2,500 - 15,000 = ₦122,500.",
      "Wrongly includes unpresented cheques inside the Cash Book.",
      "Forgets bank charges.",
      "Adds unpresented cheques wrongly to unadjusted Cash Book."
    ],
    furtherPracticeTip: "Remember: Unpresented cheques & Uncredited deposits belong ONLY in the Reconciliation Statement—they are already in the Cash Book!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-015",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Bank Reconciliation Statements",
    learningObjective: "Calculate Bank Statement balance from Adjusted Cash Book.",
    question: "An Adjusted Cash Book has a debit balance of ₦95,000. Unpresented cheques total ₦24,000 and uncredited lodgements total ₦19,000. What balance appears on the Bank Statement?",
    options: ["₦100,000", "₦90,000", "₦52,000", "₦138,000"],
    correctAnswer: "A",
    explanation: "Start from Adjusted Cash Book (₦95,000), add unpresented cheques (+₦24,000—bank hasn't deducted them yet), subtract uncredited lodgements (-₦19,000—bank hasn't credited them yet): 95,000 + 24,000 - 19,000 = ₦100,000.",
    underlyingConcept: "Reconciling Adjusted Cash Book to Bank Statement closing figure.",
    distractorNotes: [
      "Correct: 95,000 + 24,000 - 19,000 = ₦100,000.",
      "Reverses the signs (95,000 - 24,000 + 19,000 = 90,000).",
      "Subtracts both timing items.",
      "Adds both timing items."
    ],
    furtherPracticeTip: "Starting from positive Cash Book: ADD unpresented cheques, SUBTRACT uncredited deposits.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-016",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Control Accounts",
    learningObjective: "Post entries in Sales Ledger Control Account.",
    question: "In preparing a Sales Ledger (Debtors) Control Account, which item appears on the CREDIT side?",
    options: [
      "Opening debit balance of debtors",
      "Credit sales",
      "Cash received from debtors and bad debts written off",
      "Dishonored cheques from customers"
    ],
    correctAnswer: "C",
    explanation: "Cash collections, returns inwards, discounts allowed, and bad debts written off REDUCE receivable balances and therefore appear on the credit side of the Sales Ledger Control Account.",
    underlyingConcept: "Asset control account structure: increases on Dr, reductions on Cr.",
    distractorNotes: [
      "Opening debtor balance is on the Debit side.",
      "Credit sales increase receivables (Debit side).",
      "Correct: collections and bad debts write-offs reduce debtors (Credit side).",
      "Dishonored cheques reinstate debtor debt (Debit side)."
    ],
    furtherPracticeTip: "Note: Cash sales and Provision for Doubtful Debts NEVER enter the Sales Ledger Control Account!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-017",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Control Accounts",
    learningObjective: "Compute Purchases Ledger Control Account closing balance.",
    question: "Creditors at 1 Jan = ₦42,000; Credit Purchases = ₦185,000; Payments to Suppliers = ₦160,000; Discounts Received = ₦7,000; Returns Outwards = ₦5,000. Closing Creditors at 31 Dec equal:",
    options: ["₦55,000", "₦69,000", "₦60,000", "₦45,000"],
    correctAnswer: "A",
    explanation: "Credits: 42,000 + 185,000 = ₦227,000. Debits reducing creditors: 160,000 + 7,000 + 5,000 = ₦172,000. Closing Creditors = 227,000 - 172,000 = ₦55,000.",
    underlyingConcept: "Liability control account balancing.",
    distractorNotes: [
      "Correct: 227,000 - 172,000 = ₦55,000.",
      "Adds Discounts Received instead of subtracting.",
      "Omits Returns Outwards ₦5,000.",
      "Arithmetic miscalculation."
    ],
    furtherPracticeTip: "Creditors Control starts Credit; Purchases increase Credit; Cash paid/Discounts received/Returns out reduce on Debit.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-018",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Straight-Line & Reducing Balance",
    learningObjective: "Calculate Straight-Line depreciation.",
    question: "A machine costing ₦480,000 has an estimated useful life of 5 years and a residual scrap value of ₦30,000. What is the annual Straight-Line depreciation charge?",
    mathExpression: "D = \\frac{\\text{Cost} - \\text{Residual Value}}{\\text{Useful Life}}",
    options: ["₦96,000", "₦90,000", "₦102,000", "₦60,000"],
    correctAnswer: "B",
    explanation: "Depreciable amount = 480,000 - 30,000 = ₦450,000. Annual charge = 450,000 / 5 = ₦90,000.",
    underlyingConcept: "Uniform allocation of depreciable cost over asset life.",
    distractorNotes: [
      "₦96,000 forgets to subtract scrap value (480,000 / 5).",
      "Correct: (480,000 - 30,000) / 5 = ₦90,000.",
      "Adds scrap value wrongly (510,000 / 5).",
      "Arbitrary miscalculation."
    ],
    furtherPracticeTip: "Always subtract residual value under straight-line before dividing by years.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-019",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Straight-Line & Reducing Balance",
    learningObjective: "Calculate Net Book Value under Reducing Balance method.",
    question: "Equipment costs ₦200,000 and is depreciated at 20% per annum using the REDUCING BALANCE method. What is its Net Book Value at the end of Year 2?",
    options: ["₦120,000", "₦128,000", "₦160,000", "₦144,000"],
    correctAnswer: "B",
    explanation: "Year 1 dep = 20% × 200,000 = ₦40,000 -> NBV1 = ₦160,000. Year 2 dep = 20% × 160,000 = ₦32,000 -> NBV2 = 160,000 - 32,000 = ₦128,000.",
    underlyingConcept: "Compounding depreciation on declining carrying value.",
    distractorNotes: [
      "₦120,000 uses straight-line (2 × 40,000 = 80,000).",
      "Correct: 200,000 × 0.8 × 0.8 = ₦128,000.",
      "₦160,000 is NBV after Year 1 only.",
      "Uses 15% rather than 20%."
    ],
    furtherPracticeTip: "Shortcut for reducing balance NBV after n years: Cost × (1 - r)^n.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-020",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Prepayments & Bad Debts",
    learningObjective: "Adjust expense accounts for accruals and prepayments.",
    question: "Rent paid in cash during 2026 totalled ₦240,000. Rent prepaid at 1 Jan 2026 was ₦20,000, and rent accrued (owing) at 31 Dec 2026 was ₦30,000. The Rent Expense charged to P&L for 2026 is:",
    options: ["₦250,000", "₦290,000", "₦230,000", "₦190,000"],
    correctAnswer: "B",
    explanation: "Opening prepayment (₦20,000) belongs to 2026 (+20,000). Cash paid (+240,000). Closing accrual unpaid at 31 Dec also belongs to 2026 (+30,000). Expense = 20,000 + 240,000 + 30,000 = ₦290,000.",
    underlyingConcept: "Matching expenses to the exact period consumed regardless of cash timing.",
    distractorNotes: [
      "Omits opening prepayment or double-subtracts it.",
      "Correct: 20,000 + 240,000 + 30,000 = ₦290,000.",
      "Subtracts opening prepayment instead of adding.",
      "Subtracts both adjustments wrongly."
    ],
    furtherPracticeTip: "For expenses: +Opening Prepaid -Opening Accrued +Cash Paid -Closing Prepaid +Closing Accrued.",
    difficulty: "hard",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-021",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Prepayments & Bad Debts",
    learningObjective: "Calculate change in Allowance for Doubtful Debts.",
    question: "Opening Provision for Doubtful Debts is ₦12,000. Closing Trade Debtors (after writing off bad debts) total ₦300,000, and the business maintains a 5% provision. How does the P&L account adjust for the provision?",
    options: [
      "Credit P&L with ₦3,000",
      "Debit P&L (expense) with ₦3,000",
      "Debit P&L with ₦15,000",
      "Credit P&L with ₦12,000"
    ],
    correctAnswer: "B",
    explanation: "Required closing provision = 5% × ₦300,000 = ₦15,000. Since opening provision was ₦12,000, the increase of ₦3,000 is debited as an expense to Profit & Loss.",
    underlyingConcept: "Only the increase or decrease in doubtful debt provision hits P&L.",
    distractorNotes: [
      "A credit to P&L happens only when the required provision DECREASES.",
      "Correct: increase from ₦12,000 to ₦15,000 creates a ₦3,000 P&L expense.",
      "Debiting the full ₦15,000 would double-count the existing ₦12,000.",
      "Wrongly credits opening provision."
    ],
    furtherPracticeTip: "Remember: Write off Bad Debts FIRST, then apply % provision to remaining GOOD debtors!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-022",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Trading & Profit/Loss",
    learningObjective: "Calculate Cost of Goods Sold and Gross Profit.",
    question: "Opening Stock ₦50,000; Purchases ₦220,000; Carriage Inwards ₦15,000; Returns Outwards ₦10,000; Closing Stock ₦45,000; Sales ₦340,000. Calculate Gross Profit.",
    options: ["₦110,000", "₦125,000", "₦95,000", "₦120,000"],
    correctAnswer: "A",
    explanation: "Net Purchases = 220,000 + 15,000 (Carriage In) - 10,000 (Returns Out) = ₦225,000. COGS = 50,000 + 225,000 - 45,000 = ₦230,000. Gross Profit = 340,000 - 230,000 = ₦110,000.",
    underlyingConcept: "Trading Account computation: Carriage Inwards enters COGS; Carriage Outwards goes to P&L expenses.",
    distractorNotes: [
      "Correct: Sales 340,000 - COGS 230,000 = ₦110,000.",
      "Omits Carriage Inwards (₦15,000) from COGS.",
      "Adds Returns Outwards instead of subtracting.",
      "Arithmetic error."
    ],
    furtherPracticeTip: "Carriage INwards -> Trading Account (buying cost); Carriage OUTwards -> P&L Expense (selling cost).",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-023",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Trading & Profit/Loss",
    learningObjective: "Distinguish Mark-up on Cost vs Margin on Selling Price.",
    question: "If a trader applies a 25% MARK-UP on cost and sells an item for ₦50,000, what was the cost price?",
    mathExpression: "\\text{Selling Price} = \\text{Cost} \\times (1 + \\text{Mark-up})",
    options: ["₦37,500", "₦40,000", "₦42,500", "₦12,500"],
    correctAnswer: "B",
    explanation: "25% mark-up on cost = 1/4 of cost, equivalent to 1/5 (20%) margin on selling price. Cost = ₦50,000 / 1.25 = ₦40,000 (Profit = ₦10,000).",
    underlyingConcept: "Mark-up (Profit/Cost) to Margin (Profit/Sales) conversion.",
    distractorNotes: [
      "₦37,500 wrongly takes 25% of selling price (Margin instead of Mark-up).",
      "Correct: 40,000 + 25% of 40,000 = 50,000.",
      "Incorrect ratio.",
      "₦12,500 is 25% of selling price."
    ],
    furtherPracticeTip: "Shortcut: Mark-up = a/b => Margin = a/(a+b). Here 1/4 mark-up = 1/5 margin.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-024",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Straight-Line & Reducing Balance",
    learningObjective: "Determine profit or loss on asset disposal.",
    question: "A van bought for ₦900,000 had Accumulated Depreciation of ₦540,000 when it was sold for ₦400,000 cash. The disposal resulted in a:",
    options: [
      "Loss on disposal of ₦140,000",
      "Profit on disposal of ₦40,000",
      "Loss on disposal of ₦500,000",
      "Profit on disposal of ₦400,000"
    ],
    correctAnswer: "B",
    explanation: "Net Book Value at disposal = 900,000 - 540,000 = ₦360,000. Proceeds ₦400,000 exceed NBV ₦360,000, yielding a Profit on Disposal of ₦40,000.",
    underlyingConcept: "Gain/Loss on disposal = Sale Proceeds - Net Book Value.",
    distractorNotes: [
      "Compares proceeds against accumulated depreciation instead of NBV.",
      "Correct: 400,000 - (900,000 - 540,000) = +₦40,000 profit.",
      "Ignores accumulated depreciation completely.",
      "Treats entire sale proceeds as profit."
    ],
    furtherPracticeTip: "Always compute NBV = Cost - Accumulated Depreciation FIRST.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-025",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Goodwill & Appropriation",
    learningObjective: "Prepare Partnership Appropriation Account.",
    question: "Partners Obi and Bala share profits 3:2. Net Profit is ₦500,000. Obi receives a partnership salary of ₦100,000, and no interest on capital/drawings applies. What is Bala's total share of residual profit?",
    options: ["₦200,000", "₦160,000", "₦240,000", "₦340,000"],
    correctAnswer: "B",
    explanation: "Residual profit after Obi's salary = 500,000 - 100,000 = ₦400,000. Split 3:2 (5 parts): Bala gets (2/5) × 400,000 = ₦160,000 (Obi gets ₦240,000 residual + ₦100,000 salary = ₦340,000).",
    underlyingConcept: "Partners' salaries and interest on capital are profit appropriations deducted before sharing residual profit.",
    distractorNotes: [
      "₦200,000 ignores Obi's salary before splitting.",
      "Correct: (2/5) × (500,000 - 100,000) = ₦160,000.",
      "₦240,000 is Obi's residual share.",
      "₦340,000 is Obi's total income."
    ],
    furtherPracticeTip: "Interest on a partner's LOAN is a P&L expense; Interest on CAPITAL and partner SALARIES are Appropriation items.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-026",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Goodwill & Appropriation",
    learningObjective: "Distinguish Fixed Capital vs Fluctuating Capital in Partnership.",
    question: "Under the FIXED Capital method in partnership accounting, where are annual profit shares, interest on capital, and partner drawings recorded?",
    options: [
      "Inside the Partners' Capital Accounts",
      "Inside the Partners' Current Accounts",
      "Inside the Trading Account",
      "Inside the Petty Cash Book"
    ],
    correctAnswer: "B",
    explanation: "Fixed Capital Accounts retain original contributed capital unchanged, while recurring appropriations (salary, interest, profit share, drawings) flow through Partners' Current Accounts.",
    underlyingConcept: "Separation of permanent capital from withdrawable earnings.",
    distractorNotes: [
      "Capital accounts hold appropriations only under the Fluctuating Capital method.",
      "Correct: fixed capital isolates recurring flows inside Current Accounts.",
      "Trading Account computes gross profit.",
      "Petty Cash tracks minor cash outlays."
    ],
    furtherPracticeTip: "On a Partner's Current Account: Profit/Salary/IOC = Credit; Drawings/Interest on Drawings = Debit.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-027",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Prime Cost & Factory Overhead",
    learningObjective: "Compute Prime Cost in a Manufacturing Account.",
    question: "Raw Materials Consumed = ₦320,000; Direct Manufacturing Wages = ₦180,000; Direct Expenses (Royalties) = ₦25,000; Factory Rent & Power = ₦75,000; Office Admin Salaries = ₦60,000. What is PRIME COST?",
    options: ["₦500,000", "₦525,000", "₦600,000", "₦660,000"],
    correctAnswer: "B",
    explanation: "Prime Cost = Direct Materials + Direct Labor + Direct Expenses = 320,000 + 180,000 + 25,000 = ₦525,000. Factory Rent & Power are Factory Overheads; Office Salaries go to P&L.",
    underlyingConcept: "Direct manufacturing costs constitute Prime Cost; adding Factory Overheads gives Production Cost.",
    distractorNotes: [
      "₦500,000 omits Direct Expenses (Royalties ₦25,000).",
      "Correct: 320,000 + 180,000 + 25,000 = ₦525,000.",
      "₦600,000 is Total Production Cost (including Factory Overhead ₦75,000).",
      "₦660,000 wrongly adds Office Admin Salaries."
    ],
    furtherPracticeTip: "Prime Cost + Factory Overheads + Opening WIP - Closing WIP = Cost of Goods Manufactured.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-028",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Receipts & Payments",
    learningObjective: "Contrast Receipts & Payments Account with Income & Expenditure Account.",
    question: "In a non-profit Sports Club, which statement is TRUE regarding the Receipts and Payments Account vs the Income and Expenditure Account?",
    options: [
      "Receipts and Payments includes depreciation and accrued subscriptions",
      "Income and Expenditure is prepared on an accruals basis and excludes capital receipts/expenditures",
      "Accumulated Fund equals Cash at Bank always",
      "Surplus in a club is distributed as shareholder dividends"
    ],
    correctAnswer: "B",
    explanation: "Receipts & Payments is simply a cash summary (including capital items like buying equipment), whereas Income & Expenditure follows accrual accounting for revenue items only to determine Surplus/Deficit.",
    underlyingConcept: "Cash summary vs accrual operating statement for non-profit clubs.",
    distractorNotes: [
      "Depreciation is a non-cash charge never appearing in Receipts & Payments.",
      "Correct: Income & Expenditure mirrors P&L using accruals and excluding capital items.",
      "Accumulated Fund = Total Assets - Total Liabilities (not cash alone).",
      "Non-profit clubs retain surpluses inside Accumulated Fund rather than paying dividends."
    ],
    furtherPracticeTip: "Club terminology swap: Capital -> Accumulated Fund; Net Profit -> Surplus; Net Loss -> Deficit.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-029",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Receipts & Payments",
    learningObjective: "Compute subscription income for the Income & Expenditure Account.",
    question: "A club received ₦120,000 cash for subscriptions in 2026. Subscriptions in arrears (owing) at 1 Jan were ₦10,000, and subscriptions in arrears at 31 Dec were ₦18,000. Subscription income for 2026 is:",
    options: ["₦112,000", "₦128,000", "₦148,000", "₦92,000"],
    correctAnswer: "B",
    explanation: "Opening arrears (₦10,000) belong to 2025 (-10,000); Closing arrears (₦18,000) were earned in 2026 (+18,000). Income = 120,000 - 10,000 + 18,000 = ₦128,000.",
    underlyingConcept: "Accrual revenue reconciliation for member subscriptions.",
    distractorNotes: [
      "Reverses opening and closing arrears adjustments.",
      "Correct: 120,000 - 10,000 + 18,000 = ₦128,000.",
      "Adds both opening and closing arrears.",
      "Subtracts both figures."
    ],
    furtherPracticeTip: "For Income (Subscriptions): Cash - Opening Arrears + Closing Arrears + Opening Advance - Closing Advance.",
    difficulty: "hard",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-030",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Accounting Conventions",
    learningObjective: "Compute Incomplete Records profit via Statement of Affairs.",
    question: "Under Single Entry / Incomplete Records, Net Capital at 1 Jan = ₦300,000, Net Capital at 31 Dec = ₦385,000, Drawings = ₦60,000, and Fresh Capital injected = ₦25,000. Net Profit for the year is:",
    options: ["₦85,000", "₦120,000", "₦50,000", "₦170,000"],
    correctAnswer: "B",
    explanation: "Closing Capital = Opening + Fresh Capital + Profit - Drawings => 385,000 = 300,000 + 25,000 + Profit - 60,000 => 385,000 = 265,000 + Profit => Profit = ₦120,000.",
    underlyingConcept: "Statement of Affairs net worth approach to profit.",
    distractorNotes: [
      "₦85,000 ignores drawings and fresh capital.",
      "Correct: 385,000 + 60,000 - 25,000 - 300,000 = ₦120,000.",
      "Subtracts drawings and adds fresh capital in reverse.",
      "Adds fresh capital instead of deducting it."
    ],
    furtherPracticeTip: "Profit = Closing Capital + Drawings - Fresh Capital - Opening Capital.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-031",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Trading & Profit/Loss",
    learningObjective: "Classify Balance Sheet items by liquidity/permanence.",
    question: "Which group contains ONLY Current Liabilities?",
    options: [
      "Trade Payables, Bank Overdraft, Accrued Electricity",
      "Inventory, Trade Receivables, Prepaid Rent",
      "10-Year Mortgage Loan, Plant & Machinery, Capital",
      "Goodwill, Patents, Motor Vehicles"
    ],
    correctAnswer: "A",
    explanation: "Current liabilities are short-term obligations due within 12 months—trade payables, bank overdrafts, and accrued expenses.",
    underlyingConcept: "Asset vs liability classification by 12-month operating horizon.",
    distractorNotes: [
      "Correct: all three are short-term obligations due within one year.",
      "All three are Current Assets.",
      "Contains a long-term liability, fixed asset, and equity.",
      "All three are Non-Current (intangible/tangible) Assets."
    ],
    furtherPracticeTip: "Watch Bank Overdraft: Cash at Bank = Asset; Bank Overdraft = Current Liability.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-032",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Goodwill & Appropriation",
    learningObjective: "Account for Goodwill on admission of a new partner.",
    question: "Partners A and B share profits 1:1. When C is admitted (no Goodwill account kept on books), Goodwill valued at ₦80,000 is first credited to A and B in their old ratio, then written off in the new ratio 2:1:1. What is the net adjustment to A's capital?",
    options: ["Zero change", "Cr ₦40,000", "Dr ₦40,000", "Cr ₦20,000"],
    correctAnswer: "A",
    explanation: "Old share credited to A = (1/2) × 80,000 = +₦40,000. New share debited back to A = (2/4) × 80,000 = -₦40,000. Net adjustment to A = 0.",
    underlyingConcept: "Revaluing and writing off goodwill adjusts partners solely by the change in profit share.",
    distractorNotes: [
      "Correct: A's share stayed 50% (1/2 = 2/4), so A neither gains nor loses.",
      "Omits writing off Goodwill in the new ratio.",
      "Reverses entry signs.",
      "₦20,000 is B's net credit gain (40k - 20k) compensated by C's ₦20k debit."
    ],
    furtherPracticeTip: "Old Cr − New Dr = Net change in each partner's capital.",
    difficulty: "hard",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-033",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Accounting Conventions",
    learningObjective: "Identify Accruals/Matching and Realization concepts.",
    question: "Recording a credit sale as revenue when goods are delivered and ownership transfers in December—even though the customer pays in January—follows the:",
    options: ["Cash basis", "Realization (and Accruals) concept", "Objectivity error", "Duality failure"],
    correctAnswer: "B",
    explanation: "Under the realization concept, revenue is recognized when earned and legally realizable upon delivery/performance, not when cash arrives later.",
    underlyingConcept: "Accrual revenue recognition timing.",
    distractorNotes: [
      "Cash basis waits until January when cash is received.",
      "Correct: revenue is recognized upon earning/delivery.",
      "Credit sales evidenced by invoices satisfy objectivity.",
      "Dr Debtors / Cr Sales maintains duality."
    ],
    furtherPracticeTip: "Realization = recognize revenue at point of sale/delivery; Matching = match costs incurred to generate it.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-034",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Bank Reconciliation Statements",
    learningObjective: "Handle bank overdraft reconciliation properly.",
    question: "What causes a bank statement balance to be HIGHER (more favorable) than a business's unadjusted positive Cash Book balance?",
    options: [
      "Bank charges omitted from the Cash Book",
      "A customer's cheque bounced (dishonored)",
      "A dividend or credit transfer paid directly into the bank not yet entered in Cash Book",
      "Uncredited deposits in transit"
    ],
    correctAnswer: "C",
    explanation: "Direct bank credits (e.g., customer EFT or dividend received directly by bank) raise the Bank Statement balance above the unadjusted Cash Book until recorded.",
    underlyingConcept: "Directional impact of bank statement vs cash book items.",
    distractorNotes: [
      "Bank charges lower the bank statement relative to Cash Book.",
      "Dishonored cheques lower the bank statement balance.",
      "Correct: direct credit transfers increase the bank statement balance first.",
      "Uncredited deposits make the bank statement temporarily lower than Cash Book."
    ],
    furtherPracticeTip: "Credit transfer = money IN directly at bank; Standing order = money OUT directly at bank.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-035",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Prime Cost & Factory Overhead",
    learningObjective: "Apply Manufacturing Profit / Market Value transfer.",
    question: "If a factory manufactures goods at Production Cost ₦400,000 and transfers them to the Trading Department at a 20% manufacturing mark-up, the Factory Profit added before Trading is:",
    options: ["₦480,000", "₦80,000", "₦100,000", "₦320,000"],
    correctAnswer: "B",
    explanation: "Factory profit = 20% of Production Cost ₦400,000 = ₦80,000, making Transfer Value ₦480,000 (and Factory Profit ₦80,000 is credited to P&L).",
    underlyingConcept: "Transfer pricing between manufacturing and sales departments.",
    distractorNotes: [
      "₦480,000 is the total transfer value, not the factory profit alone.",
      "Correct: 20% × 400,000 = ₦80,000.",
      "Uses 25% instead of 20%.",
      "Subtracts 20% wrongly."
    ],
    furtherPracticeTip: "Remember to remove Unrealized Profit on unsold closing finished goods at year-end!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-036",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Trading & Profit/Loss",
    learningObjective: "Compute Acid-Test (Quick) Liquidity Ratio.",
    question: "Current Assets total ₦240,000 (including Inventory ₦90,000 and Prepayments ₦10,000). Current Liabilities total ₦100,000. What is the Acid-Test (Quick) Ratio?",
    mathExpression: "\\text{Quick Ratio} = \\frac{\\text{Current Assets} - \\text{Inventory} - \\text{Prepayments}}{\\text{Current Liabilities}}",
    options: ["2.4 : 1", "1.5 : 1", "1.4 : 1", "0.9 : 1"],
    correctAnswer: "C",
    explanation: "Liquid Assets = 240,000 - 90,000 - 10,000 = ₦140,000. Quick Ratio = 140,000 / 100,000 = 1.4 : 1.",
    underlyingConcept: "Immediate liquidity excludes illiquid stock and prepaid expenses.",
    distractorNotes: [
      "2.4 : 1 is the Current Ratio.",
      "1.5 : 1 forgets to exclude Prepayments ₦10,000.",
      "Correct: 140,000 / 100,000 = 1.4 : 1.",
      "Divides Inventory alone by Current Liabilities."
    ],
    furtherPracticeTip: "Standard benchmark: Current Ratio ≈ 2:1, Quick Ratio ≈ 1:1.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-037",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Ledger Posting",
    learningObjective: "Handle Discounts Allowed and Discounts Received properly.",
    question: "When a customer settles a ₦40,000 debt within the discount window and receives a 5% cash discount (₦2,000), the seller records:",
    options: [
      "Dr Cash ₦38,000, Dr Discount Allowed ₦2,000; Cr Customer ₦40,000",
      "Dr Cash ₦40,000; Cr Discount Received ₦2,000, Cr Customer ₦38,000",
      "Dr Cash ₦38,000; Cr Sales ₦38,000",
      "Dr Discount Received ₦2,000; Cr Customer ₦2,000"
    ],
    correctAnswer: "A",
    explanation: "Seller receives ₦38,000 cash (Dr Cash), incurs ₦2,000 expense (Dr Discount Allowed), and clears the full ₦40,000 receivable (Cr Customer).",
    underlyingConcept: "Double entry for settlement cash discounts.",
    distractorNotes: [
      "Correct: Cash Dr 38k + Discount Allowed Dr 2k balances Customer Cr 40k.",
      "Confuses Discount Allowed (seller expense) with Discount Received (buyer income).",
      "Clears only ₦38k and miscredits Sales instead of Debtors.",
      "Wrong account side and type."
    ],
    furtherPracticeTip: "Discount Allowed = Dr (Expense in P&L); Discount Received = Cr (Income in P&L).",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-038",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Suspense & Error Correction",
    learningObjective: "Identify Complete Reversal of Entries.",
    question: "Cash received from Tola ₦25,000 was wrongly debited to Tola's account and credited to Cash. This is called:",
    options: [
      "Error of omission",
      "Complete reversal of entries",
      "Error of principle",
      "Single-sided posting error"
    ],
    correctAnswer: "B",
    explanation: "Both accounts are correct, and the amount is correct, but Dr and Cr were completely swapped—requiring a double-amount (₦50,000) reversing journal to correct.",
    underlyingConcept: "Reversal errors double the discrepancy in individual accounts while leaving Trial Balance totals equal.",
    distractorNotes: [
      "The transaction was not omitted.",
      "Correct: swapped Dr and Cr = Complete reversal of entries.",
      "Account classes were valid (Personal and Real).",
      "Both sides were posted, so Trial Balance still balances."
    ],
    furtherPracticeTip: "Fixing a complete reversal of X requires posting 2X on the correct sides!",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-02"
  },
  {
    id: "jamb-acc-039",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Receipts & Payments",
    learningObjective: "Identify Departmental Account cost apportionment bases.",
    question: "In Departmental Accounting, which basis is most equitable for apportioning Factory/Store RENT expense across Department X and Department Y?",
    options: [
      "Number of telephone calls",
      "Floor area occupied (square meters)",
      "Opening bank balance",
      "Number of delivery vans"
    ],
    correctAnswer: "B",
    explanation: "Shared premises rent is directly driven by spatial occupancy and is apportioned proportionally by floor area occupied by each department.",
    underlyingConcept: "Rational cost allocation bases for joint overheads.",
    distractorNotes: [
      "Telephone calls apportion communication expenses.",
      "Correct: floor area is the fair driver for rent, lighting, and cleaning.",
      "Bank balance bears no relation to department space.",
      "Delivery vans apportion carriage/transport costs."
    ],
    furtherPracticeTip: "Match basis: Rent -> Floor area; Canteen -> Staff count; Advertising -> Sales revenue.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-040",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Prepayments & Bad Debts",
    learningObjective: "Account for Bad Debts Recovered.",
    question: "A customer whose ₦18,000 debt was written off as irrecoverable two years ago unexpectedly pays ₦18,000 in full today. The permanent credit entry goes to:",
    options: [
      "Sales Account",
      "Bad Debts Recovered (Other Income in P&L)",
      "Purchases Account",
      "Capital Account"
    ],
    correctAnswer: "B",
    explanation: "First reinstate the customer (Dr Debtor, Cr Bad Debts Recovered) and record receipt (Dr Cash, Cr Debtor), leaving a net credit in Bad Debts Recovered under Other Income.",
    underlyingConcept: "Reversing prior period bad-debt write-offs as current other income.",
    distractorNotes: [
      "It is not a fresh current-period sale.",
      "Correct: credited to Bad Debts Recovered income.",
      "Unrelated to inventory purchases.",
      "Operating recoveries hit P&L, not Capital directly."
    ],
    furtherPracticeTip: "Never credit Bad Debts Recovered directly to Sales—keep revenue separate from debt recoveries.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-041",
    topic: "Concepts, Double Entry & Journals",
    subtopic: "Cash Book & Subsidiary Books",
    learningObjective: "Distinguish public-sector vs private accounting concepts (Vote/Virement).",
    question: "In public-sector (government) accounting, transferring approved budget funds from one sub-head with surplus to another sub-head within the same head—with Treasury approval—is called:",
    options: ["Virement", "Imprest", "Amortization", "Consolidation"],
    correctAnswer: "A",
    explanation: "Virement is the authorized transfer of budgetary savings from one expenditure sub-head to cover a shortfall in another under legislative/Ministry of Finance rules.",
    underlyingConcept: "Public-sector budgetary expenditure control.",
    distractorNotes: [
      "Correct: virement reallocates approved budget votes between sub-heads.",
      "Imprest is a fixed petty cash float.",
      "Amortization writes down intangible assets or loans.",
      "Consolidation combines parent and subsidiary financial statements."
    ],
    furtherPracticeTip: "Also know Consolidated Revenue Fund (CRF) and Warrant in Nigerian public accounting.",
    difficulty: "hard",
    syllabusReference: "JAMB-ACC-01"
  },
  {
    id: "jamb-acc-042",
    topic: "Depreciation, Accruals & Final Accounts",
    subtopic: "Trading & Profit/Loss",
    learningObjective: "Calculate Return on Capital Employed (ROCE).",
    question: "If Net Profit before Interest and Tax is ₦180,000 and Capital Employed (Shareholders' Equity + Long-Term Debt) is ₦1,200,000, Return on Capital Employed (ROCE) is:",
    mathExpression: "\\text{ROCE} = \\frac{\\text{PBIT}}{\\text{Capital Employed}} \\times 100\\%",
    options: ["12%", "15%", "18%", "6.67%"],
    correctAnswer: "B",
    explanation: "ROCE = (180,000 / 1,200,000) × 100% = (18 / 120) × 100% = 15%.",
    underlyingConcept: "Profitability efficiency relative to long-term invested capital.",
    distractorNotes: [
      "Understates percentage.",
      "Correct: 180,000 / 1,200,000 = 0.15 = 15%.",
      "Mistakes numerator 18 as 18%.",
      "Inverts ratio calculation."
    ],
    furtherPracticeTip: "Capital Employed = Total Assets - Current Liabilities = Equity + Non-Current Liabilities.",
    difficulty: "easy",
    syllabusReference: "JAMB-ACC-03"
  },
  {
    id: "jamb-acc-043",
    topic: "Partnership, Manufacturing & Non-Profit",
    subtopic: "Goodwill & Appropriation",
    learningObjective: "Determine authorized share premium treatment.",
    question: "When a limited company issues 10,000 ordinary shares of ₦1.00 par value at ₦1.40 per share, the excess ₦4,000 is credited to:",
    options: [
      "General Reserve",
      "Share Premium Account",
      "Profit and Loss Account",
      "Debenture Redemption Fund"
    ],
    correctAnswer: "B",
    explanation: "Proceeds above nominal par value (10,000 × ₦0.40 = ₦4,000) are statutory non-distributable capital reserves credited to Share Premium.",
    underlyingConcept: "Par value vs share premium equity accounting.",
    distractorNotes: [
      "General Reserve is appropriated from distributable revenue profits.",
      "Correct: issue excess over par value goes to Share Premium.",
      "Issuing shares is an equity financing event, never P&L profit.",
      "Debentures are long-term debt, not shares."
    ],
    furtherPracticeTip: "Share Premium cannot be paid out as cash dividends—it can fund bonus share issues.",
    difficulty: "medium",
    syllabusReference: "JAMB-ACC-04"
  },
  {
    id: "jamb-acc-044",
    topic: "Trial Balance, Bank Reconciliation & Control",
    subtopic: "Control Accounts",
    learningObjective: "Identify set-off (contra) between Debtors and Creditors ledgers.",
    question: "A customer, Kolawole, owes us ₦15,000 in the Sales Ledger while we owe Kolawole ₦9,000 in the Purchases Ledger. Settling the mutual ₦9,000 contra requires:",
    options: [
      "Dr Purchases Ledger Control ₦9,000; Cr Sales Ledger Control ₦9,000",
      "Dr Sales Ledger Control ₦9,000; Cr Purchases Ledger Control ₦9,000",
      "Dr Cash ₦9,000; Cr Bank ₦9,000",
      "Writing off ₦15,000 as bad debt"
    ],
    correctAnswer: "A",
    explanation: "Mutual set-off reduces our liability (Dr Purchases Ledger Control ₦9,000) and reduces our receivable from Kolawole (Cr Sales Ledger Control ₦9,000) by the smaller balance ₦9,000.",
    underlyingConcept: "Inter-ledger contra settlement uses the smaller mutual balance.",
    distractorNotes: [
      "Correct: reduces both Creditor (Dr) and Debtor (Cr) by ₦9,000.",
      "Would increase both debtor and creditor balances by ₦9,000.",
      "No cash moves in a ledger set-off.",
      "Only ₦9,000 is mutually offset, leaving ₦6,000 net receivable."
    ],
    furtherPracticeTip: "Set-off always enters the Debit side of Creditors Control and Credit side of Debtors Control.",
    difficulty: "hard",
    syllabusReference: "JAMB-ACC-02"
  }
];

export const ACCOUNTING_JAMB_BANK: JambQuestionRecord[] = buildJambSubjectBank(
  "financial_accounting",
  ACCOUNTING_SEED
);
