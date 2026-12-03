/**
 * MOOS ACADEMY — CLIENT JAMB CBT ORCHESTRATION SERVICE
 *
 * Bridges:
 * - Authenticated server /api/jamb/* routes
 * - IndexedDB offline packs, autosave snapshots, and reconnect sync reconciliation
 * - Firebase Firestore persistence for verified Firebase-authenticated sessions
 */

import { doc, setDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../firebase";
import { emailAllowlistService } from "./emailAllowlistService";
import { jambOfflineDb, PendingSyncItem } from "./jambOfflineDb";
import { JAMB_SUBJECT_MAP, JAMB_SUBJECTS, JAMB_SYLLABUS_MAP } from "../data/jamb/syllabusMap";
import { MOOS_SAMPLING_POLICY_DISCLOSURE } from "../data/jamb/syllabusMap";
import type {
  JambDifficulty,
  JambExamAutosaveSnapshot,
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
  JambSubjectScoreBreakdown,
  JambTopicCoverageStat,
  SanitizedJambExamQuestion
} from "../types/jambCbt";

function sanitizeForOfflineExam(q: JambQuestionRecord): SanitizedJambExamQuestion {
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
    version: q.version
  };
}

function generateId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

class JambCbtClientService {
  private syncInFlight: Promise<{ synced: number; skipped: number; progress?: JambLearnerProgress }> | null = null;
  private reconnectListenerAttached = false;

  constructor() {
    this.attachReconnectListener();
  }

  private attachReconnectListener(): void {
    if (typeof window === "undefined" || this.reconnectListenerAttached) return;
    this.reconnectListenerAttached = true;
    window.addEventListener("online", () => {
      this.syncPendingOfflineBatches().catch(() => {});
    });
  }

  private isOnline(): boolean {
    if (typeof navigator === "undefined") return true;
    return navigator.onLine !== false;
  }

  private getCurrentAccountEmail(): string {
    return (
      emailAllowlistService.getActiveVerifiedEmail() ||
      auth.currentUser?.email?.trim().toLowerCase() ||
      "guest@moos.academy"
    );
  }

  private sanitizeDocId(raw: string): string {
    return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "doc";
  }

  private async mirrorToFirestore(collectionName: string, docId: string, data: Record<string, any>): Promise<void> {
    const safeId = this.sanitizeDocId(docId);
    const uid = auth.currentUser?.uid;
    if (!uid || !auth.currentUser?.emailVerified || !this.isOnline()) {
      return;
    }

    let payload: Record<string, any>;
    const cloudSyncedAt = new Date().toISOString();

    if (collectionName === "jambExamResults") {
      payload = {
        resultId: String(data.resultId || safeId).slice(0, 128),
        sessionId: String(data.sessionId || "").slice(0, 128),
        accountEmail: String(data.accountEmail || "").slice(0, 255),
        ownerUid: uid,
        scoreLabel: String(data.scoreLabel || "MOOS Simulated Score").slice(0, 64),
        totalScore: Number(data.totalScore || 0),
        maxTotalScore: Number(data.maxTotalScore || 400),
        totalCorrect: Number(data.totalCorrect || 0),
        totalQuestions: Number(data.totalQuestions || 0),
        timeSpentSeconds: Number(data.timeSpentSeconds || 0),
        verificationStatus: String(data.verificationStatus || "server_verified").slice(0, 32),
        submittedAt: String(data.submittedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "jambPracticeSessions") {
      payload = {
        practiceSessionId: String(data.practiceSessionId || safeId).slice(0, 128),
        accountEmail: String(data.accountEmail || "").slice(0, 255),
        ownerUid: uid,
        subject: String(data.subject || "").slice(0, 64),
        topic: String(data.topic || "").slice(0, 160),
        totalQuestions: Number(data.totalQuestions || 0),
        correctCount: Number(data.correctCount || 0),
        accuracyPct: Number(data.accuracyPct || 0),
        completedAt: String(data.completedAt || cloudSyncedAt).slice(0, 64),
        verificationStatus: String(data.verificationStatus || "server_verified").slice(0, 32),
        cloudSyncedAt
      };
    } else if (collectionName === "jambLearnerProgress") {
      payload = {
        progressId: safeId,
        accountEmail: String(data.accountEmail || "").slice(0, 255),
        ownerUid: uid,
        totalAttempts: Number(data.totalAttempts || 0),
        totalCorrect: Number(data.totalCorrect || 0),
        overallAccuracyPct: Number(data.overallAccuracyPct || 0),
        latestSimulatedScore: data.latestSimulatedScore == null ? 0 : Number(data.latestSimulatedScore),
        bestSimulatedScore: data.bestSimulatedScore == null ? 0 : Number(data.bestSimulatedScore),
        averageSimulatedScore: data.averageSimulatedScore == null ? 0 : Number(data.averageSimulatedScore),
        strongestSubject: String(data.strongestSubject || "").slice(0, 64),
        weakestSubject: String(data.weakestSubject || "").slice(0, 64),
        updatedAt: String(data.updatedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "jambQuestionReports") {
      payload = {
        reportId: String(data.reportId || safeId).slice(0, 128),
        questionId: String(data.questionId || "").slice(0, 128),
        subject: String(data.subject || "").slice(0, 64),
        reporterEmail: String(data.reporterEmail || "").slice(0, 255),
        ownerUid: uid,
        issueType: String(data.issueType || "other").slice(0, 64),
        description: String(data.description || "").slice(0, 1000),
        status: String(data.status || "open").slice(0, 32),
        createdAt: String(data.createdAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "jambQuestionBank") {
      payload = {
        questionId: String(data.questionId || safeId).slice(0, 128),
        subject: String(data.subject || "").slice(0, 64),
        topic: String(data.topic || "").slice(0, 160),
        subtopic: String(data.subtopic || "").slice(0, 160),
        question: String(data.question || "").slice(0, 5000),
        correctAnswer: String(data.correctAnswer || "A").slice(0, 4),
        reviewStatus: String(data.reviewStatus || "draft").slice(0, 32),
        active: Boolean(data.active),
        ownerUid: uid,
        createdBy: String(data.createdBy || "").slice(0, 255),
        updatedAt: String(data.updatedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else {
      return;
    }

    try {
      await setDoc(doc(db, collectionName, safeId), payload, { merge: true });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.WRITE, `${collectionName}/${safeId}`);
      } catch {
        // Non-blocking cloud backup; structured diagnostic already emitted via handleFirestoreError
      }
    }
  }

  // =========================================================================
  // SYLLABUS & ANALYTICS
  // =========================================================================
  public async getSyllabusCatalog() {
    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/syllabus", {
          headers: emailAllowlistService.getAuthHeaders()
        });
        if (res.ok) return await res.json();
      } catch {
        // Fallback to static syllabus map below
      }
    }
    return {
      subjects: JAMB_SUBJECTS,
      syllabus: JAMB_SYLLABUS_MAP,
      countsBySubject: {},
      disclosures: {
        samplingPolicy: MOOS_SAMPLING_POLICY_DISCLOSURE
      }
    };
  }

  public async getLearnerAnalytics(): Promise<JambLearnerProgress | null> {
    const email = this.getCurrentAccountEmail();
    let serverProgress: JambLearnerProgress | null = null;

    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/analytics", {
          headers: emailAllowlistService.getAuthHeaders()
        });
        if (res.ok) {
          const data = await res.json();
          serverProgress = data.progress || null;
        }
      } catch {
        // Offline fallback below
      }
    }

