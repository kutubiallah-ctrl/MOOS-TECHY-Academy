export type JambSubjectId =
  | "use_of_english"
  | "mathematics"
  | "physics"
  | "chemistry"
  | "biology"
  | "economics"
  | "commerce"
  | "financial_accounting"
  | "government";

export type JambOptionKey = "A" | "B" | "C" | "D";
export type JambDifficulty = "easy" | "medium" | "hard";
export type JambQuestionReviewStatus = "draft" | "approved" | "rejected";
export type JambQuestionType = "original" | "licensed";
export type JambReportIssueType =
  | "incorrect_answer"
  | "ambiguous"
  | "typo"
  | "missing_explanation"
  | "wrong_syllabus_tag";

export type JambVerificationStatus = "server_verified" | "offline_pending_sync";

export interface JambSubjectConfig {
  id: JambSubjectId;
  name: string;
  shortLabel: string;
  code: string;
  track: "Compulsory" | "STEM" | "Commercial";
  isCompulsory: boolean;
  standardExamQuestions: number;
  maxMarks: number;
  description: string;
}

export interface JambSyllabusNode {
  id: string;
  subject: JambSubjectId;
  topic: string;
  subtopics: string[];
  learningObjectives: string[];
  syllabusReference: string;
  moosSamplingWeight: number;
}

export interface JambQuestionVersionSnapshot {
  version: number;
  updatedAt: string;
  updatedBy: string;
  changeNote: string;
  question: string;
  options: Record<JambOptionKey, string>;
  correctAnswer: JambOptionKey;
  explanation: string;
}

