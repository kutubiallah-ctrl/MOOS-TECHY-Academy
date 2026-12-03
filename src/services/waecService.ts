/**
 * MOOS ACADEMY — CLIENT WAEC SS3 MASTERY, CBT & REMEDIATION SERVICE
 *
 * Bridges:
 * - Authenticated server /api/waec/* endpoints
 * - LocalStorage timed-exam autosave recovery across browser refreshes
 * - Firebase Firestore persistence for verified Firebase-authenticated users
 */

import { doc, setDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../firebase";
import { emailAllowlistService } from "./emailAllowlistService";
import type {
  MigratedChapterUnitRecord,
  TextbookMigrationOverviewResponse,
  TextbookMigrationRegisterEntry,
  WaecExamResult,
  WaecExamSession,
  WaecFlashcardItem,
  WaecFlashcardSchedule,
  WaecLearnerProgress,
  WaecPracticeCompletionPayload,
  WaecPracticeFilter,
  WaecPracticeResult,
  WaecQuestionRecord,
  WaecQuestionReport,
  WaecRemediationPackage,
  WaecReportIssueType,
  WaecSubjectDefinition,
  WaecSubjectId,
  WaecTeacherCohortAnalytics,
  WaecUnitAssignmentRecord
} from "../types/waecSs3";

export interface WaecSyllabusResponse {
  defaultMasteryThresholdPct: number;
  subjects: WaecSubjectDefinition[];
  questionCountsBySubject: Record<string, number>;
  questionCountsByTopic: Record<string, number>;
  availableExamYears: number[];
  classificationsPresent: string[];
  totalPublishedQuestions: number;
}

export interface WaecFlashcardsResponse {
  flashcards: Array<WaecFlashcardItem & { schedule: WaecFlashcardSchedule | null; isDue: boolean }>;
  dueCount: number;
  bookmarkedQuestions: WaecQuestionRecord[];
  incorrectQuestions: WaecQuestionRecord[];
  recommendedRevisionTopicIds: string[];
}

class WaecSs3ClientService {
  private isOnline(): boolean {
    if (typeof navigator === "undefined") return true;
    return navigator.onLine !== false;
  }

  private sanitizeDocId(raw: string): string {
    return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "doc";
  }

  private getCurrentAccountEmail(): string {
    return (
      emailAllowlistService.getActiveVerifiedEmail() ||
      auth.currentUser?.email?.trim().toLowerCase() ||
      "guest@moos.academy"
    );
  }

  private autosaveStorageKey(sessionId: string): string {
    const email = this.sanitizeDocId(this.getCurrentAccountEmail());
    return `moos_waec_exam_autosave_${email}_${this.sanitizeDocId(sessionId)}`;
  }

  public saveLocalExamSnapshot(sessionId: string, answers: Record<string, string>, flaggedQuestionIds: string[]): void {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(
        this.autosaveStorageKey(sessionId),
        JSON.stringify({
          sessionId,
          answers,
          flaggedQuestionIds,
          savedAt: new Date().toISOString()
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  public loadLocalExamSnapshot(sessionId: string): { answers: Record<string, string>; flaggedQuestionIds: string[] } | null {
    try {
      if (typeof localStorage === "undefined") return null;
      const raw = localStorage.getItem(this.autosaveStorageKey(sessionId));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        answers: parsed?.answers && typeof parsed.answers === "object" ? parsed.answers : {},
        flaggedQuestionIds: Array.isArray(parsed?.flaggedQuestionIds) ? parsed.flaggedQuestionIds : []
      };
    } catch {
      return null;
    }
  }

  public clearLocalExamSnapshot(sessionId: string): void {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.removeItem(this.autosaveStorageKey(sessionId));
    } catch {
      // Ignore
    }
  }

  private async apiRequest<T>(url: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      ...emailAllowlistService.getAuthHeaders(),
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...((options.headers as Record<string, string>) || {})
    };
    const response = await fetch(url, { ...options, headers });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data?.error || data?.message || `Request failed (${response.status})`);
    }
    return data as T;
  }

  private async mirrorToFirestore(collectionName: string, docId: string, data: Record<string, any>): Promise<void> {
    const safeId = this.sanitizeDocId(docId);
    const uid = auth.currentUser?.uid;
    if (!uid || !auth.currentUser?.emailVerified || !this.isOnline()) {
      return;
    }

    const cloudSyncedAt = new Date().toISOString();
    let payload: Record<string, any>;

    if (collectionName === "waecLearnerProgress") {
      payload = {
        progressId: safeId,
        accountEmail: String(data.accountEmail || "").slice(0, 255),
        ownerUid: uid,
        masteryThresholdPct: Number(data.masteryThresholdPct || 80),
        totalLearningTimeSeconds: Number(data.totalLearningTimeSeconds || 0),
        totalQuestionsAttempted: Number(data.totalQuestionsAttempted || 0),
        totalQuestionsCorrect: Number(data.totalQuestionsCorrect || 0),
        overallAccuracyPct: Number(data.overallAccuracyPct || 0),
        remediationsCompletedCount: Number(data.remediationsCompletedCount || 0),
        reassessmentsPassedCount: Number(data.reassessmentsPassedCount || 0),
        updatedAt: String(data.updatedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "waecExamSessions") {
      payload = {
        sessionId: String(data.sessionId || safeId).slice(0, 128),
        accountEmail: String(data.accountEmail || "").slice(0, 255),
        ownerUid: uid,
        subject: String(data.subject || "").slice(0, 64),
        status: String(data.status || "in_progress").slice(0, 32),
        startedAt: String(data.startedAt || cloudSyncedAt).slice(0, 64),
        deadlineAt: String(data.deadlineAt || cloudSyncedAt).slice(0, 64),
        durationSeconds: Number(data.durationSeconds || 1500),
        cloudSyncedAt
      };
    } else if (collectionName === "waecExamResults") {
      payload = {
        resultId: String(data.resultId || safeId).slice(0, 128),
        sessionId: String(data.sessionId || "").slice(0, 128),
        accountEmail: String(data.accountEmail || "").slice(0, 255),
        ownerUid: uid,
        subject: String(data.subject || "").slice(0, 64),
        scorePercentage: Number(data.scorePercentage || 0),
        earnedMarks: Number(data.earnedMarks || 0),
        maxMarks: Number(data.maxMarks || 1),
        passedBenchmark: Boolean(data.passedBenchmark),
        submittedAt: String(data.submittedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "waecQuestionReports") {
      payload = {
        reportId: String(data.reportId || safeId).slice(0, 128),
        questionId: String(data.questionId || "").slice(0, 128),
        subject: String(data.subject || "").slice(0, 64),
        reporterEmail: String(data.reporterEmail || "").slice(0, 255),
        ownerUid: uid,
        issueType: String(data.issueType || "ambiguous_wording").slice(0, 64),
        description: String(data.description || "").slice(0, 1000),
        status: String(data.status || "open").slice(0, 32),
        createdAt: String(data.createdAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "waecQuestionBank") {
      payload = {
        questionId: String(data.questionId || safeId).slice(0, 128),
        subject: String(data.subject || "").slice(0, 64),
        topicId: String(data.topicId || "").slice(0, 128),
        classification: String(data.classification || "independent_waec_style").slice(0, 64),
        permissionStatus: String(data.permissionStatus || "verified").slice(0, 32),
        reviewStatus: String(data.reviewStatus || "draft").slice(0, 32),
        active: Boolean(data.active),
        stem: String(data.stem || "").slice(0, 5000),
        ownerUid: uid,
        updatedAt: String(data.updatedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else if (collectionName === "waecUnitAssignments") {
      payload = {
        assignmentId: String(data.assignmentId || safeId).slice(0, 128),
        studentEmail: String(data.studentEmail || "").slice(0, 255),
        ownerUid: uid,
        assignedByEmail: String(data.assignedByEmail || "").slice(0, 255),
        subject: String(data.subject || "").slice(0, 64),
        topicId: String(data.topicId || "").slice(0, 128),
        assignmentType: String(data.kind || "learning_unit").slice(0, 32),
        status: String(data.status || "assigned").slice(0, 32),
        note: String(data.note || "").slice(0, 1000),
        createdAt: String(data.createdAt || cloudSyncedAt).slice(0, 64),
        updatedAt: String(data.updatedAt || cloudSyncedAt).slice(0, 64),
        cloudSyncedAt
      };
    } else {
      return;
    }

    try {
      await setDoc(doc(db, collectionName, safeId), payload, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${collectionName}/${safeId}`);
    }
  }

  public async getSyllabusOverview(): Promise<WaecSyllabusResponse> {
    return this.apiRequest<WaecSyllabusResponse>("/api/waec/syllabus");
  }

  public async getPracticeQuestions(filter: WaecPracticeFilter = {}): Promise<{
    questions: WaecQuestionRecord[];
    totalMatched: number;
    availableExamYears: number[];
    availableMisconceptionTags: string[];
  }> {
    const params = new URLSearchParams();
    if (filter.subject) params.set("subject", String(filter.subject));
    if (filter.topicId) params.set("topicId", filter.topicId);
    if (filter.classification) params.set("classification", filter.classification);
    if (filter.examYear !== undefined) params.set("examYear", String(filter.examYear));
    if (filter.questionFormat) params.set("questionFormat", filter.questionFormat);
    if (filter.difficulty) params.set("difficulty", filter.difficulty);
    if (filter.misconceptionTag) params.set("misconceptionTag", filter.misconceptionTag);
    if (filter.bookmarkedOnly) params.set("bookmarkedOnly", "true");
    if (filter.previouslyIncorrectOnly) params.set("previouslyIncorrectOnly", "true");
    if (filter.randomize) params.set("randomize", "true");
    if (filter.limit) params.set("limit", String(filter.limit));

    return this.apiRequest(`/api/waec/practice/questions?${params.toString()}`);
  }

  public async recordLessonProgress(body: {
    subject: WaecSubjectId;
    topicId: string;
    learningTimeSeconds?: number;
    completed?: boolean;
  }): Promise<{ progress: WaecLearnerProgress }> {
    const res = await this.apiRequest<{ progress: WaecLearnerProgress }>("/api/waec/lessons/complete", {
      method: "POST",
      body: JSON.stringify(body)
    });
    this.mirrorToFirestore("waecLearnerProgress", res.progress.accountEmail, res.progress).catch(() => {});
    return res;
  }

  public async completePractice(payload: WaecPracticeCompletionPayload): Promise<WaecPracticeResult> {
    const endpoint = payload.isReassessment ? "/api/waec/reassessment" : "/api/waec/practice/complete";
    const res = await this.apiRequest<{ result: WaecPracticeResult }>(endpoint, {
      method: "POST",
      body: JSON.stringify(payload)
    });
    this.mirrorToFirestore("waecLearnerProgress", res.result.updatedProgress.accountEmail, res.result.updatedProgress).catch(() => {});
    return res.result;
  }

  public async startExamSession(body: {
    subject: WaecSubjectId;
    paperId?: string;
    topicIds?: string[];
    durationMinutes?: number;
    questionCount?: number;
  }): Promise<WaecExamSession> {
    const res = await this.apiRequest<{ session: WaecExamSession }>("/api/waec/exam/start", {
      method: "POST",
      body: JSON.stringify(body)
    });
    this.mirrorToFirestore("waecExamSessions", res.session.sessionId, res.session).catch(() => {});
    return res.session;
  }

  public async getActiveExamSession(): Promise<{ session: WaecExamSession | null; autoSubmittedResult?: WaecExamResult | null }> {
    return this.apiRequest("/api/waec/exam/active");
  }

  public async autosaveExamSession(
    sessionId: string,
    answers: Record<string, string>,
    flaggedQuestionIds: string[]
  ): Promise<void> {
    this.saveLocalExamSnapshot(sessionId, answers, flaggedQuestionIds);
    await this.apiRequest(`/api/waec/exam/session/${encodeURIComponent(sessionId)}/autosave`, {
      method: "PATCH",
      body: JSON.stringify({ answers, flaggedQuestionIds })
    });
  }

  public async submitExamSession(
    sessionId: string,
    answers: Record<string, string>,
    flaggedQuestionIds: string[],
    idempotencyKey?: string
  ): Promise<WaecExamResult> {
    const res = await this.apiRequest<{ result: WaecExamResult }>(
      `/api/waec/exam/session/${encodeURIComponent(sessionId)}/submit`,
      {
        method: "POST",
        body: JSON.stringify({ answers, flaggedQuestionIds, idempotencyKey })
      }
    );
    this.clearLocalExamSnapshot(sessionId);
    this.mirrorToFirestore("waecExamResults", res.result.resultId, res.result).catch(() => {});
    return res.result;
  }

  public async getExamResult(resultId: string): Promise<WaecExamResult> {
    const res = await this.apiRequest<{ result: WaecExamResult }>(
      `/api/waec/exam/result/${encodeURIComponent(resultId)}`
    );
    return res.result;
  }

  public async generateRemediation(body: {
    subject: WaecSubjectId;
    topicId?: string;
    missedQuestions?: Array<{ questionId: string; chosenAnswer?: string | null }>;
  }): Promise<WaecRemediationPackage> {
    const res = await this.apiRequest<{ remediation: WaecRemediationPackage }>("/api/waec/remediate", {
      method: "POST",
      body: JSON.stringify(body)
    });
    return res.remediation;
  }

  public async completeRemediation(body: {
    subject: WaecSubjectId;
    topicIds: string[];
    learningTimeSeconds?: number;
  }): Promise<WaecLearnerProgress> {
    const res = await this.apiRequest<{ progress: WaecLearnerProgress }>("/api/waec/remediation/complete", {
      method: "POST",
      body: JSON.stringify(body)
    });
    this.mirrorToFirestore("waecLearnerProgress", res.progress.accountEmail, res.progress).catch(() => {});
    return res.progress;
  }

  public async getProgress(): Promise<WaecLearnerProgress> {
    const res = await this.apiRequest<{ progress: WaecLearnerProgress }>("/api/waec/progress");
    return res.progress;
  }

  public async updateMasteryThreshold(masteryThresholdPct: number): Promise<WaecLearnerProgress> {
    const res = await this.apiRequest<{ progress: WaecLearnerProgress }>("/api/waec/settings/threshold", {
      method: "PATCH",
      body: JSON.stringify({ masteryThresholdPct })
    });
    this.mirrorToFirestore("waecLearnerProgress", res.progress.accountEmail, res.progress).catch(() => {});
    return res.progress;
  }

  public async toggleBookmark(questionId: string): Promise<{ bookmarked: boolean; bookmarkedQuestionIds: string[] }> {
    return this.apiRequest("/api/waec/bookmarks/toggle", {
      method: "POST",
      body: JSON.stringify({ questionId })
    });
  }

  public async getFlashcards(subject: WaecSubjectId | "all" = "all"): Promise<WaecFlashcardsResponse> {
    return this.apiRequest(`/api/waec/flashcards?subject=${encodeURIComponent(String(subject))}`);
  }

  public async reviewFlashcard(
    cardId: string,
    confidence: "again" | "hard" | "good" | "easy"
  ): Promise<WaecFlashcardSchedule> {
    const res = await this.apiRequest<{ schedule: WaecFlashcardSchedule }>("/api/waec/flashcards/review", {
      method: "POST",
      body: JSON.stringify({ cardId, confidence })
    });
    return res.schedule;
  }

  public async submitQuestionReport(body: {
    questionId: string;
    issueType: WaecReportIssueType;
    description: string;
  }): Promise<WaecQuestionReport> {
    const res = await this.apiRequest<{ report: WaecQuestionReport }>("/api/waec/reports", {
      method: "POST",
      body: JSON.stringify(body)
    });
    this.mirrorToFirestore("waecQuestionReports", res.report.reportId, res.report).catch(() => {});
    return res.report;
  }

  public async listReports(status = "all"): Promise<WaecQuestionReport[]> {
    const res = await this.apiRequest<{ reports: WaecQuestionReport[] }>(
      `/api/waec/reports?status=${encodeURIComponent(status)}`
    );
    return res.reports;
  }

  public async resolveReport(
    reportId: string,
    status: "resolved" | "dismissed",
    resolutionNote: string
  ): Promise<WaecQuestionReport> {
    const res = await this.apiRequest<{ report: WaecQuestionReport }>(
      `/api/waec/reports/${encodeURIComponent(reportId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status, resolutionNote })
      }
    );
    return res.report;
  }

  public async listBankForStaff(filters: {
    subject?: string;
    reviewStatus?: string;
    classification?: string;
    permissionStatus?: string;
    search?: string;
  } = {}): Promise<WaecQuestionRecord[]> {
    const params = new URLSearchParams();
    if (filters.subject) params.set("subject", filters.subject);
    if (filters.reviewStatus) params.set("reviewStatus", filters.reviewStatus);
    if (filters.classification) params.set("classification", filters.classification);
    if (filters.permissionStatus) params.set("permissionStatus", filters.permissionStatus);
    if (filters.search) params.set("search", filters.search);
    const res = await this.apiRequest<{ questions: WaecQuestionRecord[] }>(
      `/api/waec/bank?${params.toString()}`
    );
    return res.questions;
  }

  public async checkDuplicates(subject: string, stem: string, excludeQuestionId?: string) {
    return this.apiRequest<{ matches: Array<{ questionId: string; stem: string; similarity: number }> }>(
      "/api/waec/bank/duplicate-check",
      {
        method: "POST",
        body: JSON.stringify({ subject, stem, excludeQuestionId })
      }
    );
  }

  public async createBankQuestion(body: Partial<WaecQuestionRecord>): Promise<WaecQuestionRecord> {
    const res = await this.apiRequest<{ question: WaecQuestionRecord }>("/api/waec/bank", {
      method: "POST",
      body: JSON.stringify(body)
    });
    this.mirrorToFirestore("waecQuestionBank", res.question.questionId, res.question).catch(() => {});
    return res.question;
  }

  public async updateBankQuestion(
    questionId: string,
    body: Partial<WaecQuestionRecord> & { changeNote?: string }
  ): Promise<WaecQuestionRecord> {
    const res = await this.apiRequest<{ question: WaecQuestionRecord }>(
      `/api/waec/bank/${encodeURIComponent(questionId)}`,
      {
        method: "PUT",
        body: JSON.stringify(body)
      }
    );
    this.mirrorToFirestore("waecQuestionBank", res.question.questionId, res.question).catch(() => {});
    return res.question;
  }

  public async reviewBankQuestion(
    questionId: string,
    body: {
      reviewStatus?: "draft" | "approved" | "rejected";
      active?: boolean;
      permissionStatus?: "verified" | "pending_rights" | "restricted";
    }
  ): Promise<WaecQuestionRecord> {
    const res = await this.apiRequest<{ question: WaecQuestionRecord }>(
      `/api/waec/bank/${encodeURIComponent(questionId)}/review`,
      {
        method: "PATCH",
        body: JSON.stringify(body)
      }
    );
    this.mirrorToFirestore("waecQuestionBank", res.question.questionId, res.question).catch(() => {});
    return res.question;
  }

  // =========================================================================
  // TEXTBOOK-TO-MASTERY-UNIT MIGRATION REGISTER CLIENT METHODS
  // =========================================================================

  public async getMigrationOverview(): Promise<TextbookMigrationOverviewResponse> {
    return this.apiRequest<TextbookMigrationOverviewResponse>("/api/waec/migrations");
  }

  public async ingestMigrationDocx(
    migrationId: string,
    file: File
  ): Promise<{
    entry: TextbookMigrationRegisterEntry;
    ingestedChapters: MigratedChapterUnitRecord[];
    excludedBoundaryChaptersDetected: number[];
  }> {
    const buffer = await file.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    let binary = "";
    const chunkSize = 0x8000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
    }
    const docxBase64 = btoa(binary);

    return this.apiRequest(`/api/waec/migrations/${encodeURIComponent(migrationId)}/ingest-docx`, {
      method: "POST",
      body: JSON.stringify({
        fileName: file.name,
        mimeType: file.type,
        docxBase64
      })
    });
  }

  public async validateMigrationChapter(
    migrationId: string,
    chapterNumber: number
  ): Promise<{ entry: TextbookMigrationRegisterEntry; chapter: MigratedChapterUnitRecord }> {
    return this.apiRequest(
      `/api/waec/migrations/${encodeURIComponent(migrationId)}/chapters/${chapterNumber}/validate`,
      { method: "POST" }
    );
  }

  public async publishMigrationChapter(
    migrationId: string,
    chapterNumber: number
  ): Promise<{ entry: TextbookMigrationRegisterEntry; chapter: MigratedChapterUnitRecord }> {
    return this.apiRequest(
      `/api/waec/migrations/${encodeURIComponent(migrationId)}/chapters/${chapterNumber}/publish`,
      { method: "POST" }
    );
  }

  public async publishAllValidatedMigrationChapters(
    migrationId: string
  ): Promise<{ entry: TextbookMigrationRegisterEntry; publishedChaptersCount: number }> {
    return this.apiRequest(`/api/waec/migrations/${encodeURIComponent(migrationId)}/publish`, {
      method: "POST"
    });
  }

  public async resolveMigrationIssue(
    migrationId: string,
    issueId: string,
    resolutionNote?: string
  ): Promise<{ entry: TextbookMigrationRegisterEntry }> {
    return this.apiRequest(
      `/api/waec/migrations/${encodeURIComponent(migrationId)}/issues/${encodeURIComponent(issueId)}/resolve`,
      {
        method: "POST",
        body: JSON.stringify({ resolutionNote })
      }
    );
  }

  // =========================================================================
  // TEACHER COHORT ANALYTICS & STUDENT UNIT / REMEDIATION ASSIGNMENTS
  // =========================================================================

  public async getTeacherCohortAnalytics(): Promise<WaecTeacherCohortAnalytics> {
    const res = await this.apiRequest<{ analytics: WaecTeacherCohortAnalytics }>("/api/waec/teacher/analytics");
    return res.analytics;
  }

  public async listLearnersForStaff(): Promise<
    Array<{ email: string; fullName: string; role: string; status: string; targetLevel?: string }>
  > {
    const res = await this.apiRequest<{
      learners: Array<{ email: string; fullName: string; role: string; status: string; targetLevel?: string }>;
    }>("/api/waec/teacher/learners");
    return res.learners;
  }

  public async listUnitAssignments(studentEmail?: string): Promise<WaecUnitAssignmentRecord[]> {
    const qs = studentEmail ? `?studentEmail=${encodeURIComponent(studentEmail)}` : "";
    const res = await this.apiRequest<{ assignments: WaecUnitAssignmentRecord[] }>(`/api/waec/assignments${qs}`);
    return res.assignments;
  }

  public async createUnitAssignment(body: {
    studentEmail: string;
    subject: WaecSubjectId;
    topicId: string;
    kind?: "learning_unit" | "remediation";
    note?: string;
    dueDate?: string;
  }): Promise<WaecUnitAssignmentRecord> {
    const res = await this.apiRequest<{ assignment: WaecUnitAssignmentRecord }>("/api/waec/assignments", {
      method: "POST",
      body: JSON.stringify(body)
    });
    this.mirrorToFirestore("waecUnitAssignments", res.assignment.assignmentId, res.assignment).catch(() => {});
    return res.assignment;
  }

  public async updateUnitAssignmentStatus(
    assignmentId: string,
    status: "assigned" | "in_progress" | "completed"
  ): Promise<WaecUnitAssignmentRecord> {
    const res = await this.apiRequest<{ assignment: WaecUnitAssignmentRecord }>(
      `/api/waec/assignments/${encodeURIComponent(assignmentId)}`,
      {
        method: "PATCH",
        body: JSON.stringify({ status })
      }
    );
    return res.assignment;
  }
}

export const waecService = new WaecSs3ClientService();