    // Merge any locally pending offline exam results not yet on server
    const localResults = await jambOfflineDb.getExamResultsForAccount(email);
    const pendingResults = localResults.filter((r) => r.verificationStatus === "offline_pending_sync");

    if (!serverProgress && localResults.length === 0) {
      return null;
    }

    if (!serverProgress) {
      const latest = localResults[0];
      return {
        accountEmail: email,
        totalAttempts: localResults.reduce((s, r) => s + r.totalQuestions, 0),
        totalCorrect: localResults.reduce((s, r) => s + r.totalCorrect, 0),
        overallAccuracyPct: latest
          ? Math.round((latest.totalCorrect / Math.max(1, latest.totalQuestions)) * 100)
          : 0,
        avgResponseTimeMs: 0,
        improvementRatePct: 0,
        latestSimulatedScore: latest ? latest.totalScore : null,
        bestSimulatedScore: localResults.length ? Math.max(...localResults.map((r) => r.totalScore)) : null,
        averageSimulatedScore: localResults.length
          ? Number((localResults.reduce((s, r) => s + r.totalScore, 0) / localResults.length).toFixed(1))
          : null,
        strongestSubject: null,
        weakestSubject: null,
        subjectPerformance: {} as any,
        topicMastery: [],
        masteredTopics: [],
        weakAreas: [],
        questionExposure: {},
        practiceHistory: [],
        examHistory: localResults.map((r) => ({
          resultId: r.resultId,
          sessionId: r.sessionId,
          totalScore: r.totalScore,
          maxTotalScore: 400,
          totalCorrect: r.totalCorrect,
          totalQuestions: r.totalQuestions,
          timeSpentSeconds: r.timeSpentSeconds,
          submittedAt: r.submittedAt,
          verificationStatus: r.verificationStatus,
          subjects: r.subjectScores
        })),
        revisionRecommendations: [],
        updatedAt: new Date().toISOString()
      };
    }