export interface JambQuestionRecord {
  questionId: string;
  subject: JambSubjectId;
  topic: string;
  subtopic: string;
  learningObjective: string;
  question: string;
  mathExpression?: string;
  options: Record<JambOptionKey, string>;
  correctAnswer: JambOptionKey;
  explanation: string;
  underlyingConcept: string;
  distractorReasons: Record<JambOptionKey, string>;
  furtherPracticeTip: string;
  difficulty: JambDifficulty;
  syllabusReference: string;
  questionType: JambQuestionType;
  sourceReference: string;
  examYear?: number | null;
  permissionStatus?: "verified" | "pending_rights" | "restricted";
  licenseReference?: string;
  importBatchId?: string;
  reviewStatus: JambQuestionReviewStatus;
  active: boolean;
  version: number;
  versionHistory: JambQuestionVersionSnapshot[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Sanitized Mode B question structure delivered to browser while exam is active.
 * Intentionally excludes correctAnswer, explanation, underlyingConcept, and distractorReasons.
 */
export interface SanitizedJambExamQuestion {
  questionId: string;
  subject: JambSubjectId;
  topic: string;
  subtopic: string;
  question: string;
  mathExpression?: string;
  options: Record<JambOptionKey, string>;
  difficulty: JambDifficulty;
  syllabusReference: string;
  questionType?: JambQuestionType;
  examYear?: number | null;
  sourceReference?: string;
  version: number;
}

export interface JambExamSubjectAllocation {
  subject: JambSubjectId;
  label: string;
  questionCount: number;
  maxMarks: number;
}

export interface JambExamSession {
  sessionId: string;
  accountEmail: string;
  mode: "examination";
  verificationMode: "server_verified" | "offline_local";
  subjects: JambExamSubjectAllocation[];
  questionsBySubject: Record<JambSubjectId, SanitizedJambExamQuestion[]>;
  answers: Record<string, JambOptionKey>;
  flaggedQuestionIds: string[];
  startedAt: string;
  deadlineAt: string;
  durationSeconds: number;
  status: "in_progress" | "submitted" | "expired_auto_submitted";
  submittedAt?: string;
  submissionIdempotencyKey?: string;
  resultId?: string;
}

export interface JambSubjectScoreBreakdown {
  subject: JambSubjectId;
  label: string;
  correctCount: number;
  totalQuestions: number;
  attemptedCount: number;
  scaledScore: number;
  maxMarks: number;
  accuracyPct: number;
}

export interface JambTopicCoverageStat {
  subject: JambSubjectId;
  topic: string;
  syllabusReference: string;
  totalQuestions: number;
  correctCount: number;
  accuracyPct: number;
  moosWeightNote: string;
}

export interface JambReviewedQuestionItem {
  questionId: string;
  subject: JambSubjectId;
  topic: string;
  subtopic: string;
  question: string;
  mathExpression?: string;
  options: Record<JambOptionKey, string>;
  selectedOption: JambOptionKey | null;
  correctAnswer: JambOptionKey;
  isCorrect: boolean;
  explanation: string;
  underlyingConcept: string;
  distractorReasons: Record<JambOptionKey, string>;
  furtherPracticeTip: string;
  syllabusReference: string;
  difficulty: JambDifficulty;
}

export interface JambExamResult {
  resultId: string;
  sessionId: string;
  accountEmail: string;
  scoreLabel: "MOOS Simulated Score";
  samplingPolicyNote: string;
  totalScore: number;
  maxTotalScore: 400;
  subjectScores: JambSubjectScoreBreakdown[];
  topicCoverage: JambTopicCoverageStat[];
  weakTopics: Array<{
    subject: JambSubjectId;
    topic: string;
    accuracyPct: number;
    correctCount: number;
    totalQuestions: number;
  }>;
  totalCorrect: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  verificationStatus: JambVerificationStatus;
  submittedAt: string;
  submissionIdempotencyKey: string;
  reviewItems: JambReviewedQuestionItem[];
}

export interface JambPracticeSessionRecord {
  practiceSessionId: string;
  accountEmail: string;
  subject: JambSubjectId;
  topic?: string;
  subtopic?: string;
  questionIds: string[];
  answers: Record<string, JambOptionKey>;
  correctCount: number;
  totalQuestions: number;
  accuracyPct: number;
  avgResponseTimeMs: number;
  weakTopicsDetected: string[];
  incorrectQuestionIds: string[];
  completedAt: string;
  verificationStatus: JambVerificationStatus;
}

export interface JambQuestionExposure {
  seenCount: number;
  correctCount: number;
  lastSeenAt: string;
  lastOutcome: "correct" | "incorrect";
}

export interface JambSubjectProgressStat {
  subject: JambSubjectId;
  label: string;
  attempts: number;
  correct: number;
  accuracyPct: number;
  avgResponseTimeMs: number;
  lastPracticedAt: string | null;
}

export interface JambTopicMasteryStat {
  key: string;
  subject: JambSubjectId;
  topic: string;
  attempts: number;
  correct: number;
  accuracyPct: number;
  status: "mastered" | "developing" | "weak";
}

export interface JambRevisionRecommendation {
  subject: JambSubjectId;
  subjectLabel: string;
  topic: string;
  accuracyPct: number;
  reason: string;
  recommendedCount: number;
}

export interface JambLearnerProgress {
  accountEmail: string;
  totalAttempts: number;
  totalCorrect: number;
  overallAccuracyPct: number;
  avgResponseTimeMs: number;
  improvementRatePct: number;
  latestSimulatedScore: number | null;
  bestSimulatedScore: number | null;
  averageSimulatedScore: number | null;
  strongestSubject: string | null;
  weakestSubject: string | null;
  subjectPerformance: Record<JambSubjectId, JambSubjectProgressStat>;
  topicMastery: JambTopicMasteryStat[];
  masteredTopics: JambTopicMasteryStat[];
  weakAreas: JambTopicMasteryStat[];
  questionExposure: Record<string, JambQuestionExposure>;
  practiceHistory: JambPracticeSessionRecord[];
  examHistory: Array<{
    resultId: string;
    sessionId: string;
    totalScore: number;
    maxTotalScore: number;
    totalCorrect: number;
    totalQuestions: number;
    timeSpentSeconds: number;
    submittedAt: string;
    verificationStatus: JambVerificationStatus;
    subjects: JambSubjectScoreBreakdown[];
  }>;
  revisionRecommendations: JambRevisionRecommendation[];
  updatedAt: string;
}

export interface JambQuestionReport {
  reportId: string;
  questionId: string;
  subject: JambSubjectId;
  questionVersion: number;
  issueType: JambReportIssueType;
  description: string;
  reportedByEmail: string;
  reportedAt: string;
  status: "open" | "resolved" | "dismissed";
  resolutionNote?: string;
  resolvedBy?: string;
  resolvedAt?: string;
}

export interface JambOfflinePackMeta {
  subject: JambSubjectId;
  label: string;
  version: string;
  questionCount: number;
  sizeBytes: number;
  sizeLabel: string;
  updatedAt: string;
  downloadedAt?: string;
  isDownloaded?: boolean;
}

export interface JambOfflinePackBundle {
  meta: JambOfflinePackMeta;
  syllabus: JambSyllabusNode[];
  questions: JambQuestionRecord[];
}

export interface JambExamAutosaveSnapshot {
  sessionId: string;
  accountEmail: string;
  verificationMode: "server_verified" | "offline_local";
  subjects: JambExamSubjectAllocation[];
  questionsBySubject: Record<JambSubjectId, SanitizedJambExamQuestion[]>;
  answers: Record<string, JambOptionKey>;
  flaggedQuestionIds: string[];
  activeSubject: JambSubjectId;
  currentIndexBySubject: Record<JambSubjectId, number>;
  startedAt: string;
  deadlineAt: string;
  durationSeconds: number;
  status: "in_progress" | "submitted" | "expired_auto_submitted";
  updatedAt: string;
  serverSyncedAt?: string;
}
