/**
 * MOOS ACADEMY — SERVER-AUTHORITATIVE WAEC SS3 MASTERY & CBT ENGINE
 *
 * Strictly server-side authority managing:
 * - Content governance & publication gate (approved + active + verified rights + authentic examYear rules)
 * - Subject & topic practice filtering, MCQ & rubric-based structured theory grading
 * - Timed WAEC examination sessions with strict server deadline clock & idempotent submit
 * - Authentic mastery tracking (lesson views never grant mastery; >=80% threshold + mandatory remediation & reassessment)
 * - Bookmarks, SM-2 spaced flashcard scheduling, error reporting & Teacher Studio moderation
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { VerifiedAuthSession } from "../src/types/emailAllowlist";
import {
  ALL_INITIAL_WAEC_QUESTIONS,
  DEFAULT_WAEC_MASTERY_THRESHOLD_PCT,
  WAEC_FLASHCARDS,
  WAEC_INITIAL_SUBJECTS
} from "../src/data/waec";
import {
  textbookMigrationEngine,
  type ChapterCheckpointInput
} from "./textbookMigrationEngine";
import type {
  MigratedChapterUnitRecord,
  SanitizedWaecQuestion,
  TextbookMigrationRegisterEntry,
  WaecDifficulty,
  WaecExamResult,
  WaecExamSession,
  WaecFlashcardItem,
  WaecFlashcardSchedule,
  WaecLearnerProgress,
  WaecMasteryBandInfo,
  WaecOptionKey,
  WaecPracticeCompletionPayload,
  WaecPracticeFilter,
  WaecPracticeResult,
  WaecQuestionClassification,
  WaecQuestionFormat,
  WaecQuestionRecord,
  WaecQuestionReport,
  WaecRemediationPackage,
  WaecReportIssueType,
  WaecReviewedQuestionItem,
  WaecSubjectDefinition,
  WaecSubjectId,
  WaecSubjectProgressSummary,
  WaecTeacherCohortAnalytics,
  WaecTopicMasteryRecord,
  WaecTopicScoreBreakdown,
  WaecUnitAssignmentRecord
} from "../src/types/waecSs3";
import type {
  SourcingImportItemInput,
  SourcingPermissionStatus
} from "../src/types/sourcing";

export const MOOS_INSTRUCTIONAL_THRESHOLD_NOTE =
  "MOOS Academy proposed instructional mastery benchmarks (<50% Needs foundational support, 50–69% Developing, 70–79% Approaching mastery, 80–89% Mastered, 90–100% Advanced mastery) — instructional thresholds only, not official WAEC grades.";

export function computeWaecMasteryBand(scorePct: number): WaecMasteryBandInfo {
  const pct = Math.max(0, Math.min(100, Math.round(scorePct || 0)));
  if (pct >= 90) {
    return {
      bandId: "advanced_mastery",
      label: "Advanced mastery",
      scoreRangeLabel: "90–100%",
      instructionalGuidance: "Sustained mastery across multi-step WAEC problems; ready for timed full papers and extension drills.",
      isProposedInstructionalBenchmark: true,
      disclaimer: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE
    };
  }
  if (pct >= 80) {
    return {
      bandId: "mastered",
      label: "Mastered",
      scoreRangeLabel: "80–89%",
      instructionalGuidance: "Meets MOOS 80% instructional benchmark; schedule spaced flashcard retention.",
      isProposedInstructionalBenchmark: true,
      disclaimer: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE
    };
  }
  if (pct >= 70) {
    return {
      bandId: "approaching_mastery",
      label: "Approaching mastery",
      scoreRangeLabel: "70–79%",
      instructionalGuidance: "Close to mastery benchmark; address minor misconception traps and retry reassessment.",
      isProposedInstructionalBenchmark: true,
      disclaimer: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE
    };
  }
  if (pct >= 50) {
    return {
      bandId: "developing",
      label: "Developing",
      scoreRangeLabel: "50–69%",
      instructionalGuidance: "Partial conceptual grasp; complete targeted remediation and guided worked examples before retesting.",
      isProposedInstructionalBenchmark: true,
      disclaimer: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE
    };
  }
  return {
    bandId: "needs_foundational_support",
    label: "Needs foundational support",
    scoreRangeLabel: "<50%",
    instructionalGuidance: "Core rules need rebuilding; review the learning unit fundamentals and complete guided remediation.",
    isProposedInstructionalBenchmark: true,
    disclaimer: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE
  };
}

interface StoredWaecExamSession extends WaecExamSession {
  orderedQuestionIds: string[];
}

interface PersistedWaecState {
  version: number;
  savedAt: string;
  questionBank: WaecQuestionRecord[];
  examSessions: StoredWaecExamSession[];
  examResults: WaecExamResult[];
  learnerProgress: Record<string, WaecLearnerProgress>;
  questionReports: WaecQuestionReport[];
  unitAssignments?: WaecUnitAssignmentRecord[];
}

function resolveDefaultWaecPersistencePath(): string | null {
  if (process.env.MOOS_WAEC_STATE_PATH && process.env.MOOS_WAEC_STATE_PATH.trim().length > 0) {
    return path.resolve(process.env.MOOS_WAEC_STATE_PATH.trim());
  }
  if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
    return null;
  }
  return path.resolve(process.cwd(), ".data", "moos-waec-state.json");
}

function normalizeEmail(email: string): string {
  return (email || "").trim().toLowerCase();
}

function isStaffRole(session: VerifiedAuthSession): boolean {
  return session.role === "teacher" || session.role === "admin" || session.role === "owner";
}

function tokenize(text: string): string[] {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function computeStemSimilarity(a: string, b: string): number {
  const normA = (a || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const normB = (b || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;
  const setA = new Set(tokenize(a));
  const setB = new Set(tokenize(b));
  if (setA.size === 0 || setB.size === 0) return 0;
  let overlap = 0;
  for (const tok of setA) {
    if (setB.has(tok)) overlap += 1;
  }
  const union = setA.size + setB.size - overlap;
  return union === 0 ? 0 : overlap / union;
}

function createEmptyWaecProgress(accountEmail: string): WaecLearnerProgress {
  const topicMastery: Record<string, WaecTopicMasteryRecord> = {};
  const subjectSummaries: Record<string, WaecSubjectProgressSummary> = {};

  for (const subj of WAEC_INITIAL_SUBJECTS) {
    for (const topic of subj.topics) {
      topicMastery[topic.topicId] = {
        topicId: topic.topicId,
        subject: subj.id,
        topicTitle: topic.title,
        lessonViewed: false,
        lessonCompleted: false,
        attemptsCount: 0,
        questionsAnswered: 0,
        questionsCorrect: 0,
        latestAccuracyPct: 0,
        bestAccuracyPct: 0,
        repeatedMistakesCount: 0,
        remediationRequired: false,
        remediationCompleted: false,
        reassessmentRequired: false,
        reassessmentPassed: false,
        reassessmentAttempts: 0,
        masteryStatus: "not_started",
        masteryBand: computeWaecMasteryBand(0),
        weaknessResolved: false,
        learningTimeSeconds: 0,
        lastAssessedAt: null,
        masteredAt: null
      };
    }

    subjectSummaries[subj.id] = {
      subject: subj.id,
      subjectName: subj.name,
      totalTopics: subj.topics.length,
      lessonsCompletedCount: 0,
      masteredTopicsCount: 0,
      completionPct: 0,
      averageAccuracyPct: 0,
      learningTimeSeconds: 0,
      remediationsCompletedCount: 0
    };
  }

  return {
    accountEmail,
    masteryThresholdPct: DEFAULT_WAEC_MASTERY_THRESHOLD_PCT,
    instructionalThresholdNote: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE,
    totalLearningTimeSeconds: 0,
    totalQuestionsAttempted: 0,
    totalQuestionsCorrect: 0,
    overallAccuracyPct: 0,
    overallMasteryBand: computeWaecMasteryBand(0),
    syllabusCoveragePct: 0,
    unitsCompletedCount: 0,
    lastAccessedSubject: null,
    lastAccessedTopicId: null,
    improvementTrendPct: 0,
    remediationsCompletedCount: 0,
    reassessmentsPassedCount: 0,
    bookmarkedQuestionIds: [],
    incorrectQuestionIds: [],
    repeatedMistakeCounts: {},
    misconceptionCounts: {},
    topicMastery,
    subjectSummaries,
    flashcardSchedules: {},
    examHistory: [],
    practiceHistory: [],
    recommendedRevisionTopicIds: [],
    updatedAt: new Date().toISOString()
  };
}

export class ServerWaecEngine {
  private static instance: ServerWaecEngine;
  private questionBank: Map<string, WaecQuestionRecord> = new Map();
  private examSessions: Map<string, StoredWaecExamSession> = new Map();
  private examResults: Map<string, WaecExamResult> = new Map();
  private learnerProgress: Map<string, WaecLearnerProgress> = new Map();
  private questionReports: Map<string, WaecQuestionReport> = new Map();
  private unitAssignments: Map<string, WaecUnitAssignmentRecord> = new Map();
  private persistenceFilePath: string | null = null;

  private constructor() {
    this.persistenceFilePath = resolveDefaultWaecPersistencePath();
    this.seedInitialBank();
    this.loadPersistedState();
  }

  public static getInstance(): ServerWaecEngine {
    if (!ServerWaecEngine.instance) {
      ServerWaecEngine.instance = new ServerWaecEngine();
    }
    return ServerWaecEngine.instance;
  }

  public setPersistencePathForTesting(filePath: string | null): void {
    if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
      this.persistenceFilePath = filePath ? path.resolve(filePath) : null;
    }
  }

  public simulateRestartReloadForTesting(): void {
    if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
      this.examSessions.clear();
      this.examResults.clear();
      this.learnerProgress.clear();
      this.questionReports.clear();
      this.unitAssignments.clear();
      this.seedInitialBank();
      this.loadPersistedState();
    }
  }

  public resetStateForTesting(): void {
    this.examSessions.clear();
    this.examResults.clear();
    this.learnerProgress.clear();
    this.questionReports.clear();
    this.unitAssignments.clear();
    this.persistenceFilePath = null;
    textbookMigrationEngine.resetForTesting();
    this.seedInitialBank();
  }

  private seedInitialBank(): void {
    this.questionBank.clear();
    for (const q of ALL_INITIAL_WAEC_QUESTIONS) {
      this.questionBank.set(q.questionId, {
        ...q,
        options: q.options ? { ...q.options } : undefined,
        distractorFeedback: q.distractorFeedback ? { ...q.distractorFeedback } : undefined,
        markingScheme: q.markingScheme ? q.markingScheme.map((c) => ({ ...c, expectedKeywords: [...c.expectedKeywords] })) : undefined,
        workedSolution: [...q.workedSolution],
        versionHistory: [...(q.versionHistory || [])]
      });
    }
  }

  private loadPersistedState(): void {
    if (!this.persistenceFilePath) return;
    try {
      if (!fs.existsSync(this.persistenceFilePath)) return;
      const raw = fs.readFileSync(this.persistenceFilePath, "utf8");
      if (!raw.trim()) return;
      const parsed = JSON.parse(raw) as PersistedWaecState;
      if (Array.isArray(parsed.questionBank)) {
        for (const q of parsed.questionBank) {
          if (q && q.questionId) this.questionBank.set(q.questionId, q);
        }
      }
      if (Array.isArray(parsed.examSessions)) {
        for (const s of parsed.examSessions) {
          if (s && s.sessionId) this.examSessions.set(s.sessionId, s);
        }
      }
      if (Array.isArray(parsed.examResults)) {
        for (const r of parsed.examResults) {
          if (r && r.resultId) this.examResults.set(r.resultId, r);
        }
      }
      if (parsed.learnerProgress && typeof parsed.learnerProgress === "object") {
        for (const [email, p] of Object.entries(parsed.learnerProgress)) {
          if (p && typeof p === "object") {
            this.learnerProgress.set(normalizeEmail(email), p);
          }
        }
      }
      if (Array.isArray(parsed.questionReports)) {
        for (const rep of parsed.questionReports) {
          if (rep && rep.reportId) this.questionReports.set(rep.reportId, rep);
        }
      }
      if (Array.isArray(parsed.unitAssignments)) {
        for (const asg of parsed.unitAssignments) {
          if (asg && asg.assignmentId) this.unitAssignments.set(asg.assignmentId, asg);
        }
      }
    } catch (err) {
      console.error("[WaecEngine] Failed to load persisted WAEC state:", err);
    }
  }

  private persistState(): void {
    if (!this.persistenceFilePath) return;
    try {
      const dir = path.dirname(this.persistenceFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const payload: PersistedWaecState = {
        version: 1,
        savedAt: new Date().toISOString(),
        questionBank: Array.from(this.questionBank.values()),
        examSessions: Array.from(this.examSessions.values()),
        examResults: Array.from(this.examResults.values()),
        learnerProgress: Object.fromEntries(this.learnerProgress.entries()),
        questionReports: Array.from(this.questionReports.values()),
        unitAssignments: Array.from(this.unitAssignments.values())
      };
      const tmp = `${this.persistenceFilePath}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), "utf8");
      fs.renameSync(tmp, this.persistenceFilePath);
    } catch (err) {
      console.error("[WaecEngine] Failed to persist WAEC state:", err);
    }
  }

  /**
   * Non-negotiable publication & content governance gate:
   * Learners may ONLY retrieve questions that are:
   * 1) reviewStatus === "approved"
   * 2) active === true
   * 3) permissionStatus === "verified"
   * 4) Authentic examYear integrity:
   *    - "licensed_waec_past" MUST have valid integer examYear + paper
   *    - "independent_waec_style" MUST NOT carry a fabricated historical examYear
   */
  public isEligibleForLearner(q: WaecQuestionRecord): boolean {
    if (q.reviewStatus !== "approved" || !q.active || q.permissionStatus !== "verified") {
      return false;
    }
    if (q.classification === "licensed_waec_past") {
      const maxYear = new Date().getFullYear() + 1;
      if (
        typeof q.examYear !== "number" ||
        !Number.isInteger(q.examYear) ||
        q.examYear < 1960 ||
        q.examYear > maxYear ||
        !q.paper ||
        !q.paper.trim()
      ) {
        return false;
      }
    }
    if (
      (q.classification === "independent_waec_style" ||
        q.classification === "textbook_exercise" ||
        q.classification === "supplementary_moos_practice") &&
      q.examYear !== null
    ) {
      return false;
    }
    return true;
  }

  private sanitizeQuestionForExam(q: WaecQuestionRecord): SanitizedWaecQuestion {
    return {
      questionId: q.questionId,
      subject: q.subject,
      topicId: q.topicId,
      topic: q.topic,
      subtopic: q.subtopic,
      questionFormat: q.questionFormat,
      classification: q.classification,
      source: q.source,
      examYear: q.examYear,
      paper: q.paper,
      attribution: q.attribution,
      difficulty: q.difficulty,
      stem: q.stem,
      mathExpression: q.mathExpression,
      diagramUrl: q.diagramUrl,
      diagramSvg: q.diagramSvg,
      diagramCaption: q.diagramCaption,
      options: q.options ? { ...q.options } : undefined,
      maxMarks: q.maxMarks ?? (q.questionFormat === "objective_mcq" ? 1 : 5),
      version: q.version
    };
  }

  private getOrCreateProgress(accountEmail: string): WaecLearnerProgress {
    const key = normalizeEmail(accountEmail);
    let existing = this.learnerProgress.get(key);
    if (!existing) {
      existing = createEmptyWaecProgress(key);
      this.learnerProgress.set(key, existing);
    }
    // Ensure any newly discovered dynamic topics/subjects exist in summaries
    for (const subj of this.buildEffectiveSubjects()) {
      if (!existing.subjectSummaries[subj.id]) {
        existing.subjectSummaries[subj.id] = {
          subject: subj.id,
          subjectName: subj.name,
          totalTopics: subj.topics.length,
          lessonsCompletedCount: 0,
          masteredTopicsCount: 0,
          completionPct: 0,
          averageAccuracyPct: 0,
          learningTimeSeconds: 0,
          remediationsCompletedCount: 0
        };
      }
      for (const t of subj.topics) {
        if (!existing.topicMastery[t.topicId]) {
          existing.topicMastery[t.topicId] = {
            topicId: t.topicId,
            subject: subj.id,
            topicTitle: t.title,
            lessonViewed: false,
            lessonCompleted: false,
            attemptsCount: 0,
            questionsAnswered: 0,
            questionsCorrect: 0,
            latestAccuracyPct: 0,
            bestAccuracyPct: 0,
            repeatedMistakesCount: 0,
            remediationRequired: false,
            remediationCompleted: false,
            reassessmentRequired: false,
            reassessmentPassed: false,
            reassessmentAttempts: 0,
            masteryStatus: "not_started",
            learningTimeSeconds: 0,
            lastAssessedAt: null,
            masteredAt: null
          };
        }
      }
    }
    return existing;
  }

  private recomputeProgressSummaries(progress: WaecLearnerProgress): void {
    const subjects = this.buildEffectiveSubjects();
    let totalCurriculumTopics = 0;
    let totalUnitsCompleted = 0;

    for (const rec of Object.values(progress.topicMastery)) {
      rec.masteryBand = computeWaecMasteryBand(rec.latestAccuracyPct);
    }

    for (const subj of subjects) {
      const topicRecords = subj.topics
        .map((t) => progress.topicMastery[t.topicId])
        .filter(Boolean);
      const totalTopics = Math.max(subj.topics.length, topicRecords.length);
      const lessonsCompletedCount = topicRecords.filter((r) => r.lessonCompleted).length;
      const masteredTopicsCount = topicRecords.filter((r) => r.masteryStatus === "mastered").length;
      const assessedTopics = topicRecords.filter((r) => r.attemptsCount > 0);
      const avgAcc =
        assessedTopics.length > 0
          ? Math.round(
              assessedTopics.reduce((acc, r) => acc + r.latestAccuracyPct, 0) / assessedTopics.length
            )
          : 0;
      const learningTimeSeconds = topicRecords.reduce((acc, r) => acc + r.learningTimeSeconds, 0);
      const remediationsCompletedCount = topicRecords.filter((r) => r.remediationCompleted).length;
      const completionPct =
        totalTopics > 0 ? Math.round((masteredTopicsCount / totalTopics) * 100) : 0;

      totalCurriculumTopics += totalTopics;
      totalUnitsCompleted += lessonsCompletedCount;

      progress.subjectSummaries[subj.id] = {
        subject: subj.id,
        subjectName: subj.name,
        totalTopics,
        lessonsCompletedCount,
        masteredTopicsCount,
        completionPct,
        averageAccuracyPct: avgAcc,
        learningTimeSeconds,
        remediationsCompletedCount
      };
    }

    progress.overallAccuracyPct =
      progress.totalQuestionsAttempted > 0
        ? Math.round((progress.totalQuestionsCorrect / progress.totalQuestionsAttempted) * 100)
        : 0;
    progress.overallMasteryBand = computeWaecMasteryBand(progress.overallAccuracyPct);
    progress.instructionalThresholdNote = MOOS_INSTRUCTIONAL_THRESHOLD_NOTE;
    progress.unitsCompletedCount = totalUnitsCompleted;
    progress.syllabusCoveragePct =
      totalCurriculumTopics > 0
        ? Math.round((totalUnitsCompleted / totalCurriculumTopics) * 100)
        : 0;

    // Trend comparing latest 2 attempts against earlier attempts
    const recentScores = [
      ...progress.practiceHistory.map((p) => ({ ts: p.completedAt, score: p.scorePercentage })),
      ...progress.examHistory.map((e) => ({ ts: e.submittedAt, score: e.scorePercentage }))
    ].sort((a, b) => a.ts.localeCompare(b.ts));

    if (recentScores.length >= 2) {
      const half = Math.floor(recentScores.length / 2);
      const earlyAvg =
        recentScores.slice(0, half).reduce((a, b) => a + b.score, 0) / Math.max(1, half);
      const lateAvg =
        recentScores.slice(half).reduce((a, b) => a + b.score, 0) /
        Math.max(1, recentScores.length - half);
      progress.improvementTrendPct = Math.round(lateAvg - earlyAvg);
    } else {
      progress.improvementTrendPct = 0;
    }

    progress.recommendedRevisionTopicIds = Object.values(progress.topicMastery)
      .filter(
        (t) =>
          t.masteryStatus === "needs_remediation" ||
          t.masteryStatus === "reassessment_pending" ||
          (t.attemptsCount > 0 && t.latestAccuracyPct < progress.masteryThresholdPct)
      )
      .sort((a, b) => a.latestAccuracyPct - b.latestAccuracyPct)
      .map((t) => t.topicId);

    progress.updatedAt = new Date().toISOString();
  }

  private buildEffectiveSubjects(): WaecSubjectDefinition[] {
    const map = new Map<string, WaecSubjectDefinition>();
    for (const s of WAEC_INITIAL_SUBJECTS) {
      map.set(s.id, {
        ...s,
        trackType: s.trackType || "waec_ss3",
        topics: [...s.topics]
      });
    }

    // Merge ONLY published textbook mastery units (unpublished/ingested chapters remain invisible to learners)
    for (const tbSubj of textbookMigrationEngine.buildPublishedTextbookSubjects()) {
      map.set(tbSubj.id, tbSubj);
    }

    // Discover any dynamically authored WAEC subjects/topics in questionBank
    for (const q of this.questionBank.values()) {
      if (!this.isEligibleForLearner(q)) continue;
      let subj = map.get(q.subject);
      if (!subj) {
        const prettyName = q.subject
          .split(/[_-]+/)
          .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
          .join(" ");
        subj = {
          id: q.subject,
          name: prettyName,
          shortLabel: prettyName,
          waecCode: `WAEC-${q.subject.slice(0, 3).toUpperCase()}-SS3`,
          isPriorityCore: false,
          overview: `Dynamic WAEC SS3 mastery bank for ${prettyName}.`,
          paperStructureSummary: "Paper 1: Objective MCQ · Paper 2: Structured Theory",
          paperPresets: [
            {
              paperId: `${q.subject}-combined`,
              label: `WAEC ${prettyName} · Mastery Simulation`,
              paperName: "Combined Assessment",
              questionFormat: "mixed",
              defaultDurationMinutes: 25,
              defaultQuestionCount: 6,
              passingBenchmarkPct: DEFAULT_WAEC_MASTERY_THRESHOLD_PCT,
              description: `Timed SS3 practice simulation for ${prettyName}.`
            }
          ],
          topics: []
        };
        map.set(q.subject, subj);
      }

      if (!subj.topics.some((t) => t.topicId === q.topicId)) {
        subj.topics.push({
          topicId: q.topicId,
          subject: q.subject,
          unitCode: `${subj.waecCode}-U${subj.topics.length + 1}`,
          title: q.topic || q.topicId,
          order: subj.topics.length + 1,
          subtopics: [q.subtopic || q.topic],
          learningObjectives: [q.underlyingConcept || `Master core concepts in ${q.topic}`],
          overview: `Teacher-authored WAEC SS3 topic for ${subj.name}.`,
          lessonSections: [
            {
              heading: q.topic,
              keyRule: q.underlyingConcept || q.topic,
              explanation: q.workedSolution?.[0] || q.stem
            }
          ],
          workedExamples: [],
          frequentlyMisunderstoodConcepts: q.misconceptionTag ? [q.misconceptionTag] : [],
          linkedCurriculumUnitIds: q.linkedUnitId ? [q.linkedUnitId] : []
        });
      }
    }

    return Array.from(map.values());
  }

  public getSyllabusOverview() {
    const subjects = this.buildEffectiveSubjects();
    const eligible = Array.from(this.questionBank.values()).filter((q) =>
      this.isEligibleForLearner(q)
    );

    const questionCountsBySubject: Record<string, number> = {};
    const questionCountsByTopic: Record<string, number> = {};
    const verifiedExamYears = new Set<number>();
    const classificationsPresent = new Set<WaecQuestionClassification>();

    for (const q of eligible) {
      questionCountsBySubject[q.subject] = (questionCountsBySubject[q.subject] || 0) + 1;
      questionCountsByTopic[q.topicId] = (questionCountsByTopic[q.topicId] || 0) + 1;
      if (typeof q.examYear === "number") verifiedExamYears.add(q.examYear);
      classificationsPresent.add(q.classification);
    }

    return {
      statusCode: 200,
      defaultMasteryThresholdPct: DEFAULT_WAEC_MASTERY_THRESHOLD_PCT,
      subjects,
      questionCountsBySubject,
      questionCountsByTopic,
      availableExamYears: Array.from(verifiedExamYears).sort((a, b) => b - a),
      classificationsPresent: Array.from(classificationsPresent),
      totalPublishedQuestions: eligible.length
    };
  }

  public getPracticeQuestions(session: VerifiedAuthSession, filter: WaecPracticeFilter = {}) {
    const progress = this.getOrCreateProgress(session.email);
    const eligible = Array.from(this.questionBank.values()).filter((q) =>
      this.isEligibleForLearner(q)
    );

    const availableExamYears = Array.from(
      new Set(
        eligible
          .filter((q) => (!filter.subject || filter.subject === "all" ? true : q.subject === filter.subject))
          .map((q) => q.examYear)
          .filter((y): y is number => typeof y === "number")
      )
    ).sort((a, b) => b - a);

    const availableMisconceptionTags = Array.from(
      new Set(
        eligible
          .filter((q) => (!filter.subject || filter.subject === "all" ? true : q.subject === filter.subject))
          .map((q) => q.misconceptionTag)
          .filter((m): m is string => Boolean(m))
      )
    ).sort();

    let filtered = eligible.filter((q) => {
      if (filter.subject && filter.subject !== "all" && q.subject !== filter.subject) return false;
      if (filter.topicId && filter.topicId !== "all" && q.topicId !== filter.topicId) return false;
      if (
        filter.classification &&
        filter.classification !== "all" &&
        q.classification !== filter.classification
      ) {
        return false;
      }
      if (filter.examYear && filter.examYear !== "all" && q.examYear !== Number(filter.examYear)) {
        return false;
      }
      if (
        filter.questionFormat &&
        filter.questionFormat !== "all" &&
        q.questionFormat !== filter.questionFormat
      ) {
        return false;
      }
      if (filter.difficulty && filter.difficulty !== "all" && q.difficulty !== filter.difficulty) {
        return false;
      }
      if (
        filter.misconceptionTag &&
        filter.misconceptionTag !== "all" &&
        q.misconceptionTag !== filter.misconceptionTag
      ) {
        return false;
      }
      if (filter.bookmarkedOnly && !progress.bookmarkedQuestionIds.includes(q.questionId)) {
        return false;
      }
      if (filter.previouslyIncorrectOnly && !progress.incorrectQuestionIds.includes(q.questionId)) {
        return false;
      }
      return true;
    });

    if (filter.randomize) {
      filtered = [...filtered].sort(() => Math.random() - 0.5);
    }

    const limit = typeof filter.limit === "number" && filter.limit > 0 ? Math.min(filter.limit, 50) : filtered.length;
    const questions = filtered.slice(0, limit);

    return {
      statusCode: 200,
      questions,
      totalMatched: filtered.length,
      availableExamYears,
      availableMisconceptionTags
    };
  }

  private evaluateSingleResponse(
    q: WaecQuestionRecord,
    rawAnswer: string | undefined,
    isSelfVerifiedTheory?: boolean
  ): WaecReviewedQuestionItem {
    const userAnswer = typeof rawAnswer === "string" ? rawAnswer.trim() : "";

    if (q.questionFormat === "objective_mcq") {
      const normalized = userAnswer.toUpperCase() as WaecOptionKey;
      const isCorrect = Boolean(q.correctOption && normalized === q.correctOption);
      return {
        questionId: q.questionId,
        subject: q.subject,
        topicId: q.topicId,
        topic: q.topic,
        subtopic: q.subtopic,
        questionFormat: q.questionFormat,
        classification: q.classification,
        source: q.source,
        examYear: q.examYear,
        paper: q.paper,
        attribution: q.attribution,
        stem: q.stem,
        mathExpression: q.mathExpression,
        diagramUrl: q.diagramUrl,
        diagramSvg: q.diagramSvg,
        diagramCaption: q.diagramCaption,
        options: q.options,
        userAnswer: userAnswer ? normalized : null,
        correctOption: q.correctOption,
        isCorrect,
        earnedMarks: isCorrect ? 1 : 0,
        maxMarks: 1,
        workedSolution: q.workedSolution,
        distractorFeedback: q.distractorFeedback,
        underlyingConcept: q.underlyingConcept,
        misconceptionTag: q.misconceptionTag
      };
    }

    // Structured Theory evaluation via explicit marking scheme keyword/step rubric
    const criteria = q.markingScheme || [];
    const maxMarks = q.maxMarks ?? Math.max(1, criteria.reduce((acc, c) => acc + c.marks, 0));
    const lowerAns = userAnswer.toLowerCase();
    let earnedMarks = 0;
    const matchedRubricCriteria: Array<{ step: number; criterion: string; awarded: number; max: number }> = [];

    if (userAnswer.length > 0 && criteria.length > 0) {
      for (const crit of criteria) {
        const keywords = crit.expectedKeywords || [];
        const hits = keywords.filter((kw) => lowerAns.includes(kw.toLowerCase())).length;
        let awarded = 0;
        if (hits >= Math.max(1, Math.ceil(keywords.length * 0.5))) {
          awarded = crit.marks;
        } else if (hits > 0) {
          awarded = Number((crit.marks * 0.5).toFixed(1));
        } else if (isSelfVerifiedTheory && userAnswer.length >= 20) {
          awarded = crit.marks;
        }
        earnedMarks += awarded;
        matchedRubricCriteria.push({
          step: crit.step,
          criterion: crit.criterion,
          awarded,
          max: crit.marks
        });
      }
      earnedMarks = Math.min(maxMarks, Number(earnedMarks.toFixed(1)));
    } else if (isSelfVerifiedTheory && userAnswer.length >= 15) {
      earnedMarks = maxMarks;
    }

    const isCorrect = maxMarks > 0 && earnedMarks >= maxMarks * 0.6;

    return {
      questionId: q.questionId,
      subject: q.subject,
      topicId: q.topicId,
      topic: q.topic,
      subtopic: q.subtopic,
      questionFormat: q.questionFormat,
      classification: q.classification,
      source: q.source,
      examYear: q.examYear,
      paper: q.paper,
      attribution: q.attribution,
      stem: q.stem,
      mathExpression: q.mathExpression,
      diagramUrl: q.diagramUrl,
      diagramSvg: q.diagramSvg,
      diagramCaption: q.diagramCaption,
      userAnswer: userAnswer || null,
      isCorrect,
      earnedMarks,
      maxMarks,
      workedSolution: q.workedSolution,
      modelAnswerText: q.modelAnswerText,
      markingScheme: q.markingScheme,
      matchedRubricCriteria,
      underlyingConcept: q.underlyingConcept,
      misconceptionTag: q.misconceptionTag
    };
  }

  private applyTopicAssessmentToProgress(
    progress: WaecLearnerProgress,
    reviewItems: WaecReviewedQuestionItem[],
    timeSpentSeconds: number,
    options: { isReassessment: boolean }
  ): void {
    const nowIso = new Date().toISOString();
    const byTopic = new Map<string, WaecReviewedQuestionItem[]>();

    for (const item of reviewItems) {
      const list = byTopic.get(item.topicId) || [];
      list.push(item);
      byTopic.set(item.topicId, list);

      progress.totalQuestionsAttempted += 1;
      if (item.isCorrect) {
        progress.totalQuestionsCorrect += 1;
        progress.incorrectQuestionIds = progress.incorrectQuestionIds.filter(
          (id) => id !== item.questionId
        );
      } else {
        if (!progress.incorrectQuestionIds.includes(item.questionId)) {
          progress.incorrectQuestionIds.push(item.questionId);
        }
        progress.repeatedMistakeCounts[item.questionId] =
          (progress.repeatedMistakeCounts[item.questionId] || 0) + 1;
        if (item.misconceptionTag) {
          progress.misconceptionCounts[item.misconceptionTag] =
            (progress.misconceptionCounts[item.misconceptionTag] || 0) + 1;
        }
      }
    }

    const totalItems = Math.max(1, reviewItems.length);
    progress.totalLearningTimeSeconds += Math.max(0, Math.round(timeSpentSeconds));

    for (const [topicId, items] of byTopic.entries()) {
      const existing = progress.topicMastery[topicId] || {
        topicId,
        subject: items[0].subject,
        topicTitle: items[0].topic,
        lessonViewed: false,
        lessonCompleted: false,
        attemptsCount: 0,
        questionsAnswered: 0,
        questionsCorrect: 0,
        latestAccuracyPct: 0,
        bestAccuracyPct: 0,
        repeatedMistakesCount: 0,
        remediationRequired: false,
        remediationCompleted: false,
        reassessmentRequired: false,
        reassessmentPassed: false,
        reassessmentAttempts: 0,
        masteryStatus: "not_started" as const,
        learningTimeSeconds: 0,
        lastAssessedAt: null,
        masteredAt: null
      };

      const earned = items.reduce((a, b) => a + b.earnedMarks, 0);
      const max = items.reduce((a, b) => a + b.maxMarks, 0);
      const topicAccuracyPct = max > 0 ? Math.round((earned / max) * 100) : 0;
      const correctCount = items.filter((i) => i.isCorrect).length;
      const wrongCount = items.length - correctCount;

      existing.attemptsCount += 1;
      existing.questionsAnswered += items.length;
      existing.questionsCorrect += correctCount;
      existing.latestAccuracyPct = topicAccuracyPct;
      existing.bestAccuracyPct = Math.max(existing.bestAccuracyPct, topicAccuracyPct);
      existing.repeatedMistakesCount += wrongCount;
      existing.learningTimeSeconds += Math.round((timeSpentSeconds * items.length) / totalItems);
      existing.lastAssessedAt = nowIso;

      const threshold = progress.masteryThresholdPct || DEFAULT_WAEC_MASTERY_THRESHOLD_PCT;

      if (options.isReassessment) {
        existing.reassessmentAttempts += 1;
        if (topicAccuracyPct >= threshold && existing.remediationCompleted) {
          existing.reassessmentPassed = true;
          existing.reassessmentRequired = false;
          existing.remediationRequired = false;
          existing.weaknessResolved = true;
          existing.masteryStatus = "mastered";
          existing.masteredAt = existing.masteredAt || nowIso;
          progress.reassessmentsPassedCount += 1;
        } else if (topicAccuracyPct < threshold) {
          existing.reassessmentPassed = false;
          existing.reassessmentRequired = true;
          existing.remediationRequired = true;
          existing.remediationCompleted = false;
          existing.weaknessResolved = false;
          existing.masteryStatus = "needs_remediation";
        } else {
          // Passed >=80% on reassessment request BEFORE completing remediation
          existing.masteryStatus = "needs_remediation";
          existing.weaknessResolved = false;
        }
      } else {
        if (topicAccuracyPct < threshold) {
          // Below threshold -> triggers mandatory remediation + fresh reassessment
          existing.remediationRequired = true;
          existing.remediationCompleted = false;
          existing.reassessmentRequired = true;
          existing.reassessmentPassed = false;
          existing.weaknessResolved = false;
          existing.masteryStatus = "needs_remediation";
        } else {
          // Scored >= threshold on regular practice/exam
          if (existing.remediationRequired) {
            if (!existing.remediationCompleted) {
              existing.masteryStatus = "needs_remediation";
              existing.weaknessResolved = false;
            } else if (!existing.reassessmentPassed) {
              existing.masteryStatus = "reassessment_pending";
              existing.weaknessResolved = false;
            } else {
              existing.masteryStatus = "mastered";
              existing.weaknessResolved = true;
              existing.masteredAt = existing.masteredAt || nowIso;
            }
          } else if (existing.questionsAnswered >= 2) {
            existing.masteryStatus = "mastered";
            existing.weaknessResolved = true;
            existing.masteredAt = existing.masteredAt || nowIso;
          } else {
            existing.masteryStatus = "learning";
          }
        }
      }

      existing.masteryBand = computeWaecMasteryBand(topicAccuracyPct);
      progress.topicMastery[topicId] = existing;
      progress.lastAccessedSubject = existing.subject;
      progress.lastAccessedTopicId = existing.topicId;
    }

    this.recomputeProgressSummaries(progress);
  }

  public recordLessonProgress(
    session: VerifiedAuthSession,
    body: { subject?: WaecSubjectId; topicId?: string; learningTimeSeconds?: number; completed?: boolean }
  ) {
    if (!body.topicId) {
      return { statusCode: 400, error: "topicId is required." };
    }
    const progress = this.getOrCreateProgress(session.email);
    const existing = progress.topicMastery[body.topicId];
    if (!existing) {
      return { statusCode: 404, error: `WAEC SS3 topic '${body.topicId}' was not found.` };
    }

    const seconds = Math.max(0, Math.min(3600, Number(body.learningTimeSeconds) || 0));
    existing.lessonViewed = true;
    if (body.completed !== false) {
      existing.lessonCompleted = true;
    }
    existing.learningTimeSeconds += seconds;
    progress.totalLearningTimeSeconds += seconds;
    progress.lastAccessedSubject = existing.subject;
    progress.lastAccessedTopicId = existing.topicId;

    // Non-negotiable rule: Opening/completing a lesson NEVER awards mastery.
    if (existing.masteryStatus === "not_started") {
      existing.masteryStatus = "learning";
    }

    progress.topicMastery[body.topicId] = existing;
    this.recomputeProgressSummaries(progress);
    this.persistState();

    return {
      statusCode: 200,
      topicMastery: existing,
      progress
    };
  }

  public completePractice(session: VerifiedAuthSession, payload: WaecPracticeCompletionPayload) {
    if (!payload || !Array.isArray(payload.responses) || payload.responses.length === 0) {
      return { statusCode: 400, error: "At least one question response is required." };
    }

    const progress = this.getOrCreateProgress(session.email);
    const reviewItems: WaecReviewedQuestionItem[] = [];

    for (const resp of payload.responses) {
      const q = this.questionBank.get(resp.questionId);
      if (!q || !this.isEligibleForLearner(q)) {
        return {
          statusCode: 400,
          error: `Question '${resp.questionId}' is unavailable or not cleared for learner access.`
        };
      }
      reviewItems.push(this.evaluateSingleResponse(q, resp.answer, resp.isSelfVerifiedTheory));
    }

    const earnedMarks = Number(reviewItems.reduce((a, b) => a + b.earnedMarks, 0).toFixed(1));
    const maxMarks = Number(reviewItems.reduce((a, b) => a + b.maxMarks, 0).toFixed(1));
    const scorePercentage = maxMarks > 0 ? Math.round((earnedMarks / maxMarks) * 100) : 0;
    const correctCount = reviewItems.filter((r) => r.isCorrect).length;
    const incorrectQuestionIds = reviewItems.filter((r) => !r.isCorrect).map((r) => r.questionId);
    const threshold = progress.masteryThresholdPct || DEFAULT_WAEC_MASTERY_THRESHOLD_PCT;

    const topicMap = new Map<string, { topic: string; earned: number; max: number }>();
    for (const r of reviewItems) {
      const entry = topicMap.get(r.topicId) || { topic: r.topic, earned: 0, max: 0 };
      entry.earned += r.earnedMarks;
      entry.max += r.maxMarks;
      topicMap.set(r.topicId, entry);
    }
    const weakTopics = Array.from(topicMap.entries())
      .map(([topicId, t]) => ({
        topicId,
        topic: t.topic,
        accuracyPct: t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0
      }))
      .filter((t) => t.accuracyPct < threshold);

    this.applyTopicAssessmentToProgress(progress, reviewItems, payload.timeSpentSeconds || 0, {
      isReassessment: Boolean(payload.isReassessment)
    });

    const attemptId = `waec-prac-${crypto.randomUUID().slice(0, 8)}`;
    progress.practiceHistory.unshift({
      attemptId,
      subject: payload.subject || reviewItems[0].subject,
      topicId: payload.topicId,
      scorePercentage,
      totalQuestions: reviewItems.length,
      isReassessment: Boolean(payload.isReassessment),
      completedAt: new Date().toISOString()
    });
    if (progress.practiceHistory.length > 40) {
      progress.practiceHistory = progress.practiceHistory.slice(0, 40);
    }
    this.recomputeProgressSummaries(progress);
    this.persistState();

    const result: WaecPracticeResult = {
      attemptId,
      subject: payload.subject || reviewItems[0].subject,
      topicId: payload.topicId,
      scorePercentage,
      earnedMarks,
      maxMarks,
      correctCount,
      totalQuestions: reviewItems.length,
      masteryThresholdPct: threshold,
      passedThreshold: scorePercentage >= threshold,
      remediationRecommended: scorePercentage < threshold || incorrectQuestionIds.length > 0,
      incorrectQuestionIds,
      weakTopics,
      reviewItems,
      updatedProgress: progress
    };

    return {
      statusCode: 200,
      result
    };
  }

  public startExamSession(
    session: VerifiedAuthSession,
    body: {
      subject?: WaecSubjectId;
      paperId?: string;
      topicIds?: string[];
      questionFormat?: WaecQuestionFormat | "mixed";
      durationMinutes?: number;
      questionCount?: number;
    }
  ) {
    const subjects = this.buildEffectiveSubjects();
    const subjectDef = subjects.find((s) => s.id === body.subject) || subjects[0];
    if (!subjectDef) {
      return { statusCode: 400, error: "Valid WAEC subject is required." };
    }

    const preset =
      subjectDef.paperPresets.find((p) => p.paperId === body.paperId) ||
      subjectDef.paperPresets[0];

    const format = body.questionFormat || preset?.questionFormat || "mixed";
    const eligible = Array.from(this.questionBank.values()).filter((q) => {
      if (!this.isEligibleForLearner(q)) return false;
      if (q.subject !== subjectDef.id) return false;
      if (Array.isArray(body.topicIds) && body.topicIds.length > 0 && !body.topicIds.includes(q.topicId)) {
        return false;
      }
      if (format !== "mixed" && q.questionFormat !== format) return false;
      return true;
    });

    if (eligible.length === 0) {
      return {
        statusCode: 400,
        error: `No verified active questions match ${subjectDef.name} (${format}).`
      };
    }

    const desiredCount = Math.max(
      1,
      Math.min(eligible.length, Number(body.questionCount) || preset?.defaultQuestionCount || 8)
    );
    const shuffled = [...eligible].sort(() => Math.random() - 0.5).slice(0, desiredCount);

    const durationMinutes = Math.max(
      1,
      Math.min(180, Number(body.durationMinutes) || preset?.defaultDurationMinutes || 25)
    );
    const durationSeconds = durationMinutes * 60;
    const now = Date.now();
    const startedAt = new Date(now).toISOString();
    const deadlineAt = new Date(now + durationSeconds * 1000).toISOString();
    const sessionId = `waec-exam-${crypto.randomUUID().slice(0, 10)}`;

    const storedSession: StoredWaecExamSession = {
      sessionId,
      accountEmail: normalizeEmail(session.email),
      subject: subjectDef.id,
      subjectName: subjectDef.name,
      paperId: preset?.paperId || `${subjectDef.id}-custom`,
      paperLabel: preset?.label || `${subjectDef.name} Timed Mock`,
      topicIds: Array.from(new Set(shuffled.map((q) => q.topicId))),
      questions: shuffled.map((q) => this.sanitizeQuestionForExam(q)),
      orderedQuestionIds: shuffled.map((q) => q.questionId),
      answers: {},
      flaggedQuestionIds: [],
      startedAt,
      deadlineAt,
      durationSeconds,
      status: "in_progress"
    };

    this.examSessions.set(sessionId, storedSession);
    this.persistState();

    const { orderedQuestionIds: _omit, ...clientSession } = storedSession;
    return {
      statusCode: 201,
      session: clientSession
    };
  }

  public getActiveExamSessionForLearner(session: VerifiedAuthSession) {
    const email = normalizeEmail(session.email);
    const active = Array.from(this.examSessions.values()).find(
      (s) => s.accountEmail === email && s.status === "in_progress"
    );
    if (!active) {
      return { statusCode: 200, session: null };
    }
    return this.getExamSessionStatus(session, active.sessionId);
  }

  public getExamSessionStatus(session: VerifiedAuthSession, sessionId: string) {
    const stored = this.examSessions.get(sessionId);
    if (!stored) {
      return { statusCode: 404, error: "WAEC examination session not found." };
    }
    if (stored.accountEmail !== normalizeEmail(session.email) && !isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Cross-account examination access denied." };
    }

    const nowMs = Date.now();
    const deadlineMs = Date.parse(stored.deadlineAt);
    if (stored.status === "in_progress" && Number.isFinite(deadlineMs) && nowMs > deadlineMs) {
      const autoRes = this.finalizeExamSession(
        stored,
        stored.submissionIdempotencyKey || `auto-expired-${stored.sessionId}`,
        true
      );
      const { orderedQuestionIds: _omit, ...clientSession } = stored;
      return {
        statusCode: 200,
        session: clientSession,
        autoSubmittedResult: autoRes
      };
    }

    const { orderedQuestionIds: _omit, ...clientSession } = stored;
    return {
      statusCode: 200,
      session: clientSession,
      autoSubmittedResult: stored.resultId ? this.examResults.get(stored.resultId) || null : null
    };
  }

  public autosaveExamSession(
    session: VerifiedAuthSession,
    sessionId: string,
    body: { answers?: Record<string, string>; flaggedQuestionIds?: string[] }
  ) {
    const stored = this.examSessions.get(sessionId);
    if (!stored) {
      return { statusCode: 404, error: "WAEC examination session not found." };
    }
    if (stored.accountEmail !== normalizeEmail(session.email)) {
      return { statusCode: 403, error: "Forbidden: Cross-account exam modification denied." };
    }
    if (stored.status !== "in_progress") {
      return {
        statusCode: 409,
        error: "Examination session already submitted.",
        resultId: stored.resultId
      };
    }

    if (Date.now() > Date.parse(stored.deadlineAt)) {
      const autoRes = this.finalizeExamSession(stored, `auto-expired-${stored.sessionId}`, true);
      return {
        statusCode: 409,
        error: "Examination time expired and has been automatically submitted.",
        autoSubmittedResult: autoRes
      };
    }

    if (body.answers && typeof body.answers === "object") {
      for (const [qid, val] of Object.entries(body.answers)) {
        if (stored.orderedQuestionIds.includes(qid) && typeof val === "string") {
          stored.answers[qid] = val;
        }
      }
    }
    if (Array.isArray(body.flaggedQuestionIds)) {
      stored.flaggedQuestionIds = body.flaggedQuestionIds.filter((id) =>
        stored.orderedQuestionIds.includes(id)
      );
    }

    this.persistState();
    return {
      statusCode: 200,
      savedAt: new Date().toISOString(),
      answeredCount: Object.values(stored.answers).filter((v) => v && v.trim().length > 0).length
    };
  }

  public submitExamSession(
    session: VerifiedAuthSession,
    sessionId: string,
    body: {
      answers?: Record<string, string>;
      flaggedQuestionIds?: string[];
      idempotencyKey?: string;
    }
  ) {
    const stored = this.examSessions.get(sessionId);
    if (!stored) {
      return { statusCode: 404, error: "WAEC examination session not found." };
    }
    if (stored.accountEmail !== normalizeEmail(session.email)) {
      return { statusCode: 403, error: "Forbidden: Cross-account exam submission denied." };
    }

    if (stored.status !== "in_progress" && stored.resultId) {
      const existingResult = this.examResults.get(stored.resultId);
      if (existingResult) {
        return { statusCode: 200, idempotentReplay: true, result: existingResult };
      }
    }

    if (body.answers && typeof body.answers === "object") {
      for (const [qid, val] of Object.entries(body.answers)) {
        if (stored.orderedQuestionIds.includes(qid) && typeof val === "string") {
          stored.answers[qid] = val;
        }
      }
    }
    if (Array.isArray(body.flaggedQuestionIds)) {
      stored.flaggedQuestionIds = body.flaggedQuestionIds.filter((id) =>
        stored.orderedQuestionIds.includes(id)
      );
    }

    const expired = Date.now() > Date.parse(stored.deadlineAt);
    const result = this.finalizeExamSession(
      stored,
      body.idempotencyKey || `submit-${sessionId}`,
      expired
    );
    return { statusCode: 200, idempotentReplay: false, result };
  }

  private finalizeExamSession(
    stored: StoredWaecExamSession,
    idempotencyKey: string,
    expired: boolean
  ): WaecExamResult {
    if (stored.resultId && this.examResults.has(stored.resultId)) {
      return this.examResults.get(stored.resultId)!;
    }

    const progress = this.getOrCreateProgress(stored.accountEmail);
    const reviewItems: WaecReviewedQuestionItem[] = [];

    for (const qid of stored.orderedQuestionIds) {
      const q = this.questionBank.get(qid);
      if (!q) continue;
      reviewItems.push(this.evaluateSingleResponse(q, stored.answers[qid], false));
    }

    const earnedMarks = Number(reviewItems.reduce((a, b) => a + b.earnedMarks, 0).toFixed(1));
    const maxMarks = Number(reviewItems.reduce((a, b) => a + b.maxMarks, 0).toFixed(1));
    const scorePercentage = maxMarks > 0 ? Math.round((earnedMarks / maxMarks) * 100) : 0;
    const correctCount = reviewItems.filter((r) => r.isCorrect).length;

    const topicAccumulator = new Map<
      string,
      { topic: string; total: number; correct: number; earned: number; max: number }
    >();
    for (const item of reviewItems) {
      const cur = topicAccumulator.get(item.topicId) || {
        topic: item.topic,
        total: 0,
        correct: 0,
        earned: 0,
        max: 0
      };
      cur.total += 1;
      if (item.isCorrect) cur.correct += 1;
      cur.earned += item.earnedMarks;
      cur.max += item.maxMarks;
      topicAccumulator.set(item.topicId, cur);
    }

    const topicBreakdown: WaecTopicScoreBreakdown[] = Array.from(topicAccumulator.entries()).map(
      ([topicId, t]) => ({
        topicId,
        topic: t.topic,
        totalQuestions: t.total,
        correctCount: t.correct,
        earnedMarks: Number(t.earned.toFixed(1)),
        maxMarks: Number(t.max.toFixed(1)),
        accuracyPct: t.max > 0 ? Math.round((t.earned / t.max) * 100) : 0
      })
    );

    const threshold = progress.masteryThresholdPct || DEFAULT_WAEC_MASTERY_THRESHOLD_PCT;
    const weakTopicIds = topicBreakdown
      .filter((t) => t.accuracyPct < threshold)
      .map((t) => t.topicId);
    const incorrectQuestionIds = reviewItems.filter((r) => !r.isCorrect).map((r) => r.questionId);

    const nowMs = Date.now();
    const startMs = Date.parse(stored.startedAt);
    const rawElapsedSec = Math.max(1, Math.round((nowMs - startMs) / 1000));
    const timeSpentSeconds = Math.min(stored.durationSeconds, rawElapsedSec);
    const submittedAt = new Date().toISOString();
    const resultId = `waec-res-${crypto.randomUUID().slice(0, 10)}`;

    stored.status = expired ? "expired_auto_submitted" : "submitted";
    stored.submittedAt = submittedAt;
    stored.submissionIdempotencyKey = idempotencyKey;
    stored.resultId = resultId;

    this.applyTopicAssessmentToProgress(progress, reviewItems, timeSpentSeconds, {
      isReassessment: false
    });

    const examResult: WaecExamResult = {
      resultId,
      sessionId: stored.sessionId,
      accountEmail: stored.accountEmail,
      subject: stored.subject,
      subjectName: stored.subjectName,
      paperLabel: stored.paperLabel,
      scorePercentage,
      earnedMarks,
      maxMarks,
      correctCount,
      totalQuestions: reviewItems.length,
      passedBenchmark: scorePercentage >= threshold,
      masteryThresholdPct: threshold,
      timeSpentSeconds,
      topicBreakdown,
      weakTopicIds,
      incorrectQuestionIds,
      remediationTriggered: weakTopicIds.length > 0 || incorrectQuestionIds.length > 0,
      submittedAt,
      submissionIdempotencyKey: idempotencyKey,
      reviewItems
    };

    progress.examHistory.unshift({
      resultId,
      subject: stored.subject,
      subjectName: stored.subjectName,
      paperLabel: stored.paperLabel,
      scorePercentage,
      passedBenchmark: examResult.passedBenchmark,
      submittedAt,
      timeSpentSeconds
    });
    if (progress.examHistory.length > 30) {
      progress.examHistory = progress.examHistory.slice(0, 30);
    }

    this.examResults.set(resultId, examResult);
    this.recomputeProgressSummaries(progress);
    this.persistState();
    return examResult;
  }

  public getExamResult(session: VerifiedAuthSession, resultId: string) {
    const res = this.examResults.get(resultId);
    if (!res) {
      return { statusCode: 404, error: "WAEC examination result not found." };
    }
    if (res.accountEmail !== normalizeEmail(session.email) && !isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Cross-account exam result access denied." };
    }
    return { statusCode: 200, result: res };
  }

  /**
   * Prepares grounded question & syllabus context for Gemini remediation
   * plus a deterministic pedagogical fallback package if Gemini is offline.
   */
  public buildRemediationBlueprint(
    session: VerifiedAuthSession,
    body: {
      subject?: WaecSubjectId;
      topicId?: string;
      missedQuestions?: Array<{ questionId: string; chosenAnswer?: string | null }>;
    }
  ): {
    statusCode: number;
    error?: string;
    subject: WaecSubjectId;
    resolvedQuestions: Array<{ record: WaecQuestionRecord; chosenAnswer: string | null }>;
    textbookReferenceContext?: string;
    fallbackPackage?: WaecRemediationPackage;
  } {
    const progress = this.getOrCreateProgress(session.email);
    const missedList = Array.isArray(body.missedQuestions) ? body.missedQuestions : [];
    const resolvedQuestions: Array<{ record: WaecQuestionRecord; chosenAnswer: string | null }> = [];

    for (const item of missedList) {
      const q = this.questionBank.get(item.questionId);
      if (q && this.isEligibleForLearner(q)) {
        resolvedQuestions.push({ record: q, chosenAnswer: item.chosenAnswer ?? null });
      }
    }

    // Fall back to learner's recorded incorrect questions if none explicitly passed
    if (resolvedQuestions.length === 0) {
      const candidates = Array.from(this.questionBank.values()).filter((q) => {
        if (!this.isEligibleForLearner(q)) return false;
        if (body.subject && q.subject !== body.subject) return false;
        if (body.topicId && q.topicId !== body.topicId) return false;
        return progress.incorrectQuestionIds.includes(q.questionId);
      });
      for (const q of candidates.slice(0, 4)) {
        resolvedQuestions.push({ record: q, chosenAnswer: null });
      }
    }

    // If still empty (e.g., learner clicked Remediate on a weak topic directly), grab representative topic items
    if (resolvedQuestions.length === 0 && (body.topicId || body.subject)) {
      const candidates = Array.from(this.questionBank.values()).filter((q) => {
        if (!this.isEligibleForLearner(q)) return false;
        if (body.topicId && q.topicId !== body.topicId) return false;
        if (body.subject && q.subject !== body.subject) return false;
        return true;
      });
      for (const q of candidates.slice(0, 2)) {
        resolvedQuestions.push({ record: q, chosenAnswer: null });
      }
    }

    if (resolvedQuestions.length === 0) {
      return {
        statusCode: 400,
        error: "No eligible WAEC questions or missed responses supplied for remediation.",
        subject: body.subject || "mathematics",
        resolvedQuestions: []
      };
    }

    const subject = body.subject || resolvedQuestions[0].record.subject;
    const topicIds = Array.from(new Set(resolvedQuestions.map((r) => r.record.topicId)));
    const recommendedUnitIds = Array.from(
      new Set(
        resolvedQuestions
          .map((r) => r.record.linkedUnitId)
          .filter((u): u is string => Boolean(u))
      )
    );
    const recommendedFlashcardIds = WAEC_FLASHCARDS.filter((fc) =>
      topicIds.includes(fc.topicId)
    ).map((fc) => fc.cardId);

    const fallbackItems = resolvedQuestions.map(({ record, chosenAnswer }) => {
      const chosenUpper = (chosenAnswer || "").trim().toUpperCase() as WaecOptionKey;
      const whyWrong =
        record.questionFormat === "objective_mcq" &&
        record.distractorFeedback &&
        chosenUpper &&
        record.distractorFeedback[chosenUpper]
          ? record.distractorFeedback[chosenUpper]
          : `Focus carefully on the core rule (${record.underlyingConcept}) and check units, signs, or constraints before committing to an answer.`;

      const subjDef = this.buildEffectiveSubjects().find((s) => s.id === record.subject);
      const topicDef = subjDef?.topics.find((t) => t.topicId === record.topicId);
      const section = topicDef?.lessonSections?.[0];
      const publishedTextbook = textbookMigrationEngine.getPublishedChapterByTopicId(record.topicId);

      let simplerLesson = section
        ? `${section.keyRule} ${section.explanation}${section.commonTrap ? ` Watch out for this common trap: ${section.commonTrap}` : ""}`
        : `${record.underlyingConcept}: ${record.workedSolution.join(" ")}`;

      if (publishedTextbook) {
        const { entry, chapter } = publishedTextbook;
        const firstDef = chapter.definitions[0]
          ? ` Key definition — ${chapter.definitions[0].term}: ${chapter.definitions[0].definition}.`
          : "";
        const firstEx = chapter.workedExamples[0]
          ? ` Worked example (${chapter.workedExamples[0].title}): ${chapter.workedExamples[0].problemStatement} -> Answer: ${chapter.workedExamples[0].finalAnswer}.`
          : "";
        simplerLesson = `[Original Textbook Reference: ${entry.textbookTitle}, Chapter ${chapter.chapterNumber} ("${chapter.chapterTitle}") by ${entry.authorByline} · ${entry.imprint}] ${chapter.introduction}${firstDef} ${simplerLesson}${firstEx}`;
      }

      return {
        questionId: record.questionId,
        topicId: record.topicId,
        topic: record.topic,
        underlyingConcept: record.underlyingConcept,
        misconceptionTag: record.misconceptionTag || "conceptual_gap",
        chosenAnswer,
        whyChosenOptionWasWrong: whyWrong,
        correctReasoningSteps: record.workedSolution,
        simplerExplanatoryLesson: simplerLesson
      };
    });

    const textbookContextSnippets = topicIds
      .map((tid) => textbookMigrationEngine.getPublishedChapterByTopicId(tid))
      .filter((x): x is { entry: TextbookMigrationRegisterEntry; chapter: MigratedChapterUnitRecord } => Boolean(x))
      .map(({ entry, chapter }) => ({
        textbookTitle: entry.textbookTitle,
        authorByline: entry.authorByline,
        imprint: entry.imprint,
        chapterNumber: chapter.chapterNumber,
        chapterTitle: chapter.chapterTitle,
        introduction: chapter.introduction,
        definitions: chapter.definitions.slice(0, 4),
        lessonSections: chapter.lessonSections.slice(0, 3),
        workedExamples: chapter.workedExamples.slice(0, 2)
      }));

    const textbookReferenceContext =
      textbookContextSnippets.length > 0
        ? JSON.stringify(textbookContextSnippets, null, 2)
        : undefined;

    const remediationExercises = resolvedQuestions.slice(0, 2).map(({ record }, idx) => {
      const subjDef = this.buildEffectiveSubjects().find((s) => s.id === record.subject);
      const topicDef = subjDef?.topics.find((t) => t.topicId === record.topicId);
      const commonTrap = topicDef?.lessonSections?.[0]?.commonTrap;
      return {
        exerciseId: `ai-rem-${record.topicId}-${idx + 1}`,
        topicId: record.topicId,
        topic: record.topic,
        stem: `[Concept-Repair Drill #${idx + 1} · ${record.topic}] While solving an unseen ${record.subject.replace(/_/g, " ")} problem on "${record.underlyingConcept}", which reasoning step prevents the common trap (${commonTrap || record.misconceptionTag || "sign/definition error"})?`,
        options: {
          A: record.workedSolution[0] || `Apply ${record.underlyingConcept} rigorously step by step.`,
          B: "Ignore boundary conditions, signs, or balanced ratios and substitute raw values directly.",
          C: "Reverse the order of operations or swap independent and dependent variables.",
          D: "Assume all quantities remain constant regardless of stated conditions."
        },
        correctOption: "A" as WaecOptionKey,
        explanation: `${record.underlyingConcept}: ${record.workedSolution.join(" ")}`,
        isAiGenerated: true as const,
        provenanceLabel: "AI-Generated Remediation Practice (Unverified Simulation)" as const,
        examYear: null
      };
    });

    const fallbackPackage: WaecRemediationPackage = {
      remediationId: `waec-rem-${crypto.randomUUID().slice(0, 8)}`,
      subject,
      generatedAt: new Date().toISOString(),
      generationMode: "pedagogical-fallback",
      provenanceDisclosure:
        "Explanations cite verified MOOS Academy curriculum/textbook material; remediation drill exercises are distinct supplementary concept-repair checks and NEVER repeat missed question stems or claim to be historical WAEC past questions.",
      summaryDiagnosis: `Targeted concept repair across ${topicIds.length} topic(s) focusing on ${fallbackItems
        .map((i) => i.underlyingConcept)
        .slice(0, 2)
        .join(" and ")}.`,
      items: fallbackItems,
      recommendedUnitIds,
      recommendedFlashcardIds,
      remediationExercises
    };

    return {
      statusCode: 200,
      subject,
      resolvedQuestions,
      textbookReferenceContext,
      fallbackPackage
    };
  }

  public completeRemediation(
    session: VerifiedAuthSession,
    body: { subject?: WaecSubjectId; topicIds?: string[]; learningTimeSeconds?: number }
  ) {
    const topicIds = Array.isArray(body.topicIds) ? body.topicIds : [];
    if (topicIds.length === 0) {
      return { statusCode: 400, error: "At least one topicId is required to complete remediation." };
    }
    const progress = this.getOrCreateProgress(session.email);
    const seconds = Math.max(0, Math.min(3600, Number(body.learningTimeSeconds) || 0));
    progress.totalLearningTimeSeconds += seconds;

    let updatedCount = 0;
    for (const topicId of topicIds) {
      const rec = progress.topicMastery[topicId];
      if (!rec) continue;
      rec.remediationCompleted = true;
      rec.reassessmentRequired = true;
      rec.learningTimeSeconds += Math.round(seconds / topicIds.length);
      if (rec.masteryStatus === "needs_remediation" || rec.masteryStatus === "not_started" || rec.masteryStatus === "learning") {
        rec.masteryStatus = "reassessment_pending";
      }
      progress.topicMastery[topicId] = rec;
      updatedCount += 1;
    }

    if (updatedCount > 0) {
      progress.remediationsCompletedCount += 1;
    }

    this.recomputeProgressSummaries(progress);
    this.persistState();

    return {
      statusCode: 200,
      remediationsCompletedCount: progress.remediationsCompletedCount,
      progress
    };
  }

  public getProgress(session: VerifiedAuthSession, requestedEmail?: string) {
    const target = normalizeEmail(requestedEmail || session.email);
    if (target !== normalizeEmail(session.email) && !isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Cross-account learner analytics access denied." };
    }
    const progress = this.getOrCreateProgress(target);
    this.recomputeProgressSummaries(progress);
    return { statusCode: 200, progress };
  }

  public updateMasteryThreshold(session: VerifiedAuthSession, thresholdPct: number) {
    if (!Number.isFinite(thresholdPct) || thresholdPct < 50 || thresholdPct > 100) {
      return { statusCode: 400, error: "Mastery threshold must be between 50% and 100%." };
    }
    const progress = this.getOrCreateProgress(session.email);
    progress.masteryThresholdPct = Math.round(thresholdPct);
    this.recomputeProgressSummaries(progress);
    this.persistState();
    return { statusCode: 200, masteryThresholdPct: progress.masteryThresholdPct, progress };
  }

  public toggleBookmark(session: VerifiedAuthSession, questionId: string) {
    if (!questionId) {
      return { statusCode: 400, error: "questionId is required." };
    }
    const progress = this.getOrCreateProgress(session.email);
    const exists = progress.bookmarkedQuestionIds.includes(questionId);
    if (exists) {
      progress.bookmarkedQuestionIds = progress.bookmarkedQuestionIds.filter((id) => id !== questionId);
    } else {
      progress.bookmarkedQuestionIds.push(questionId);
    }
    progress.updatedAt = new Date().toISOString();
    this.persistState();
    return {
      statusCode: 200,
      bookmarked: !exists,
      bookmarkedQuestionIds: progress.bookmarkedQuestionIds
    };
  }

  public getFlashcardsWithSchedule(session: VerifiedAuthSession, subject?: WaecSubjectId | "all") {
    const progress = this.getOrCreateProgress(session.email);
    const nowIso = new Date().toISOString();
    const items: Array<WaecFlashcardItem & { schedule: WaecFlashcardSchedule | null; isDue: boolean }> = [];

    for (const card of WAEC_FLASHCARDS) {
      if (subject && subject !== "all" && card.subject !== subject) continue;
      const schedule = progress.flashcardSchedules[card.cardId] || null;
      const isDue = !schedule || schedule.nextReviewAt <= nowIso;
      items.push({ ...card, schedule, isDue });
    }

    return {
      statusCode: 200,
      flashcards: items,
      dueCount: items.filter((i) => i.isDue).length,
      bookmarkedQuestions: Array.from(this.questionBank.values()).filter(
        (q) => this.isEligibleForLearner(q) && progress.bookmarkedQuestionIds.includes(q.questionId)
      ),
      incorrectQuestions: Array.from(this.questionBank.values()).filter(
        (q) => this.isEligibleForLearner(q) && progress.incorrectQuestionIds.includes(q.questionId)
      ),
      recommendedRevisionTopicIds: progress.recommendedRevisionTopicIds
    };
  }

  public reviewFlashcard(
    session: VerifiedAuthSession,
    body: { cardId?: string; confidence?: "again" | "hard" | "good" | "easy" }
  ) {
    const card = WAEC_FLASHCARDS.find((c) => c.cardId === body.cardId);
    if (!card) {
      return { statusCode: 404, error: "Flashcard not found." };
    }
    const confidence = body.confidence || "good";
    if (!["again", "hard", "good", "easy"].includes(confidence)) {
      return { statusCode: 400, error: "confidence must be again, hard, good, or easy." };
    }

    const progress = this.getOrCreateProgress(session.email);
    const prev = progress.flashcardSchedules[card.cardId];
    let repetitions = prev ? prev.repetitions : 0;
    let easeFactor = prev ? prev.easeFactor : 2.5;
    let intervalDays = prev ? prev.intervalDays : 1;

    if (confidence === "again") {
      repetitions = 0;
      intervalDays = 1;
      easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
    } else if (confidence === "hard") {
      repetitions += 1;
      intervalDays = Math.max(1, Math.round(intervalDays * 1.2));
      easeFactor = Math.max(1.3, Number((easeFactor - 0.1).toFixed(2)));
    } else if (confidence === "good") {
      repetitions += 1;
      intervalDays = repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(intervalDays * easeFactor);
    } else {
      repetitions += 1;
      easeFactor = Math.min(3.0, Number((easeFactor + 0.15).toFixed(2)));
      intervalDays =
        repetitions === 1 ? 4 : Math.max(2, Math.round(intervalDays * easeFactor * 1.3));
    }

    const now = Date.now();
    const schedule: WaecFlashcardSchedule = {
      cardId: card.cardId,
      intervalDays,
      easeFactor,
      repetitions,
      lastReviewedAt: new Date(now).toISOString(),
      nextReviewAt: new Date(now + intervalDays * 24 * 60 * 60 * 1000).toISOString(),
      lastConfidence: confidence
    };

    progress.flashcardSchedules[card.cardId] = schedule;
    progress.updatedAt = new Date().toISOString();
    this.persistState();

    return { statusCode: 200, schedule };
  }

  public submitQuestionReport(
    session: VerifiedAuthSession,
    body: { questionId?: string; issueType?: WaecReportIssueType; description?: string }
  ) {
    if (!body.questionId || !body.description || body.description.trim().length < 5) {
      return { statusCode: 400, error: "questionId and a clear description (min 5 chars) are required." };
    }
    const q = this.questionBank.get(body.questionId);
    if (!q) {
      return { statusCode: 404, error: "Question not found." };
    }

    const report: WaecQuestionReport = {
      reportId: `waec-rep-${crypto.randomUUID().slice(0, 8)}`,
      questionId: q.questionId,
      subject: q.subject,
      topicId: q.topicId,
      reporterEmail: normalizeEmail(session.email),
      issueType: body.issueType || "ambiguous_wording",
      description: body.description.trim(),
      status: "open",
      createdAt: new Date().toISOString()
    };

    this.questionReports.set(report.reportId, report);
    this.persistState();
    return { statusCode: 201, report };
  }

  public listQuestionReports(session: VerifiedAuthSession, status?: string) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const reports = Array.from(this.questionReports.values()).filter((r) =>
      status && status !== "all" ? r.status === status : true
    );
    return { statusCode: 200, reports };
  }

  public resolveQuestionReport(
    session: VerifiedAuthSession,
    reportId: string,
    body: { status?: "resolved" | "dismissed"; resolutionNote?: string }
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const rep = this.questionReports.get(reportId);
    if (!rep) {
      return { statusCode: 404, error: "Report not found." };
    }
    rep.status = body.status || "resolved";
    rep.resolutionNote = body.resolutionNote?.trim() || "Reviewed by academic team.";
    rep.resolvedAt = new Date().toISOString();
    rep.resolvedBy = normalizeEmail(session.email);
    this.questionReports.set(reportId, rep);
    this.persistState();
    return { statusCode: 200, report: rep };
  }

  // =========================================================================
  // TEACHER STUDIO QUESTION BANK AUTHORING, RIGHTS VERIFICATION & QA GATE
  // =========================================================================

  public listBankForStaff(
    session: VerifiedAuthSession,
    filters: {
      subject?: string;
      reviewStatus?: string;
      classification?: string;
      permissionStatus?: string;
      search?: string;
    } = {}
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const searchLower = (filters.search || "").trim().toLowerCase();
    const items = Array.from(this.questionBank.values()).filter((q) => {
      if (filters.subject && filters.subject !== "all" && q.subject !== filters.subject) return false;
      if (
        filters.reviewStatus &&
        filters.reviewStatus !== "all" &&
        q.reviewStatus !== filters.reviewStatus
      ) {
        return false;
      }
      if (
        filters.classification &&
        filters.classification !== "all" &&
        q.classification !== filters.classification
      ) {
        return false;
      }
      if (
        filters.permissionStatus &&
        filters.permissionStatus !== "all" &&
        q.permissionStatus !== filters.permissionStatus
      ) {
        return false;
      }
      if (searchLower) {
        const hay = `${q.stem} ${q.topic} ${q.source} ${q.questionId}`.toLowerCase();
        if (!hay.includes(searchLower)) return false;
      }
      return true;
    });

    return {
      statusCode: 200,
      questions: items,
      total: items.length
    };
  }

  public checkStemDuplicates(subject: string, stem: string, excludeQuestionId?: string) {
    const matches: Array<{ questionId: string; stem: string; similarity: number }> = [];
    for (const q of this.questionBank.values()) {
      if (excludeQuestionId && q.questionId === excludeQuestionId) continue;
      if (subject && q.subject !== subject) continue;
      const sim = computeStemSimilarity(stem, q.stem);
      if (sim >= 0.72) {
        matches.push({
          questionId: q.questionId,
          stem: q.stem,
          similarity: Number(sim.toFixed(2))
        });
      }
    }
    return matches.sort((a, b) => b.similarity - a.similarity);
  }

  private validateClassificationMetadata(payload: {
    classification: WaecQuestionClassification;
    examYear: number | null;
    paper: string | null;
  }): string | null {
    if (
      (payload.classification === "independent_waec_style" ||
        payload.classification === "textbook_exercise" ||
        payload.classification === "supplementary_moos_practice") &&
      payload.examYear !== null
    ) {
      return `${payload.classification} questions MUST have examYear = null (never attach fabricated historical WAEC years).`;
    }
    if (payload.classification === "licensed_waec_past") {
      const maxYear = new Date().getFullYear() + 1;
      if (
        typeof payload.examYear !== "number" ||
        !Number.isInteger(payload.examYear) ||
        payload.examYear < 1960 ||
        payload.examYear > maxYear
      ) {
        return "Licensed WAEC past questions require a verified integer examYear (1960–present).";
      }
      if (!payload.paper || !payload.paper.trim()) {
        return "Licensed WAEC past questions require a valid paper designation.";
      }
    }
    return null;
  }

  public createBankQuestion(session: VerifiedAuthSession, body: Partial<WaecQuestionRecord>) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    if (!body.subject || !body.topicId || !body.stem || body.stem.trim().length < 10) {
      return { statusCode: 400, error: "subject, topicId, and a stem (min 10 chars) are required." };
    }

    const questionFormat: WaecQuestionFormat = body.questionFormat || "objective_mcq";
    const classification: WaecQuestionClassification =
      body.classification || "independent_waec_style";
    const examYear =
      classification === "independent_waec_style" ||
      classification === "textbook_exercise" ||
      classification === "supplementary_moos_practice"
        ? null
        : typeof body.examYear === "number"
        ? body.examYear
        : null;
    const paper = body.paper ?? (questionFormat === "objective_mcq" ? "Paper 1 (Objective)" : "Paper 2 (Theory)");

    const metaError = this.validateClassificationMetadata({ classification, examYear, paper });
    if (metaError) {
      return { statusCode: 400, error: metaError };
    }

    if (questionFormat === "objective_mcq") {
      if (!body.options || !body.options.A || !body.options.B || !body.options.C || !body.options.D) {
        return { statusCode: 400, error: "Objective MCQ questions require options A, B, C, and D." };
      }
      if (!body.correctOption || !["A", "B", "C", "D"].includes(body.correctOption)) {
        return { statusCode: 400, error: "Objective MCQ questions require correctOption (A–D)." };
      }
    }

    const permissionStatus = body.permissionStatus || "verified";
    const requestedApproved = body.reviewStatus === "approved" || body.active === true;
    if (requestedApproved && permissionStatus !== "verified") {
      return {
        statusCode: 400,
        error: "Cannot publish or approve a question until permissionStatus is 'verified'."
      };
    }

    const duplicates = this.checkStemDuplicates(body.subject, body.stem);
    if (duplicates.length > 0) {
      return {
        statusCode: 409,
        error: "Potential duplicate question detected in WAEC bank.",
        duplicates
      };
    }

    const nowIso = new Date().toISOString();
    const questionId = `waec-${body.subject.slice(0, 3)}-${crypto.randomUUID().slice(0, 8)}`;

    const record: WaecQuestionRecord = {
      questionId,
      subject: body.subject,
      topicId: body.topicId,
      topic: body.topic || body.topicId,
      subtopic: body.subtopic || body.topic || "General",
      questionFormat,
      classification,
      source: body.source?.trim() || "MOOS Academy Senior Secondary Editorial Board",
      examYear,
      paper,
      permissionStatus,
      attribution:
        body.attribution?.trim() ||
        (classification === "independent_waec_style"
          ? "Independently authored WAEC-syllabus-aligned educational item (MOOS Academy 2026)"
          : "Verified educational attribution"),
      reviewStatus: requestedApproved ? "approved" : "draft",
      active: requestedApproved,
      difficulty: (body.difficulty as WaecDifficulty) || "standard",
      stem: body.stem.trim(),
      mathExpression: body.mathExpression?.trim() || undefined,
      diagramUrl: body.diagramUrl?.trim() || undefined,
      diagramSvg: body.diagramSvg?.trim() || undefined,
      diagramCaption: body.diagramCaption?.trim() || undefined,
      options: questionFormat === "objective_mcq" ? body.options : undefined,
      correctOption: questionFormat === "objective_mcq" ? body.correctOption : undefined,
      distractorFeedback: body.distractorFeedback,
      markingScheme: questionFormat === "structured_theory" ? body.markingScheme : undefined,
      maxMarks: body.maxMarks ?? (questionFormat === "objective_mcq" ? 1 : 5),
      workedSolution: Array.isArray(body.workedSolution) && body.workedSolution.length > 0
        ? body.workedSolution
        : ["Apply the syllabus principle carefully and verify final units."],
      modelAnswerText: body.modelAnswerText?.trim() || undefined,
      underlyingConcept: body.underlyingConcept?.trim() || body.topic || "Core SS3 Concept",
      misconceptionTag: body.misconceptionTag?.trim() || undefined,
      linkedUnitId: body.linkedUnitId?.trim() || undefined,
      linkedSkillId: body.linkedSkillId?.trim() || undefined,
      version: 1,
      versionHistory: [],
      createdBy: normalizeEmail(session.email),
      createdAt: nowIso,
      updatedAt: nowIso
    };

    this.questionBank.set(questionId, record);
    this.persistState();
    return { statusCode: 201, question: record };
  }

  public updateBankQuestion(
    session: VerifiedAuthSession,
    questionId: string,
    updates: Partial<WaecQuestionRecord> & { changeNote?: string }
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const existing = this.questionBank.get(questionId);
    if (!existing) {
      return { statusCode: 404, error: "Question not found." };
    }

    const nextClassification = updates.classification ?? existing.classification;
    const nextExamYear =
      nextClassification === "independent_waec_style" ||
      nextClassification === "textbook_exercise" ||
      nextClassification === "supplementary_moos_practice"
        ? null
        : updates.examYear !== undefined
        ? updates.examYear
        : existing.examYear;
    const nextPaper = updates.paper !== undefined ? updates.paper : existing.paper;
    const metaError = this.validateClassificationMetadata({
      classification: nextClassification,
      examYear: nextExamYear,
      paper: nextPaper
    });
    if (metaError) {
      return { statusCode: 400, error: metaError };
    }

    const snapshot = {
      version: existing.version,
      updatedAt: existing.updatedAt,
      updatedBy: existing.createdBy,
      changeNote: updates.changeNote || "Staff edit",
      stem: existing.stem,
      classification: existing.classification,
      permissionStatus: existing.permissionStatus
    };

    const nextPermission = updates.permissionStatus ?? existing.permissionStatus;
    const updated: WaecQuestionRecord = {
      ...existing,
      ...updates,
      questionId: existing.questionId,
      classification: nextClassification,
      examYear: nextExamYear,
      paper: nextPaper,
      permissionStatus: nextPermission,
      // Re-require moderation review whenever core content or rights change
      reviewStatus: nextPermission === "verified" ? "draft" : "draft",
      active: false,
      version: existing.version + 1,
      versionHistory: [...existing.versionHistory, snapshot],
      updatedAt: new Date().toISOString()
    };

    this.questionBank.set(questionId, updated);
    this.persistState();
    return { statusCode: 200, question: updated };
  }

  public reviewBankQuestion(
    session: VerifiedAuthSession,
    questionId: string,
    body: { reviewStatus?: "draft" | "approved" | "rejected"; active?: boolean; permissionStatus?: "verified" | "pending_rights" | "restricted" }
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const existing = this.questionBank.get(questionId);
    if (!existing) {
      return { statusCode: 404, error: "Question not found." };
    }

    const nextPermission = body.permissionStatus ?? existing.permissionStatus;
    const nextReviewStatus = body.reviewStatus ?? existing.reviewStatus;
    const nextActive = body.active !== undefined ? body.active : nextReviewStatus === "approved";

    if (nextReviewStatus === "approved" || nextActive) {
      if (nextPermission !== "verified") {
        return {
          statusCode: 400,
          error: "Publication blocked: permissionStatus must be 'verified' before approving or activating."
        };
      }
      const metaError = this.validateClassificationMetadata({
        classification: existing.classification,
        examYear: existing.examYear,
        paper: existing.paper
      });
      if (metaError) {
        return { statusCode: 400, error: metaError };
      }
    }

    existing.permissionStatus = nextPermission;
    existing.reviewStatus = nextReviewStatus;
    existing.active = nextReviewStatus === "approved" ? nextActive : false;
    existing.updatedAt = new Date().toISOString();

    this.questionBank.set(questionId, existing);
    this.persistState();
    return { statusCode: 200, question: existing };
  }

  // =========================================================================
  // TEXTBOOK-TO-MASTERY-UNIT MIGRATION BRIDGE (WAVE 1 -> WAVE 2 -> WAVE 3)
  // =========================================================================

  private syncChapterQuestionsToBank(
    entry: TextbookMigrationRegisterEntry,
    chapter: MigratedChapterUnitRecord,
    authorEmail: string
  ): void {
    const records = textbookMigrationEngine.buildQuestionRecordsForChapter(entry, chapter, authorEmail);
    for (const rec of records) {
      // Idempotent upsert by deterministic questionId (prevents duplicate items across checkpoint re-runs)
      const existing = this.questionBank.get(rec.questionId);
      if (existing) {
        this.questionBank.set(rec.questionId, {
          ...rec,
          version: Math.max(existing.version + 1, rec.version),
          createdAt: existing.createdAt
        });
      } else {
        this.questionBank.set(rec.questionId, rec);
      }
    }
    this.persistState();
  }

  public getMigrationOverview(session: VerifiedAuthSession) {
    return textbookMigrationEngine.getOverview(session);
  }

  public async ingestMigrationDocx(
    session: VerifiedAuthSession,
    migrationId: string,
    payload: { fileName: string; docxBase64: string; mimeType?: string }
  ) {
    return textbookMigrationEngine.ingestDocxManuscript(
      session,
      migrationId,
      payload,
      (entry, chapter) => this.syncChapterQuestionsToBank(entry, chapter, session.email)
    );
  }

  public ingestMigrationChapter(
    session: VerifiedAuthSession,
    migrationId: string,
    input: ChapterCheckpointInput
  ) {
    return textbookMigrationEngine.ingestChapterCheckpoint(
      session,
      migrationId,
      input,
      (entry, chapter) => this.syncChapterQuestionsToBank(entry, chapter, session.email)
    );
  }

  public validateMigrationChapter(
    session: VerifiedAuthSession,
    migrationId: string,
    chapterNumber: number
  ) {
    return textbookMigrationEngine.validateChapter(session, migrationId, chapterNumber);
  }

  public resolveMigrationIssue(
    session: VerifiedAuthSession,
    migrationId: string,
    issueId: string,
    resolutionNote?: string
  ) {
    return textbookMigrationEngine.resolveIssue(session, migrationId, issueId, resolutionNote);
  }

  public publishMigrationChapter(
    session: VerifiedAuthSession,
    migrationId: string,
    chapterNumber: number
  ) {
    return textbookMigrationEngine.publishChapter(
      session,
      migrationId,
      chapterNumber,
      (entry, chapter) => this.syncChapterQuestionsToBank(entry, chapter, session.email)
    );
  }

  public publishAllValidatedMigrationChapters(session: VerifiedAuthSession, migrationId: string) {
    return textbookMigrationEngine.publishAllValidatedChapters(
      session,
      migrationId,
      (entry, chapter) => this.syncChapterQuestionsToBank(entry, chapter, session.email)
    );
  }

  public getMigrationReconciliation(session: VerifiedAuthSession, migrationId: string) {
    return textbookMigrationEngine.getReconciliationSummary(session, migrationId);
  }

  // =========================================================================
  // TEACHER COHORT ANALYTICS, UNIT ASSIGNMENTS & REMEDIATION RECOMMENDATIONS
  // =========================================================================

  public getTeacherCohortAnalytics(session: VerifiedAuthSession): {
    statusCode: number;
    error?: string;
    analytics?: WaecTeacherCohortAnalytics;
  } {
    if (!isStaffRole(session)) {
      return {
        statusCode: 403,
        error: "Forbidden: Staff privileges required to view cohort analytics."
      };
    }

    const subjects = this.buildEffectiveSubjects();
    const progresses = Array.from(this.learnerProgress.values());

    const learnerRows = progresses.map((p) => {
      const records = Object.values(p.topicMastery);
      const masteredTopicsCount = records.filter((r) => r.masteryStatus === "mastered").length;
      const needsRemediationCount = records.filter(
        (r) => r.masteryStatus === "needs_remediation" || r.masteryStatus === "reassessment_pending"
      ).length;
      const weakTopicIds = records
        .filter((r) => r.attemptsCount > 0 && r.latestAccuracyPct < (p.masteryThresholdPct || 80))
        .sort((a, b) => a.latestAccuracyPct - b.latestAccuracyPct)
        .map((r) => r.topicId);

      return {
        accountEmail: p.accountEmail,
        overallAccuracyPct: p.overallAccuracyPct,
        overallMasteryBand: computeWaecMasteryBand(p.overallAccuracyPct),
        masteredTopicsCount,
        needsRemediationCount,
        remediationsCompletedCount: p.remediationsCompletedCount,
        reassessmentsPassedCount: p.reassessmentsPassedCount,
        improvementTrendPct: p.improvementTrendPct,
        weakTopicIds,
        updatedAt: p.updatedAt
      };
    });

    const topicAgg = new Map<
      string,
      {
        topicId: string;
        subject: WaecSubjectId;
        topicTitle: string;
        assessedCount: number;
        accSum: number;
        needsRemCount: number;
      }
    >();

    for (const p of progresses) {
      for (const rec of Object.values(p.topicMastery)) {
        if (rec.attemptsCount === 0) continue;
        const cur = topicAgg.get(rec.topicId) || {
          topicId: rec.topicId,
          subject: rec.subject,
          topicTitle: rec.topicTitle,
          assessedCount: 0,
          accSum: 0,
          needsRemCount: 0
        };
        cur.assessedCount += 1;
        cur.accSum += rec.latestAccuracyPct;
        if (
          rec.masteryStatus === "needs_remediation" ||
          rec.masteryStatus === "reassessment_pending" ||
          rec.latestAccuracyPct < (p.masteryThresholdPct || 80)
        ) {
          cur.needsRemCount += 1;
        }
        topicAgg.set(rec.topicId, cur);
      }
    }

    const commonDifficulties = Array.from(topicAgg.values())
      .map((t) => ({
        topicId: t.topicId,
        subject: t.subject,
        topicTitle: t.topicTitle,
        learnersAssessed: t.assessedCount,
        learnersNeedingRemediation: t.needsRemCount,
        averageAccuracyPct: Math.round(t.accSum / Math.max(1, t.assessedCount))
      }))
      .sort(
        (a, b) =>
          b.learnersNeedingRemediation - a.learnersNeedingRemediation ||
          a.averageAccuracyPct - b.averageAccuracyPct
      )
      .slice(0, 10);

    const subjectBreakdowns = subjects.map((subj) => {
      let accSum = 0;
      let assessedLearners = 0;
      let masteredUnitsCount = 0;
      let remediationQueueCount = 0;
      for (const p of progresses) {
        const summary = p.subjectSummaries[subj.id];
        if (summary) {
          if (summary.averageAccuracyPct > 0) {
            accSum += summary.averageAccuracyPct;
            assessedLearners += 1;
          }
          masteredUnitsCount += summary.masteredTopicsCount;
        }
        for (const rec of Object.values(p.topicMastery)) {
          if (
            rec.subject === subj.id &&
            (rec.masteryStatus === "needs_remediation" ||
              rec.masteryStatus === "reassessment_pending")
          ) {
            remediationQueueCount += 1;
          }
        }
      }
      return {
        subject: subj.id,
        subjectName: subj.name,
        averageAccuracyPct:
          assessedLearners > 0 ? Math.round(accSum / assessedLearners) : 0,
        masteredUnitsCount,
        remediationQueueCount
      };
    });

    const totalMasteredUnits = learnerRows.reduce((s, r) => s + r.masteredTopicsCount, 0);
    const totalPendingRemediations = learnerRows.reduce((s, r) => s + r.needsRemediationCount, 0);
    const averageAccuracyPct =
      learnerRows.length > 0
        ? Math.round(
            learnerRows.reduce((s, r) => s + r.overallAccuracyPct, 0) / learnerRows.length
          )
        : 0;

    return {
      statusCode: 200,
      analytics: {
        totalTrackedLearners: learnerRows.length,
        averageAccuracyPct,
        totalMasteredUnits,
        totalPendingRemediations,
        subjectBreakdowns,
        commonDifficulties,
        learnerRows,
        instructionalThresholdNote: MOOS_INSTRUCTIONAL_THRESHOLD_NOTE
      }
    };
  }

  public createUnitAssignment(
    session: VerifiedAuthSession,
    body: {
      studentEmail?: string;
      subject?: WaecSubjectId;
      topicId?: string;
      kind?: "learning_unit" | "remediation";
      note?: string;
      dueDate?: string;
    }
  ) {
    if (!isStaffRole(session)) {
      return {
        statusCode: 403,
        error: "Forbidden: Only authorized educators, admins, or the owner may assign learning units."
      };
    }

    const studentEmail = normalizeEmail(body.studentEmail || "");
    if (!studentEmail || !studentEmail.includes("@")) {
      return { statusCode: 400, error: "Valid studentEmail is required." };
    }
    if (!body.topicId) {
      return { statusCode: 400, error: "topicId is required." };
    }

    const effectiveSubjects = this.buildEffectiveSubjects();
    let matchedSubject: WaecSubjectDefinition | undefined;
    let matchedTopicTitle = body.topicId;
    for (const s of effectiveSubjects) {
      const found = s.topics.find((t) => t.topicId === body.topicId);
      if (found) {
        matchedSubject = s;
        matchedTopicTitle = found.title;
        break;
      }
    }

    if (!matchedSubject) {
      return { statusCode: 404, error: `WAEC topic '${body.topicId}' was not found.` };
    }

    const now = new Date().toISOString();
    const assignment: WaecUnitAssignmentRecord = {
      assignmentId: `waec-asg-${crypto.randomUUID().slice(0, 8)}`,
      studentEmail,
      assignedByEmail: normalizeEmail(session.email),
      assignedByName: session.fullName || session.email,
      subject: body.subject || matchedSubject.id,
      topicId: body.topicId,
      topicTitle: matchedTopicTitle,
      kind: body.kind === "remediation" ? "remediation" : "learning_unit",
      note:
        body.note?.trim() ||
        (body.kind === "remediation"
          ? `Recommended targeted remediation for ${matchedTopicTitle}.`
          : `Complete structured mastery unit and pass >=80% benchmark assessment for ${matchedTopicTitle}.`),
      dueDate: body.dueDate?.trim() || undefined,
      status: "assigned",
      createdAt: now,
      updatedAt: now
    };

    this.unitAssignments.set(assignment.assignmentId, assignment);
    this.persistState();
    return { statusCode: 201, assignment };
  }

  public listUnitAssignments(
    session: VerifiedAuthSession,
    filters: { studentEmail?: string } = {}
  ) {
    const callerEmail = normalizeEmail(session.email);
    const staff = isStaffRole(session);

    if (!staff && filters.studentEmail && normalizeEmail(filters.studentEmail) !== callerEmail) {
      return {
        statusCode: 403,
        error: "Forbidden: Cross-student access to assigned learning units is prohibited."
      };
    }

    let items = Array.from(this.unitAssignments.values());
    if (!staff) {
      items = items.filter((a) => a.studentEmail === callerEmail);
    } else if (filters.studentEmail) {
      const target = normalizeEmail(filters.studentEmail);
      items = items.filter((a) => a.studentEmail === target);
    }

    items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return { statusCode: 200, assignments: items };
  }

  public updateUnitAssignmentStatus(
    session: VerifiedAuthSession,
    assignmentId: string,
    status: "assigned" | "in_progress" | "completed"
  ) {
    const existing = this.unitAssignments.get(assignmentId);
    if (!existing) {
      return { statusCode: 404, error: "Unit assignment not found." };
    }
    const callerEmail = normalizeEmail(session.email);
    if (!isStaffRole(session) && existing.studentEmail !== callerEmail) {
      return {
        statusCode: 403,
        error: "Forbidden: Cannot update another student's unit assignment."
      };
    }
    if (status !== "assigned" && status !== "in_progress" && status !== "completed") {
      return { statusCode: 400, error: "status must be assigned, in_progress, or completed." };
    }

    const now = new Date().toISOString();
    existing.status = status;
    existing.updatedAt = now;
    if (status === "completed") {
      existing.completedAt = now;
    }

    this.unitAssignments.set(assignmentId, existing);
    this.persistState();
    return { statusCode: 200, assignment: existing };
  }

  // =========================================================================
  // AUTHORISED SOURCING BATCH INGESTION (QUARANTINED DRAFT UNTIL VERIFIED+QA)
  // =========================================================================

  public importSourcedQuestions(
    session: VerifiedAuthSession,
    items: SourcingImportItemInput[],
    meta: {
      batchId: string;
      permissionStatus: SourcingPermissionStatus;
      sourceReference: string;
      licenseReference: string;
    }
  ): string[] {
    if (!isStaffRole(session)) {
      return [];
    }

    const now = new Date().toISOString();
    const subjects = this.buildEffectiveSubjects();
    const insertedIds: string[] = [];

    for (const item of items) {
      const subjDef = subjects.find((s) => s.id === item.subject);
      const matchedTopic =
        subjDef?.topics.find(
          (t) =>
            t.topicId === item.topicId ||
            t.title.toLowerCase() === item.topic.trim().toLowerCase()
        ) || subjDef?.topics[0];

      const topicId = item.topicId?.trim() || matchedTopic?.topicId || `${item.subject}-sourced-topic`;
      const questionFormat: WaecQuestionFormat =
        item.questionFormat === "structured_theory" ? "structured_theory" : "objective_mcq";

      let classification: WaecQuestionClassification = "independent_waec_style";
      if (item.classification === "licensed_waec_past" || item.classification === "licensed") {
        classification = "licensed_waec_past";
      } else if (
        item.classification === "other_verified_resource" ||
        item.classification === "textbook_exercise" ||
        item.classification === "supplementary_moos_practice"
      ) {
        classification = item.classification;
      }

      const examYear =
        classification === "licensed_waec_past" && typeof item.examYear === "number"
          ? item.examYear
          : null;
      const paper =
        item.paper?.trim() ||
        (questionFormat === "objective_mcq" ? "Paper 1 (Objective)" : "Paper 2 (Theory)");

      const metaErr = this.validateClassificationMetadata({
        classification,
        examYear,
        paper
      });
      if (metaErr) continue;

      const questionId = `waec-${item.subject.slice(0, 3)}-${crypto.randomUUID().slice(0, 8)}`;
      const difficulty: WaecDifficulty =
        item.difficulty === "foundational" || item.difficulty === "challenging"
          ? item.difficulty
          : "standard";

      const record: WaecQuestionRecord = {
        questionId,
        subject: item.subject,
        topicId,
        topic: item.topic.trim(),
        subtopic: item.subtopic?.trim() || item.topic.trim(),
        questionFormat,
        classification,
        source: item.sourceReference?.trim() || meta.sourceReference,
        examYear,
        paper,
        permissionStatus: meta.permissionStatus,
        attribution:
          classification === "licensed_waec_past"
            ? `Licensed past question · ${item.licenseReference?.trim() || meta.licenseReference}`
            : `Authorised MOOS import · ${item.sourceReference?.trim() || meta.sourceReference}`,
        reviewStatus: "draft",
        active: false,
        difficulty,
        stem: item.stem.trim(),
        mathExpression: item.mathExpression?.trim() || undefined,
        options: questionFormat === "objective_mcq" ? item.options : undefined,
        correctOption: questionFormat === "objective_mcq" ? item.correctAnswer : undefined,
        workedSolution: item.explanation
          .split(/\n+/)
          .map((s) => s.trim())
          .filter(Boolean),
        modelAnswerText: item.modelAnswerText?.trim() || undefined,
        underlyingConcept: item.underlyingConcept?.trim() || item.topic.trim(),
        misconceptionTag: item.misconceptionTag?.trim() || undefined,
        licenseReference: item.licenseReference?.trim() || meta.licenseReference || undefined,
        importBatchId: meta.batchId,
        version: 1,
        versionHistory: [],
        createdBy: normalizeEmail(session.email),
        createdAt: now,
        updatedAt: now
      };

      this.questionBank.set(questionId, record);
      insertedIds.push(questionId);
    }

    if (insertedIds.length > 0) {
      this.persistState();
    }
    return insertedIds;
  }

  public updateSourcedBatchRights(
    session: VerifiedAuthSession,
    questionIds: string[],
    permissionStatus: SourcingPermissionStatus,
    licenseReference: string,
    approveNow: boolean
  ): string[] {
    if (!isStaffRole(session)) {
      return [];
    }
    const now = new Date().toISOString();
    const updatedIds: string[] = [];

    for (const qId of questionIds) {
      const existing = this.questionBank.get(qId);
      if (!existing) continue;
      existing.permissionStatus = permissionStatus;
      if (licenseReference) existing.licenseReference = licenseReference;
      if (approveNow && permissionStatus === "verified") {
        const metaErr = this.validateClassificationMetadata({
          classification: existing.classification,
          examYear: existing.examYear,
          paper: existing.paper
        });
        if (!metaErr) {
          existing.reviewStatus = "approved";
          existing.active = true;
        }
      } else if (permissionStatus !== "verified") {
        existing.reviewStatus = "draft";
        existing.active = false;
      }
      existing.updatedAt = now;
      this.questionBank.set(qId, existing);
      updatedIds.push(qId);
    }

    if (updatedIds.length > 0) {
      this.persistState();
    }
    return updatedIds;
  }
}

export const serverWaecEngine = ServerWaecEngine.getInstance();
