/**
 * MOOS ACADEMY — SERVER-AUTHORITATIVE JAMB UTME CBT ENGINE
 *
 * Strictly server-side authority managing:
 * - Approved & active question bank gating, duplicate detection, and immutable versioning
 * - Syllabus-weighted & exposure-aware Practice (Mode A) and Examination (Mode B) generation
 * - Strict server deadline clock (startedAt / deadlineAt) with answer-key stripping
 * - Idempotent single-submission grading (S = (C / Q) * 100 across 400 marks)
 * - Per-account learner progress analytics & revision recommendations
 * - Downloadable subject offline pack metadata/bundles & deduplicated reconnect sync
 * - Learner question error reporting & Teacher Studio moderation queue
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { VerifiedAuthSession } from "../src/types/emailAllowlist";
import {
  ALL_INITIAL_JAMB_QUESTIONS,
  JAMB_SUBJECT_MAP,
  JAMB_SUBJECTS,
  JAMB_SYLLABUS_MAP,
  formatBytesCompact
} from "../src/data/jamb";
import {
  MOOS_SAMPLING_POLICY_DISCLOSURE,
  MOOS_SCORE_DISCLOSURE
} from "../src/data/jamb/syllabusMap";
import type {
  JambDifficulty,
  JambExamResult,
  JambExamSession,
  JambExamSubjectAllocation,
  JambLearnerProgress,
  JambOfflinePackBundle,
  JambOfflinePackMeta,
  JambOptionKey,
  JambPracticeSessionRecord,
  JambQuestionRecord,
  JambQuestionReport,
  JambQuestionReviewStatus,
  JambReportIssueType,
  JambReviewedQuestionItem,
  JambSubjectId,
  JambSubjectProgressStat,
  JambSubjectScoreBreakdown,
  JambTopicCoverageStat,
  JambTopicMasteryStat,
  SanitizedJambExamQuestion
} from "../src/types/jambCbt";
import type {
  SourcingImportItemInput,
  SourcingPermissionStatus
} from "../src/types/sourcing";

interface StoredServerExamSession extends JambExamSession {
  orderedQuestionIdsBySubject: Record<JambSubjectId, string[]>;
}

interface PersistedJambState {
  version: number;
  savedAt: string;
  questionBank: JambQuestionRecord[];
  examSessions: StoredServerExamSession[];
  examResults: JambExamResult[];
  practiceSessions: JambPracticeSessionRecord[];
  learnerProgress: Record<string, JambLearnerProgress>;
  questionReports: JambQuestionReport[];
  processedSyncKeys: string[];
}

function resolveDefaultJambPersistencePath(): string | null {
  if (process.env.MOOS_JAMB_STATE_PATH && process.env.MOOS_JAMB_STATE_PATH.trim().length > 0) {
    return path.resolve(process.env.MOOS_JAMB_STATE_PATH.trim());
  }
  if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
    return null;
  }
  return path.resolve(process.cwd(), ".data", "moos-jamb-state.json");
}

function normalizeTextTokens(text: string): string[] {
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
  const setA = new Set(normalizeTextTokens(a));
  const setB = new Set(normalizeTextTokens(b));
  if (setA.size === 0 || setB.size === 0) return 0;
  let intersection = 0;
  for (const tok of setA) {
    if (setB.has(tok)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function createEmptyProgress(accountEmail: string): JambLearnerProgress {
  const subjectPerformance = {} as Record<JambSubjectId, JambSubjectProgressStat>;
  for (const subj of JAMB_SUBJECTS) {
    subjectPerformance[subj.id] = {
      subject: subj.id,
      label: subj.name,
      attempts: 0,
      correct: 0,
      accuracyPct: 0,
      avgResponseTimeMs: 0,
      lastPracticedAt: null
    };
  }
  return {
    accountEmail,
    totalAttempts: 0,
    totalCorrect: 0,
    overallAccuracyPct: 0,
    avgResponseTimeMs: 0,
    improvementRatePct: 0,
    latestSimulatedScore: null,
    bestSimulatedScore: null,
    averageSimulatedScore: null,
    strongestSubject: null,
    weakestSubject: null,
    subjectPerformance,
    topicMastery: [],
    masteredTopics: [],
    weakAreas: [],
    questionExposure: {},
    practiceHistory: [],
    examHistory: [],
    revisionRecommendations: [],
    updatedAt: new Date().toISOString()
  };
}

export class ServerJambEngine {
  private static instance: ServerJambEngine;
  private questionBank: Map<string, JambQuestionRecord> = new Map();
  private examSessions: Map<string, StoredServerExamSession> = new Map();
  private examResults: Map<string, JambExamResult> = new Map();
  private practiceSessions: Map<string, JambPracticeSessionRecord> = new Map();
  private learnerProgress: Map<string, JambLearnerProgress> = new Map();
  private questionReports: Map<string, JambQuestionReport> = new Map();
  private processedSyncKeys: Set<string> = new Set();
  private persistenceFilePath: string | null = null;

  private constructor() {
    this.persistenceFilePath = resolveDefaultJambPersistencePath();
    this.seedInitialBank();
    this.loadPersistedState();
  }

  public static getInstance(): ServerJambEngine {
    if (!ServerJambEngine.instance) {
      ServerJambEngine.instance = new ServerJambEngine();
    }
    return ServerJambEngine.instance;
  }

  private seedInitialBank(): void {
    this.questionBank.clear();
    for (const q of ALL_INITIAL_JAMB_QUESTIONS) {
      this.questionBank.set(q.questionId, {
        ...q,
        options: { ...q.options },
        distractorReasons: { ...q.distractorReasons },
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
      const parsed = JSON.parse(raw) as PersistedJambState;

      if (Array.isArray(parsed.questionBank)) {
        for (const q of parsed.questionBank) {
          if (q && q.questionId) {
            this.questionBank.set(q.questionId, q);
          }
        }
      }
      if (Array.isArray(parsed.examSessions)) {
        for (const sess of parsed.examSessions) {
          if (sess && sess.sessionId) {
            this.examSessions.set(sess.sessionId, sess);
          }
        }
      }
      if (Array.isArray(parsed.examResults)) {
        for (const res of parsed.examResults) {
          if (res && res.resultId) {
            this.examResults.set(res.resultId, res);
          }
        }
      }
      if (Array.isArray(parsed.practiceSessions)) {
        for (const p of parsed.practiceSessions) {
          if (p && p.practiceSessionId) {
            this.practiceSessions.set(p.practiceSessionId, p);
          }
        }
      }
      if (parsed.learnerProgress && typeof parsed.learnerProgress === "object") {
        for (const [email, prog] of Object.entries(parsed.learnerProgress)) {
          if (prog && typeof prog === "object") {
            this.learnerProgress.set(this.normalizeEmail(email), prog);
          }
        }
      }
      if (Array.isArray(parsed.questionReports)) {
        for (const rep of parsed.questionReports) {
          if (rep && rep.reportId) {
            this.questionReports.set(rep.reportId, rep);
          }
        }
      }
      if (Array.isArray(parsed.processedSyncKeys)) {
        for (const key of parsed.processedSyncKeys) {
          if (typeof key === "string") this.processedSyncKeys.add(key);
        }
      }
    } catch (err: any) {
      console.warn("Unable to load persisted JAMB CBT state:", err?.message || err);
    }
  }

  private persistState(): void {
    if (!this.persistenceFilePath) return;
    try {
      fs.mkdirSync(path.dirname(this.persistenceFilePath), { recursive: true });
      const payload: PersistedJambState = {
        version: 1,
        savedAt: new Date().toISOString(),
        questionBank: Array.from(this.questionBank.values()),
        examSessions: Array.from(this.examSessions.values()),
        examResults: Array.from(this.examResults.values()),
        practiceSessions: Array.from(this.practiceSessions.values()),
        learnerProgress: Object.fromEntries(this.learnerProgress.entries()),
        questionReports: Array.from(this.questionReports.values()),
        processedSyncKeys: Array.from(this.processedSyncKeys.values()).slice(-5000)
      };
      const tmpPath = `${this.persistenceFilePath}.tmp-${process.pid}-${Date.now()}`;
      fs.writeFileSync(tmpPath, JSON.stringify(payload), "utf8");
      fs.renameSync(tmpPath, this.persistenceFilePath);
    } catch (err: any) {
      console.warn("Unable to persist JAMB CBT state:", err?.message || err);
    }
  }

  private normalizeEmail(email: string): string {
    return (email || "").trim().toLowerCase();
  }

  private isStaffModerator(session: VerifiedAuthSession): boolean {
    return session.role === "teacher" || session.role === "admin" || session.role === "owner";
  }

  private getOrInitProgress(accountEmail: string): JambLearnerProgress {
    const norm = this.normalizeEmail(accountEmail);
    const existing = this.learnerProgress.get(norm);
    if (existing) return existing;
    const fresh = createEmptyProgress(norm);
    this.learnerProgress.set(norm, fresh);
    return fresh;
  }

  public sanitizeQuestionForExam(q: JambQuestionRecord): SanitizedJambExamQuestion {
    return {
      questionId: q.questionId,
      subject: q.subject,
      topic: q.topic,
      subtopic: q.subtopic,
      question: q.question,
      mathExpression: q.mathExpression,
      options: { ...q.options },
      difficulty: q.difficulty,
      syllabusReference: q.syllabusReference,
      questionType: q.questionType,
      examYear: q.examYear ?? null,
      sourceReference: q.sourceReference,
      version: q.version
    };
  }

  private getApprovedActivePool(subject: JambSubjectId): JambQuestionRecord[] {
    return Array.from(this.questionBank.values()).filter(
      (q) =>
        q.subject === subject &&
        q.reviewStatus === "approved" &&
        q.active === true &&
        q.permissionStatus !== "pending_rights" &&
        q.permissionStatus !== "restricted"
    );
  }

  private selectWeightedQuestions(params: {
    subject: JambSubjectId;
    count: number;
    accountEmail: string;
    topic?: string;
    subtopic?: string;
    difficulty?: JambDifficulty | "mixed";
    weakTopicsOnly?: boolean;
    examYear?: number | "all" | null;
    questionType?: "original" | "licensed" | "all";
  }): JambQuestionRecord[] {
    const progress = this.getOrInitProgress(params.accountEmail);
    let pool = this.getApprovedActivePool(params.subject);

    if (params.topic && params.topic !== "ALL") {
      pool = pool.filter((q) => q.topic === params.topic);
    }
    if (params.subtopic && params.subtopic !== "ALL") {
      pool = pool.filter((q) => q.subtopic === params.subtopic);
    }
    if (params.difficulty && params.difficulty !== "mixed") {
      const diffFiltered = pool.filter((q) => q.difficulty === params.difficulty);
      if (diffFiltered.length > 0) pool = diffFiltered;
    }
    if (params.questionType && params.questionType !== "all") {
      pool = pool.filter((q) => q.questionType === params.questionType);
    }
    if (typeof params.examYear === "number") {
      pool = pool.filter((q) => q.examYear === params.examYear);
    }

    const weakTopicNames = new Set(
      progress.weakAreas.filter((w) => w.subject === params.subject).map((w) => w.topic)
    );
    if (params.weakTopicsOnly && weakTopicNames.size > 0) {
      const weakSubset = pool.filter((q) => weakTopicNames.has(q.topic));
      if (weakSubset.length > 0) pool = weakSubset;
    }

    // Score each candidate so unseen / least-seen questions and weak-topic items get gentle priority
    const ranked = pool
      .map((q) => {
        const exp = progress.questionExposure[q.questionId];
        const seenCount = exp ? exp.seenCount : 0;
        const missedBoost = exp?.lastOutcome === "incorrect" ? -0.5 : 0;
        const weakBoost = weakTopicNames.has(q.topic) ? -0.3 : 0;
        const jitter = Math.random() * 0.45;
        return {
          q,
          priority: seenCount + missedBoost + weakBoost + jitter
        };
      })
      .sort((a, b) => a.priority - b.priority);

    // Syllabus-weighted topic quota sampling when generating broad multi-topic sets
    const syllabusNodes = JAMB_SYLLABUS_MAP.filter((s) => s.subject === params.subject);
    if (!params.topic && syllabusNodes.length > 1 && ranked.length >= params.count) {
      const selected: JambQuestionRecord[] = [];
      const usedIds = new Set<string>();

      for (const node of syllabusNodes) {
        const quota = Math.max(1, Math.floor(params.count * node.moosSamplingWeight));
        const matching = ranked.filter((item) => item.q.topic === node.topic && !usedIds.has(item.q.questionId));
        for (let i = 0; i < Math.min(quota, matching.length) && selected.length < params.count; i++) {
          selected.push(matching[i].q);
          usedIds.add(matching[i].q.questionId);
        }
      }

      for (const item of ranked) {
        if (selected.length >= params.count) break;
        if (!usedIds.has(item.q.questionId)) {
          selected.push(item.q);
          usedIds.add(item.q.questionId);
        }
      }

      return selected.slice(0, params.count);
    }

    return ranked.slice(0, Math.min(params.count, ranked.length)).map((r) => r.q);
  }

  private recomputeProgressDerivedMetrics(progress: JambLearnerProgress): void {
    const allSubjects = Object.values(progress.subjectPerformance);
    const practicedSubjects = allSubjects.filter((s) => s.attempts > 0);

    progress.overallAccuracyPct =
      progress.totalAttempts > 0
        ? Math.round((progress.totalCorrect / progress.totalAttempts) * 100)
        : 0;

    if (practicedSubjects.length > 0) {
      const sortedByAcc = [...practicedSubjects].sort((a, b) => b.accuracyPct - a.accuracyPct);
      progress.strongestSubject = sortedByAcc[0].label;
      progress.weakestSubject =
        sortedByAcc.length > 1 && sortedByAcc[sortedByAcc.length - 1].accuracyPct < sortedByAcc[0].accuracyPct
          ? sortedByAcc[sortedByAcc.length - 1].label
          : sortedByAcc[sortedByAcc.length - 1].accuracyPct < 70
          ? sortedByAcc[sortedByAcc.length - 1].label
          : null;
    } else {
      progress.strongestSubject = null;
      progress.weakestSubject = null;
    }

    // Recompute topic mastery from question exposure + question bank
    const topicAgg = new Map<string, { subject: JambSubjectId; topic: string; attempts: number; correct: number }>();
    for (const [qId, exp] of Object.entries(progress.questionExposure)) {
      const q = this.questionBank.get(qId);
      if (!q) continue;
      const key = `${q.subject}::${q.topic}`;
      const prev = topicAgg.get(key) || { subject: q.subject, topic: q.topic, attempts: 0, correct: 0 };
      prev.attempts += exp.seenCount;
      prev.correct += exp.correctCount;
      topicAgg.set(key, prev);
    }

    const topicMastery: JambTopicMasteryStat[] = Array.from(topicAgg.entries()).map(([key, agg]) => {
      const accuracyPct = agg.attempts > 0 ? Math.round((agg.correct / agg.attempts) * 100) : 0;
      const status: JambTopicMasteryStat["status"] =
        accuracyPct >= 75 && agg.attempts >= 2 ? "mastered" : accuracyPct < 60 ? "weak" : "developing";
      return {
        key,
        subject: agg.subject,
        topic: agg.topic,
        attempts: agg.attempts,
        correct: agg.correct,
        accuracyPct,
        status
      };
    });

    progress.topicMastery = topicMastery.sort((a, b) => a.accuracyPct - b.accuracyPct);
    progress.masteredTopics = topicMastery.filter((t) => t.status === "mastered");
    progress.weakAreas = topicMastery.filter((t) => t.status === "weak");

    if (progress.examHistory.length > 0) {
      const ordered = [...progress.examHistory].sort(
        (a, b) => new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime()
      );
      progress.latestSimulatedScore = ordered[ordered.length - 1].totalScore;
      progress.bestSimulatedScore = Math.max(...ordered.map((e) => e.totalScore));
      progress.averageSimulatedScore = Number(
        (ordered.reduce((s, e) => s + e.totalScore, 0) / ordered.length).toFixed(1)
      );
      if (ordered.length >= 2) {
        const first = ordered[0].totalScore || 1;
        const latest = ordered[ordered.length - 1].totalScore;
        progress.improvementRatePct = Number((((latest - first) / Math.max(first, 1)) * 100).toFixed(1));
      } else {
        progress.improvementRatePct = 0;
      }
    }

    progress.revisionRecommendations = progress.weakAreas.slice(0, 5).map((weak) => ({
      subject: weak.subject,
      subjectLabel: JAMB_SUBJECT_MAP[weak.subject]?.name || weak.subject,
      topic: weak.topic,
      accuracyPct: weak.accuracyPct,
      reason: `Accuracy at ${weak.accuracyPct}% (${weak.correct}/${weak.attempts} correct) — targeted drill recommended.`,
      recommendedCount: 10
    }));

    progress.updatedAt = new Date().toISOString();
  }

  private recordAttemptStats(
    progress: JambLearnerProgress,
    q: JambQuestionRecord,
    isCorrect: boolean,
    responseTimeMs: number,
    timestampIso: string
  ): void {
    const prevTotalTime = progress.avgResponseTimeMs * progress.totalAttempts;
    progress.totalAttempts += 1;
    if (isCorrect) progress.totalCorrect += 1;
    progress.avgResponseTimeMs = Math.round((prevTotalTime + Math.max(500, responseTimeMs)) / progress.totalAttempts);

    const subjStat = progress.subjectPerformance[q.subject];
    if (subjStat) {
      const prevSubTime = subjStat.avgResponseTimeMs * subjStat.attempts;
      subjStat.attempts += 1;
      if (isCorrect) subjStat.correct += 1;
      subjStat.accuracyPct = Math.round((subjStat.correct / subjStat.attempts) * 100);
      subjStat.avgResponseTimeMs = Math.round((prevSubTime + Math.max(500, responseTimeMs)) / subjStat.attempts);
      subjStat.lastPracticedAt = timestampIso;
    }

    const prevExp = progress.questionExposure[q.questionId] || {
      seenCount: 0,
      correctCount: 0,
      lastSeenAt: timestampIso,
      lastOutcome: isCorrect ? "correct" : "incorrect"
    };
    progress.questionExposure[q.questionId] = {
      seenCount: prevExp.seenCount + 1,
      correctCount: prevExp.correctCount + (isCorrect ? 1 : 0),
      lastSeenAt: timestampIso,
      lastOutcome: isCorrect ? "correct" : "incorrect"
    };
  }

  // =========================================================================
  // PUBLIC / LEARNER CATALOG & SYLLABUS
  // =========================================================================
  public getSyllabusCatalog() {
    const countsBySubject: Record<string, { approvedActive: number; total: number; draft: number }> = {};
    for (const subj of JAMB_SUBJECTS) {
      const allForSub = Array.from(this.questionBank.values()).filter((q) => q.subject === subj.id);
      countsBySubject[subj.id] = {
        approvedActive: allForSub.filter((q) => q.reviewStatus === "approved" && q.active).length,
        total: allForSub.length,
        draft: allForSub.filter((q) => q.reviewStatus === "draft").length
      };
    }
    return {
      subjects: JAMB_SUBJECTS,
      syllabus: JAMB_SYLLABUS_MAP,
      countsBySubject,
      disclosures: {
        samplingPolicy: MOOS_SAMPLING_POLICY_DISCLOSURE,
        scorePolicy: MOOS_SCORE_DISCLOSURE
      }
    };
  }

  // =========================================================================
  // MODE A: PRACTICE SESSION GENERATION & SUBMISSION
  // =========================================================================
  public startPracticeSession(
    session: VerifiedAuthSession,
    params: {
      subject: JambSubjectId;
      topic?: string;
      subtopic?: string;
      count?: number;
      difficulty?: JambDifficulty | "mixed";
      weakTopicsOnly?: boolean;
      examYear?: number | "all" | null;
      questionType?: "original" | "licensed" | "all";
    }
  ): { statusCode: number; error?: string; questions?: JambQuestionRecord[]; subjectMeta?: any } {
    if (!params.subject || !JAMB_SUBJECT_MAP[params.subject]) {
      return { statusCode: 400, error: "Valid JAMB subject identifier is required." };
    }
    const requestedCount = Math.max(1, Math.min(60, Number(params.count || 10)));
    const selected = this.selectWeightedQuestions({
      subject: params.subject,
      count: requestedCount,
      accountEmail: session.email,
      topic: params.topic,
      subtopic: params.subtopic,
      difficulty: params.difficulty,
      weakTopicsOnly: params.weakTopicsOnly,
      examYear: params.examYear,
      questionType: params.questionType
    });

    if (selected.length === 0) {
      return {
        statusCode: 404,
        error: "No approved active questions match the selected subject/topic filters."
      };
    }

    return {
      statusCode: 200,
      subjectMeta: JAMB_SUBJECT_MAP[params.subject],
      questions: selected
    };
  }

  public recordPracticeCompletion(
    session: VerifiedAuthSession,
    payload: {
      practiceSessionId?: string;
      subject: JambSubjectId;
      topic?: string;
      subtopic?: string;
      answers: Record<string, JambOptionKey>;
      questionIds: string[];
      responseTimesMs?: Record<string, number>;
      verificationStatus?: "server_verified" | "offline_pending_sync";
    }
  ): { statusCode: number; error?: string; record?: JambPracticeSessionRecord; progress?: JambLearnerProgress } {
    if (!payload || !payload.subject || !Array.isArray(payload.questionIds)) {
      return { statusCode: 400, error: "Invalid practice completion payload." };
    }

    const syncKey = payload.practiceSessionId
      ? `practice:${session.email}:${payload.practiceSessionId}`
      : null;
    if (syncKey && this.processedSyncKeys.has(syncKey)) {
      const existing = this.practiceSessions.get(payload.practiceSessionId!);
      return {
        statusCode: 200,
        record: existing,
        progress: this.getOrInitProgress(session.email)
      };
    }

    const progress = this.getOrInitProgress(session.email);
    const now = new Date().toISOString();
    let correctCount = 0;
    let totalTime = 0;
    const incorrectQuestionIds: string[] = [];
    const topicMissCounts = new Map<string, number>();

    for (const qId of payload.questionIds) {
      const q = this.questionBank.get(qId);
      if (!q) continue;
      const chosen = payload.answers?.[qId];
      const isCorrect = Boolean(chosen && chosen === q.correctAnswer);
      const rt = Number(payload.responseTimesMs?.[qId] || 12000);
      totalTime += rt;
      if (isCorrect) {
        correctCount += 1;
      } else {
        incorrectQuestionIds.push(qId);
        topicMissCounts.set(q.topic, (topicMissCounts.get(q.topic) || 0) + 1);
      }
      this.recordAttemptStats(progress, q, isCorrect, rt, now);
    }

    const totalQ = payload.questionIds.length || 1;
    const practiceRecord: JambPracticeSessionRecord = {
      practiceSessionId: payload.practiceSessionId || `jprac-${crypto.randomUUID()}`,
      accountEmail: session.email,
      subject: payload.subject,
      topic: payload.topic,
      subtopic: payload.subtopic,
      questionIds: [...payload.questionIds],
      answers: { ...(payload.answers || {}) },
      correctCount,
      totalQuestions: payload.questionIds.length,
      accuracyPct: Math.round((correctCount / totalQ) * 100),
      avgResponseTimeMs: Math.round(totalTime / totalQ),
      weakTopicsDetected: Array.from(topicMissCounts.keys()),
      incorrectQuestionIds,
      completedAt: now,
      verificationStatus: "server_verified"
    };

    this.practiceSessions.set(practiceRecord.practiceSessionId, practiceRecord);
    progress.practiceHistory = [practiceRecord, ...progress.practiceHistory].slice(0, 60);
    this.recomputeProgressDerivedMetrics(progress);
    if (syncKey) this.processedSyncKeys.add(syncKey);
    this.persistState();

    return { statusCode: 200, record: practiceRecord, progress };
  }

  // =========================================================================
  // MODE B: STRICT 180-Q EXAMINATION SESSION (SERVER CLOCK & IDEMPOTENCY)
  // =========================================================================
  public startExamSession(
    session: VerifiedAuthSession,
    params: {
      electives: JambSubjectId[];
      durationSeconds?: number;
      customQuestionCounts?: Partial<Record<JambSubjectId, number>>;
    }
  ): { statusCode: number; error?: string; examSession?: JambExamSession; serverNow?: string; remainingMs?: number } {
    const electives = Array.isArray(params?.electives) ? Array.from(new Set(params.electives)) : [];
    const validElectives = electives.filter(
      (s) => s !== "use_of_english" && Boolean(JAMB_SUBJECT_MAP[s])
    );

    if (validElectives.length !== 3) {
      return {
        statusCode: 400,
        error: "UTME Examination Mode requires Use of English plus exactly 3 distinct elective subjects."
      };
    }

    const orderedSubjects: JambSubjectId[] = ["use_of_english", ...validElectives];
    const customAllowed = Boolean(params.customQuestionCounts) &&
      (session.isAdminOrOwner || process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test");

    const allocations: JambExamSubjectAllocation[] = orderedSubjects.map((subj) => {
      const cfg = JAMB_SUBJECT_MAP[subj];
      const count =
        customAllowed && typeof params.customQuestionCounts?.[subj] === "number"
          ? Math.max(1, Math.min(cfg.standardExamQuestions, Number(params.customQuestionCounts[subj])))
          : cfg.standardExamQuestions;
      return {
        subject: subj,
        label: cfg.name,
        questionCount: count,
        maxMarks: 100
      };
    });

    const durationSeconds =
      typeof params.durationSeconds === "number" &&
      params.durationSeconds >= 5 &&
      params.durationSeconds <= 7200 &&
      (session.isAdminOrOwner || process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test")
        ? Math.floor(params.durationSeconds)
        : 7200; // Standard 120 continuous minutes

    const questionsBySubject = {} as Record<JambSubjectId, SanitizedJambExamQuestion[]>;
    const orderedQuestionIdsBySubject = {} as Record<JambSubjectId, string[]>;

    for (const alloc of allocations) {
      const chosen = this.selectWeightedQuestions({
        subject: alloc.subject,
        count: alloc.questionCount,
        accountEmail: session.email
      });
      if (chosen.length < alloc.questionCount) {
        return {
          statusCode: 409,
          error: `Insufficient approved active questions for ${alloc.label}: need ${alloc.questionCount}, found ${chosen.length}.`
        };
      }
      questionsBySubject[alloc.subject] = chosen.map((q) => this.sanitizeQuestionForExam(q));
      orderedQuestionIdsBySubject[alloc.subject] = chosen.map((q) => q.questionId);
    }

    const startedMs = Date.now();
    const deadlineMs = startedMs + durationSeconds * 1000;
    const storedSession: StoredServerExamSession = {
      sessionId: `jexam-${crypto.randomUUID()}`,
      accountEmail: session.email,
      mode: "examination",
      verificationMode: "server_verified",
      subjects: allocations,
      questionsBySubject,
      orderedQuestionIdsBySubject,
      answers: {},
      flaggedQuestionIds: [],
      startedAt: new Date(startedMs).toISOString(),
      deadlineAt: new Date(deadlineMs).toISOString(),
      durationSeconds,
      status: "in_progress"
    };

    this.examSessions.set(storedSession.sessionId, storedSession);
    this.persistState();

    const { orderedQuestionIdsBySubject: _internal, ...publicSession } = storedSession;
    return {
      statusCode: 201,
      examSession: publicSession,
      serverNow: new Date(startedMs).toISOString(),
      remainingMs: durationSeconds * 1000
    };
  }

  public getActiveExamForLearner(session: VerifiedAuthSession) {
    const activeSessions = Array.from(this.examSessions.values())
      .filter((s) => s.accountEmail === session.email && s.status === "in_progress")
      .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime());

    if (activeSessions.length === 0) {
      return { statusCode: 200, examSession: null };
    }
    return this.getExamSessionStatus(session, activeSessions[0].sessionId);
  }

  public getExamSessionStatus(session: VerifiedAuthSession, sessionId: string): {
    statusCode: number;
    error?: string;
    examSession?: JambExamSession;
    autoSubmitted?: boolean;
    result?: JambExamResult;
    serverNow?: string;
    remainingMs?: number;
  } {
    const stored = this.examSessions.get(sessionId);
    if (!stored) {
      return { statusCode: 404, error: "Exam session not found." };
    }
    if (stored.accountEmail !== session.email && !session.isOwner) {
      return { statusCode: 403, error: "Forbidden: Cross-account access to exam sessions is prohibited." };
    }

    const nowMs = Date.now();
    const deadlineMs = new Date(stored.deadlineAt).getTime();

    if (stored.status === "in_progress" && nowMs >= deadlineMs) {
      const autoRes = this.finalizeExamSession(
        stored,
        stored.answers,
        stored.flaggedQuestionIds,
        stored.submissionIdempotencyKey || `auto-${stored.sessionId}`,
        true
      );
      const { orderedQuestionIdsBySubject: _omit, ...pub } = stored;
      return {
        statusCode: 200,
        examSession: pub,
        autoSubmitted: true,
        result: autoRes.result,
        serverNow: new Date(nowMs).toISOString(),
        remainingMs: 0
      };
    }

    const { orderedQuestionIdsBySubject: _omit, ...pub } = stored;
    const existingResult = stored.resultId ? this.examResults.get(stored.resultId) : undefined;
    return {
      statusCode: 200,
      examSession: pub,
      autoSubmitted: stored.status === "expired_auto_submitted",
      result: existingResult,
      serverNow: new Date(nowMs).toISOString(),
      remainingMs: stored.status === "in_progress" ? Math.max(0, deadlineMs - nowMs) : 0
    };
  }

  public autosaveExamSession(
    session: VerifiedAuthSession,
    sessionId: string,
    payload: { answers?: Record<string, JambOptionKey>; flaggedQuestionIds?: string[] }
  ): {
    statusCode: number;
    error?: string;
    examSession?: JambExamSession;
    autoSubmitted?: boolean;
    result?: JambExamResult;
    serverNow?: string;
    remainingMs?: number;
  } {
    const stored = this.examSessions.get(sessionId);
    if (!stored) {
      return { statusCode: 404, error: "Exam session not found." };
    }
    if (stored.accountEmail !== session.email) {
      return { statusCode: 403, error: "Forbidden: Cannot modify another learner's exam session." };
    }

    const nowMs = Date.now();
    const deadlineMs = new Date(stored.deadlineAt).getTime();

    if (stored.status !== "in_progress") {
      const existingResult = stored.resultId ? this.examResults.get(stored.resultId) : undefined;
      const { orderedQuestionIdsBySubject: _omit, ...pub } = stored;
      return {
        statusCode: 409,
        error: "Examination session has already been submitted and is locked.",
        examSession: pub,
        result: existingResult,
        serverNow: new Date(nowMs).toISOString(),
        remainingMs: 0
      };
    }

    if (nowMs >= deadlineMs) {
      const autoRes = this.finalizeExamSession(
        stored,
        stored.answers,
        stored.flaggedQuestionIds,
        `auto-${stored.sessionId}`,
        true
      );
      const { orderedQuestionIdsBySubject: _omit, ...pub } = stored;
      return {
        statusCode: 200,
        examSession: pub,
        autoSubmitted: true,
        result: autoRes.result,
        serverNow: new Date(nowMs).toISOString(),
        remainingMs: 0
      };
    }

    if (payload?.answers && typeof payload.answers === "object") {
      const validIds = new Set(Object.values(stored.orderedQuestionIdsBySubject).flat());
      for (const [qId, opt] of Object.entries(payload.answers)) {
        if (!validIds.has(qId)) continue;
        if (opt === "A" || opt === "B" || opt === "C" || opt === "D") {
          stored.answers[qId] = opt;
        } else if (opt === null || opt === undefined || (opt as string) === "") {
          delete stored.answers[qId];
        }
      }
      // Also allow explicit removal when client sends replacement answer map
      if ((payload as any).replaceAnswers === true) {
        const nextAnswers: Record<string, JambOptionKey> = {};
        for (const [qId, opt] of Object.entries(payload.answers)) {
          if (validIds.has(qId) && (opt === "A" || opt === "B" || opt === "C" || opt === "D")) {
            nextAnswers[qId] = opt;
          }
        }
        stored.answers = nextAnswers;
      }
    }

    if (Array.isArray(payload?.flaggedQuestionIds)) {
      const validIds = new Set(Object.values(stored.orderedQuestionIdsBySubject).flat());
      stored.flaggedQuestionIds = Array.from(
        new Set(payload.flaggedQuestionIds.filter((id) => validIds.has(id)))
      );
    }

    this.examSessions.set(sessionId, stored);
    this.persistState();

    const { orderedQuestionIdsBySubject: _omit, ...pub } = stored;
    return {
      statusCode: 200,
      examSession: pub,
      autoSubmitted: false,
      serverNow: new Date(nowMs).toISOString(),
      remainingMs: Math.max(0, deadlineMs - nowMs)
    };
  }

  public submitExamSession(
    session: VerifiedAuthSession,
    sessionId: string,
    payload: {
      answers?: Record<string, JambOptionKey>;
      flaggedQuestionIds?: string[];
      submissionIdempotencyKey?: string;
    }
  ): {
    statusCode: number;
    error?: string;
    idempotentReplay?: boolean;
    result?: JambExamResult;
    progress?: JambLearnerProgress;
  } {
    const stored = this.examSessions.get(sessionId);
    if (!stored) {
      return { statusCode: 404, error: "Exam session not found." };
    }
    if (stored.accountEmail !== session.email) {
      return { statusCode: 403, error: "Forbidden: Cannot submit another learner's exam session." };
    }

    // Strict duplicate submission lock / idempotency
    if (stored.status !== "in_progress" && stored.resultId) {
      const existingResult = this.examResults.get(stored.resultId);
      if (existingResult) {
        return {
          statusCode: 200,
          idempotentReplay: true,
          result: existingResult,
          progress: this.getOrInitProgress(session.email)
        };
      }
    }

    const nowMs = Date.now();
    const deadlineMs = new Date(stored.deadlineAt).getTime();
    const expired = nowMs >= deadlineMs;

    // Only merge client final answers if still within a tiny network grace (e.g. 5 seconds) OR use saved answers if far past deadline
    const withinNetworkGrace = nowMs <= deadlineMs + 5000;
    const finalAnswers =
      withinNetworkGrace && payload?.answers
        ? { ...stored.answers, ...payload.answers }
        : { ...stored.answers };

    const finalFlags = Array.isArray(payload?.flaggedQuestionIds)
      ? payload.flaggedQuestionIds
      : stored.flaggedQuestionIds;

    const idempotencyKey = payload?.submissionIdempotencyKey || `submit-${stored.sessionId}`;
    const finalized = this.finalizeExamSession(stored, finalAnswers, finalFlags, idempotencyKey, expired);

    return {
      statusCode: 200,
      idempotentReplay: false,
      result: finalized.result,
      progress: finalized.progress
    };
  }

  private finalizeExamSession(
    stored: StoredServerExamSession,
    rawAnswers: Record<string, JambOptionKey>,
    flaggedIds: string[],
    idempotencyKey: string,
    expired: boolean
  ): { result: JambExamResult; progress: JambLearnerProgress } {
    const validIds = new Set(Object.values(stored.orderedQuestionIdsBySubject).flat());
    const cleanedAnswers: Record<string, JambOptionKey> = {};
    for (const [qId, opt] of Object.entries(rawAnswers || {})) {
      if (validIds.has(qId) && (opt === "A" || opt === "B" || opt === "C" || opt === "D")) {
        cleanedAnswers[qId] = opt;
      }
    }

    const nowIso = new Date().toISOString();
    const startedMs = new Date(stored.startedAt).getTime();
    const deadlineMs = new Date(stored.deadlineAt).getTime();
    const effectiveEndMs = Math.min(Date.now(), deadlineMs);
    const timeSpentSeconds = Math.max(1, Math.round((effectiveEndMs - startedMs) / 1000));

    stored.answers = cleanedAnswers;
    stored.flaggedQuestionIds = Array.from(new Set((flaggedIds || []).filter((id) => validIds.has(id))));
    stored.status = expired ? "expired_auto_submitted" : "submitted";
    stored.submittedAt = nowIso;
    stored.submissionIdempotencyKey = idempotencyKey;

    const subjectScores: JambSubjectScoreBreakdown[] = [];
    const topicBucket = new Map<string, JambTopicCoverageStat>();
    const reviewItems: JambReviewedQuestionItem[] = [];
    const progress = this.getOrInitProgress(stored.accountEmail);

    let totalQuestions = 0;
    let totalCorrect = 0;
    const totalQuestionsCount = stored.subjects.reduce((sum, s) => sum + s.questionCount, 0) || 1;
    const avgTimePerQMs = Math.max(1500, Math.round((timeSpentSeconds * 1000) / totalQuestionsCount));

    for (const alloc of stored.subjects) {
      const qIds = stored.orderedQuestionIdsBySubject[alloc.subject] || [];
      let subjCorrect = 0;
      let subjAttempted = 0;

      for (const qId of qIds) {
        const q = this.questionBank.get(qId);
        if (!q) continue;
        const selected = cleanedAnswers[qId] || null;
        if (selected) subjAttempted += 1;
        const isCorrect = selected === q.correctAnswer;
        if (isCorrect) subjCorrect += 1;

        this.recordAttemptStats(progress, q, isCorrect, avgTimePerQMs, nowIso);

        const tKey = `${q.subject}::${q.topic}`;
        const existingTopic = topicBucket.get(tKey) || {
          subject: q.subject,
          topic: q.topic,
          syllabusReference: q.syllabusReference,
          totalQuestions: 0,
          correctCount: 0,
          accuracyPct: 0,
          moosWeightNote: "MOOS syllabus-weighted sampling"
        };
        existingTopic.totalQuestions += 1;
        if (isCorrect) existingTopic.correctCount += 1;
        existingTopic.accuracyPct = Math.round(
          (existingTopic.correctCount / existingTopic.totalQuestions) * 100
        );
        topicBucket.set(tKey, existingTopic);

        reviewItems.push({
          questionId: q.questionId,
          subject: q.subject,
          topic: q.topic,
          subtopic: q.subtopic,
          question: q.question,
          mathExpression: q.mathExpression,
          options: { ...q.options },
          selectedOption: selected,
          correctAnswer: q.correctAnswer,
          isCorrect,
          explanation: q.explanation,
          underlyingConcept: q.underlyingConcept,
          distractorReasons: { ...q.distractorReasons },
          furtherPracticeTip: q.furtherPracticeTip,
          syllabusReference: q.syllabusReference,
          difficulty: q.difficulty
        });
      }

      const Q = qIds.length || 1;
      const scaledScore = Number(((subjCorrect / Q) * 100).toFixed(2));
      totalQuestions += qIds.length;
      totalCorrect += subjCorrect;

      subjectScores.push({
        subject: alloc.subject,
        label: alloc.label,
        correctCount: subjCorrect,
        totalQuestions: qIds.length,
        attemptedCount: subjAttempted,
        scaledScore,
        maxMarks: 100,
        accuracyPct: Math.round((subjCorrect / Q) * 100)
      });
    }

    const totalScore = Number(
      Math.min(
        400,
        subjectScores.reduce((sum, s) => sum + s.scaledScore, 0)
      ).toFixed(2)
    );

    const topicCoverage = Array.from(topicBucket.values());
    const weakTopics = topicCoverage
      .filter((t) => t.accuracyPct < 60)
      .map((t) => ({
        subject: t.subject,
        topic: t.topic,
        accuracyPct: t.accuracyPct,
        correctCount: t.correctCount,
        totalQuestions: t.totalQuestions
      }))
      .sort((a, b) => a.accuracyPct - b.accuracyPct);

    const resultId = `jres-${crypto.randomUUID()}`;
    const result: JambExamResult = {
      resultId,
      sessionId: stored.sessionId,
      accountEmail: stored.accountEmail,
      scoreLabel: "MOOS Simulated Score",
      samplingPolicyNote: MOOS_SAMPLING_POLICY_DISCLOSURE,
      totalScore,
      maxTotalScore: 400,
      subjectScores,
      topicCoverage,
      weakTopics,
      totalCorrect,
      totalQuestions,
      timeSpentSeconds,
      verificationStatus: "server_verified",
      submittedAt: nowIso,
      submissionIdempotencyKey: idempotencyKey,
      reviewItems
    };

    stored.resultId = resultId;
    this.examSessions.set(stored.sessionId, stored);
    this.examResults.set(resultId, result);
    this.processedSyncKeys.add(`exam:${stored.accountEmail}:${idempotencyKey}`);

    progress.examHistory = [
      {
        resultId,
        sessionId: stored.sessionId,
        totalScore,
        maxTotalScore: 400,
        totalCorrect,
        totalQuestions,
        timeSpentSeconds,
        submittedAt: nowIso,
        verificationStatus: "server_verified" as const,
        subjects: subjectScores
      },
      ...progress.examHistory
    ].slice(0, 50);

    this.recomputeProgressDerivedMetrics(progress);
    this.persistState();

    return { result, progress };
  }

  public getExamResult(session: VerifiedAuthSession, resultId: string): {
    statusCode: number;
    error?: string;
    result?: JambExamResult;
  } {
    const res = this.examResults.get(resultId);
    if (!res) {
      return { statusCode: 404, error: "Exam result not found." };
    }
    if (res.accountEmail !== session.email && !session.isOwner) {
      return { statusCode: 403, error: "Forbidden: Cross-account access to exam results is prohibited." };
    }
    return { statusCode: 200, result: res };
  }

  // =========================================================================
  // LEARNER ANALYTICS (STRICT ACCOUNT ISOLATION)
  // =========================================================================
  public getLearnerAnalytics(session: VerifiedAuthSession, targetEmail?: string): {
    statusCode: number;
    error?: string;
    progress?: JambLearnerProgress;
  } {
    const requested = targetEmail ? this.normalizeEmail(targetEmail) : session.email;
    if (requested !== session.email && !session.isOwner) {
      return {
        statusCode: 403,
        error: "Forbidden: Cross-account access to JAMB learner analytics is strictly prohibited."
      };
    }
    const progress = this.getOrInitProgress(requested);
    return { statusCode: 200, progress };
  }

  // =========================================================================
  // OFFLINE SUBJECT PACKS & RECONNECT SYNC RECONCILIATION
  // =========================================================================
  public listOfflinePacks(): JambOfflinePackMeta[] {
    return JAMB_SUBJECTS.map((subj) => {
      const questions = this.getApprovedActivePool(subj.id);
      const bundlePreview = {
        subject: subj.id,
        syllabus: JAMB_SYLLABUS_MAP.filter((s) => s.subject === subj.id),
        questions
      };
      const sizeBytes = Buffer.byteLength(JSON.stringify(bundlePreview), "utf8");
      const latestUpdated = questions.reduce(
        (max, q) => (q.updatedAt > max ? q.updatedAt : max),
        "2026-11-30T08:00:00.000Z"
      );
      return {
        subject: subj.id,
        label: subj.name,
        version: `2026.11.${questions.length}`,
        questionCount: questions.length,
        sizeBytes,
        sizeLabel: formatBytesCompact(sizeBytes),
        updatedAt: latestUpdated
      };
    });
  }

  public getOfflinePackBundle(subject: JambSubjectId): {
    statusCode: number;
    error?: string;
    bundle?: JambOfflinePackBundle;
  } {
    const cfg = JAMB_SUBJECT_MAP[subject];
    if (!cfg) {
      return { statusCode: 404, error: "Subject offline pack not found." };
    }
    const questions = this.getApprovedActivePool(subject);
    const syllabus = JAMB_SYLLABUS_MAP.filter((s) => s.subject === subject);
    const rawPayload = { subject, syllabus, questions };
    const sizeBytes = Buffer.byteLength(JSON.stringify(rawPayload), "utf8");
    const latestUpdated = questions.reduce(
      (max, q) => (q.updatedAt > max ? q.updatedAt : max),
      "2026-11-30T08:00:00.000Z"
    );

    return {
      statusCode: 200,
      bundle: {
        meta: {
          subject,
          label: cfg.name,
          version: `2026.11.${questions.length}`,
          questionCount: questions.length,
          sizeBytes,
          sizeLabel: formatBytesCompact(sizeBytes),
          updatedAt: latestUpdated
        },
        syllabus,
        questions
      }
    };
  }

  public syncOfflineBatch(
    session: VerifiedAuthSession,
    payload: {
      practiceSessions?: Array<{
        practiceSessionId: string;
        subject: JambSubjectId;
        topic?: string;
        subtopic?: string;
        answers: Record<string, JambOptionKey>;
        questionIds: string[];
        responseTimesMs?: Record<string, number>;
      }>;
      offlineExamSubmissions?: Array<{
        sessionId: string;
        submissionIdempotencyKey: string;
        subjects: JambExamSubjectAllocation[];
        answers: Record<string, JambOptionKey>;
        flaggedQuestionIds: string[];
        questionIdsBySubject: Record<JambSubjectId, string[]>;
        startedAt: string;
        submittedAt: string;
        timeSpentSeconds: number;
      }>;
      reports?: Array<{
        clientReportKey: string;
        questionId: string;
        issueType: JambReportIssueType;
        description: string;
      }>;
    }
  ): {
    statusCode: number;
    syncedPracticeCount: number;
    syncedExamCount: number;
    syncedReportCount: number;
    skippedDuplicateCount: number;
    reconciledExamResults: JambExamResult[];
    progress: JambLearnerProgress;
  } {
    let syncedPracticeCount = 0;
    let syncedExamCount = 0;
    let syncedReportCount = 0;
    let skippedDuplicateCount = 0;
    const reconciledExamResults: JambExamResult[] = [];
    const progress = this.getOrInitProgress(session.email);

    if (Array.isArray(payload?.practiceSessions)) {
      for (const p of payload.practiceSessions) {
        const key = `practice:${session.email}:${p.practiceSessionId}`;
        if (this.processedSyncKeys.has(key)) {
          skippedDuplicateCount += 1;
          continue;
        }
        const res = this.recordPracticeCompletion(session, {
          ...p,
          verificationStatus: "server_verified"
        });
        if (res.statusCode === 200) syncedPracticeCount += 1;
      }
    }

    if (Array.isArray(payload?.offlineExamSubmissions)) {
      for (const ex of payload.offlineExamSubmissions) {
        const idemKey = ex.submissionIdempotencyKey || ex.sessionId;
        const dedupKey = `exam:${session.email}:${idemKey}`;
        if (this.processedSyncKeys.has(dedupKey)) {
          skippedDuplicateCount += 1;
          continue;
        }

        // Re-grade authoritatively against server question bank for integrity
        const subjectScores: JambSubjectScoreBreakdown[] = [];
        const topicBucket = new Map<string, JambTopicCoverageStat>();
        const reviewItems: JambReviewedQuestionItem[] = [];
        let totalCorrect = 0;
        let totalQuestions = 0;

        const allQCount =
          Object.values(ex.questionIdsBySubject || {}).reduce((acc, arr) => acc + arr.length, 0) || 1;
        const avgTimePerQMs = Math.max(1500, Math.round(((ex.timeSpentSeconds || 60) * 1000) / allQCount));
        const nowIso = ex.submittedAt || new Date().toISOString();

        for (const alloc of ex.subjects || []) {
          const qIds = ex.questionIdsBySubject?.[alloc.subject] || [];
          let subjCorrect = 0;
          let subjAttempted = 0;

          for (const qId of qIds) {
            const q = this.questionBank.get(qId);
            if (!q) continue;
            const selected = ex.answers?.[qId] || null;
            if (selected) subjAttempted += 1;
            const isCorrect = selected === q.correctAnswer;
            if (isCorrect) subjCorrect += 1;
            this.recordAttemptStats(progress, q, isCorrect, avgTimePerQMs, nowIso);

            const tKey = `${q.subject}::${q.topic}`;
            const existingT = topicBucket.get(tKey) || {
              subject: q.subject,
              topic: q.topic,
              syllabusReference: q.syllabusReference,
              totalQuestions: 0,
              correctCount: 0,
              accuracyPct: 0,
              moosWeightNote: "MOOS syllabus-weighted sampling"
            };
            existingT.totalQuestions += 1;
            if (isCorrect) existingT.correctCount += 1;
            existingT.accuracyPct = Math.round((existingT.correctCount / existingT.totalQuestions) * 100);
            topicBucket.set(tKey, existingT);

            reviewItems.push({
              questionId: q.questionId,
              subject: q.subject,
              topic: q.topic,
              subtopic: q.subtopic,
              question: q.question,
              mathExpression: q.mathExpression,
              options: { ...q.options },
              selectedOption: selected,
              correctAnswer: q.correctAnswer,
              isCorrect,
              explanation: q.explanation,
              underlyingConcept: q.underlyingConcept,
              distractorReasons: { ...q.distractorReasons },
              furtherPracticeTip: q.furtherPracticeTip,
              syllabusReference: q.syllabusReference,
              difficulty: q.difficulty
            });
          }

          const Q = qIds.length || 1;
          const scaledScore = Number(((subjCorrect / Q) * 100).toFixed(2));
          totalCorrect += subjCorrect;
          totalQuestions += qIds.length;
          subjectScores.push({
            subject: alloc.subject,
            label: alloc.label,
            correctCount: subjCorrect,
            totalQuestions: qIds.length,
            attemptedCount: subjAttempted,
            scaledScore,
            maxMarks: 100,
            accuracyPct: Math.round((subjCorrect / Q) * 100)
          });
        }

        const totalScore = Number(
          Math.min(400, subjectScores.reduce((s, x) => s + x.scaledScore, 0)).toFixed(2)
        );
        const topicCoverage = Array.from(topicBucket.values());
        const weakTopics = topicCoverage
          .filter((t) => t.accuracyPct < 60)
          .map((t) => ({
            subject: t.subject,
            topic: t.topic,
            accuracyPct: t.accuracyPct,
            correctCount: t.correctCount,
            totalQuestions: t.totalQuestions
          }));

        const resultId = `jres-${crypto.randomUUID()}`;
        const result: JambExamResult = {
          resultId,
          sessionId: ex.sessionId,
          accountEmail: session.email,
          scoreLabel: "MOOS Simulated Score",
          samplingPolicyNote: MOOS_SAMPLING_POLICY_DISCLOSURE,
          totalScore,
          maxTotalScore: 400,
          subjectScores,
          topicCoverage,
          weakTopics,
          totalCorrect,
          totalQuestions,
          timeSpentSeconds: ex.timeSpentSeconds || 1,
          verificationStatus: "server_verified",
          submittedAt: nowIso,
          submissionIdempotencyKey: idemKey,
          reviewItems
        };

        this.examResults.set(resultId, result);
        this.processedSyncKeys.add(dedupKey);
        reconciledExamResults.push(result);
        progress.examHistory = [
          {
            resultId,
            sessionId: ex.sessionId,
            totalScore,
            maxTotalScore: 400,
            totalCorrect,
            totalQuestions,
            timeSpentSeconds: result.timeSpentSeconds,
            submittedAt: nowIso,
            verificationStatus: "server_verified" as const,
            subjects: subjectScores
          },
          ...progress.examHistory
        ].slice(0, 50);
        syncedExamCount += 1;
      }
    }

    if (Array.isArray(payload?.reports)) {
      for (const r of payload.reports) {
        const key = `report:${session.email}:${r.clientReportKey}`;
        if (this.processedSyncKeys.has(key)) {
          skippedDuplicateCount += 1;
          continue;
        }
        const repRes = this.submitQuestionReport(session, {
          questionId: r.questionId,
          issueType: r.issueType,
          description: r.description
        });
        if (repRes.statusCode === 201) {
          this.processedSyncKeys.add(key);
          syncedReportCount += 1;
        }
      }
    }

    this.recomputeProgressDerivedMetrics(progress);
    this.persistState();

    return {
      statusCode: 200,
      syncedPracticeCount,
      syncedExamCount,
      syncedReportCount,
      skippedDuplicateCount,
      reconciledExamResults,
      progress
    };
  }

  // =========================================================================
  // LEARNER QUESTION ERROR REPORTING & TEACHER STUDIO MODERATION
  // =========================================================================
  public submitQuestionReport(
    session: VerifiedAuthSession,
    payload: { questionId: string; issueType: JambReportIssueType; description: string }
  ): { statusCode: number; error?: string; report?: JambQuestionReport } {
    const q = this.questionBank.get(payload?.questionId);
    if (!q) {
      return { statusCode: 404, error: "Target question does not exist in bank." };
    }
    const validTypes: JambReportIssueType[] = [
      "incorrect_answer",
      "ambiguous",
      "typo",
      "missing_explanation",
      "wrong_syllabus_tag"
    ];
    if (!validTypes.includes(payload.issueType)) {
      return { statusCode: 400, error: "Invalid issue report category." };
    }
    if (!payload.description || payload.description.trim().length < 5) {
      return { statusCode: 400, error: "Please provide a brief description of the issue (at least 5 characters)." };
    }

    const report: JambQuestionReport = {
      reportId: `jrep-${crypto.randomUUID()}`,
      questionId: q.questionId,
      subject: q.subject,
      questionVersion: q.version,
      issueType: payload.issueType,
      description: payload.description.trim(),
      reportedByEmail: session.email,
      reportedAt: new Date().toISOString(),
      status: "open"
    };

    this.questionReports.set(report.reportId, report);
    this.persistState();
    return { statusCode: 201, report };
  }

  public listQuestionReports(session: VerifiedAuthSession, statusFilter?: string): {
    statusCode: number;
    error?: string;
    reports?: JambQuestionReport[];
  } {
    if (!this.isStaffModerator(session)) {
      return { statusCode: 403, error: "Forbidden: Teacher, Administrator, or Owner privileges required." };
    }
    let reports = Array.from(this.questionReports.values());
    if (statusFilter && statusFilter !== "all") {
      reports = reports.filter((r) => r.status === statusFilter);
    }
    reports.sort((a, b) => new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime());
    return { statusCode: 200, reports };
  }

  public resolveQuestionReport(
    session: VerifiedAuthSession,
    reportId: string,
    payload: { status: "resolved" | "dismissed"; resolutionNote?: string; deactivateQuestion?: boolean }
  ): { statusCode: number; error?: string; report?: JambQuestionReport; updatedQuestion?: JambQuestionRecord } {
    if (!this.isStaffModerator(session)) {
      return { statusCode: 403, error: "Forbidden: Teacher, Administrator, or Owner privileges required." };
    }
    const report = this.questionReports.get(reportId);
    if (!report) {
      return { statusCode: 404, error: "Question report not found." };
    }
    if (payload.status !== "resolved" && payload.status !== "dismissed") {
      return { statusCode: 400, error: "Report status must be 'resolved' or 'dismissed'." };
    }

    report.status = payload.status;
    report.resolutionNote = payload.resolutionNote?.trim() || "Reviewed by MOOS editorial team.";
    report.resolvedBy = session.email;
    report.resolvedAt = new Date().toISOString();
    this.questionReports.set(reportId, report);

    let updatedQuestion: JambQuestionRecord | undefined;
    if (payload.deactivateQuestion) {
      const q = this.questionBank.get(report.questionId);
      if (q) {
        q.active = false;
        q.updatedAt = report.resolvedAt;
        this.questionBank.set(q.questionId, q);
        updatedQuestion = q;
      }
    }

    this.persistState();
    return { statusCode: 200, report, updatedQuestion };
  }

  // =========================================================================
  // TEACHER STUDIO: AUTHORING, DUPLICATE CHECK, VERSIONING & APPROVAL QUEUE
  // =========================================================================
  public listBankForStaff(
    session: VerifiedAuthSession,
    filters?: { subject?: JambSubjectId | "all"; reviewStatus?: JambQuestionReviewStatus | "all"; search?: string }
  ): { statusCode: number; error?: string; questions?: JambQuestionRecord[]; summary?: any } {
    if (!this.isStaffModerator(session)) {
      return { statusCode: 403, error: "Forbidden: Teacher Studio bank access requires educator or admin credentials." };
    }
    let items = Array.from(this.questionBank.values());
    if (filters?.subject && filters.subject !== "all") {
      items = items.filter((q) => q.subject === filters.subject);
    }
    if (filters?.reviewStatus && filters.reviewStatus !== "all") {
      items = items.filter((q) => q.reviewStatus === filters.reviewStatus);
    }
    if (filters?.search && filters.search.trim().length > 0) {
      const term = filters.search.trim().toLowerCase();
      items = items.filter(
        (q) =>
          q.question.toLowerCase().includes(term) ||
          q.topic.toLowerCase().includes(term) ||
          q.questionId.toLowerCase().includes(term)
      );
    }
    items.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

    const all = Array.from(this.questionBank.values());
    return {
      statusCode: 200,
      questions: items,
      summary: {
        total: all.length,
        approvedActive: all.filter((q) => q.reviewStatus === "approved" && q.active).length,
        drafts: all.filter((q) => q.reviewStatus === "draft").length,
        rejected: all.filter((q) => q.reviewStatus === "rejected").length,
        inactive: all.filter((q) => !q.active).length
      }
    };
  }

  public checkStemDuplicates(subject: JambSubjectId, stem: string, excludeQuestionId?: string) {
    const matches = Array.from(this.questionBank.values())
      .filter((q) => q.subject === subject && q.questionId !== excludeQuestionId)
      .map((q) => ({
        questionId: q.questionId,
        question: q.question,
        similarity: Number(computeStemSimilarity(stem, q.question).toFixed(2))
      }))
      .filter((m) => m.similarity >= 0.65)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 5);
    return matches;
  }

  public createBankQuestion(
    session: VerifiedAuthSession,
    payload: Partial<JambQuestionRecord> & { allowNearDuplicate?: boolean }
  ): {
    statusCode: number;
    error?: string;
    duplicates?: Array<{ questionId: string; question: string; similarity: number }>;
    question?: JambQuestionRecord;
  } {
    if (!this.isStaffModerator(session)) {
      return { statusCode: 403, error: "Forbidden: Only authorized educators or admins may author JAMB questions." };
    }

    if (!payload.subject || !JAMB_SUBJECT_MAP[payload.subject]) {
      return { statusCode: 400, error: "Valid JAMB subject is required." };
    }
    if (!payload.question || payload.question.trim().length < 10) {
      return { statusCode: 400, error: "Question stem must be at least 10 characters." };
    }
    const opts = payload.options;
    if (!opts || !opts.A || !opts.B || !opts.C || !opts.D) {
      return { statusCode: 400, error: "All four options (A, B, C, D) are required." };
    }
    if (
      payload.correctAnswer !== "A" &&
      payload.correctAnswer !== "B" &&
      payload.correctAnswer !== "C" &&
      payload.correctAnswer !== "D"
    ) {
      return { statusCode: 400, error: "correctAnswer must be one of A, B, C, or D." };
    }
    if (!payload.explanation || payload.explanation.trim().length < 10) {
      return { statusCode: 400, error: "Detailed pedagogical explanation is required." };
    }

    const duplicates = this.checkStemDuplicates(payload.subject, payload.question);
    const hasBlockingDuplicate = duplicates.some((d) => d.similarity >= 0.82);
    if (hasBlockingDuplicate && !payload.allowNearDuplicate) {
      return {
        statusCode: 409,
        error: "Duplicate or near-identical question detected in this subject bank.",
        duplicates
      };
    }

    const now = new Date().toISOString();
    const record: JambQuestionRecord = {
      questionId: payload.questionId?.trim() || `jamb-${payload.subject.slice(0, 3)}-${crypto.randomUUID().slice(0, 8)}`,
      subject: payload.subject,
      topic: payload.topic?.trim() || "General Syllabus Topic",
      subtopic: payload.subtopic?.trim() || "Core Application",
      learningObjective: payload.learningObjective?.trim() || "Apply core UTME syllabus principles.",
      question: payload.question.trim(),
      mathExpression: payload.mathExpression?.trim() || undefined,
      options: {
        A: opts.A.trim(),
        B: opts.B.trim(),
        C: opts.C.trim(),
        D: opts.D.trim()
      },
      correctAnswer: payload.correctAnswer,
      explanation: payload.explanation.trim(),
      underlyingConcept: payload.underlyingConcept?.trim() || "Core syllabus concept.",
      distractorReasons: {
        A: payload.distractorReasons?.A?.trim() || (payload.correctAnswer === "A" ? "Correct choice." : "Incorrect distractor."),
        B: payload.distractorReasons?.B?.trim() || (payload.correctAnswer === "B" ? "Correct choice." : "Incorrect distractor."),
        C: payload.distractorReasons?.C?.trim() || (payload.correctAnswer === "C" ? "Correct choice." : "Incorrect distractor."),
        D: payload.distractorReasons?.D?.trim() || (payload.correctAnswer === "D" ? "Correct choice." : "Incorrect distractor.")
      },
      furtherPracticeTip: payload.furtherPracticeTip?.trim() || "Review the syllabus objective and retry similar items.",
      difficulty: payload.difficulty === "easy" || payload.difficulty === "hard" ? payload.difficulty : "medium",
      syllabusReference: payload.syllabusReference?.trim() || `JAMB-${JAMB_SUBJECT_MAP[payload.subject].code.slice(0, 3)}-01`,
      questionType: payload.questionType === "licensed" ? "licensed" : "original",
      sourceReference: payload.sourceReference?.trim() || "MOOS Educator Authored Original",
      examYear:
        payload.questionType === "licensed" && typeof payload.examYear === "number"
          ? payload.examYear
          : null,
      permissionStatus: payload.permissionStatus || "verified",
      licenseReference: payload.licenseReference?.trim() || undefined,
      importBatchId: payload.importBatchId?.trim() || undefined,
      reviewStatus: "draft", // Always enters editorial draft queue first
      active: false,
      version: 1,
      versionHistory: [],
      createdBy: session.email,
      createdAt: now,
      updatedAt: now
    };

    this.questionBank.set(record.questionId, record);
    this.persistState();
    return { statusCode: 201, question: record, duplicates };
  }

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
    if (!this.isStaffModerator(session)) {
      return [];
    }
    const now = new Date().toISOString();
    const insertedIds: string[] = [];

    for (const item of items) {
      const subject = item.subject as JambSubjectId;
      if (!JAMB_SUBJECT_MAP[subject] || !item.options || !item.correctAnswer) continue;

      const qType =
        item.classification === "licensed" || item.classification === "licensed_waec_past"
          ? "licensed"
          : "original";
      const questionId = `jamb-${subject.slice(0, 3)}-${crypto.randomUUID().slice(0, 8)}`;

      const record: JambQuestionRecord = {
        questionId,
        subject,
        topic: item.topic.trim(),
        subtopic: item.subtopic?.trim() || "Core Application",
        learningObjective: item.underlyingConcept?.trim() || `Apply UTME principles in ${item.topic}.`,
        question: item.stem.trim(),
        mathExpression: item.mathExpression?.trim() || undefined,
        options: {
          A: item.options.A.trim(),
          B: item.options.B.trim(),
          C: item.options.C.trim(),
          D: item.options.D.trim()
        },
        correctAnswer: item.correctAnswer,
        explanation: item.explanation.trim(),
        underlyingConcept: item.underlyingConcept?.trim() || item.topic.trim(),
        distractorReasons: {
          A: item.correctAnswer === "A" ? "Correct choice." : "Incorrect distractor.",
          B: item.correctAnswer === "B" ? "Correct choice." : "Incorrect distractor.",
          C: item.correctAnswer === "C" ? "Correct choice." : "Incorrect distractor.",
          D: item.correctAnswer === "D" ? "Correct choice." : "Incorrect distractor."
        },
        furtherPracticeTip: `Review ${item.topic} and complete a targeted practice check.`,
        difficulty: item.difficulty === "easy" || item.difficulty === "hard" ? item.difficulty : "medium",
        syllabusReference: `JAMB-${JAMB_SUBJECT_MAP[subject].code.slice(0, 3)}-SRC`,
        questionType: qType,
        sourceReference: item.sourceReference?.trim() || meta.sourceReference,
        examYear: qType === "licensed" && typeof item.examYear === "number" ? item.examYear : null,
        permissionStatus: meta.permissionStatus,
        licenseReference: item.licenseReference?.trim() || meta.licenseReference || undefined,
        importBatchId: meta.batchId,
        reviewStatus: "draft",
        active: false,
        version: 1,
        versionHistory: [],
        createdBy: session.email,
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
    if (!this.isStaffModerator(session)) {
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
        existing.reviewStatus = "approved";
        existing.active = true;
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

  public updateBankQuestion(
    session: VerifiedAuthSession,
    questionId: string,
    payload: Partial<JambQuestionRecord> & { changeNote?: string }
  ): { statusCode: number; error?: string; question?: JambQuestionRecord } {
    if (!this.isStaffModerator(session)) {
      return { statusCode: 403, error: "Forbidden: Only authorized educators or admins may edit questions." };
    }
    const existing = this.questionBank.get(questionId);
    if (!existing) {
      return { statusCode: 404, error: "Question not found." };
    }

    if (payload.question && payload.question.trim() !== existing.question) {
      const dups = this.checkStemDuplicates(payload.subject || existing.subject, payload.question, questionId);
      if (dups.some((d) => d.similarity >= 0.85)) {
        return { statusCode: 409, error: "Edited question stem closely duplicates another bank item." };
      }
    }

    const now = new Date().toISOString();
    const snapshot = {
      version: existing.version,
      updatedAt: now,
      updatedBy: session.email,
      changeNote: payload.changeNote?.trim() || "Editorial revision",
      question: existing.question,
      options: { ...existing.options },
      correctAnswer: existing.correctAnswer,
      explanation: existing.explanation
    };

    const updated: JambQuestionRecord = {
      ...existing,
      topic: payload.topic?.trim() || existing.topic,
      subtopic: payload.subtopic?.trim() || existing.subtopic,
      learningObjective: payload.learningObjective?.trim() || existing.learningObjective,
      question: payload.question?.trim() || existing.question,
      mathExpression:
        payload.mathExpression !== undefined ? payload.mathExpression.trim() || undefined : existing.mathExpression,
      options: payload.options
        ? {
            A: payload.options.A?.trim() || existing.options.A,
            B: payload.options.B?.trim() || existing.options.B,
            C: payload.options.C?.trim() || existing.options.C,
            D: payload.options.D?.trim() || existing.options.D
          }
        : existing.options,
      correctAnswer:
        payload.correctAnswer === "A" ||
        payload.correctAnswer === "B" ||
        payload.correctAnswer === "C" ||
        payload.correctAnswer === "D"
          ? payload.correctAnswer
          : existing.correctAnswer,
      explanation: payload.explanation?.trim() || existing.explanation,
      underlyingConcept: payload.underlyingConcept?.trim() || existing.underlyingConcept,
      distractorReasons: payload.distractorReasons
        ? { ...existing.distractorReasons, ...payload.distractorReasons }
        : existing.distractorReasons,
      furtherPracticeTip: payload.furtherPracticeTip?.trim() || existing.furtherPracticeTip,
      difficulty:
        payload.difficulty === "easy" || payload.difficulty === "medium" || payload.difficulty === "hard"
          ? payload.difficulty
          : existing.difficulty,
      syllabusReference: payload.syllabusReference?.trim() || existing.syllabusReference,
      questionType: payload.questionType === "licensed" ? "licensed" : existing.questionType,
      sourceReference: payload.sourceReference?.trim() || existing.sourceReference,
      version: existing.version + 1,
      versionHistory: [snapshot, ...(existing.versionHistory || [])],
      // Requiring fresh review when content changes keeps exam quality strict
      reviewStatus: "draft",
      active: false,
      updatedAt: now
    };

    this.questionBank.set(questionId, updated);
    this.persistState();
    return { statusCode: 200, question: updated };
  }

  public reviewBankQuestion(
    session: VerifiedAuthSession,
    questionId: string,
    payload: { reviewStatus: JambQuestionReviewStatus; active?: boolean }
  ): { statusCode: number; error?: string; question?: JambQuestionRecord } {
    if (!this.isStaffModerator(session)) {
      return { statusCode: 403, error: "Forbidden: Reviewer credentials required." };
    }
    const existing = this.questionBank.get(questionId);
    if (!existing) {
      return { statusCode: 404, error: "Question not found." };
    }
    if (
      payload.reviewStatus !== "draft" &&
      payload.reviewStatus !== "approved" &&
      payload.reviewStatus !== "rejected"
    ) {
      return { statusCode: 400, error: "reviewStatus must be draft, approved, or rejected." };
    }

    existing.reviewStatus = payload.reviewStatus;
    if (payload.reviewStatus === "approved" && (existing.permissionStatus === "pending_rights" || existing.permissionStatus === "restricted")) {
      return {
        statusCode: 400,
        error: "Cannot approve item while permissionStatus is pending_rights or restricted."
      };
    }
    existing.active =
      payload.reviewStatus === "approved"
        ? typeof payload.active === "boolean"
          ? payload.active
          : true
        : false;
    existing.updatedAt = new Date().toISOString();

    this.questionBank.set(questionId, existing);
    this.persistState();
    return { statusCode: 200, question: existing };
  }

  // Test helpers
  public setPersistencePathForTesting(filePath: string | null): void {
    if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
      this.persistenceFilePath = filePath ? path.resolve(filePath) : null;
    }
  }

  public simulateRestartReloadForTesting(): void {
    if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
      this.examSessions.clear();
      this.examResults.clear();
      this.practiceSessions.clear();
      this.learnerProgress.clear();
      this.questionReports.clear();
      this.processedSyncKeys.clear();
      this.seedInitialBank();
      this.loadPersistedState();
    }
  }

  public resetForTesting(): void {
    this.examSessions.clear();
    this.examResults.clear();
    this.practiceSessions.clear();
    this.learnerProgress.clear();
    this.questionReports.clear();
    this.processedSyncKeys.clear();
    this.persistenceFilePath = null;
    this.seedInitialBank();
  }
}

export const serverJambEngine = ServerJambEngine.getInstance();
