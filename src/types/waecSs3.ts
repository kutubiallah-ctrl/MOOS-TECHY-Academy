export type WaecCoreSubjectId =
  | "mathematics"
  | "english_language"
  | "physics"
  | "chemistry"
  | "biology";

export type WaecSubjectId = WaecCoreSubjectId | (string & {});

export type WaecQuestionClassification =
  | "licensed_waec_past"
  | "independent_waec_style"
  | "other_verified_resource"
  | "textbook_exercise"
  | "supplementary_moos_practice";

export const WAEC_CLASSIFICATION_LABELS: Record<WaecQuestionClassification, string> = {
  licensed_waec_past: "A. Licensed WAEC Past Question",
  independent_waec_style: "B. Independently Authored WAEC-Style Question",
  other_verified_resource: "C. Other Verified Educational Resource",
  textbook_exercise: "D. Original MOOS Academy Textbook Exercise",
  supplementary_moos_practice: "E. Supplementary MOOS Academy Practice Item"
};

export type WaecPermissionStatus = "verified" | "pending_rights" | "restricted";
export type WaecReviewStatus = "draft" | "approved" | "rejected";
export type WaecQuestionFormat = "objective_mcq" | "structured_theory";
export type WaecDifficulty = "foundational" | "standard" | "challenging";
export type WaecOptionKey = "A" | "B" | "C" | "D";
export type WaecFeedbackMode = "immediate" | "end_of_test";

export type WaecMasteryStatus =
  | "not_started"
  | "learning"
  | "needs_remediation"
  | "reassessment_pending"
  | "mastered";

export type WaecMasteryBandId =
  | "needs_foundational_support"
  | "developing"
  | "approaching_mastery"
  | "mastered"
  | "advanced_mastery";

export interface WaecMasteryBandInfo {
  bandId: WaecMasteryBandId;
  label: string;
  scoreRangeLabel: string;
  instructionalGuidance: string;
  isProposedInstructionalBenchmark: true;
  disclaimer: string;
}

export type WaecReportIssueType =
  | "wrong_answer_key"
  | "ambiguous_wording"
  | "typo_or_formatting"
  | "syllabus_mismatch"
  | "rights_or_attribution_concern"
  | "diagram_issue";

export interface WaecWorkedExample {
  id: string;
  title: string;
  problemStatement: string;
  mathExpression?: string;
  steps: string[];
  finalAnswer: string;
  examinerTip: string;
}

export interface WaecLessonSection {
  heading: string;
  keyRule: string;
  explanation: string;
  formulaLatex?: string;
  commonTrap?: string;
}

export interface TextbookDefinitionItem {
  term: string;
  definition: string;
}

export interface TextbookTopicProvenance {
  migrationId: string;
  textbookTitle: string;
  authorByline: string;
  imprint: string;
  educationalLevel: string;
  chapterNumber: number;
  sourceManuscriptFileName?: string;
  sourceManuscriptSha256?: string;
  definitions: TextbookDefinitionItem[];
  guidedActivities: string[];
  independentPractice: string[];
  revisionNotes: string[];
  tablesHtml: string[];
  figureReferences: string[];
  unresolvedIssuesCount: number;
  chapterStatus: TextbookMigrationStatus;
}

export interface WaecTopicDefinition {
  topicId: string;
  subject: WaecSubjectId;
  unitCode: string;
  syllabusArea?: string;
  title: string;
  order: number;
  subtopics: string[];
  learningObjectives: string[];
  overview: string;
  nigerianContext?: string;
  lessonSections: WaecLessonSection[];
  workedExamples: WaecWorkedExample[];
  guidedPracticePrompts?: string[];
  independentPracticeTasks?: string[];
  frequentlyMisunderstoodConcepts: string[];
  visualDiagramSvg?: string;
  visualDiagramCaption?: string;
  linkedCurriculumUnitIds: string[];
  textbookProvenance?: TextbookTopicProvenance;
}

export interface WaecPaperPreset {
  paperId: string;
  label: string;
  paperName: string;
  questionFormat: WaecQuestionFormat | "mixed";
  defaultDurationMinutes: number;
  defaultQuestionCount: number;
  passingBenchmarkPct: number;
  description: string;
}

export interface WaecSubjectDefinition {
  id: WaecSubjectId;
  name: string;
  shortLabel: string;
  waecCode: string;
  isPriorityCore: boolean;
  trackType?: "waec_ss3" | "textbook_mastery";
  educationalLevel?: string;
  authorByline?: string;
  imprint?: string;
  overview: string;
  paperStructureSummary: string;
  paperPresets: WaecPaperPreset[];
  topics: WaecTopicDefinition[];
}