    if (pendingResults.length > 0) {
      const knownSessionIds = new Set(serverProgress.examHistory.map((h) => h.sessionId));
      const extras = pendingResults
        .filter((r) => !knownSessionIds.has(r.sessionId))
        .map((r) => ({
          resultId: r.resultId,
          sessionId: r.sessionId,
          totalScore: r.totalScore,
          maxTotalScore: 400,
          totalCorrect: r.totalCorrect,
          totalQuestions: r.totalQuestions,
          timeSpentSeconds: r.timeSpentSeconds,
          submittedAt: r.submittedAt,
          verificationStatus: r.verificationStatus,
          subjects: r.subjectScores
        }));
      if (extras.length > 0) {
        serverProgress = {
          ...serverProgress,
          examHistory: [...extras, ...serverProgress.examHistory]
        };
      }
    }

    return serverProgress;
  }

  public async fetchExamResult(resultId: string): Promise<JambExamResult | null> {
    const email = this.getCurrentAccountEmail();
    if (this.isOnline()) {
      try {
        const res = await fetch(`/api/jamb/exam/result/${encodeURIComponent(resultId)}`, {
          headers: emailAllowlistService.getAuthHeaders()
        });
        if (res.ok) {
          const data = await res.json();
          if (data.result) return data.result;
        }
      } catch {
        // Check local IndexedDB store
      }
    }
    const local = await jambOfflineDb.getExamResultsForAccount(email);
    return local.find((r) => r.resultId === resultId) || null;
  }

  // =========================================================================
  // MODE A: PRACTICE MODE (ONLINE + CACHED OFFLINE PACKS)
  // =========================================================================
  public async startPractice(params: {
    subject: JambSubjectId;
    topic?: string;
    subtopic?: string;
    count: number;
    difficulty?: JambDifficulty | "mixed";
    weakTopicsOnly?: boolean;
    examYear?: number | "all";
    questionType?: "original" | "licensed" | "all";
  }): Promise<{ questions: JambQuestionRecord[]; source: "server" | "offline_pack"; error?: string }> {
    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/practice/start", {
          method: "POST",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify(params)
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && Array.isArray(data.questions)) {
          return { questions: data.questions, source: "server" };
        }
        if (res.status >= 400 && res.status < 500) {
          return { questions: [], source: "server", error: data.error || "Unable to load questions." };
        }
      } catch {
        // Try offline pack
      }
    }

    const pack = await jambOfflineDb.getPack(params.subject);
    if (!pack || !Array.isArray(pack.questions) || pack.questions.length === 0) {
      return {
        questions: [],
        source: "offline_pack",
        error: `You are offline and the ${JAMB_SUBJECT_MAP[params.subject]?.name || params.subject} study pack is not cached yet. Connect briefly and download the pack in Offline Packs.`
      };
    }

    let pool = pack.questions.filter((q) => q.reviewStatus === "approved" && q.active);
    if (params.topic && params.topic !== "ALL") {
      pool = pool.filter((q) => q.topic === params.topic);
    }
    if (params.subtopic && params.subtopic !== "ALL") {
      pool = pool.filter((q) => q.subtopic === params.subtopic);
    }
    if (params.questionType && params.questionType !== "all") {
      const byType = pool.filter((q) => q.questionType === params.questionType);
      if (byType.length > 0) pool = byType;
    }
    if (params.examYear && params.examYear !== "all") {
      const byYear = pool.filter((q) => q.examYear === Number(params.examYear));
      if (byYear.length > 0) pool = byYear;
    }
    if (params.difficulty && params.difficulty !== "mixed") {
      const sub = pool.filter((q) => q.difficulty === params.difficulty);
      if (sub.length > 0) pool = sub;
    }

    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, params.count);
    return { questions: shuffled, source: "offline_pack" };
  }

  public async completePractice(payload: {
    subject: JambSubjectId;
    topic?: string;
    subtopic?: string;
    questionIds: string[];
    answers: Record<string, JambOptionKey>;
    responseTimesMs: Record<string, number>;
  }): Promise<{ synced: boolean; record?: JambPracticeSessionRecord }> {
    const email = this.getCurrentAccountEmail();
    const practiceSessionId = generateId("jprac");

    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/practice/complete", {
          method: "POST",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify({
            practiceSessionId,
            ...payload
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.record) {
            await this.mirrorToFirestore("jambPracticeSessions", data.record.practiceSessionId, data.record);
            if (data.progress) {
              await this.mirrorToFirestore("jambLearnerProgress", email, data.progress);
            }
          }
          return { synced: true, record: data.record };
        }
      } catch {
        // Queue for reconnect sync
      }
    }

    await jambOfflineDb.enqueueSync({
      id: `sync-${practiceSessionId}`,
      accountEmail: email,
      kind: "practice",
      createdAt: new Date().toISOString(),
      payload: {
        practiceSessionId,
        ...payload
      }
    });
    return { synced: false };
  }

  public async askPracticeSocraticFollowUp(payload: {
    subject: JambSubjectId;
    topic: string;
    questionText: string;
    selectedOption?: JambOptionKey;
    explanation: string;
    prompt: string;
  }): Promise<{ guidance: string; mode: string }> {
    if (!this.isOnline()) {
      return {
        guidance: `Offline hint: ${payload.explanation}`,
        mode: "offline-explanation"
      };
    }
    try {
      const res = await fetch("/api/jamb/practice/socratic", {
        method: "POST",
        headers: emailAllowlistService.getAuthHeaders(),
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }
    return {
      guidance: `Review the core rule in ${payload.topic}: ${payload.explanation}`,
      mode: "fallback"
    };
  }

  // =========================================================================
  // MODE B: STRICT EXAMINATION LIFECYCLE, AUTOSAVE & RECOVERY
  // =========================================================================
  public async startExam(
    electives: JambSubjectId[]
  ): Promise<{
    examSession?: JambExamSession;
    remainingMs?: number;
    snapshot?: JambExamAutosaveSnapshot;
    error?: string;
  }> {
    const email = this.getCurrentAccountEmail();

    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/exam/start", {
          method: "POST",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify({ electives })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          return { error: data.error || "Unable to start JAMB CBT examination." };
        }
        const examSession: JambExamSession = data.examSession;
        const snapshot: JambExamAutosaveSnapshot = {
          sessionId: examSession.sessionId,
          accountEmail: email,
          verificationMode: "server_verified",
          subjects: examSession.subjects,
          questionsBySubject: examSession.questionsBySubject,
          answers: {},
          flaggedQuestionIds: [],
          activeSubject: "use_of_english",
          currentIndexBySubject: {
            use_of_english: 0,
            mathematics: 0,
            physics: 0,
            chemistry: 0,
            biology: 0,
            economics: 0,
            commerce: 0,
            financial_accounting: 0,
            government: 0
          },
          startedAt: examSession.startedAt,
          deadlineAt: examSession.deadlineAt,
          durationSeconds: examSession.durationSeconds,
          status: "in_progress",
          updatedAt: new Date().toISOString(),
          serverSyncedAt: new Date().toISOString()
        };
        await jambOfflineDb.saveExamSnapshot(snapshot);
        return { examSession, remainingMs: data.remainingMs, snapshot };
      } catch {
        // Fall through to offline pack exam if cached
      }
    }

    // Offline Mode B launch ONLY if all 4 selected packs are downloaded
    const orderedSubjects: JambSubjectId[] = ["use_of_english", ...electives];
    const packs = await Promise.all(orderedSubjects.map((s) => jambOfflineDb.getPack(s)));
    const missing = orderedSubjects.filter((s, idx) => {
      const cfg = JAMB_SUBJECT_MAP[s];
      const pack = packs[idx];
      return !pack || pack.questions.length < cfg.standardExamQuestions;
    });

    if (missing.length > 0) {
      const names = missing.map((m) => JAMB_SUBJECT_MAP[m]?.name || m).join(", ");
      return {
        error: `Cannot start full offline UTME exam: cached study packs are missing or incomplete for ${names}. Download them in Offline Packs first.`
      };
    }

    const allocations: JambExamSubjectAllocation[] = [];
    const questionsBySubject = {} as Record<JambSubjectId, SanitizedJambExamQuestion[]>;

    orderedSubjects.forEach((subj, idx) => {
      const cfg = JAMB_SUBJECT_MAP[subj];
      const pack = packs[idx]!;
      const picked = [...pack.questions]
        .filter((q) => q.reviewStatus === "approved" && q.active)
        .sort(() => Math.random() - 0.5)
        .slice(0, cfg.standardExamQuestions);
      allocations.push({
        subject: subj,
        label: cfg.name,
        questionCount: picked.length,
        maxMarks: 100
      });
      questionsBySubject[subj] = picked.map(sanitizeForOfflineExam);
    });

    const startedMs = Date.now();
    const durationSeconds = 7200;
    const deadlineAt = new Date(startedMs + durationSeconds * 1000).toISOString();
    const startedAt = new Date(startedMs).toISOString();
    const sessionId = generateId("jexam-offline");

    const examSession: JambExamSession = {
      sessionId,
      accountEmail: email,
      mode: "examination",
      verificationMode: "offline_local",
      subjects: allocations,
      questionsBySubject,
      answers: {},
      flaggedQuestionIds: [],
      startedAt,
      deadlineAt,
      durationSeconds,
      status: "in_progress"
    };

    const snapshot: JambExamAutosaveSnapshot = {
      sessionId,
      accountEmail: email,
      verificationMode: "offline_local",
      subjects: allocations,
      questionsBySubject,
      answers: {},
      flaggedQuestionIds: [],
      activeSubject: "use_of_english",
      currentIndexBySubject: {
        use_of_english: 0,
        mathematics: 0,
        physics: 0,
        chemistry: 0,
        biology: 0,
        economics: 0,
        commerce: 0,
        financial_accounting: 0,
        government: 0
      },
      startedAt,
      deadlineAt,
      durationSeconds,
      status: "in_progress",
      updatedAt: startedAt
    };

    await jambOfflineDb.saveExamSnapshot(snapshot);
    return { examSession, remainingMs: durationSeconds * 1000, snapshot };
  }

  public async recoverActiveExam(): Promise<{
    snapshot: JambExamAutosaveSnapshot | null;
    remainingMs: number;
    autoSubmittedResult?: JambExamResult;
  }> {
    const email = this.getCurrentAccountEmail();
    const localSnap = await jambOfflineDb.getLatestActiveSnapshot(email);

    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/exam/active", {
          headers: emailAllowlistService.getAuthHeaders()
        });
        if (res.ok) {
          const data = await res.json();
          if (data.autoSubmitted && data.result) {
            if (localSnap) await jambOfflineDb.deleteExamSnapshot(localSnap.sessionId);
            await jambOfflineDb.saveExamResult(data.result);
            return { snapshot: null, remainingMs: 0, autoSubmittedResult: data.result };
          }
          if (data.examSession) {
            const srv: JambExamSession = data.examSession;
            // Reconcile any un-synced local IndexedDB answers into server snapshot if same session
            const mergedAnswers =
              localSnap && localSnap.sessionId === srv.sessionId
                ? { ...srv.answers, ...localSnap.answers }
                : srv.answers;
            const mergedFlags =
              localSnap && localSnap.sessionId === srv.sessionId
                ? Array.from(new Set([...srv.flaggedQuestionIds, ...localSnap.flaggedQuestionIds]))
                : srv.flaggedQuestionIds;

            const recovered: JambExamAutosaveSnapshot = {
              sessionId: srv.sessionId,
              accountEmail: email,
              verificationMode: "server_verified",
              subjects: srv.subjects,
              questionsBySubject: srv.questionsBySubject,
              answers: mergedAnswers,
              flaggedQuestionIds: mergedFlags,
              activeSubject: localSnap?.sessionId === srv.sessionId ? localSnap.activeSubject : "use_of_english",
              currentIndexBySubject: localSnap?.sessionId === srv.sessionId
                ? localSnap.currentIndexBySubject
                : {
                    use_of_english: 0,
                    mathematics: 0,
                    physics: 0,
                    chemistry: 0,
                    biology: 0,
                    economics: 0,
                    commerce: 0,
                    financial_accounting: 0,
                    government: 0
                  },
              startedAt: srv.startedAt,
              deadlineAt: srv.deadlineAt,
              durationSeconds: srv.durationSeconds,
              status: srv.status,
              updatedAt: new Date().toISOString()
            };
            await jambOfflineDb.saveExamSnapshot(recovered);
            return {
              snapshot: recovered,
              remainingMs: typeof data.remainingMs === "number" ? data.remainingMs : Math.max(0, new Date(srv.deadlineAt).getTime() - Date.now())
            };
          }
        }
      } catch {
        // Fallback cleanly to local IndexedDB snapshot
      }
    }

    if (!localSnap) {
      return { snapshot: null, remainingMs: 0 };
    }

    const remainingMs = Math.max(0, new Date(localSnap.deadlineAt).getTime() - Date.now());
    if (remainingMs <= 0) {
      const result = await this.submitExam(localSnap);
      return { snapshot: null, remainingMs: 0, autoSubmittedResult: result };
    }
    return { snapshot: localSnap, remainingMs };
  }

  public async autosaveExamSnapshot(snapshot: JambExamAutosaveSnapshot): Promise<{
    serverSynced: boolean;
    autoSubmittedResult?: JambExamResult;
  }> {
    const updated: JambExamAutosaveSnapshot = {
      ...snapshot,
      updatedAt: new Date().toISOString()
    };
    await jambOfflineDb.saveExamSnapshot(updated);

    if (snapshot.verificationMode === "server_verified" && this.isOnline()) {
      try {
        const res = await fetch(`/api/jamb/exam/session/${encodeURIComponent(snapshot.sessionId)}/autosave`, {
          method: "PATCH",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify({
            answers: snapshot.answers,
            flaggedQuestionIds: snapshot.flaggedQuestionIds,
            replaceAnswers: true
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.autoSubmitted && data.result) {
            await jambOfflineDb.deleteExamSnapshot(snapshot.sessionId);
            await jambOfflineDb.saveExamResult(data.result);
            return { serverSynced: true, autoSubmittedResult: data.result };
          }
          await jambOfflineDb.saveExamSnapshot({
            ...updated,
            serverSyncedAt: new Date().toISOString()
          });
          return { serverSynced: true };
        }
      } catch {
        // Offline autosave preserved safely in IndexedDB
      }
    }
    return { serverSynced: false };
  }

  public async submitExam(snapshot: JambExamAutosaveSnapshot): Promise<JambExamResult> {
    const email = this.getCurrentAccountEmail();
    const idempotencyKey = `idem-${snapshot.sessionId}`;

    if (snapshot.verificationMode === "server_verified" && this.isOnline()) {
      try {
        const res = await fetch(`/api/jamb/exam/session/${encodeURIComponent(snapshot.sessionId)}/submit`, {
          method: "POST",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify({
            answers: snapshot.answers,
            flaggedQuestionIds: snapshot.flaggedQuestionIds,
            submissionIdempotencyKey: idempotencyKey
          })
        });
        if (res.ok) {
          const data = await res.json();
          const result: JambExamResult = data.result;
          await jambOfflineDb.deleteExamSnapshot(snapshot.sessionId);
          await jambOfflineDb.saveExamResult(result);
          await this.mirrorToFirestore("jambExamResults", result.resultId, result);
          if (data.progress) {
            await this.mirrorToFirestore("jambLearnerProgress", email, data.progress);
          }
          return result;
        }
      } catch {
        // Grade locally from packs and queue for reconciliation
      }
    }

    // Offline grading using cached IndexedDB subject packs
    const questionIdsBySubject = {} as Record<JambSubjectId, string[]>;
    const packMap = new Map<string, JambQuestionRecord>();
    for (const alloc of snapshot.subjects) {
      questionIdsBySubject[alloc.subject] = snapshot.questionsBySubject[alloc.subject].map((q) => q.questionId);
      const pack = await jambOfflineDb.getPack(alloc.subject);
      if (pack) {
        for (const q of pack.questions) {
          packMap.set(q.questionId, q);
        }
      }
    }

    const subjectScores: JambSubjectScoreBreakdown[] = [];
    const topicBucket = new Map<string, JambTopicCoverageStat>();
    const reviewItems: JambReviewedQuestionItem[] = [];
    let totalCorrect = 0;
    let totalQuestions = 0;

    for (const alloc of snapshot.subjects) {
      const qs = snapshot.questionsBySubject[alloc.subject] || [];
      let subjCorrect = 0;
      let subjAttempted = 0;
      for (const sanQ of qs) {
        const fullQ = packMap.get(sanQ.questionId);
        const selected = snapshot.answers[sanQ.questionId] || null;
        if (selected) subjAttempted += 1;
        const isCorrect = Boolean(fullQ && selected === fullQ.correctAnswer);
        if (isCorrect) subjCorrect += 1;

        if (fullQ) {
          const tKey = `${fullQ.subject}::${fullQ.topic}`;
          const existingT = topicBucket.get(tKey) || {
            subject: fullQ.subject,
            topic: fullQ.topic,
            syllabusReference: fullQ.syllabusReference,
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
            questionId: fullQ.questionId,
            subject: fullQ.subject,
            topic: fullQ.topic,
            subtopic: fullQ.subtopic,
            question: fullQ.question,
            mathExpression: fullQ.mathExpression,
            options: { ...fullQ.options },
            selectedOption: selected,
            correctAnswer: fullQ.correctAnswer,
            isCorrect,
            explanation: fullQ.explanation,
            underlyingConcept: fullQ.underlyingConcept,
            distractorReasons: { ...fullQ.distractorReasons },
            furtherPracticeTip: fullQ.furtherPracticeTip,
            syllabusReference: fullQ.syllabusReference,
            difficulty: fullQ.difficulty
          });
        }
      }
      const Q = qs.length || 1;
      const scaledScore = Number(((subjCorrect / Q) * 100).toFixed(2));
      totalCorrect += subjCorrect;
      totalQuestions += qs.length;
      subjectScores.push({
        subject: alloc.subject,
        label: alloc.label,
        correctCount: subjCorrect,
        totalQuestions: qs.length,
        attemptedCount: subjAttempted,
        scaledScore,
        maxMarks: 100,
        accuracyPct: Math.round((subjCorrect / Q) * 100)
      });
    }

    const totalScore = Number(Math.min(400, subjectScores.reduce((s, x) => s + x.scaledScore, 0)).toFixed(2));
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

    const nowIso = new Date().toISOString();
    const timeSpentSeconds = Math.max(
      1,
      Math.min(
        snapshot.durationSeconds,
        Math.round((Date.now() - new Date(snapshot.startedAt).getTime()) / 1000)
      )
    );

    const localResult: JambExamResult = {
      resultId: generateId("jres-offline"),
      sessionId: snapshot.sessionId,
      accountEmail: email,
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
      verificationStatus: "offline_pending_sync",
      submittedAt: nowIso,
      submissionIdempotencyKey: idempotencyKey,
      reviewItems
    };

    await jambOfflineDb.deleteExamSnapshot(snapshot.sessionId);
    await jambOfflineDb.saveExamResult(localResult);
    await jambOfflineDb.enqueueSync({
      id: `sync-${idempotencyKey}`,
      accountEmail: email,
      kind: "exam",
      createdAt: nowIso,
      payload: {
        sessionId: snapshot.sessionId,
        submissionIdempotencyKey: idempotencyKey,
        subjects: snapshot.subjects,
        answers: snapshot.answers,
        flaggedQuestionIds: snapshot.flaggedQuestionIds,
        questionIdsBySubject,
        startedAt: snapshot.startedAt,
        submittedAt: nowIso,
        timeSpentSeconds
      }
    });

    return localResult;
  }

  // =========================================================================
  // OFFLINE PACK MANAGER & RECONCILIATION SYNC
  // =========================================================================
  public async listOfflinePacksWithStatus(): Promise<JambOfflinePackMeta[]> {
    const cached = await jambOfflineDb.getAllPacks();
    const cachedMap = new Map(cached.map((b) => [b.meta.subject, b]));

    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/packs", {
          headers: emailAllowlistService.getAuthHeaders()
        });
        if (res.ok) {
          const data = await res.json();
          const serverPacks: JambOfflinePackMeta[] = data.packs || [];
          return serverPacks.map((sp) => {
            const local = cachedMap.get(sp.subject);
            return {
              ...sp,
              isDownloaded: Boolean(local),
              downloadedAt: local?.meta.downloadedAt
            };
          });
        }
      } catch {
        // Offline fallback below
      }
    }

    return JAMB_SUBJECTS.map((subj) => {
      const local = cachedMap.get(subj.id);
      return (
        local?.meta || {
          subject: subj.id,
          label: subj.name,
          version: "2026.11",
          questionCount: 0,
          sizeBytes: 0,
          sizeLabel: "Connect to view size",
          updatedAt: "",
          isDownloaded: false
        }
      );
    });
  }

  public async downloadOfflinePack(subject: JambSubjectId): Promise<{ success: boolean; meta?: JambOfflinePackMeta; error?: string }> {
    if (!this.isOnline()) {
      return { success: false, error: "An internet connection is required to download this study pack." };
    }
    try {
      const res = await fetch(`/api/jamb/packs/${encodeURIComponent(subject)}`, {
        headers: emailAllowlistService.getAuthHeaders()
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.bundle) {
        return { success: false, error: data.error || "Unable to download subject pack." };
      }
      const bundle: JambOfflinePackBundle = data.bundle;
      await jambOfflineDb.savePack(bundle);
      return {
        success: true,
        meta: { ...bundle.meta, isDownloaded: true, downloadedAt: new Date().toISOString() }
      };
    } catch {
      return { success: false, error: "Network failure while downloading pack." };
    }
  }

  public async removeOfflinePack(subject: JambSubjectId): Promise<void> {
    await jambOfflineDb.deletePack(subject);
  }

  public async getPendingSyncCount(): Promise<number> {
    const items = await jambOfflineDb.getPendingSyncItems(this.getCurrentAccountEmail());
    return items.length;
  }

  public async syncPendingOfflineBatches(): Promise<{
    synced: number;
    skipped: number;
    progress?: JambLearnerProgress;
  }> {
    if (!this.isOnline()) return { synced: 0, skipped: 0 };
    if (this.syncInFlight) return this.syncInFlight;

    this.syncInFlight = (async () => {
      const email = this.getCurrentAccountEmail();
      const pending = await jambOfflineDb.getPendingSyncItems(email);
      if (pending.length === 0) return { synced: 0, skipped: 0 };

      const practiceSessions = pending.filter((p) => p.kind === "practice").map((p) => p.payload as any);
      const offlineExamSubmissions = pending.filter((p) => p.kind === "exam").map((p) => p.payload as any);
      const reports = pending.filter((p) => p.kind === "report").map((p) => p.payload as any);

      try {
        const res = await fetch("/api/jamb/sync/offline-batch", {
          method: "POST",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify({
            practiceSessions,
            offlineExamSubmissions,
            reports
          })
        });
        if (!res.ok) return { synced: 0, skipped: 0 };
        const data = await res.json();

        for (const item of pending) {
          await jambOfflineDb.removeSyncItem(item.id);
        }

        // Upgrade matching local results from offline_pending_sync -> server_verified
        const localResults = await jambOfflineDb.getExamResultsForAccount(email);
        const reconciledBySession = new Map<string, JambExamResult>(
          (data.reconciledExamResults || []).map((r: JambExamResult) => [r.sessionId, r])
        );
        for (const lr of localResults) {
          const verified = reconciledBySession.get(lr.sessionId);
          if (verified) {
            await jambOfflineDb.removeExamResult(lr.resultId);
            await jambOfflineDb.saveExamResult(verified);
            await this.mirrorToFirestore("jambExamResults", verified.resultId, verified);
          }
        }
        if (data.progress) {
          await this.mirrorToFirestore("jambLearnerProgress", email, data.progress);
        }

        return {
          synced: (data.syncedPracticeCount || 0) + (data.syncedExamCount || 0) + (data.syncedReportCount || 0),
          skipped: data.skippedDuplicateCount || 0,
          progress: data.progress
        };
      } catch {
        return { synced: 0, skipped: 0 };
      } finally {
        this.syncInFlight = null;
      }
    })();

    return this.syncInFlight;
  }

  // =========================================================================
  // LEARNER ERROR REPORTING
  // =========================================================================
  public async submitQuestionReport(payload: {
    questionId: string;
    issueType: JambReportIssueType;
    description: string;
  }): Promise<{ ok: boolean; queuedOffline?: boolean; error?: string }> {
    const email = this.getCurrentAccountEmail();
    if (this.isOnline()) {
      try {
        const res = await fetch("/api/jamb/reports", {
          method: "POST",
          headers: emailAllowlistService.getAuthHeaders(),
          body: JSON.stringify(payload)
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok) {
          if (data.report) {
            await this.mirrorToFirestore("jambQuestionReports", data.report.reportId, data.report);
          }
          return { ok: true };
        }
        return { ok: false, error: data.error || "Unable to submit report." };
      } catch {
        // Queue offline
      }
    }

    const key = generateId("jrep-off");
    await jambOfflineDb.enqueueSync({
      id: `sync-${key}`,
      accountEmail: email,
      kind: "report",
      createdAt: new Date().toISOString(),
      payload: {
        clientReportKey: key,
        ...payload
      }
    });
    return { ok: true, queuedOffline: true };
  }

  // =========================================================================
  // TEACHER STUDIO STAFF ENDPOINTS
  // =========================================================================
  public async fetchStaffBank(filters?: {
    subject?: JambSubjectId | "all";
    reviewStatus?: JambQuestionReviewStatus | "all";
    search?: string;
  }): Promise<{ questions: JambQuestionRecord[]; summary?: any; error?: string }> {
    const qs = new URLSearchParams();
    if (filters?.subject) qs.set("subject", filters.subject);
    if (filters?.reviewStatus) qs.set("reviewStatus", filters.reviewStatus);
    if (filters?.search) qs.set("search", filters.search);
    const res = await fetch(`/api/jamb/bank?${qs.toString()}`, {
      headers: emailAllowlistService.getAuthHeaders()
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { questions: [], error: data.error || "Access denied or unable to fetch question bank." };
    }
    return { questions: data.questions || [], summary: data.summary };
  }

  public async checkDuplicateStem(subject: JambSubjectId, question: string, excludeQuestionId?: string) {
    const res = await fetch("/api/jamb/bank/duplicate-check", {
      method: "POST",
      headers: emailAllowlistService.getAuthHeaders(),
      body: JSON.stringify({ subject, question, excludeQuestionId })
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.matches || [];
  }

  public async createBankQuestion(payload: Partial<JambQuestionRecord> & { allowNearDuplicate?: boolean }) {
    const res = await fetch("/api/jamb/bank", {
      method: "POST",
      headers: emailAllowlistService.getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.question) {
      await this.mirrorToFirestore("jambQuestionBank", data.question.questionId, data.question);
    }
    return { ok: res.ok, status: res.status, ...data };
  }

  public async updateBankQuestion(
    questionId: string,
    payload: Partial<JambQuestionRecord> & { changeNote?: string }
  ) {
    const res = await fetch(`/api/jamb/bank/${encodeURIComponent(questionId)}`, {
      method: "PUT",
      headers: emailAllowlistService.getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.question) {
      await this.mirrorToFirestore("jambQuestionBank", data.question.questionId, data.question);
    }
    return { ok: res.ok, status: res.status, ...data };
  }

  public async reviewBankQuestion(
    questionId: string,
    reviewStatus: JambQuestionReviewStatus,
    active?: boolean
  ) {
    const res = await fetch(`/api/jamb/bank/${encodeURIComponent(questionId)}/review`, {
      method: "PATCH",
      headers: emailAllowlistService.getAuthHeaders(),
      body: JSON.stringify({ reviewStatus, active })
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.question) {
      await this.mirrorToFirestore("jambQuestionBank", data.question.questionId, data.question);
    }
    return { ok: res.ok, status: res.status, ...data };
  }

  public async fetchStaffReports(status = "all"): Promise<{ reports: JambQuestionReport[]; error?: string }> {
    const res = await fetch(`/api/jamb/reports?status=${encodeURIComponent(status)}`, {
      headers: emailAllowlistService.getAuthHeaders()
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) return { reports: [], error: data.error || "Unable to fetch reports." };
    return { reports: data.reports || [] };
  }

  public async resolveReport(
    reportId: string,
    payload: { status: "resolved" | "dismissed"; resolutionNote?: string; deactivateQuestion?: boolean }
  ) {
    const res = await fetch(`/api/jamb/reports/${encodeURIComponent(reportId)}`, {
      method: "PATCH",
      headers: emailAllowlistService.getAuthHeaders(),
      body: JSON.stringify(payload)
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, ...data };
  }
}

export const jambService = new JambCbtClientService();
