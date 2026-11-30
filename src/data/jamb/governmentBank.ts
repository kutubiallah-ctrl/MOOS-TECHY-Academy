import { JambQuestionRecord } from "../../types/jambCbt";
import { buildJambSubjectBank, RawJambSeedItem } from "./bankBuilder";

const GOVERNMENT_SEED: RawJambSeedItem[] = [
  {
    id: "jamb-gov-001",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Sovereignty, Power & Legitimacy",
    learningObjective: "Distinguish power, authority, legitimacy, and sovereignty.",
    question: "A citizen obeys a traffic warden's stop signal because she recognizes the warden's lawful right to command under traffic regulations. This exemplifies:",
    options: ["Coercive power only", "Legitimate authority", "Absolute sovereignty", "Totalitarianism"],
    correctAnswer: "B",
    explanation: "Authority is institutionalized, rightful power accepted as binding by citizens under law, whereas raw power can rely purely on physical coercion.",
    underlyingConcept: "Max Weber's legal-rational authority versus naked coercive power.",
    distractorNotes: [
      "Coercive power relies purely on threat of force without recognized rightfulness.",
      "Correct: lawful recognized right to issue binding orders = legitimate authority.",
      "Sovereignty refers to the supreme independent authority of the state itself.",
      "Totalitarianism is an extreme regime type controlling every sphere of life."
    ],
    furtherPracticeTip: "Contrast the 3 Weberian authority types: Traditional, Charismatic, and Legal-Rational.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-002",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Sovereignty, Power & Legitimacy",
    learningObjective: "Identify essential elements of a sovereign state.",
    question: "Which four attributes are universally required for an entity to qualify as a sovereign State in political science?",
    options: [
      "Population, defined territory, government, and sovereignty",
      "Written constitution, monarchy, army, and oil reserves",
      "Federalism, bicameralism, political parties, and trade unions",
      "Common language, single religion, currency, and coast"
    ],
    correctAnswer: "A",
    explanation: "A state comprises a permanent population, a defined geographical territory, an organized government, and sovereign independence (internal supremacy and external independence).",
    underlyingConcept: "Classical criteria of statehood (Montevideo attributes).",
    distractorNotes: [
      "Correct: Population, Territory, Government, and Sovereignty.",
      "States may have unwritten constitutions, republics, or no oil.",
      "Unitary states and non-party systems are still states.",
      "Multilingual, multi-religious, and landlocked nations (e.g., Niger) are full states."
    ],
    furtherPracticeTip: "Remember: Nation (cultural/ethnic identity) ≠ State (legal-political entity).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-003",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Presidential vs Parliamentary",
    learningObjective: "Contrast Presidential and Parliamentary executive models.",
    question: "A defining structural feature of the PARLIAMENTARY (Westminster) system of government is:",
    options: [
      "Strict separation of personnel between executive and legislature",
      "Fusion of executive and legislature, with Cabinet ministers drawn from Parliament",
      "The Head of State also serves as Head of Government",
      "The Prime Minister has a fixed, non-dismissible four-year tenure"
    ],
    correctAnswer: "B",
    explanation: "In a parliamentary system (like Nigeria's First Republic), executive ministers sit in the legislature and rely on parliamentary confidence (subject to a vote of no confidence).",
    underlyingConcept: "Fusion of powers and collective ministerial responsibility vs presidential separation.",
    distractorNotes: [
      "Strict personnel separation belongs to the Presidential system.",
      "Correct: cabinet ministers are drawn from and accountable to the legislature.",
      "In parliamentary systems, Head of State (Monarch/Ceremonial President) is separate from Head of Government (PM).",
      "A vote of no confidence can remove a PM before term expiry."
    ],
    furtherPracticeTip: "Nigeria operated Parliamentary (1960–1966) and switched to Presidential (1979 & 1999).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-004",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Federalism & Unitarism",
    learningObjective: "Distinguish Federal, Unitary, and Confederal systems.",
    question: "In a FEDERAL constitution (such as Nigeria's 1999 Constitution), legislative powers shared jointly by both Federal and State governments appear on the:",
    options: ["Exclusive list", "Concurrent list", "Residual list", "Confederal schedule"],
    correctAnswer: "B",
    explanation: "The Exclusive list belongs solely to the Federal Government; the Concurrent list is shared by Federal and State legislatures (Federal law prevails on conflict); Residual matters go to States.",
    underlyingConcept: "Constitutional division of powers in federal states.",
    distractorNotes: [
      "Exclusive list (e.g., currency, defence, foreign affairs) belongs solely to the Federal Government.",
      "Correct: Concurrent list covers shared areas like higher education, health, and electric power.",
      "Residual matters not listed on Exclusive or Concurrent lists fall to State legislatures.",
      "Confederations are loose leagues of sovereign states, not Nigerian federal lists."
    ],
    furtherPracticeTip: "Under the Doctrine of Covering the Field, valid federal legislation supersedes conflicting state law on the Concurrent list.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-005",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Presidential vs Parliamentary",
    learningObjective: "Apply Montesquieu's separation of powers and checks & balances.",
    question: "When the Nigerian Senate screens and confirms ministerial nominees appointed by the President, this illustrates:",
    options: [
      "Fusion of powers",
      "Checks and balances alongside separation of powers",
      "Delegated legislation",
      "Parliamentary supremacy"
    ],
    correctAnswer: "B",
    explanation: "Checks and balances give separate branches overlapping oversight powers so no single branch exercises unchecked dominance.",
    underlyingConcept: "Inter-branch constitutional accountability in presidential democracy.",
    distractorNotes: [
      "Fusion merges executive and legislature in one body.",
      "Correct: legislative confirmation checks executive appointment power.",
      "Delegated legislation involves executive agencies making bye-laws under statutory authority.",
      "Nigeria practices constitutional supremacy, not absolute parliamentary supremacy."
    ],
    furtherPracticeTip: "Examples of checks: Presidential veto, Legislative override, Judicial review.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-006",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Federalism & Unitarism",
    learningObjective: "Contrast Pressure Groups and Political Parties.",
    question: "The primary distinction between a Political Party and a Pressure Group (e.g., NLC or NBA) is that a Pressure Group:",
    options: [
      "Never contacts lawmakers",
      "Seeks to influence public policy without fielding candidates to capture formal state power",
      "Operates only during military rule",
      "Is banned in democratic constitutions"
    ],
    correctAnswer: "B",
    explanation: "Political parties contest elections to form government, whereas pressure/interest groups lobby, advocate, or strike to shape policies affecting their members or cause.",
    underlyingConcept: "Interest articulation (pressure groups) vs interest aggregation/governance (parties).",
    distractorNotes: [
      "Pressure groups routinely lobby legislators and officials.",
      "Correct: influencing government policy rather than winning office.",
      "Pressure groups thrive vibrantly in constitutional democracies.",
      "Freedom of association protects lawful pressure groups."
    ],
    furtherPracticeTip: "Compare sectional/promotional pressure groups and their tactics (lobbying, petitions, strikes, public campaigns).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-007",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Sovereignty, Power & Legitimacy",
    learningObjective: "Identify political socialization agents.",
    question: "Which institution serves as the earliest primary agent of political socialization where children first absorb attitudes toward authority and community norms?",
    options: ["The Supreme Court", "The Family", "The Electoral Commission", "International Embassies"],
    correctAnswer: "B",
    explanation: "The family shapes foundational civic trust, language, values, and orientation toward authority long before formal schooling or voting age.",
    underlyingConcept: "Transmission of political culture across generations.",
    distractorNotes: [
      "Courts interpret law in adulthood/disputes, not early childhood socialization.",
      "Correct: family is the primary agent, followed by schools, peers, and media.",
      "Electoral commissions administer voting at adulthood.",
      "Embassies manage foreign diplomacy."
    ],
    furtherPracticeTip: "List the core agents: Family -> School -> Peer Groups -> Mass Media -> Political Parties.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-008",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Types of Constitutions",
    learningObjective: "Distinguish rigid and flexible constitutions.",
    question: "A constitution is classified as RIGID when:",
    options: [
      "It is written on metal plates",
      "It requires a special, cumbersome amendment procedure stricter than ordinary legislation",
      "It cannot be interpreted by courts",
      "It contains zero human rights clauses"
    ],
    correctAnswer: "B",
    explanation: "Rigidity refers to amendment difficulty (e.g., Nigeria's Section 9 requiring 2/3 of National Assembly plus 2/3 of State Houses of Assembly), regardless of length.",
    underlyingConcept: "Constitutional rigidity correlates closely with federalism and constitutional supremacy.",
    distractorNotes: [
      "Physical medium does not define rigidity.",
      "Correct: requires extraordinary supermajority/federal ratification beyond ordinary bills.",
      "Rigid constitutions usually empower judicial review by courts.",
      "Rigid constitutions almost always entrench a Bill of Rights."
    ],
    furtherPracticeTip: "Britain has an unwritten, flexible constitution; Nigeria and the USA have written, rigid constitutions.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-009",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Human Rights & Judiciary",
    learningObjective: "Apply A.V. Dicey's three pillars of the Rule of Law.",
    question: "Under A.V. Dicey's classic formulation of the Rule of Law, 'Equality before the Law' implies that:",
    options: [
      "Everyone receives identical salaries from the state",
      "All citizens—governors and ordinary citizens alike—are subject to the same ordinary courts and law",
      "Judges are elected by popular rallies every month",
      "Only parliamentarians may challenge executive decrees"
    ],
    correctAnswer: "B",
    explanation: "Dicey's three principles are supremacy of regular law over arbitrary power, equality of all classes before ordinary courts, and protection of individual rights via judicial decisions.",
    underlyingConcept: "Rule of Law limits arbitrary state discretion.",
    distractorNotes: [
      "Legal equality concerns legal accountability, not income leveling.",
      "Correct: no official is above ordinary law (subject to limited constitutional immunity while in office).",
      "Judicial independence requires security of tenure, not populist monthly elections.",
      "Any aggrieved citizen has standing to seek judicial redress."
    ],
    furtherPracticeTip: "Note practical limits to Dicey's Rule of Law: diplomatic immunity, emergency powers, delegated legislation, poverty/cost of litigation.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-010",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Electoral Commissions & Suffrage",
    learningObjective: "Identify Proportional Representation vs First-Past-The-Post.",
    question: "A frequent criticism of the Simple Majority (First-Past-The-Post) electoral system compared with Proportional Representation is that FPTP:",
    options: [
      "Always produces multi-party coalition deadlocks",
      "Can allow a candidate or party to win a seat/majority without winning over 50% of total votes cast",
      "Prevents single-member constituencies",
      "Eliminates local MP ties to constituencies"
    ],
    correctAnswer: "B",
    explanation: "Under FPTP, splitting votes among three or more rivals allows a plurality winner (e.g., 36%) to take the entire seat, leaving 64% unrepresented.",
    underlyingConcept: "Plurality distortion versus proportional seat allocation.",
    distractorNotes: [
      "FPTP typically tends toward clear single-party/two-party majorities (Duverger's Law); PR favors coalitions.",
      "Correct: plurality winners need not secure an absolute >50% majority.",
      "FPTP uses single-member constituencies.",
      "PR party-lists weaken single-constituency ties, whereas FPTP strengthens them."
    ],
    furtherPracticeTip: "Know Gerrymandering: manipulating constituency boundaries to favor a ruling party.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-011",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Human Rights & Judiciary",
    learningObjective: "Understand judicial writs protecting liberty (Habeas Corpus / Mandamus).",
    question: "A court order compelling a detaining authority to produce a detained person in court and justify the legal basis for detention is a writ of:",
    options: ["Certiorari", "Habeas corpus", "Quo warranto", "Prohibition"],
    correctAnswer: "B",
    explanation: "Habeas corpus ('produce the body') safeguards personal liberty against unlawful or indefinite executive detention without trial.",
    underlyingConcept: "Prerogative writs enforcing constitutional rights.",
    distractorNotes: [
      "Certiorari transfers a lower tribunal's record upward to quash an ultra vires decision.",
      "Correct: habeas corpus challenges unlawful physical detention.",
      "Quo warranto challenges a person's legal title to hold public office.",
      "Prohibition stops an inferior court from exceeding jurisdiction."
    ],
    furtherPracticeTip: "Remember: Habeas corpus = liberty; Mandamus = compels performance of public duty.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-012",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Human Rights & Judiciary",
    learningObjective: "Identify the Ombudsman (Public Complaints Commission).",
    question: "The primary mandate of Nigeria's Public Complaints Commission (Ombudsman) is to:",
    options: [
      "Prosecute armed robbers in magistrate courts",
      "Investigate citizens' grievances over administrative injustice, delay, or abuse by public agencies",
      "Print national currency notes",
      "Conduct national population censuses"
    ],
    correctAnswer: "B",
    explanation: "Created in 1975, the Public Complaints Commission offers accessible, low-cost redress against bureaucratic maladministration without expensive court litigation.",
    underlyingConcept: "Non-judicial administrative accountability mechanism.",
    distractorNotes: [
      "Criminal prosecution belongs to Police / Ministry of Justice.",
      "Correct: the Ombudsman investigates bureaucratic maladministration.",
      "CBN issues currency.",
      "NPC conducts censuses."
    ],
    furtherPracticeTip: "Contrast Ombudsman (administrative fairness) with EFCC/ICPC (financial corruption crimes).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-013",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Electoral Commissions & Suffrage",
    learningObjective: "Understand civil service neutrality and anonymity.",
    question: "Under the classical principles of the Civil Service, 'Political Neutrality and Anonymity' require permanent civil servants to:",
    options: [
      "Campaign publicly for the ruling party",
      "Serve successive elected governments faithfully without partisan affiliation while ministers take public credit/blame",
      "Leak cabinet secrets to opposition newspapers",
      "Resign every time an election occurs"
    ],
    correctAnswer: "B",
    explanation: "Permanent secretaries and career civil servants provide impartial technical advice to whichever party wins power, while elected ministers defend policies before the legislature/public.",
    underlyingConcept: "Bureaucratic continuity, impartiality, and anonymity.",
    distractorNotes: [
      "Active partisan campaigning breaches civil service neutrality.",
      "Correct: permanence + impartiality + ministerial responsibility.",
      "Civil servants are bound by official secrecy norms.",
      "Permanence ensures administrative continuity across elections."
    ],
    furtherPracticeTip: "Key Civil Service traits: Permanence, Neutrality, Anonymity, Meritocracy, Hierarchy.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-014",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Pre-Colonial Systems",
    learningObjective: "Compare Hausa-Fulani, Yoruba, and Igbo pre-colonial governance.",
    question: "Which pre-colonial Nigerian political system was notably decentralized (acephalous), relying on village assemblies (Oha na Eze), age grades, and council of elders rather than a single monarch?",
    options: [
      "Sokoto Caliphate Emirate system",
      "Old Oyo Empire",
      "Traditional Igbo political system",
      "Benin Kingdom"
    ],
    correctAnswer: "C",
    explanation: "Pre-colonial Igbo society practiced decentralized village republicanism featuring the Ama-ala (elders/Ozo titleholders), village assembly, age grades, and Umuada without a centralized king.",
    underlyingConcept: "Centralized emirate/monarchical systems vs decentralized village democracy.",
    distractorNotes: [
      "Hausa-Fulani Emirates were highly centralized under the Emir and Sharia.",
      "Old Oyo featured a hierarchical Alaafin checked by the Oyomesi and Ogboni.",
      "Correct: Igbo political organization was segmentary and democratic.",
      "Benin was a centralized Oba monarchy."
    ],
    furtherPracticeTip: "Compare checks in Oyo: Bashorun & Oyomesi could present an empty calabash to reject a tyrannical Alaafin.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-015",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Pre-Colonial Systems",
    learningObjective: "Explain why British Indirect Rule succeeded differentially across Nigeria.",
    question: "British Indirect Rule met fierce resistance (including the 1929 Aba Women's War) in Eastern Nigeria largely because:",
    options: [
      "Igbo communities lacked traditional centralized chiefs, making imposed Warrant Chiefs illegitimate",
      "The climate prevented British officers from arriving",
      "Eastern Nigeria already had a Caliphate taxation bureaucracy",
      "Northern Emirs ruled Eastern towns"
    ],
    correctAnswer: "A",
    explanation: "Indirect Rule relied on pre-existing tax-collecting monarchs like Northern Emirs; imposing artificial 'Warrant Chiefs' and direct taxation in egalitarian Igbo societies provoked deep resistance.",
    underlyingConcept: "Structural mismatch between colonial indirect rule and acephalous polities.",
    distractorNotes: [
      "Correct: imposed Warrant Chiefs lacked traditional legitimacy and taxation precedent.",
      "British colonial administration was active across Southern Nigeria.",
      "The Caliphate taxation network existed in the North, not the East.",
      "Northern Emirs had no jurisdiction in Eastern Nigeria."
    ],
    furtherPracticeTip: "Success gradient of Indirect Rule: High in North, Partial in West (taxation/constitutional chiefs), Failure/Crisis in East.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-016",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify key milestones of the 1922 Clifford Constitution.",
    question: "The historic innovation introduced into Nigeria by the 1922 Clifford Constitution was:",
    options: [
      "True federalism with three regions",
      "The elective principle (four elected seats: 3 for Lagos, 1 for Calabar)",
      "Universal adult suffrage nationwide",
      "Executive presidentialism"
    ],
    correctAnswer: "B",
    explanation: "Hugh Clifford's 1922 Constitution introduced the elective principle in British Tropical Africa (4 elected unofficial Legislative Council members), sparking early political parties like NNDP (1923).",
    underlyingConcept: "Electoral and nationalist awakening in colonial Nigeria.",
    distractorNotes: [
      "Three-region federalism solidified later under Macpherson (1951) and Lyttleton (1954).",
      "Correct: 1922 Clifford Constitution introduced the elective principle (Lagos & Calabar).",
      "Franchise in 1922 was restricted to adult males meeting an income threshold (£100).",
      "Presidentialism arrived in 1979."
    ],
    furtherPracticeTip: "Clifford 1922 -> Elective principle & NNDP; Richards 1946 -> Regionalism & integrating North/South in LegCo.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-017",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify the 1954 Lyttleton Constitution milestone.",
    question: "Which colonial constitution formally established Nigeria as a true FEDERAL state with regional Premiers and exclusive/concurrent legislative lists?",
    options: [
      "Clifford Constitution of 1922",
      "Richards Constitution of 1946",
      "Lyttleton Constitution of 1954",
      "Republican Constitution of 1963"
    ],
    correctAnswer: "C",
    explanation: "Following the 1953 Kano Riot and London/Lagos conferences, the 1954 Lyttleton Constitution instituted genuine federalism, regionalized the civil service and judiciary, and created regional Premiers.",
    underlyingConcept: "Evolution from unitary amalgamation (1914) to true federalism (1954).",
    distractorNotes: [
      "Clifford 1922 had no regional assemblies.",
      "Richards 1946 created regional advisory councils but remained unitary.",
      "Correct: Lyttleton 1954 inaugurated Nigeria's federal constitutional framework.",
      "1963 removed the British Queen as Head of State in an already federal Nigeria."
    ],
    furtherPracticeTip: "Mnemonic order: C-R-M-L-I-R (1922 Clifford, 1946 Richards, 1951 Macpherson, 1954 Lyttleton, 1960 Independence, 1963 Republican).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-018",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify the significance of the 1963 Republican Constitution.",
    question: "A major constitutional change accomplished by Nigeria's 1963 Republican Constitution was:",
    options: [
      "Establishing 36 states",
      "Replacing the British Monarch/Governor-General with a Nigerian ceremonial President and making the Supreme Court the final court of appeal",
      "Introducing a unitary military decree",
      "Switching from parliamentary cabinet to US-style executive presidency"
    ],
    correctAnswer: "B",
    explanation: "In 1963 Nigeria became a Republic: Dr. Nnamdi Azikiwe became ceremonial President (replacing Queen Elizabeth II) and appeals to the Judicial Committee of the Privy Council in London ended.",
    underlyingConcept: "Completion of constitutional legal sovereignty in 1963.",
    distractorNotes: [
      "36 states were reached under Abacha in 1996 (after 12 in 1967, 19 in 1976, 21 in 1987, 30 in 1991).",
      "Correct: abolished Privy Council appeals and royal Head of State.",
      "Military rule began in January 1966.",
      "Executive presidency began under the 1979 Second Republic Constitution."
    ],
    furtherPracticeTip: "1963 kept the Parliamentary system (Azikiwe = Ceremonial President; Tafawa Balewa = Prime Minister).",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-019",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify key features of the 1979 Constitution.",
    question: "The 1979 Second Republic Constitution introduced all of the following EXCEPT:",
    options: [
      "An executive President serving as both Head of State and Head of Government",
      "Strict separation of powers (ministers could not sit in the National Assembly)",
      "The Federal Character principle in public appointments",
      "A unicameral central legislature"
    ],
    correctAnswer: "D",
    explanation: "The 1979 Constitution created a BICAMERAL National Assembly (Senate and House of Representatives), alongside executive presidency, separation of powers, and Federal Character.",
    underlyingConcept: "Transition from Westminster parliamentarism to American-style presidential federalism.",
    distractorNotes: [
      "1979 introduced the executive presidency.",
      "Ministers had to resign legislative seats if appointed from Assembly.",
      "Federal Character was enshrined to promote national unity and inclusion.",
      "Correct exception: the National Assembly was bicameral (Senate + House), not unicameral."
    ],
    furtherPracticeTip: "State Houses of Assembly are unicameral, whereas the Federal National Assembly is bicameral.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-020",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Local Government & Military Regimes",
    learningObjective: "Identify the 1976 Local Government Reform.",
    question: "Nigeria's 1976 Local Government Reform (under the Obasanjo administration) is landmark because it:",
    options: [
      "Abolished all local councils permanently",
      "Established a uniform multi-purpose single-tier Local Government system recognized as the third tier of government",
      "Allowed State Governors to cancel federal allocations",
      "Replaced council elections with traditional monarchs alone"
    ],
    correctAnswer: "B",
    explanation: "The 1976 Reform standardized local government nationwide as the third tier with statutory functions, federal financial allocation, and democratic councils (later enshrined in the 1979 Constitution).",
    underlyingConcept: "Institutionalizing grassroots governance in Nigerian federalism.",
    distractorNotes: [
      "It strengthened rather than abolished local councils.",
      "Correct: created uniform single-tier local governments nationwide as the third tier.",
      "It protected statutory revenue transfers to councils.",
      "It created Emirate/Traditional Councils separately as advisory bodies."
    ],
    furtherPracticeTip: "1976 is the watershed date for modern uniform Nigerian Local Government.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-021",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Local Government & Military Regimes",
    learningObjective: "Trace Nigerian state-creation milestones and military decrees.",
    question: "To weaken regional secessionist dominance on the eve of the Civil War in May 1967, General Yakubu Gowon restructured Nigeria's four regions into:",
    options: ["7 states", "12 states", "19 states", "30 states"],
    correctAnswer: "B",
    explanation: "On 27 May 1967, Decree No. 14 divided the four regions into 12 states (6 in the North, 6 in the South).",
    underlyingConcept: "State creation as an instrument of federal balance and minority accommodation.",
    distractorNotes: [
      "Never a Nigerian state count.",
      "Correct: 12 states in 1967 (Gowon); 19 in 1976 (Murtala); 21 in 1987 & 30 in 1991 (Babangida); 36 in 1996 (Abacha).",
      "19 states were created in 1976.",
      "30 states were created in 1991."
    ],
    furtherPracticeTip: "Memorize the state progression: 3/4 Regions -> 12 (1967) -> 19 (1976) -> 21 (1987) -> 30 (1991) -> 36 (1996).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-022",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify the 1958 Willink Minorities Commission.",
    question: "Although the 1958 Willink Commission declined to create new regions immediately before independence, it strongly recommended:",
    options: [
      "Delaying independence until 1980",
      "Entrenching Fundamental Human Rights in the Constitution and establishing a Niger Delta Development Board",
      "Abolishing all minority languages",
      "Installing a one-party unitary dictatorship"
    ],
    correctAnswer: "B",
    explanation: "The Willink Commission addressed minority fears by recommending constitutional Fundamental Human Rights, unified policing under federal control, and special development attention for the Niger Delta.",
    underlyingConcept: "Constitutional minority safeguards prior to 1960 independence.",
    distractorNotes: [
      "Independence proceeded on 1 October 1960.",
      "Correct: entrenched Fundamental Human Rights + Niger Delta Development Board.",
      "Linguistic and cultural diversity was protected.",
      "Nigeria retained multiparty federalism."
    ],
    furtherPracticeTip: "Willink 1958 explains why Nigeria's 1960 Constitution included an extensive Bill of Rights.",
    difficulty: "hard",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-023",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Local Government & Military Regimes",
    learningObjective: "Identify why Decree 34 of 1966 sparked immediate crisis.",
    question: "General J.T.U. Aguiyi-Ironsi's Unification Decree (Decree No. 34 of May 1966) proved controversial chiefly because it:",
    options: [
      "Created 36 federal states",
      "Abolished the federal regions and instituted a unitary state with a unified civil service",
      "Restored the British Governor-General",
      "Introduced proportional representation"
    ],
    correctAnswer: "B",
    explanation: "Decree 34 abolished Nigeria's federal framework and turned regions into 'groups of provinces' under a unitary system, sparking intense opposition and the July 1966 counter-coup.",
    underlyingConcept: "Short-lived unitary interlude in Nigerian political history.",
    distractorNotes: [
      "36 states came three decades later in 1996.",
      "Correct: Decree 34 replaced federalism with unitarism.",
      "Nigeria remained a republic.",
      "Decree 34 suspended party politics rather than changing electoral formulas."
    ],
    furtherPracticeTip: "Gowon immediately reversed Decree 34 and restored federalism in August 1966.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-024",
    topic: "Foreign Policy & International Organizations",
    subtopic: "United Nations & Commonwealth",
    learningObjective: "Identify principal organs of the United Nations.",
    question: "Which principal UN organ holds primary responsibility under the Charter for maintaining international peace and security, including binding Chapter VII sanctions?",
    options: [
      "Trusteeship Council",
      "Security Council",
      "Economic and Social Council (ECOSOC)",
      "Secretariat"
    ],
    correctAnswer: "B",
    explanation: "The 15-member UN Security Council (5 permanent veto-holding members + 10 elected non-permanent members) passes binding resolutions on peace, peacekeeping, and sanctions.",
    underlyingConcept: "UN institutional division of mandates.",
    distractorNotes: [
      "Trusteeship Council supervised trust territories and suspended operations in 1994.",
      "Correct: UN Security Council leads binding peace and security enforcement.",
      "ECOSOC coordinates economic, social, and specialized agency work.",
      "The Secretariat administers daily UN operations under the Secretary-General."
    ],
    furtherPracticeTip: "Permanent 5 (P5) with veto power: China, France, Russia, UK, USA. ICJ sits in The Hague (all other 5 main organs in New York).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-04"
  },
  {
    id: "jamb-gov-025",
    topic: "Foreign Policy & International Organizations",
    subtopic: "African Union (OAU/AU)",
    learningObjective: "Explain the 2002 transformation from OAU to African Union (AU).",
    question: "A major shift when African leaders replaced the OAU (1963) with the African Union (AU, launched 2002) was granting the AU the right to:",
    options: [
      "Re-establish European colonial rule",
      "Intervene in member states in grave circumstances such as war crimes, genocide, and crimes against humanity",
      "Abolish all national borders within 24 hours",
      "Exclude North African countries"
    ],
    correctAnswer: "B",
    explanation: "While the OAU upheld strict non-interference in internal affairs, Article 4(h) of the AU Constitutive Act moves toward 'non-indifference' in cases of genocide, war crimes, and unconstitutional coups.",
    underlyingConcept: "OAU sovereignty absolutism vs AU human security and regional integration.",
    distractorNotes: [
      "Both OAU and AU defend African sovereignty and anti-colonialism.",
      "Correct: Article 4(h) authorizes collective intervention against mass atrocities.",
      "AU promotes gradual continental integration (AfCFTA), not instant border erasure.",
      "AU spans all 55 recognized African states."
    ],
    furtherPracticeTip: "Remember: OAU/AU headquarters = Addis Ababa; ECOWAS headquarters = Abuja.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-04"
  },
  {
    id: "jamb-gov-026",
    topic: "Foreign Policy & International Organizations",
    subtopic: "ECOWAS",
    learningObjective: "Identify Nigerian leadership in ECOWAS and ECOMOG.",
    question: "Nigeria played the leading diplomatic and military role in ECOMOG, the ECOWAS peacekeeping intervention force originally deployed in 1990 during the civil war in:",
    options: ["Kenya", "Liberia", "Namibia", "Ethiopia"],
    correctAnswer: "B",
    explanation: "ECOMOG (ECOWAS Monitoring Group) intervened in Liberia (1990) and later Sierra Leone (1997) to restore stability, led substantially by Nigeria.",
    underlyingConcept: "Nigeria's concentric-circle foreign policy prioritizing West African peace.",
    distractorNotes: [
      "Kenya is in East Africa.",
      "Correct: ECOMOG first deployed in Liberia in 1990.",
      "Namibia gained independence in 1990 with UNTAG oversight.",
      "Ethiopia is in the Horn of Africa."
    ],
    furtherPracticeTip: "Nigeria's foreign policy centerpiece since 1960: Africa as centerpiece (especially dismantling apartheid & West African stability).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-04"
  },
  {
    id: "jamb-gov-027",
    topic: "Foreign Policy & International Organizations",
    subtopic: "United Nations & Commonwealth",
    learningObjective: "Identify OPEC and Nigeria's resource diplomacy.",
    question: "Nigeria joined OPEC in 1971 primarily to:",
    options: [
      "Stop all oil exploration permanently",
      "Coordinate petroleum production policies and stabilize fair oil prices among major oil-exporting nations",
      "Replace the naira with the US dollar",
      "Administer agricultural cocoa tariffs"
    ],
    correctAnswer: "B",
    explanation: "The Organization of the Petroleum Exporting Countries (OPEC, Vienna) coordinates crude output quotas among members to stabilize global petroleum markets and producer revenues.",
    underlyingConcept: "Producer cartel coordination in global energy politics.",
    distractorNotes: [
      "OPEC promotes steady reliable petroleum supply and revenue.",
      "Correct: coordinating oil output and stabilizing market prices.",
      "OPEC does not dictate domestic monetary currencies.",
      "OPEC covers petroleum, not cocoa."
    ],
    furtherPracticeTip: "Note: The Commonwealth links Britain and mostly former British colonies voluntarily (plus non-former colonies like Mozambique/Rwanda).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-04"
  },
  {
    id: "jamb-gov-028",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Sovereignty, Power & Legitimacy",
    learningObjective: "Classify political ideologies.",
    question: "Which political ideology advocates collective/public ownership of major means of production and distribution of wealth according to social need?",
    options: ["Laissez-faire capitalism", "Socialism", "Feudalism", "Fascism"],
    correctAnswer: "B",
    explanation: "Socialism emphasizes public/collective ownership of key economic sectors, economic equality, and social welfare provision over pure private profit.",
    underlyingConcept: "Comparative political-economic ideologies.",
    distractorNotes: [
      "Laissez-faire capitalism champions private ownership and minimal state market intervention.",
      "Correct: collective ownership + equitable welfare distribution = socialism.",
      "Feudalism ties political hierarchy to hereditary land vassalage.",
      "Fascism prioritizes authoritarian ultranationalism and corporatist state supremacy."
    ],
    furtherPracticeTip: "Distinguish Democratic Socialism (mixed/ballot box) from Revolutionary Communism (classless stateless goal).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-029",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Types of Constitutions",
    learningObjective: "Understand judicial review and constitutional supremacy.",
    question: "When the Nigerian Supreme Court strikes down an Act of the National Assembly because it violates Section 4 or Chapter IV of the 1999 Constitution, the court is exercising:",
    options: [
      "Parliamentary sovereignty",
      "Judicial review",
      "Executive clemency",
      "Retroactive decreeing"
    ],
    correctAnswer: "B",
    explanation: "Under constitutional supremacy, any law inconsistent with the Constitution is void to the extent of inconsistency, enforced through judicial review by competent courts.",
    underlyingConcept: "Judiciary as guardian of constitutional supremacy.",
    distractorNotes: [
      "Parliamentary sovereignty (e.g., UK) prevents courts from striking down primary statutes.",
      "Correct: nullifying unconstitutional statutes/actions = judicial review.",
      "Executive clemency is presidential prerogative of mercy.",
      "Courts interpret existing constitutions rather than issuing decrees."
    ],
    furtherPracticeTip: "Judicial independence requires secured salaries (Consolidated Revenue Fund) and protection from arbitrary removal.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-030",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify nationalist leaders and movements in colonial Nigeria.",
    question: "The National Council of Nigeria and the Cameroons (NCNC, founded 1944) was initially led by Herbert Macaulay as President and ______ as General Secretary.",
    options: ["Obafemi Awolowo", "Nnamdi Azikiwe", "Ahmadu Bello", "Anthony Enahoro"],
    correctAnswer: "B",
    explanation: "Herbert Macaulay served as first President and Dr. Nnamdi Azikiwe as General Secretary (later President after Macaulay's death in 1946) of the NCNC.",
    underlyingConcept: "Early pan-Nigerian nationalist party leadership.",
    distractorNotes: [
      "Chief Obafemi Awolowo founded the Action Group (AG) in 1951.",
      "Correct: Nnamdi Azikiwe co-led NCNC with Herbert Macaulay.",
      "Sir Ahmadu Bello led the Northern People's Congress (NPC).",
      "Chief Anthony Enahoro moved the historic 1953 motion for 'self-government in 1956'."
    ],
    furtherPracticeTip: "Match pioneers: Herbert Macaulay ('father of Nigerian nationalism', NNDP 1923); NYM (1934/36); NCNC (1944); AG & NPC (1951).",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-031",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Local Government & Military Regimes",
    learningObjective: "Identify revenue allocation principles in Nigerian federalism.",
    question: "Which principle in Nigerian federal revenue allocation awards an extra share of mineral/oil proceeds to the states where the natural resources are extracted?",
    options: ["Population equality", "Derivation principle", "Landmass criterion", "Internally Generated Revenue"],
    correctAnswer: "B",
    explanation: "The Derivation principle (currently minimum 13% under Section 162(2) of the 1999 Constitution) returns a portion of natural resource revenues to producing states.",
    underlyingConcept: "Fiscal federalism and vertical/horizontal allocation formulas.",
    distractorNotes: [
      "Population and Equality of States are separate horizontal criteria.",
      "Correct: Derivation compensates resource-producing states.",
      "Landmass favors geographically vast states.",
      "IGR measures state tax effort."
    ],
    furtherPracticeTip: "Know the allocation commission (RMAFC) and vertical tiers: Federal, State, and Local Government.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-032",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Federalism & Unitarism",
    learningObjective: "Identify reasons countries adopt federalism.",
    question: "A country with deep ethnic, linguistic, and religious diversity spread across a large territory (like Nigeria or India) normally adopts federalism to:",
    options: [
      "Eliminate all sub-national governments",
      "Preserve unity in diversity while allowing regional autonomy over local matters",
      "Guarantee perpetual military coups",
      "Centralize primary school timetables in one office"
    ],
    correctAnswer: "B",
    explanation: "Federalism balances national unity and shared defense/currency with local self-rule that reassures diverse regions and minorities.",
    underlyingConcept: "Sociological and geographic drivers of federal design.",
    distractorNotes: [
      "Abolishing sub-national tiers describes unitarism.",
      "Correct: unity in diversity + local autonomy.",
      "Federalism promotes constitutional stability, not coups.",
      "Federalism decentralizes local education and culture."
    ],
    furtherPracticeTip: "Key federal safeguards: Written rigid constitution, Bicameralism, Independent Supreme Court.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-033",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Electoral Commissions & Suffrage",
    learningObjective: "Identify requirements for free and fair elections.",
    question: "Which factor is MOST crucial to the credibility and impartiality of an Election Management Body like INEC?",
    options: [
      "Appointment and removal controlled unilaterally by the incumbent ruling party leader",
      "Financial and operational independence, transparent voter register, and impartial adjudication",
      "Holding elections in secret without party agents",
      "Banning all international and domestic observers"
    ],
    correctAnswer: "B",
    explanation: "Credible elections require institutional autonomy (funding from Consolidated Revenue Fund), an accurate updated register, secret ballot, transparent collation, and open observation.",
    underlyingConcept: "Electoral integrity conditions.",
    distractorNotes: [
      "Partisan capture destroys electoral neutrality.",
      "Correct: autonomy, clean register, transparency, and impartial rules ensure trust.",
      "Party agents and observers enhance verification at polling units.",
      "Observer transparency builds public confidence."
    ],
    furtherPracticeTip: "Secret ballot protects voters from intimidation and vote-buying coercion.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-034",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify key Second and Third Republic party formations.",
    question: "Under General Ibrahim Babangida's transition programme (1989–1993), Nigeria temporarily experimented with a statutory two-party system consisting of:",
    options: [
      "NPN and UPN",
      "SDP (Social Democratic Party) and NRC (National Republican Convention)",
      "PDP and ANPP",
      "NCNC and NPC"
    ],
    correctAnswer: "B",
    explanation: "In 1989, the Babangida military administration dissolved 13 political associations and decreed two parties: SDP ('a little to the left') and NRC ('a little to the right').",
    underlyingConcept: "Third Republic constitutional transition history.",
    distractorNotes: [
      "NPN, UPN, NPP, GNPP, PRP (later NAP) were Second Republic (1979–83) parties.",
      "Correct: SDP and NRC contested the historic 12 June 1993 election.",
      "PDP, APP/ANPP, and AD launched the Fourth Republic in 1998–99.",
      "NCNC and NPC were First Republic parties."
    ],
    furtherPracticeTip: "Map republics to parties: 1st (NCNC/AG/NPC), 2nd (NPN/UPN/NPP), 3rd (SDP/NRC), 4th (1999–present).",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-035",
    topic: "Foreign Policy & International Organizations",
    subtopic: "United Nations & Commonwealth",
    learningObjective: "Identify Nigeria's Non-Aligned foreign policy stance.",
    question: "During the Cold War, Nigeria's Non-Aligned foreign policy meant that Nigeria:",
    options: [
      "Refused to trade with any foreign state",
      "Declined automatic military alliance with either the US-led Western bloc or the Soviet Eastern bloc, judging issues on merit",
      "Joined the Warsaw Pact permanently",
      "Withdrew from the United Nations"
    ],
    correctAnswer: "B",
    explanation: "Non-Alignment preserved independent diplomatic judgment and sovereignty rather than automatic subordination to superpower Cold War blocs.",
    underlyingConcept: "Non-Aligned Movement principles in post-independence African diplomacy.",
    distractorNotes: [
      "Non-alignment encouraged broad trade and diplomacy, not autarky.",
      "Correct: independent judgment free from superpower military bloc entanglement.",
      "Nigeria never joined the Warsaw Pact or NATO.",
      "Nigeria actively participated in the UN immediately upon independence (99th member, Oct 1960)."
    ],
    furtherPracticeTip: "Notice Nigeria's principled break with France in 1961 over Sahara atomic tests and strong anti-apartheid leadership.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-04"
  },
  {
    id: "jamb-gov-036",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Presidential vs Parliamentary",
    learningObjective: "Distinguish Collective vs Individual Ministerial Responsibility.",
    question: "When an entire Cabinet resigns together after losing a Vote of No Confidence in Parliament, this exemplifies:",
    options: [
      "Individual ministerial responsibility",
      "Collective ministerial responsibility",
      "Judicial immunity",
      "Electoral college deadlock"
    ],
    correctAnswer: "B",
    explanation: "Collective responsibility holds that Cabinet stands or falls as a team: ministers defend Cabinet decisions publicly (or resign) and leave office together upon a parliamentary vote of no confidence.",
    underlyingConcept: "Cabinet solidarity in parliamentary democracy.",
    distractorNotes: [
      "Individual responsibility holds a single minister accountable for personal/departmental blunders.",
      "Correct: unified Cabinet accountability to Parliament = collective responsibility.",
      "Has nothing to do with judges.",
      "Refers to US indirect presidential election."
    ],
    furtherPracticeTip: "Individual = one minister answers for ministry mistakes; Collective = whole Cabinet stands/falls together.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-037",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Human Rights & Judiciary",
    learningObjective: "Understand acquisition and loss of citizenship.",
    question: "Under Chapter III of Nigeria's 1999 Constitution, a foreign national who has resided continuously in Nigeria, met statutory good-character and language/integration requirements, and taken the oath of allegiance may acquire citizenship by:",
    options: ["Birth", "Registration only", "Naturalization", "Deportation"],
    correctAnswer: "C",
    explanation: "Nigerian citizenship is acquired in three ways: by Birth, by Registration (e.g., foreign women married to Nigerian citizens or persons of Nigerian descent), and by Naturalization (long-term resident foreigners).",
    underlyingConcept: "Constitutional pathways to citizenship.",
    distractorNotes: [
      "Citizenship by birth requires a Nigerian parent/grandparent.",
      "Registration applies chiefly to specific family/descent ties, whereas general long-term foreign residents apply for Naturalization.",
      "Correct: Naturalization grants citizenship after statutory residency (15 years) and integration.",
      "Deportation is expulsion, not citizenship."
    ],
    furtherPracticeTip: "Crucially, a Nigerian citizen by BIRTH cannot be deprived of citizenship against their will.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-038",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "Pre-Colonial Systems",
    learningObjective: "Contrast French Assimilation and British Indirect Rule in West Africa.",
    question: "Unlike British Indirect Rule which preserved indigenous rulers, the earlier French colonial policy of ASSIMILATION sought to:",
    options: [
      "Grant instant independence in 1920",
      "Turn colonial subjects in communes like Dakar and Saint-Louis into French citizens culturally and legally",
      "Build federal regional houses of assembly everywhere",
      "Promote Yoruba and Hausa as official Paris court languages"
    ],
    correctAnswer: "B",
    explanation: "French Assimilation (later modified to Association) aimed to absorb educated colonial subjects into French language, law, and metropolitan parliamentary citizenship.",
    underlyingConcept: "Comparative West African colonial administration.",
    distractorNotes: [
      "Most Francophone colonies gained independence in 1960.",
      "Correct: Assimilation promoted French cultural and legal integration.",
      "French West Africa was ruled centrally via Paris/Dakar Governor-General.",
      "French replaced indigenous governance with French administrators (Commandants de cercle)."
    ],
    furtherPracticeTip: "Four Communes of Senegal (Dakar, Gorée, Rufisque, Saint-Louis) sent Blaise Diagne to the French Chamber of Deputies in 1914.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-039",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Electoral Commissions & Suffrage",
    learningObjective: "Distinguish referendum, plebiscite, and recall.",
    question: "When registered constituents sign a petition and vote to remove an underperforming legislator before the end of their four-year term, this democratic tool is called:",
    options: ["Bye-election", "Recall", "Filibuster", "Prorogation"],
    correctAnswer: "B",
    explanation: "Recall enables constituents to remove an elected representative mid-term via petition verification and a recall referendum (provided under Sections 69 and 110 of Nigeria's 1999 Constitution).",
    underlyingConcept: "Direct-democracy accountability mechanisms.",
    distractorNotes: [
      "A bye-election fills a seat already vacated by death, resignation, or disqualification.",
      "Correct: constituent-initiated mid-term removal = recall.",
      "A filibuster delays legislative voting via prolonged debate.",
      "Prorogation formally ends a parliamentary session."
    ],
    furtherPracticeTip: "Contrast: Referendum/Plebiscite = voting on a policy/territory question; Recall = removing an officeholder.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-040",
    topic: "Foreign Policy & International Organizations",
    subtopic: "ECOWAS",
    learningObjective: "Identify institutions of ECOWAS.",
    question: "Which ECOWAS institution comprises all Heads of State and Government of member countries and serves as the supreme policy-making authority of the community?",
    options: [
      "The ECOWAS Parliament",
      "The Authority of Heads of State and Government",
      "The Community Court of Justice",
      "The Specialized Technical Committees"
    ],
    correctAnswer: "B",
    explanation: "The Authority of Heads of State and Government is the highest decision-making organ of ECOWAS, setting general direction and treaties.",
    underlyingConcept: "ECOWAS institutional hierarchy.",
    distractorNotes: [
      "The ECOWAS Parliament sits in Abuja with advisory/consultative legislative roles.",
      "Correct: Authority of Heads of State and Government is supreme.",
      "The Community Court of Justice adjudicates treaty and human rights disputes.",
      "Technical committees prepare sector recommendations."
    ],
    furtherPracticeTip: "Know the 4 core organs: Authority of Heads, Council of Ministers, ECOWAS Commission, Parliament & Court.",
    difficulty: "medium",
    syllabusReference: "JAMB-GOV-04"
  },
  {
    id: "jamb-gov-041",
    topic: "Political Concepts & Systems of Government",
    subtopic: "Presidential vs Parliamentary",
    learningObjective: "Understand Delegated Legislation and its controls.",
    question: "Traffic safety regulations issued by a Minister of Transport under powers granted by a National Assembly statute are an example of:",
    options: [
      "Judicial precedent",
      "Delegated legislation",
      "Constitutional amendment",
      "Impeachment"
    ],
    correctAnswer: "B",
    explanation: "Delegated (subsidiary) legislation consists of rules, orders, or bye-laws made by ministers, agencies, or local councils under an enabling Act of Parliament.",
    underlyingConcept: "Flexibility and technical speed of subsidiary rulemaking balanced by legislative/judicial scrutiny.",
    distractorNotes: [
      "Judicial precedent arises from appellate court rulings (stare decisis).",
      "Correct: statutory powers delegated to ministers/local councils = delegated legislation.",
      "Constitutional amendments follow Section 9 supermajorities.",
      "Impeachment removes executive officers for gross misconduct."
    ],
    furtherPracticeTip: "If an agency exceeds its enabling statute, courts strike down the regulation as 'ultra vires'.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-01"
  },
  {
    id: "jamb-gov-042",
    topic: "Nigerian Constitutional & Political History",
    subtopic: "1922–1999 Constitutions",
    learningObjective: "Identify key features of the 1951 Macpherson Constitution.",
    question: "A distinctive institutional contribution of the 1951 Macpherson Constitution—drafted after nationwide village-to-regional consultations—was:",
    options: [
      "Creating a House of Representatives (central legislature) and regional executive councils with Nigerian ministers",
      "Proclaiming immediate independence",
      "Abolishing all regional assemblies",
      "Appointing Lord Lugard as President"
    ],
    correctAnswer: "A",
    explanation: "Macpherson 1951 broadened Nigerian consultation (Ibadan General Conference 1950), converted regional councils into legislative assemblies, and introduced Nigerian ministers at both central and regional levels.",
    underlyingConcept: "Quasi-federal transition leading toward full 1954 federalism.",
    distractorNotes: [
      "Independence occurred in 1960.",
      "Correct: House of Representatives + Nigerian ministerial participation.",
      "Macpherson strengthened regional assemblies with real lawmaking authority.",
      "Lugard left office in 1919."
    ],
    furtherPracticeTip: "Crisis in 1953 (Eastern crisis + Enahoro's 1956 motion + Kano Riot) pushed Britain from Macpherson 1951 to Lyttleton 1954.",
    difficulty: "hard",
    syllabusReference: "JAMB-GOV-03"
  },
  {
    id: "jamb-gov-043",
    topic: "Constitutions, Rule of Law & Electoral Systems",
    subtopic: "Human Rights & Judiciary",
    learningObjective: "Recognize lawful constitutional limitations on fundamental rights.",
    question: "Freedom of movement and assembly guaranteed under Chapter IV of the 1999 Constitution may be lawfully restricted temporarily when:",
    options: [
      "An opposition party holds a peaceful rally with police notification",
      "A duly declared public health quarantine or State of Emergency requires reasonable containment",
      "A local councillor dislikes a journalist",
      "Election day approaches for ruling party critics only"
    ],
    correctAnswer: "B",
    explanation: "Section 45 permits laws reasonably justifiable in a democratic society in the interest of defence, public safety, public order, public morality, or public health.",
    underlyingConcept: "Qualified rights vs non-derogable rights (right to life/dignity outside lawful exceptions).",
    distractorNotes: [
      "Peaceful opposition rallies are constitutionally protected.",
      "Correct: genuine public health/safety emergencies permit proportional legal restrictions.",
      "Personal dislike violates the Rule of Law.",
      "Discriminatory partisan bans violate equal protection and free assembly."
    ],
    furtherPracticeTip: "Rights are never absolute licenses to harm others—libel/slander limits speech; quarantine can limit movement.",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-02"
  },
  {
    id: "jamb-gov-044",
    topic: "Foreign Policy & International Organizations",
    subtopic: "United Nations & Commonwealth",
    learningObjective: "Identify roles of specialized UN agencies.",
    question: "Which United Nations specialized agency leads global immunization, epidemic response, and primary public health standards?",
    options: ["UNESCO", "WHO", "ILO", "FAO"],
    correctAnswer: "B",
    explanation: "The World Health Organization (WHO, Geneva) coordinates international public health campaigns, disease surveillance, and essential medicine standards.",
    underlyingConcept: "UN specialized functional agencies.",
    distractorNotes: [
      "UNESCO handles education, science, and culture (Paris).",
      "Correct: WHO coordinates global public health.",
      "ILO promotes international labor standards (Geneva).",
      "FAO leads food security and agriculture (Rome)."
    ],
    furtherPracticeTip: "Know capitals: WHO/ILO/WTO (Geneva), UNESCO (Paris), FAO (Rome), IMF/World Bank (Washington).",
    difficulty: "easy",
    syllabusReference: "JAMB-GOV-04"
  }
];

export const GOVERNMENT_JAMB_BANK: JambQuestionRecord[] = buildJambSubjectBank(
  "government",
  GOVERNMENT_SEED
);