export interface WaecTheoryRubricCriterion {
  step: number;
  criterion: string;
  marks: number;
  expectedKeywords: string[];
}

export interface WaecQuestionVersionSnapshot {
  version: number;
  updatedAt: string;
  updatedBy: string;
  changeNote: string;
  stem: string;
  classification: WaecQuestionClassification;
  permissionStatus: WaecPermissionStatus;
}

export interface WaecQuestionRecord {
  questionId: string;
  subject: WaecSubjectId;
  topicId: string;
  topic: string;
  subtopic: string;
  questionFormat: WaecQuestionFormat;
  classification: WaecQuestionClassification;
  source: string;
  examYear: number | null;
  paper: string | null;
  permissionStatus: WaecPermissionStatus;
  attribution: string;
  reviewStatus: WaecReviewStatus;
  active: boolean;
  difficulty: WaecDifficulty;
  stem: string;
  mathExpression?: string;
  diagramUrl?: string;
  diagramSvg?: string;
  diagramCaption?: string;
  options?: Record<WaecOptionKey, string>;
  correctOption?: WaecOptionKey;
  distractorFeedback?: Record<WaecOptionKey, string>;
  markingScheme?: WaecTheoryRubricCriterion[];
  maxMarks?: number;
  workedSolution: string[];
  modelAnswerText?: string;
  underlyingConcept: string;
  misconceptionTag?: string;
  linkedUnitId?: string;
  linkedSkillId?: string;
  licenseReference?: string;
  importBatchId?: string;
  version: number;
  versionHistory: WaecQuestionVersionSnapshot[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Stripped question payload delivered during an active timed examination.
 * Excludes answer key, worked solution, rubric points, and distractor rationale.
 */
export interface SanitizedWaecQuestion {
  questionId: string;
  subject: WaecSubjectId;
  topicId: string;
  topic: string;
  subtopic: string;
  questionFormat: WaecQuestionFormat;
  classification: WaecQuestionClassification;
  source: string;
  examYear: number | null;
  paper: string | null;
  attribution: string;
  difficulty: WaecDifficulty;
  stem: string;
  mathExpression?: string;
  diagramUrl?: string;
  diagramSvg?: string;
  diagramCaption?: string;
  options?: Record<WaecOptionKey, string>;
  maxMarks?: number;
  version: number;
}

export interface WaecPracticeFilter {
  subject?: WaecSubjectId | "all";
  topicId?: string | "all";
  classification?: WaecQuestionClassification | "all";
  examYear?: number | "all";
  questionFormat?: WaecQuestionFormat | "all";
  difficulty?: WaecDifficulty | "all";
  misconceptionTag?: string | "all";
  bookmarkedOnly?: boolean;
  previouslyIncorrectOnly?: boolean;
  randomize?: boolean;
  limit?: number;
}

export interface WaecExamSession {
  sessionId: string;
  accountEmail: string;
  subject: WaecSubjectId;
  subjectName: string;
  paperId: string;
  paperLabel: string;
  topicIds: string[];
  questions: SanitizedWaecQuestion[];
  answers: Record<string, string>;
  flaggedQuestionIds: string[];
  startedAt: string;
  deadlineAt: string;
  durationSeconds: number;
  status: "in_progress" | "submitted" | "expired_auto_submitted";
  submittedAt?: string;
  submissionIdempotencyKey?: string;
  resultId?: string;
}

export interface WaecReviewedQuestionItem {
  questionId: string;
  subject: WaecSubjectId;
  topicId: string;
  topic: string;
  subtopic: string;
  questionFormat: WaecQuestionFormat;
  classification: WaecQuestionClassification;
  source: string;
  examYear: number | null;
  paper: string | null;
  attribution: string;
  stem: string;
  mathExpression?: string;
  diagramUrl?: string;
  diagramSvg?: string;
  diagramCaption?: string;
  options?: Record<WaecOptionKey, string>;
  userAnswer: string | null;
  correctOption?: WaecOptionKey;
  isCorrect: boolean;
  earnedMarks: number;
  maxMarks: number;
  workedSolution: string[];
  modelAnswerText?: string;
  markingScheme?: WaecTheoryRubricCriterion[];
  matchedRubricCriteria?: Array<{ step: number; criterion: string; awarded: number; max: number }>;
  distractorFeedback?: Record<WaecOptionKey, string>;
  underlyingConcept: string;
  misconceptionTag?: string;
}

export interface WaecTopicScoreBreakdown {
  topicId: string;
  topic: string;
  totalQuestions: number;
  correctCount: number;
  earnedMarks: number;
  maxMarks: number;
  accuracyPct: number;
}

export interface WaecExamResult {
  resultId: string;
  sessionId: string;
  accountEmail: string;
  subject: WaecSubjectId;
  subjectName: string;
  paperLabel: string;
  scorePercentage: number;
  earnedMarks: number;
  maxMarks: number;
  correctCount: number;
  totalQuestions: number;
  passedBenchmark: boolean;
  masteryThresholdPct: number;
  timeSpentSeconds: number;
  topicBreakdown: WaecTopicScoreBreakdown[];
  weakTopicIds: string[];
  incorrectQuestionIds: string[];
  remediationTriggered: boolean;
  submittedAt: string;
  submissionIdempotencyKey: string;
  reviewItems: WaecReviewedQuestionItem[];
}

export interface WaecPracticeCompletionPayload {
  subject: WaecSubjectId;
  topicId?: string;
  feedbackMode: WaecFeedbackMode;
  timeSpentSeconds: number;
  responses: Array<{
    questionId: string;
    answer: string;
    isSelfVerifiedTheory?: boolean;
  }>;
  isReassessment?: boolean;
}

export interface WaecPracticeResult {
  attemptId: string;
  subject: WaecSubjectId;
  topicId?: string;
  scorePercentage: number;
  earnedMarks: number;
  maxMarks: number;
  correctCount: number;
  totalQuestions: number;
  masteryThresholdPct: number;
  passedThreshold: boolean;
  remediationRecommended: boolean;
  incorrectQuestionIds: string[];
  weakTopics: Array<{ topicId: string; topic: string; accuracyPct: number }>;
  reviewItems: WaecReviewedQuestionItem[];
  updatedProgress: WaecLearnerProgress;
}

export interface WaecRemediationExercise {
  exerciseId: string;
  topicId: string;
  topic: string;
  stem: string;
  options: Record<WaecOptionKey, string>;
  correctOption: WaecOptionKey;
  explanation: string;
  isAiGenerated: true;
  provenanceLabel: "AI-Generated Remediation Practice (Unverified Simulation)";
  examYear: null;
}

export interface WaecRemediationItem {
  questionId: string;
  topicId: string;
  topic: string;
  underlyingConcept: string;
  misconceptionTag: string;
  chosenAnswer: string | null;
  whyChosenOptionWasWrong: string;
  correctReasoningSteps: string[];
  simplerExplanatoryLesson: string;
}

export interface WaecRemediationPackage {
  remediationId: string;
  subject: WaecSubjectId;
  generatedAt: string;
  generationMode: "gemini-live" | "pedagogical-fallback";
  provenanceDisclosure: string;
  summaryDiagnosis: string;
  items: WaecRemediationItem[];
  recommendedUnitIds: string[];
  recommendedFlashcardIds: string[];
  remediationExercises: WaecRemediationExercise[];
}

export type WaecFlashcardCategory = "formula" | "definition" | "principle" | "misconception";

export interface WaecFlashcardItem {
  cardId: string;
  subject: WaecSubjectId;
  topicId: string;
  topic: string;
  category: WaecFlashcardCategory;
  front: string;
  back: string;
  formulaLatex?: string;
  examinerNote?: string;
}

export interface WaecFlashcardSchedule {
  cardId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  lastReviewedAt: string;
  nextReviewAt: string;
  lastConfidence: "again" | "hard" | "good" | "easy";
}

export interface WaecTopicMasteryRecord {
  topicId: string;
  subject: WaecSubjectId;
  topicTitle: string;
  lessonViewed: boolean;
  lessonCompleted: boolean;
  attemptsCount: number;
  questionsAnswered: number;
  questionsCorrect: number;
  latestAccuracyPct: number;
  bestAccuracyPct: number;
  repeatedMistakesCount: number;
  remediationRequired: boolean;
  remediationCompleted: boolean;
  reassessmentRequired: boolean;
  reassessmentPassed: boolean;
  reassessmentAttempts: number;
  masteryStatus: WaecMasteryStatus;
  masteryBand?: WaecMasteryBandInfo;
  weaknessResolved?: boolean;
  learningTimeSeconds: number;
  lastAssessedAt: string | null;
  masteredAt: string | null;
}

export interface WaecSubjectProgressSummary {
  subject: WaecSubjectId;
  subjectName: string;
  totalTopics: number;
  lessonsCompletedCount: number;
  masteredTopicsCount: number;
  completionPct: number;
  averageAccuracyPct: number;
  learningTimeSeconds: number;
  remediationsCompletedCount: number;
}

export interface WaecLearnerProgress {
  accountEmail: string;
  masteryThresholdPct: number;
  instructionalThresholdNote?: string;
  totalLearningTimeSeconds: number;
  totalQuestionsAttempted: number;
  totalQuestionsCorrect: number;
  overallAccuracyPct: number;
  overallMasteryBand?: WaecMasteryBandInfo;
  syllabusCoveragePct?: number;
  unitsCompletedCount?: number;
  lastAccessedSubject?: WaecSubjectId | null;
  lastAccessedTopicId?: string | null;
  improvementTrendPct: number;
  remediationsCompletedCount: number;
  reassessmentsPassedCount: number;
  bookmarkedQuestionIds: string[];
  incorrectQuestionIds: string[];
  repeatedMistakeCounts: Record<string, number>;
  misconceptionCounts: Record<string, number>;
  topicMastery: Record<string, WaecTopicMasteryRecord>;
  subjectSummaries: Record<string, WaecSubjectProgressSummary>;
  flashcardSchedules: Record<string, WaecFlashcardSchedule>;
  examHistory: Array<{
    resultId: string;
    subject: WaecSubjectId;
    subjectName: string;
    paperLabel: string;
    scorePercentage: number;
    passedBenchmark: boolean;
    submittedAt: string;
    timeSpentSeconds: number;
  }>;
  practiceHistory: Array<{
    attemptId: string;
    subject: WaecSubjectId;
    topicId?: string;
    scorePercentage: number;
    totalQuestions: number;
    isReassessment: boolean;
    completedAt: string;
  }>;
  recommendedRevisionTopicIds: string[];
  updatedAt: string;
}

export interface WaecUnitAssignmentRecord {
  assignmentId: string;
  studentEmail: string;
  assignedByEmail: string;
  assignedByName: string;
  subject: WaecSubjectId;
  topicId: string;
  topicTitle: string;
  kind: "learning_unit" | "remediation";
  note: string;
  dueDate?: string;
  status: "assigned" | "in_progress" | "completed";
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface WaecCohortTopicDifficulty {
  topicId: string;
  subject: WaecSubjectId;
  topicTitle: string;
  learnersAssessed: number;
  learnersNeedingRemediation: number;
  averageAccuracyPct: number;
  commonMisconception?: string;
}

export interface WaecCohortLearnerRow {
  accountEmail: string;
  overallAccuracyPct: number;
  overallMasteryBand: WaecMasteryBandInfo;
  masteredTopicsCount: number;
  needsRemediationCount: number;
  remediationsCompletedCount: number;
  reassessmentsPassedCount: number;
  improvementTrendPct: number;
  weakTopicIds: string[];
  updatedAt: string;
}

export interface WaecTeacherCohortAnalytics {
  totalTrackedLearners: number;
  averageAccuracyPct: number;
  totalMasteredUnits: number;
  totalPendingRemediations: number;
  subjectBreakdowns: Array<{
    subject: WaecSubjectId;
    subjectName: string;
    averageAccuracyPct: number;
    masteredUnitsCount: number;
    remediationQueueCount: number;
  }>;
  commonDifficulties: WaecCohortTopicDifficulty[];
  learnerRows: WaecCohortLearnerRow[];
  instructionalThresholdNote: string;
}

export interface WaecQuestionReport {
  reportId: string;
  questionId: string;
  subject: WaecSubjectId;
  topicId: string;
  reporterEmail: string;
  issueType: WaecReportIssueType;
  description: string;
  status: "open" | "resolved" | "dismissed";
  resolutionNote?: string;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

// ============================================================================
// MOOS ACADEMY TEXTBOOK-TO-MASTERY-UNIT PORTING & READINESS REGISTER TYPES
// ============================================================================

export type TextbookMigrationWave = 1 | 2 | 3;

export type TextbookMigrationStatus =
  | "NOT STARTED"
  | "INGESTION IN PROGRESS"
  | "INGESTED"
  | "VALIDATION IN PROGRESS"
  | "VALIDATED"
  | "PUBLISHED"
  | "BLOCKED";

export type TextbookIntegrationComponentStatus =
  | "not_started"
  | "in_progress"
  | "verified"
  | "published"
  | "blocked";

export interface TextbookMigrationSourceArtifact {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  sha256: string;
  uploadedAt: string;
  uploadedBy: string;
  totalExtractedWords: number;
  detectedChapterNumbers: number[];
  excludedBoundaryChaptersDetected: number[];
}

export interface TextbookMigrationIssue {
  issueId: string;
  chapterNumber: number | null;
  category:
    | "unsupported_element"
    | "missing_answer_key"
    | "missing_section"
    | "boundary_violation"
    | "unparsed_diagram_or_image"
    | "math_notation_warning"
    | "sequence_prerequisite";
  severity: "blocking" | "warning";
  description: string;
  sourceExcerpt?: string;
  resolved: boolean;
  resolutionNote?: string;
  detectedAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface TextbookChapterReconciliationReport {
  chapterNumber: number;
  chapterTitle: string;
  sourceWordCount: number;
  sourceSectionsDetected: number;
  migratedLessonSectionsCount: number;
  hasIntroduction: boolean;
  hasLearningObjectives: boolean;
  hasExplanations: boolean;
  hasDefinitions: boolean;
  hasWorkedExamples: boolean;
  hasGuidedActivities: boolean;
  hasIndependentPractice: boolean;
  hasRevisionSummary: boolean;
  hasEndOfChapterAssessment: boolean;
  tablesPreservedCount: number;
  figureReferencesCount: number;
  unresolvedBlockingIssuesCount: number;
  titleOnlyStubDetected: boolean;
  passedReconciliation: boolean;
  missingRequiredElements: string[];
  warnings: string[];
}

export interface TextbookExtractedAssessmentSeed {
  questionId: string;
  questionFormat: WaecQuestionFormat;
  classification: "textbook_exercise" | "supplementary_moos_practice";
  stem: string;
  mathExpression?: string;
  options?: Record<WaecOptionKey, string>;
  correctOption?: WaecOptionKey;
  modelAnswerText?: string;
  workedSolution: string[];
  underlyingConcept: string;
  difficulty: WaecDifficulty;
}

export interface MigratedChapterUnitRecord {
  migrationId: string;
  chapterNumber: number;
  topicId: string;
  subject: WaecSubjectId;
  unitCode: string;
  chapterTitle: string;
  subtopics: string[];
  introduction: string;
  learningObjectives: string[];
  lessonSections: WaecLessonSection[];
  definitions: TextbookDefinitionItem[];
  workedExamples: WaecWorkedExample[];
  guidedActivities: string[];
  independentPractice: string[];
  revisionNotes: string[];
  frequentlyMisunderstoodConcepts: string[];
  tablesHtml: string[];
  figureReferences: string[];
  assessmentSeeds: TextbookExtractedAssessmentSeed[];
  linkedQuestionIds: string[];
  rawSourceText: string;
  rawSourceHtml?: string;
  contentHashSha256: string;
  chapterStatus: TextbookMigrationStatus;
  publishedToLearner: boolean;
  reconciliation: TextbookChapterReconciliationReport;
  ingestedAt: string;
  validatedAt?: string;
  validatedBy?: string;
  publishedAt?: string;
  publishedBy?: string;
  checkpointVersion: number;
}

export interface TextbookMigrationRegisterEntry {
  migrationId: string;
  code: string;
  textbookTitle: string;
  subject: WaecSubjectId;
  subjectDisplayName: string;
  educationalLevel: string;
  wave: TextbookMigrationWave;
  authorByline: string;
  imprint: string;
  sourceManuscriptLabel: string;
  readinessEligible: boolean;
  prerequisiteMigrationId?: string;
  totalAuthorisedChapters: number;
  maxAuthorisedChapter: number;
  excludedBoundaryNote?: string;
  chaptersIngested: number;
  chaptersValidated: number;
  chaptersPublished: number;
  lastCheckpointedChapter: number | null;
  outstandingIssuesCount: number;
  assessmentIntegrationStatus: TextbookIntegrationComponentStatus;
  masteryIntegrationStatus: TextbookIntegrationComponentStatus;
  remediationIntegrationStatus: TextbookIntegrationComponentStatus;
  overallStatus: TextbookMigrationStatus;
  sourceArtifact?: TextbookMigrationSourceArtifact;
  issues: TextbookMigrationIssue[];
  updatedAt: string;
}

export interface TextbookMigrationOverviewResponse {
  register: TextbookMigrationRegisterEntry[];
  chaptersByMigration: Record<string, MigratedChapterUnitRecord[]>;
}

