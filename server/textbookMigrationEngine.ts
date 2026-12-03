/**
 * MOOS ACADEMY — TEXTBOOK-TO-MASTERY-UNIT MIGRATION ENGINE
 *
 * Implements the MOOS Academy Founder Directive for porting completed textbook
 * manuscripts (.docx) into the existing Mastery Units infrastructure:
 * - Wave 1 (Immediate): JSS1 Mathematics Premium Textbook (20 chapters, v3 docx)
 *   Author: MAHRUF DAMILARE OSO · Imprint: MOOS Academy
 * - Wave 2 (Gated on Wave 1 verification): C.E.E.M. English Textbook (Chapters 1–26; Ch 27 excluded)
 * - Wave 3 (Readiness Register only, blocked until approved): 9 titles
 *
 * Non-negotiable safeguards:
 * 1. Never invent, summarize, or fabricate missing textbook chapters (especially Ch 27).
 * 2. Separate ingestion & validation from learner publication (unpublished chapters stay invisible).
 * 3. Resumable checkpointed idempotent ingestion by (migrationId, chapterNumber).
 * 4. Flag unsupported binary diagrams/tables/missing answer keys rather than discarding silently.
 */

import crypto from "crypto";
import fs from "fs";
import path from "path";
import mammoth from "mammoth";
import type { VerifiedAuthSession } from "../src/types/emailAllowlist";
import type {
  MigratedChapterUnitRecord,
  TextbookChapterReconciliationReport,
  TextbookDefinitionItem,
  TextbookExtractedAssessmentSeed,
  TextbookMigrationIssue,
  TextbookMigrationOverviewResponse,
  TextbookMigrationRegisterEntry,
  TextbookMigrationSourceArtifact,
  TextbookMigrationStatus,
  WaecDifficulty,
  WaecLessonSection,
  WaecOptionKey,
  WaecQuestionRecord,
  WaecSubjectDefinition,
  WaecTopicDefinition,
  WaecWorkedExample
} from "../src/types/waecSs3";

export interface ChapterCheckpointInput {
  chapterNumber: number;
  chapterTitle: string;
  introduction?: string;
  learningObjectives?: string[];
  subtopics?: string[];
  lessonSections?: WaecLessonSection[];
  definitions?: TextbookDefinitionItem[];
  workedExamples?: WaecWorkedExample[];
  guidedActivities?: string[];
  independentPractice?: string[];
  revisionNotes?: string[];
  frequentlyMisunderstoodConcepts?: string[];
  tablesHtml?: string[];
  figureReferences?: string[];
  assessmentSeeds?: Array<Partial<TextbookExtractedAssessmentSeed> & { stem: string }>;
  rawSourceText?: string;
  rawSourceHtml?: string;
  unsupportedElements?: Array<{
    category?: TextbookMigrationIssue["category"];
    severity?: "blocking" | "warning";
    description: string;
    sourceExcerpt?: string;
  }>;
  sourceArtifact?: Partial<TextbookMigrationSourceArtifact>;
}

interface PersistedMigrationState {
  version: number;
  savedAt: string;
  register: TextbookMigrationRegisterEntry[];
  chapters: MigratedChapterUnitRecord[];
}

function resolveDefaultMigrationPersistencePath(): string | null {
  if (
    process.env.MOOS_TEXTBOOK_MIGRATION_PATH &&
    process.env.MOOS_TEXTBOOK_MIGRATION_PATH.trim().length > 0
  ) {
    return path.resolve(process.env.MOOS_TEXTBOOK_MIGRATION_PATH.trim());
  }
  if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
    return null;
  }
  return path.resolve(process.cwd(), ".data", "moos-textbook-migrations.json");
}

function isStaffRole(session: VerifiedAuthSession): boolean {
  return session.role === "teacher" || session.role === "admin" || session.role === "owner";
}

function normalizeEmail(email: string): string {
  return (email || "").trim().toLowerCase();
}

function stripHtml(html: string): string {
  return (html || "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function countWords(text: string): number {
  const cleaned = (text || "").trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

function createInitialRegister(): TextbookMigrationRegisterEntry[] {
  const now = new Date().toISOString();
  return [
    {
      migrationId: "mig-jss1-math-v3",
      code: "jss1-math",
      textbookTitle: "JSS1 Mathematics Premium Textbook",
      subject: "jss1_mathematics",
      subjectDisplayName: "JSS1 Mathematics",
      educationalLevel: "JSS1",
      wave: 1,
      authorByline: "MAHRUF DAMILARE OSO",
      imprint: "MOOS Academy",
      sourceManuscriptLabel: "JSS1 Mathematics Premium Textbook — Final Version 3 Word document (.docx)",
      readinessEligible: true,
      totalAuthorisedChapters: 20,
      maxAuthorisedChapter: 20,
      chaptersIngested: 0,
      chaptersValidated: 0,
      chaptersPublished: 0,
      lastCheckpointedChapter: null,
      outstandingIssuesCount: 0,
      assessmentIntegrationStatus: "not_started",
      masteryIntegrationStatus: "not_started",
      remediationIntegrationStatus: "not_started",
      overallStatus: "NOT STARTED",
      issues: [],
      updatedAt: now
    },
    {
      migrationId: "mig-ceem-english-ch1-26",
      code: "ceem-eng",
      textbookTitle: "C.E.E.M. English Textbook",
      subject: "ceem_english",
      subjectDisplayName: "C.E.E.M. English Language",
      educationalLevel: "Primary / Common Entrance (C.E.E.M.)",
      wave: 2,
      authorByline: "MAHRUF DAMILARE OSO",
      imprint: "MOOS Academy",
      sourceManuscriptLabel: "C.E.E.M. English Textbook Word manuscript (.docx, Chapters 1–26 inclusive)",
      readinessEligible: true,
      prerequisiteMigrationId: "mig-jss1-math-v3",
      totalAuthorisedChapters: 26,
      maxAuthorisedChapter: 26,
      excludedBoundaryNote:
        "Chapters 1–26 inclusive are authorised. Chapter 27 remains in production and MUST NOT be invented, anticipated, or ingested.",
      chaptersIngested: 0,
      chaptersValidated: 0,
      chaptersPublished: 0,
      lastCheckpointedChapter: null,
      outstandingIssuesCount: 0,
      assessmentIntegrationStatus: "not_started",
      masteryIntegrationStatus: "not_started",
      remediationIntegrationStatus: "not_started",
      overallStatus: "NOT STARTED",
      issues: [],
      updatedAt: now
    },
    ...[
      { id: "mig-wave3-primary-math", code: "pri-math", title: "Primary Mathematics", subj: "primary_mathematics", display: "Primary Mathematics", level: "Primary" },
      { id: "mig-wave3-science", code: "sci", title: "Science", subj: "science", display: "Science", level: "Primary / Basic Science" },
      { id: "mig-wave3-ict", code: "ict", title: "ICT", subj: "ict", display: "ICT", level: "Primary / JSS" },
      { id: "mig-wave3-verbal", code: "verbal", title: "Verbal Reasoning", subj: "verbal_reasoning", display: "Verbal Reasoning", level: "Primary / Common Entrance" },
      { id: "mig-wave3-gk", code: "gk", title: "General Knowledge", subj: "general_knowledge", display: "General Knowledge", level: "Primary / Common Entrance" },
      { id: "mig-wave3-social-studies", code: "sos", title: "Social Studies", subj: "social_studies", display: "Social Studies", level: "Primary / JSS" },
      { id: "mig-wave3-civic", code: "civic", title: "Civic Education", subj: "civic_education", display: "Civic Education", level: "Primary / JSS" },
      { id: "mig-wave3-security", code: "sec", title: "Security Education", subj: "security_education", display: "Security Education", level: "Primary / JSS" },
      { id: "mig-wave3-phe", code: "phe", title: "Physical and Health Education", subj: "phe", display: "Physical and Health Education", level: "Primary / JSS" }
    ].map((item) => ({
      migrationId: item.id,
      code: item.code,
      textbookTitle: item.title,
      subject: item.subj,
      subjectDisplayName: item.display,
      educationalLevel: item.level,
      wave: 3 as const,
      authorByline: "MAHRUF DAMILARE OSO",
      imprint: "MOOS Academy",
      sourceManuscriptLabel: "Pending manuscript completion and formal founder approval (Wave 3).",
      readinessEligible: false,
      totalAuthorisedChapters: 0,
      maxAuthorisedChapter: 0,
      excludedBoundaryNote:
        "Excluded from initial migration until manuscript is completed, reviewed, and formally approved. No placeholder chapters permitted.",
      chaptersIngested: 0,
      chaptersValidated: 0,
      chaptersPublished: 0,
      lastCheckpointedChapter: null,
      outstandingIssuesCount: 0,
      assessmentIntegrationStatus: "blocked" as const,
      masteryIntegrationStatus: "blocked" as const,
      remediationIntegrationStatus: "blocked" as const,
      overallStatus: "BLOCKED" as const,
      issues: [],
      updatedAt: now
    }))
  ];
}

export class TextbookMigrationEngine {
  private static instance: TextbookMigrationEngine;
  private register: Map<string, TextbookMigrationRegisterEntry> = new Map();
  private chapters: Map<string, MigratedChapterUnitRecord> = new Map();
  private persistenceFilePath: string | null = null;

  private constructor() {
    this.persistenceFilePath = resolveDefaultMigrationPersistencePath();
    this.seedRegister();
    this.loadPersistedState();
  }

  public static getInstance(): TextbookMigrationEngine {
    if (!TextbookMigrationEngine.instance) {
      TextbookMigrationEngine.instance = new TextbookMigrationEngine();
    }
    return TextbookMigrationEngine.instance;
  }

  public resetForTesting(): void {
    this.chapters.clear();
    this.seedRegister();
  }

  private seedRegister(): void {
    this.register.clear();
    for (const entry of createInitialRegister()) {
      this.register.set(entry.migrationId, {
        ...entry,
        issues: [...entry.issues]
      });
    }
  }

  private chapterKey(migrationId: string, chapterNumber: number): string {
    return `${migrationId}::ch-${chapterNumber}`;
  }

  private topicIdFor(entry: TextbookMigrationRegisterEntry, chapterNumber: number): string {
    return `mig-${entry.code}-ch-${chapterNumber}`;
  }

  private loadPersistedState(): void {
    if (!this.persistenceFilePath) return;
    try {
      if (!fs.existsSync(this.persistenceFilePath)) return;
      const raw = fs.readFileSync(this.persistenceFilePath, "utf8");
      if (!raw.trim()) return;
      const parsed = JSON.parse(raw) as PersistedMigrationState;
      if (Array.isArray(parsed.register)) {
        for (const r of parsed.register) {
          if (r && r.migrationId && this.register.has(r.migrationId)) {
            this.register.set(r.migrationId, r);
          }
        }
      }
      if (Array.isArray(parsed.chapters)) {
        for (const ch of parsed.chapters) {
          if (ch && ch.migrationId && Number.isInteger(ch.chapterNumber)) {
            this.chapters.set(this.chapterKey(ch.migrationId, ch.chapterNumber), ch);
          }
        }
      }
      for (const id of this.register.keys()) {
        this.recalculateEntrySummary(id);
      }
    } catch (err) {
      console.error("[TextbookMigrationEngine] Failed to load persisted migration state:", err);
    }
  }

  private persistState(): void {
    if (!this.persistenceFilePath) return;
    try {
      const dir = path.dirname(this.persistenceFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      const payload: PersistedMigrationState = {
        version: 1,
        savedAt: new Date().toISOString(),
        register: Array.from(this.register.values()),
        chapters: Array.from(this.chapters.values())
      };
      const tmp = `${this.persistenceFilePath}.tmp`;
      fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), "utf8");
      fs.renameSync(tmp, this.persistenceFilePath);
    } catch (err) {
      console.error("[TextbookMigrationEngine] Failed to persist migration state:", err);
    }
  }

  private getChaptersForMigration(migrationId: string): MigratedChapterUnitRecord[] {
    return Array.from(this.chapters.values())
      .filter((c) => c.migrationId === migrationId)
      .sort((a, b) => a.chapterNumber - b.chapterNumber);
  }

  private recalculateEntrySummary(migrationId: string): void {
    const entry = this.register.get(migrationId);
    if (!entry) return;

    const list = this.getChaptersForMigration(migrationId);
    const ingested = list.length;
    const validated = list.filter(
      (c) => c.chapterStatus === "VALIDATED" || c.chapterStatus === "PUBLISHED"
    ).length;
    const published = list.filter((c) => c.chapterStatus === "PUBLISHED" && c.publishedToLearner).length;
    const lastCh = list.length > 0 ? Math.max(...list.map((c) => c.chapterNumber)) : null;

    const unresolvedIssues = entry.issues.filter((i) => !i.resolved);
    const hasBlockingIssues = unresolvedIssues.some((i) => i.severity === "blocking");

    entry.chaptersIngested = ingested;
    entry.chaptersValidated = validated;
    entry.chaptersPublished = published;
    entry.lastCheckpointedChapter = lastCh;
    entry.outstandingIssuesCount = unresolvedIssues.length;

    if (!entry.readinessEligible) {
      entry.overallStatus = "BLOCKED";
      entry.assessmentIntegrationStatus = "blocked";
      entry.masteryIntegrationStatus = "blocked";
      entry.remediationIntegrationStatus = "blocked";
    } else if (ingested === 0) {
      entry.overallStatus = hasBlockingIssues ? "BLOCKED" : "NOT STARTED";
      entry.assessmentIntegrationStatus = "not_started";
      entry.masteryIntegrationStatus = "not_started";
      entry.remediationIntegrationStatus = "not_started";
    } else if (published === entry.totalAuthorisedChapters && entry.totalAuthorisedChapters > 0) {
      entry.overallStatus = "PUBLISHED";
      entry.assessmentIntegrationStatus = "published";
      entry.masteryIntegrationStatus = "published";
      entry.remediationIntegrationStatus = "published";
    } else if (validated === entry.totalAuthorisedChapters && entry.totalAuthorisedChapters > 0) {
      entry.overallStatus = hasBlockingIssues ? "VALIDATION IN PROGRESS" : "VALIDATED";
      entry.assessmentIntegrationStatus = "verified";
      entry.masteryIntegrationStatus = "verified";
      entry.remediationIntegrationStatus = "verified";
    } else if (validated > 0) {
      entry.overallStatus = "VALIDATION IN PROGRESS";
      entry.assessmentIntegrationStatus = "in_progress";
      entry.masteryIntegrationStatus = "in_progress";
      entry.remediationIntegrationStatus = "in_progress";
    } else if (ingested < entry.totalAuthorisedChapters) {
      entry.overallStatus = "INGESTION IN PROGRESS";
      entry.assessmentIntegrationStatus = "in_progress";
      entry.masteryIntegrationStatus = "in_progress";
      entry.remediationIntegrationStatus = "in_progress";
    } else {
      entry.overallStatus = "INGESTED";
      entry.assessmentIntegrationStatus = "in_progress";
      entry.masteryIntegrationStatus = "in_progress";
      entry.remediationIntegrationStatus = "in_progress";
    }

    entry.updatedAt = new Date().toISOString();
    this.register.set(migrationId, entry);
  }

  public getOverview(session?: VerifiedAuthSession): {
    statusCode: number;
    error?: string;
  } & Partial<TextbookMigrationOverviewResponse> {
    if (session && !isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required for migration register." };
    }
    const register = Array.from(this.register.values()).sort((a, b) => a.wave - b.wave);
    const chaptersByMigration: Record<string, MigratedChapterUnitRecord[]> = {};
    for (const entry of register) {
      chaptersByMigration[entry.migrationId] = this.getChaptersForMigration(entry.migrationId);
    }
    return {
      statusCode: 200,
      register,
      chaptersByMigration
    };
  }

  private checkAuthorisedPrerequisiteAndReadiness(
    entry: TextbookMigrationRegisterEntry
  ): { ok: true } | { ok: false; statusCode: number; error: string } {
    if (!entry.readinessEligible || entry.wave === 3) {
      return {
        ok: false,
        statusCode: 403,
        error: `Wave 3 Guardrail: "${entry.textbookTitle}" is pending manuscript completion and formal approval. Placeholder chapters and premature ingestion are blocked.`
      };
    }

    if (entry.prerequisiteMigrationId) {
      const prereq = this.register.get(entry.prerequisiteMigrationId);
      const prereqReady =
        prereq &&
        (prereq.overallStatus === "VALIDATED" || prereq.overallStatus === "PUBLISHED") &&
        prereq.chaptersValidated >= prereq.totalAuthorisedChapters;
      if (!prereqReady) {
        return {
          ok: false,
          statusCode: 409,
          error: `Wave Sequence Guardrail: "${entry.textbookTitle}" (Wave ${entry.wave}) cannot begin until Wave 1 ("${prereq?.textbookTitle || entry.prerequisiteMigrationId}") has completed all ${prereq?.totalAuthorisedChapters || 20} chapters and passed validation.`
        };
      }
    }

    return { ok: true };
  }

  private buildChapterUnitAndReconciliation(
    entry: TextbookMigrationRegisterEntry,
    input: ChapterCheckpointInput,
    existing?: MigratedChapterUnitRecord
  ): {
    chapter: MigratedChapterUnitRecord;
    newIssues: TextbookMigrationIssue[];
  } {
    const now = new Date().toISOString();
    const chNum = input.chapterNumber;
    const topicId = this.topicIdFor(entry, chNum);
    const unitCode = `${entry.code.toUpperCase()}-CH${String(chNum).padStart(2, "0")}`;

    const introduction = (input.introduction || "").trim();
    const learningObjectives = (input.learningObjectives || []).map((s) => s.trim()).filter(Boolean);
    const subtopics = (input.subtopics || []).map((s) => s.trim()).filter(Boolean);
    const lessonSections = (input.lessonSections || []).filter(
      (s) => s && (s.explanation?.trim() || s.keyRule?.trim())
    );
    const definitions = (input.definitions || []).filter((d) => d.term?.trim() && d.definition?.trim());
    const workedExamples = (input.workedExamples || []).filter(
      (w) => w.problemStatement?.trim() && Array.isArray(w.steps) && w.steps.length > 0
    );
    const guidedActivities = (input.guidedActivities || []).map((s) => s.trim()).filter(Boolean);
    const independentPractice = (input.independentPractice || []).map((s) => s.trim()).filter(Boolean);
    const revisionNotes = (input.revisionNotes || []).map((s) => s.trim()).filter(Boolean);
    const tablesHtml = (input.tablesHtml || []).filter((t) => t.trim().length > 0);
    const figureReferences = (input.figureReferences || []).map((s) => s.trim()).filter(Boolean);

    const rawText =
      input.rawSourceText?.trim() ||
      [
        `Chapter ${chNum}: ${input.chapterTitle}`,
        introduction,
        ...learningObjectives,
        ...definitions.map((d) => `${d.term}: ${d.definition}`),
        ...lessonSections.map((s) => `${s.heading}\n${s.keyRule}\n${s.explanation}`),
        ...workedExamples.map((w) => `${w.title}\n${w.problemStatement}\n${w.steps.join("\n")}\nAnswer: ${w.finalAnswer}`),
        ...guidedActivities,
        ...independentPractice,
        ...revisionNotes
      ]
        .filter(Boolean)
        .join("\n\n");

    const sourceWordCount = countWords(rawText);

    const assessmentSeeds: TextbookExtractedAssessmentSeed[] = (input.assessmentSeeds || [])
      .filter((q) => q.stem && q.stem.trim().length >= 8)
      .map((q, idx) => {
        const qId = q.questionId || `${topicId}-tbq-${idx + 1}`;
        const format = q.questionFormat || (q.options?.A && q.options?.B ? "objective_mcq" : "structured_theory");
        return {
          questionId: qId,
          questionFormat: format,
          classification:
            q.classification === "supplementary_moos_practice"
              ? "supplementary_moos_practice"
              : "textbook_exercise",
          stem: q.stem.trim(),
          mathExpression: q.mathExpression?.trim() || undefined,
          options: format === "objective_mcq" ? q.options : undefined,
          correctOption:
            format === "objective_mcq" && q.correctOption && ["A", "B", "C", "D"].includes(q.correctOption)
              ? q.correctOption
              : undefined,
          modelAnswerText: q.modelAnswerText?.trim() || undefined,
          workedSolution:
            Array.isArray(q.workedSolution) && q.workedSolution.length > 0
              ? q.workedSolution
              : q.modelAnswerText
              ? [q.modelAnswerText]
              : [],
          underlyingConcept: q.underlyingConcept?.trim() || input.chapterTitle,
          difficulty: (q.difficulty as WaecDifficulty) || "foundational"
        };
      });

    const newIssues: TextbookMigrationIssue[] = [];
    if (Array.isArray(input.unsupportedElements)) {
      for (const el of input.unsupportedElements) {
        newIssues.push({
          issueId: `iss-${entry.code}-ch${chNum}-${crypto.randomUUID().slice(0, 6)}`,
          chapterNumber: chNum,
          category: el.category || "unsupported_element",
          severity: el.severity || "warning",
          description: el.description,
          sourceExcerpt: el.sourceExcerpt,
          resolved: false,
          detectedAt: now
        });
      }
    }

    // Check assessment answer key completeness
    for (const seed of assessmentSeeds) {
      if (seed.questionFormat === "objective_mcq" && !seed.correctOption) {
        newIssues.push({
          issueId: `iss-${entry.code}-ch${chNum}-${crypto.randomUUID().slice(0, 6)}`,
          chapterNumber: chNum,
          category: "missing_answer_key",
          severity: "blocking",
          description: `Extracted MCQ "${seed.stem.slice(0, 70)}..." has no verified answer key in source manuscript.`,
          resolved: false,
          detectedAt: now
        });
      }
    }

    const titleOnlyStubDetected =
      sourceWordCount < 25 || (lessonSections.length === 0 && workedExamples.length === 0 && introduction.length < 30);

    const missingRequiredElements: string[] = [];
    if (!introduction) missingRequiredElements.push("Chapter introduction");
    if (learningObjectives.length === 0) missingRequiredElements.push("Learning objectives");
    if (lessonSections.length === 0) missingRequiredElements.push("Substantive instructional explanations");
    if (workedExamples.length === 0 && guidedActivities.length === 0) {
      missingRequiredElements.push("Worked examples or guided learning activities");
    }
    if (assessmentSeeds.length === 0 && independentPractice.length === 0) {
      missingRequiredElements.push("End-of-chapter exercises or assessment items");
    }

    const warnings: string[] = [];
    if (definitions.length === 0) warnings.push("No explicit key terminology/definitions block extracted.");
    if (revisionNotes.length === 0) warnings.push("No revision summary block detected.");
    if (figureReferences.length > 0) {
      warnings.push(`${figureReferences.length} diagram/figure reference(s) flagged for visual asset check.`);
    }

    const blockingCount = newIssues.filter((i) => i.severity === "blocking" && !i.resolved).length;
    const passedReconciliation =
      !titleOnlyStubDetected &&
      lessonSections.length > 0 &&
      learningObjectives.length > 0 &&
      blockingCount === 0;

    const reconciliation: TextbookChapterReconciliationReport = {
      chapterNumber: chNum,
      chapterTitle: input.chapterTitle.trim(),
      sourceWordCount,
      sourceSectionsDetected:
        lessonSections.length + workedExamples.length + (introduction ? 1 : 0) + (learningObjectives.length > 0 ? 1 : 0),
      migratedLessonSectionsCount: lessonSections.length,
      hasIntroduction: Boolean(introduction),
      hasLearningObjectives: learningObjectives.length > 0,
      hasExplanations: lessonSections.length > 0,
      hasDefinitions: definitions.length > 0,
      hasWorkedExamples: workedExamples.length > 0,
      hasGuidedActivities: guidedActivities.length > 0,
      hasIndependentPractice: independentPractice.length > 0,
      hasRevisionSummary: revisionNotes.length > 0,
      hasEndOfChapterAssessment: assessmentSeeds.length > 0,
      tablesPreservedCount: tablesHtml.length,
      figureReferencesCount: figureReferences.length,
      unresolvedBlockingIssuesCount: blockingCount,
      titleOnlyStubDetected,
      passedReconciliation,
      missingRequiredElements,
      warnings
    };

    const contentHashSha256 = crypto
      .createHash("sha256")
      .update(`${input.chapterTitle}|${rawText}`)
      .digest("hex");

    const chapter: MigratedChapterUnitRecord = {
      migrationId: entry.migrationId,
      chapterNumber: chNum,
      topicId,
      subject: entry.subject,
      unitCode,
      chapterTitle: input.chapterTitle.trim(),
      subtopics: subtopics.length > 0 ? subtopics : [input.chapterTitle.trim()],
      introduction: introduction || `${entry.textbookTitle} — Chapter ${chNum}: ${input.chapterTitle.trim()}.`,
      learningObjectives,
      lessonSections,
      definitions,
      workedExamples,
      guidedActivities,
      independentPractice,
      revisionNotes,
      frequentlyMisunderstoodConcepts:
        (input.frequentlyMisunderstoodConcepts || []).map((s) => s.trim()).filter(Boolean),
      tablesHtml,
      figureReferences,
      assessmentSeeds,
      linkedQuestionIds: assessmentSeeds.map((s) => s.questionId),
      rawSourceText: rawText,
      rawSourceHtml: input.rawSourceHtml,
      contentHashSha256,
      chapterStatus: "INGESTED",
      publishedToLearner: false, // Never publish silently upon ingestion
      reconciliation,
      ingestedAt: now,
      checkpointVersion: (existing?.checkpointVersion || 0) + 1
    };

    return { chapter, newIssues };
  }

  /**
   * Parses raw text & HTML (from mammoth .docx conversion) into chapter checkpoint inputs
   * while preserving tables, equations/text, definitions, worked examples, exercises,
   * and flagging unsupported images/drawings or out-of-boundary chapters.
   */
  public parseDocxExtractedContent(
    entry: TextbookMigrationRegisterEntry,
    rawText: string,
    rawHtml: string
  ): {
    chapters: ChapterCheckpointInput[];
    detectedChapterNumbers: number[];
    excludedBoundaryChaptersDetected: number[];
    globalIssues: TextbookMigrationIssue[];
  } {
    const now = new Date().toISOString();
    const globalIssues: TextbookMigrationIssue[] = [];

    // Detect embedded raster images or OLE objects in HTML that cannot become native vector content cleanly
    const imgMatches = rawHtml.match(/<img[^>]*>/gi) || [];
    if (imgMatches.length > 0) {
      globalIssues.push({
        issueId: `iss-${entry.code}-img-${crypto.randomUUID().slice(0, 6)}`,
        chapterNumber: null,
        category: "unparsed_diagram_or_image",
        severity: "warning",
        description: `Detected ${imgMatches.length} embedded binary image(s) in Word manuscript; flagged for diagram verification so visual content is not silently lost.`,
        resolved: false,
        detectedAt: now
      });
    }

    // Split HTML & rawText by Chapter headings ("Chapter 1: ...", "CHAPTER 2 ...")
    const lines = rawText.replace(/\r\n/g, "\n").split("\n");
    const chapterSlices: Array<{ num: number; title: string; lines: string[] }> = [];
    let current: { num: number; title: string; lines: string[] } | null = null;

    const chapterHeadingRegex = /^\s*(?:CHAPTER|Chapter)\s+(\d+)\b(?:\s*[:.\-–—]\s*(.+))?$/;
    for (const line of lines) {
      const m = line.match(chapterHeadingRegex);
      if (m) {
        if (current) chapterSlices.push(current);
        const num = Number(m[1]);
        const title = (m[2] || `Chapter ${num}`).trim();
        current = { num, title, lines: [] };
      } else if (current) {
        current.lines.push(line);
      }
    }
    if (current) chapterSlices.push(current);

    // Extract HTML tables per chapter chunk if HTML contains <table> blocks
    const htmlSectionsByChapter = new Map<number, string>();
    const htmlChapterRegex = /(<h[1-3][^>]*>\s*(?:CHAPTER|Chapter)\s+(\d+)\b[\s\S]*?)(?=<h[1-3][^>]*>\s*(?:CHAPTER|Chapter)\s+\d+\b|$)/gi;
    let htmlMatch: RegExpExecArray | null;
    while ((htmlMatch = htmlChapterRegex.exec(rawHtml)) !== null) {
      const chNum = Number(htmlMatch[2]);
      htmlSectionsByChapter.set(chNum, htmlMatch[1]);
    }
    // Fallback: match <p><strong>Chapter N...</strong></p>
    if (htmlSectionsByChapter.size === 0) {
      const allTables = rawHtml.match(/<table[\s\S]*?<\/table>/gi) || [];
      if (allTables.length > 0 && chapterSlices.length > 0) {
        htmlSectionsByChapter.set(chapterSlices[0].num, allTables.join("\n"));
      }
    }

    const detectedChapterNumbers = chapterSlices.map((c) => c.num);
    const excludedBoundaryChaptersDetected: number[] = [];
    const validInputs: ChapterCheckpointInput[] = [];

    for (const slice of chapterSlices) {
      if (slice.num > entry.maxAuthorisedChapter) {
        excludedBoundaryChaptersDetected.push(slice.num);
        globalIssues.push({
          issueId: `iss-${entry.code}-bnd-${slice.num}`,
          chapterNumber: slice.num,
          category: "boundary_violation",
          severity: "warning",
          description: `Chapter ${slice.num} ("${slice.title}") exceeds the authorised boundary (max Chapter ${entry.maxAuthorisedChapter}) and was excluded from ingestion per Founder Directive.`,
          resolved: false,
          detectedAt: now
        });
        continue;
      }

      const chapterHtml = htmlSectionsByChapter.get(slice.num) || "";
      const tablesHtml = chapterHtml.match(/<table[\s\S]*?<\/table>/gi) || [];
      const figureRefs: string[] = [];
      for (const ln of slice.lines) {
        if (/\b(Figure|Diagram|Chart|Graph)\s+\d+/i.test(ln) || /\[(?:diagram|figure|image)[^\]]*\]/i.test(ln)) {
          figureRefs.push(ln.trim());
        }
      }

      const parsed = this.parseChapterTextBlocks(slice.num, slice.title, slice.lines, tablesHtml, figureRefs);
      if (chapterHtml) parsed.rawSourceHtml = chapterHtml;
      if ((chapterHtml.match(/<img[^>]*>/gi) || []).length > 0) {
        parsed.unsupportedElements = [
          ...(parsed.unsupportedElements || []),
          {
            category: "unparsed_diagram_or_image",
            severity: "warning",
            description: `Chapter ${slice.num} contains embedded image tag(s) requiring manual visual review.`
          }
        ];
      }
      validInputs.push(parsed);
    }

    return {
      chapters: validInputs,
      detectedChapterNumbers,
      excludedBoundaryChaptersDetected,
      globalIssues
    };
  }

  private parseChapterTextBlocks(
    chapterNumber: number,
    chapterTitle: string,
    lines: string[],
    tablesHtml: string[],
    figureReferences: string[]
  ): ChapterCheckpointInput {
    type Bucket =
      | "intro"
      | "objectives"
      | "definitions"
      | "explanation"
      | "example"
      | "guided"
      | "practice"
      | "revision"
      | "assessment"
      | "answers";

    const buckets: Record<Bucket, string[]> = {
      intro: [],
      objectives: [],
      definitions: [],
      explanation: [],
      example: [],
      guided: [],
      practice: [],
      revision: [],
      assessment: [],
      answers: []
    };

    let currentBucket: Bucket = "intro";
    for (const rawLine of lines) {
      const ln = rawLine.trim();
      if (!ln) continue;

      const lower = ln.toLowerCase();
      if (/^(?:learning\s+objectives?|objectives?|by\s+the\s+end\s+of)/i.test(lower)) {
        currentBucket = "objectives";
        continue;
      }
      if (/^(?:definitions?|key\s+terms?|vocabulary|terminology)\b/i.test(lower)) {
        currentBucket = "definitions";
        continue;
      }
      if (/^(?:worked\s+examples?|examples?)\b/i.test(lower)) {
        currentBucket = "example";
        buckets.example.push(ln);
        continue;
      }
      if (/^(?:guided\s+activit|class\s*work|activity)\b/i.test(lower)) {
        currentBucket = "guided";
        continue;
      }
      if (/^(?:independent\s+practice|practice\s+activit|drill)\b/i.test(lower)) {
        currentBucket = "practice";
        continue;
      }
      if (/^(?:topic\s+revision|revision\s+summary|chapter\s+summary|summary)\b/i.test(lower)) {
        currentBucket = "revision";
        continue;
      }
      if (/^(?:end[-\s]of[-\s](?:chapter|unit)\s+assessment|assessment|exercises?|review\s+questions?)\b/i.test(lower)) {
        currentBucket = "assessment";
        continue;
      }
      if (/^(?:answers?|answer\s+key|solutions?)\s*:?\s*$/i.test(lower)) {
        currentBucket = "answers";
        continue;
      }
      if (/^(?:introduction|overview)\b/i.test(lower)) {
        currentBucket = "intro";
        continue;
      }
      if (/^(?:concept|topic|lesson|section|rule|explanation)\b/i.test(lower)) {
        currentBucket = "explanation";
      }

      if (currentBucket === "intro" && buckets.intro.length >= 2) {
        currentBucket = "explanation";
      }
      buckets[currentBucket].push(ln);
    }

    const introduction = buckets.intro.join(" ").trim();
    const learningObjectives = buckets.objectives.map((s) => s.replace(/^[-*•\d.)\s]+/, "").trim()).filter(Boolean);

    const definitions: TextbookDefinitionItem[] = buckets.definitions
      .map((s) => s.replace(/^[-*•\d.)\s]+/, ""))
      .map((line) => {
        const idx = line.indexOf(":");
        if (idx > 1 && idx < 60) {
          return { term: line.slice(0, idx).trim(), definition: line.slice(idx + 1).trim() };
        }
        return { term: line.split(/\s+/).slice(0, 3).join(" "), definition: line };
      })
      .filter((d) => d.term && d.definition);

    const explanationBody = buckets.explanation.join("\n").trim();
    const lessonSections: WaecLessonSection[] = [];
    if (explanationBody) {
      const paragraphs = explanationBody.split(/\n{1,}/).filter((p) => p.trim().length > 0);
      lessonSections.push({
        heading: chapterTitle,
        keyRule: paragraphs[0].slice(0, 180),
        explanation: paragraphs.join(" ")
      });
    } else if (introduction.length >= 30) {
      lessonSections.push({
        heading: chapterTitle,
        keyRule: `Core concepts of ${chapterTitle}`,
        explanation: introduction
      });
    }

    const workedExamples: WaecWorkedExample[] = [];
    if (buckets.example.length > 0) {
      const combined = buckets.example.join("\n");
      const exBlocks = combined.split(/(?=Worked\s+Example\s+\d+|Example\s+\d+)/i).filter((b) => b.trim());
      exBlocks.forEach((blk, idx) => {
        const blkLines = blk.split("\n").map((l) => l.trim()).filter(Boolean);
        const title = blkLines[0] || `Worked Example ${idx + 1}`;
        const problem = blkLines[1] || blkLines[0];
        const answerLine = blkLines.find((l) => /^answer\s*[:=]/i.test(l));
        const finalAnswer = answerLine ? answerLine.replace(/^answer\s*[:=]\s*/i, "") : blkLines[blkLines.length - 1];
        const steps = blkLines.slice(1).filter((l) => l !== answerLine);
        workedExamples.push({
          id: `ch${chapterNumber}-ex-${idx + 1}`,
          title,
          problemStatement: problem,
          steps: steps.length > 0 ? steps : [problem],
          finalAnswer,
          examinerTip: "Show every intermediate step clearly as taught in the textbook."
        });
      });
    }

    // Parse answer key hints like "1. B" or "Q1: C"
    const answerMap = new Map<number, string>();
    for (const ansLine of buckets.answers) {
      const m = ansLine.match(/^(?:Q(?:uestion)?\s*)?(\d+)[.):\-\s]+([A-D])\b/i);
      if (m) {
        answerMap.set(Number(m[1]), m[2].toUpperCase());
      }
    }

    // Parse MCQs or theory items in assessment bucket
    const assessmentSeeds: Array<Partial<TextbookExtractedAssessmentSeed> & { stem: string }> = [];
    const assessLines = buckets.assessment;
    let i = 0;
    let qCounter = 0;
    while (i < assessLines.length) {
      const ln = assessLines[i];
      if (/^(?:Q?\d+[.)]\s+|Question\s+\d+)/i.test(ln)) {
        qCounter += 1;
        const stem = ln.replace(/^(?:Q?\d+[.)]\s*|Question\s+\d+\s*[:.)]?\s*)/i, "").trim();
        const opts: Partial<Record<WaecOptionKey, string>> = {};
        let correct: WaecOptionKey | undefined = answerMap.get(qCounter) as WaecOptionKey | undefined;
        let j = i + 1;
        while (j < assessLines.length && !/^(?:Q?\d+[.)]\s+|Question\s+\d+)/i.test(assessLines[j])) {
          const optLine = assessLines[j];
          const optMatch = optLine.match(/^\(?([A-D])[.)]\s+(.+)$/i);
          if (optMatch) {
            opts[optMatch[1].toUpperCase() as WaecOptionKey] = optMatch[2].trim();
          } else if (/^Answer\s*[:=]\s*([A-D])\b/i.test(optLine)) {
            const cm = optLine.match(/^Answer\s*[:=]\s*([A-D])\b/i);
            if (cm) correct = cm[1].toUpperCase() as WaecOptionKey;
          }
          j += 1;
        }
        if (opts.A && opts.B && opts.C && opts.D) {
          assessmentSeeds.push({
            questionFormat: "objective_mcq",
            classification: "textbook_exercise",
            stem,
            options: opts as Record<WaecOptionKey, string>,
            correctOption: correct,
            workedSolution: [`Review ${chapterTitle} worked examples to verify option ${correct || "selected"}.`],
            underlyingConcept: chapterTitle,
            difficulty: "foundational"
          });
        } else if (stem.length >= 10) {
          assessmentSeeds.push({
            questionFormat: "structured_theory",
            classification: "textbook_exercise",
            stem,
            modelAnswerText: answerMap.get(qCounter) || "Refer to textbook worked examples and definitions.",
            workedSolution: ["Apply the chapter principle step-by-step."],
            underlyingConcept: chapterTitle,
            difficulty: "standard"
          });
        }
        i = j;
      } else {
        i += 1;
      }
    }

    return {
      chapterNumber,
      chapterTitle,
      introduction: introduction || `${chapterTitle} — foundational unit migrated from original MOOS Academy textbook.`,
      learningObjectives,
      subtopics: [chapterTitle],
      lessonSections,
      definitions,
      workedExamples,
      guidedActivities: buckets.guided,
      independentPractice: buckets.practice,
      revisionNotes: buckets.revision,
      tablesHtml,
      figureReferences,
      assessmentSeeds,
      rawSourceText: `Chapter ${chapterNumber}: ${chapterTitle}\n${lines.join("\n")}`
    };
  }

  /**
   * Ingests a real Word (.docx) manuscript (base64 buffer) using mammoth, preserving
   * original checksum/metadata and executing checkpointed chapter ingestion.
   */
  public async ingestDocxManuscript(
    session: VerifiedAuthSession,
    migrationId: string,
    payload: {
      fileName: string;
      docxBase64: string;
      mimeType?: string;
    },
    onChapterIngested?: (
      entry: TextbookMigrationRegisterEntry,
      chapter: MigratedChapterUnitRecord
    ) => void
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }

    const gate = this.checkAuthorisedPrerequisiteAndReadiness(entry);
    if (gate.ok === false) {
      return { statusCode: gate.statusCode, error: gate.error };
    }

    if (!payload?.docxBase64 || !payload?.fileName) {
      return { statusCode: 400, error: "fileName and docxBase64 are required." };
    }

    const base64Body = payload.docxBase64.includes(",")
      ? payload.docxBase64.split(",")[1]
      : payload.docxBase64;
    const buffer = Buffer.from(base64Body, "base64");
    if (buffer.length === 0) {
      return { statusCode: 400, error: "Uploaded .docx manuscript buffer is empty." };
    }

    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
    let rawText = "";
    let rawHtml = "";
    try {
      const [textRes, htmlRes] = await Promise.all([
        mammoth.extractRawText({ buffer }),
        mammoth.convertToHtml({ buffer })
      ]);
      rawText = textRes.value || "";
      rawHtml = htmlRes.value || "";
    } catch (err: any) {
      return {
        statusCode: 400,
        error: `Unable to parse .docx manuscript with mammoth: ${err?.message || "Invalid Word document."}`
      };
    }

    const parsed = this.parseDocxExtractedContent(entry, rawText, rawHtml);
    if (parsed.chapters.length === 0) {
      return {
        statusCode: 400,
        error:
          "No valid authorised chapters ('Chapter 1', 'Chapter 2', etc.) could be extracted from the uploaded .docx manuscript."
      };
    }

    entry.sourceArtifact = {
      fileName: payload.fileName,
      mimeType:
        payload.mimeType ||
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      sizeBytes: buffer.length,
      sha256,
      uploadedAt: new Date().toISOString(),
      uploadedBy: normalizeEmail(session.email),
      totalExtractedWords: countWords(rawText),
      detectedChapterNumbers: parsed.detectedChapterNumbers,
      excludedBoundaryChaptersDetected: parsed.excludedBoundaryChaptersDetected
    };

    // Merge global boundary/diagram issues idempotently
    for (const iss of parsed.globalIssues) {
      const dup = entry.issues.some(
        (existing) =>
          existing.category === iss.category &&
          existing.chapterNumber === iss.chapterNumber &&
          existing.description === iss.description
      );
      if (!dup) entry.issues.push(iss);
    }

    const ingestedChapters: MigratedChapterUnitRecord[] = [];
    for (const chInput of parsed.chapters) {
      const res = this.upsertChapterCheckpointInternal(entry, chInput, onChapterIngested);
      ingestedChapters.push(res);
    }

    this.recalculateEntrySummary(migrationId);
    this.persistState();

    return {
      statusCode: 200,
      entry: this.register.get(migrationId)!,
      ingestedChapters,
      excludedBoundaryChaptersDetected: parsed.excludedBoundaryChaptersDetected
    };
  }

  /**
   * Resumable, idempotent single-chapter checkpoint ingestion.
   * Allows resuming large manuscripts chapter-by-chapter without duplicating units.
   */
  public ingestChapterCheckpoint(
    session: VerifiedAuthSession,
    migrationId: string,
    input: ChapterCheckpointInput,
    onChapterIngested?: (
      entry: TextbookMigrationRegisterEntry,
      chapter: MigratedChapterUnitRecord
    ) => void
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }

    const gate = this.checkAuthorisedPrerequisiteAndReadiness(entry);
    if (gate.ok === false) {
      return { statusCode: gate.statusCode, error: gate.error };
    }

    if (!Number.isInteger(input?.chapterNumber) || input.chapterNumber < 1) {
      return { statusCode: 400, error: "Valid integer chapterNumber (>= 1) is required." };
    }

    if (input.chapterNumber > entry.maxAuthorisedChapter) {
      const msg = `Boundary Guardrail: Chapter ${input.chapterNumber} exceeds the authorised content boundary for "${entry.textbookTitle}" (max Chapter ${entry.maxAuthorisedChapter}). ${entry.excludedBoundaryNote || ""}`.trim();
      entry.issues.push({
        issueId: `iss-${entry.code}-bnd-${input.chapterNumber}-${crypto.randomUUID().slice(0, 4)}`,
        chapterNumber: input.chapterNumber,
        category: "boundary_violation",
        severity: "warning",
        description: msg,
        resolved: false,
        detectedAt: new Date().toISOString()
      });
      this.recalculateEntrySummary(migrationId);
      this.persistState();
      return { statusCode: 400, error: msg };
    }

    if (!input.chapterTitle || !input.chapterTitle.trim()) {
      return { statusCode: 400, error: "chapterTitle is required." };
    }

    if (input.sourceArtifact && input.sourceArtifact.fileName) {
      entry.sourceArtifact = {
        fileName: input.sourceArtifact.fileName,
        mimeType:
          input.sourceArtifact.mimeType ||
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        sizeBytes: input.sourceArtifact.sizeBytes || 0,
        sha256: input.sourceArtifact.sha256 || "checkpoint-upload",
        uploadedAt: input.sourceArtifact.uploadedAt || new Date().toISOString(),
        uploadedBy: normalizeEmail(session.email),
        totalExtractedWords:
          input.sourceArtifact.totalExtractedWords || countWords(input.rawSourceText || ""),
        detectedChapterNumbers: Array.from(
          new Set([...(entry.sourceArtifact?.detectedChapterNumbers || []), input.chapterNumber])
        ).sort((a, b) => a - b),
        excludedBoundaryChaptersDetected: entry.sourceArtifact?.excludedBoundaryChaptersDetected || []
      };
    }

    const chapter = this.upsertChapterCheckpointInternal(entry, input, onChapterIngested);
    this.recalculateEntrySummary(migrationId);
    this.persistState();

    return {
      statusCode: 200,
      entry: this.register.get(migrationId)!,
      chapter
    };
  }

  private upsertChapterCheckpointInternal(
    entry: TextbookMigrationRegisterEntry,
    input: ChapterCheckpointInput,
    onChapterIngested?: (
      entry: TextbookMigrationRegisterEntry,
      chapter: MigratedChapterUnitRecord
    ) => void
  ): MigratedChapterUnitRecord {
    const key = this.chapterKey(entry.migrationId, input.chapterNumber);
    const existing = this.chapters.get(key);
    const { chapter, newIssues } = this.buildChapterUnitAndReconciliation(entry, input, existing);

    // Replace unresolved issues for this specific chapter on re-ingestion (idempotent checkpointing)
    entry.issues = [
      ...entry.issues.filter((i) => i.chapterNumber !== input.chapterNumber || i.resolved),
      ...newIssues
    ];

    this.chapters.set(key, chapter);
    if (onChapterIngested) {
      onChapterIngested(entry, chapter);
    }
    return chapter;
  }

  public validateChapter(
    session: VerifiedAuthSession,
    migrationId: string,
    chapterNumber: number
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }
    const key = this.chapterKey(migrationId, chapterNumber);
    const chapter = this.chapters.get(key);
    if (!chapter) {
      return { statusCode: 404, error: `Chapter ${chapterNumber} has not been ingested yet.` };
    }

    const unresolvedBlockers = entry.issues.filter(
      (i) => i.chapterNumber === chapterNumber && i.severity === "blocking" && !i.resolved
    );
    chapter.reconciliation.unresolvedBlockingIssuesCount = unresolvedBlockers.length;

    if (chapter.reconciliation.titleOnlyStubDetected) {
      return {
        statusCode: 400,
        error: `Validation failed for Chapter ${chapterNumber}: content appears to be a stub or lacks substantive explanations (word count: ${chapter.reconciliation.sourceWordCount}).`,
        reconciliation: chapter.reconciliation
      };
    }

    if (unresolvedBlockers.length > 0) {
      return {
        statusCode: 400,
        error: `Validation blocked for Chapter ${chapterNumber}: ${unresolvedBlockers.length} unresolved blocking migration issue(s) remain.`,
        issues: unresolvedBlockers
      };
    }

    if (chapter.lessonSections.length === 0 || chapter.learningObjectives.length === 0) {
      return {
        statusCode: 400,
        error: `Validation failed for Chapter ${chapterNumber}: both learning objectives and instructional explanations are required.`,
        reconciliation: chapter.reconciliation
      };
    }

    chapter.reconciliation.passedReconciliation = true;
    chapter.chapterStatus = "VALIDATED";
    chapter.validatedAt = new Date().toISOString();
    chapter.validatedBy = normalizeEmail(session.email);

    this.chapters.set(key, chapter);
    this.recalculateEntrySummary(migrationId);
    this.persistState();

    return {
      statusCode: 200,
      entry: this.register.get(migrationId)!,
      chapter
    };
  }

  public resolveIssue(
    session: VerifiedAuthSession,
    migrationId: string,
    issueId: string,
    resolutionNote?: string
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }
    const issue = entry.issues.find((i) => i.issueId === issueId);
    if (!issue) {
      return { statusCode: 404, error: `Issue '${issueId}' not found.` };
    }
    issue.resolved = true;
    issue.resolutionNote = resolutionNote?.trim() || "Verified and cleared by editorial QA.";
    issue.resolvedAt = new Date().toISOString();
    issue.resolvedBy = normalizeEmail(session.email);

    this.recalculateEntrySummary(migrationId);
    this.persistState();
    return { statusCode: 200, entry, issue };
  }

  public publishChapter(
    session: VerifiedAuthSession,
    migrationId: string,
    chapterNumber: number,
    onChapterPublished?: (
      entry: TextbookMigrationRegisterEntry,
      chapter: MigratedChapterUnitRecord
    ) => void
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }
    const gate = this.checkAuthorisedPrerequisiteAndReadiness(entry);
    if (gate.ok === false) {
      return { statusCode: gate.statusCode, error: gate.error };
    }

    const key = this.chapterKey(migrationId, chapterNumber);
    const chapter = this.chapters.get(key);
    if (!chapter) {
      return { statusCode: 404, error: `Chapter ${chapterNumber} not found.` };
    }

    if (chapter.chapterStatus !== "VALIDATED" && chapter.chapterStatus !== "PUBLISHED") {
      return {
        statusCode: 400,
        error: `Publication blocked: Chapter ${chapterNumber} must pass validation (status VALIDATED) before publishing to learners.`
      };
    }

    chapter.chapterStatus = "PUBLISHED";
    chapter.publishedToLearner = true;
    chapter.publishedAt = new Date().toISOString();
    chapter.publishedBy = normalizeEmail(session.email);

    this.chapters.set(key, chapter);
    if (onChapterPublished) {
      onChapterPublished(entry, chapter);
    }

    this.recalculateEntrySummary(migrationId);
    this.persistState();

    return {
      statusCode: 200,
      entry: this.register.get(migrationId)!,
      chapter
    };
  }

  public publishAllValidatedChapters(
    session: VerifiedAuthSession,
    migrationId: string,
    onChapterPublished?: (
      entry: TextbookMigrationRegisterEntry,
      chapter: MigratedChapterUnitRecord
    ) => void
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }
    const gate = this.checkAuthorisedPrerequisiteAndReadiness(entry);
    if (gate.ok === false) {
      return { statusCode: gate.statusCode, error: gate.error };
    }

    const chapters = this.getChaptersForMigration(migrationId);
    const validated = chapters.filter(
      (c) => c.chapterStatus === "VALIDATED" || c.chapterStatus === "PUBLISHED"
    );
    if (validated.length === 0) {
      return {
        statusCode: 400,
        error: "No validated chapters available to publish. Validate chapters before publishing."
      };
    }

    for (const ch of validated) {
      this.publishChapter(session, migrationId, ch.chapterNumber, onChapterPublished);
    }

    return {
      statusCode: 200,
      entry: this.register.get(migrationId)!,
      publishedChaptersCount: validated.length
    };
  }

  public getReconciliationSummary(session: VerifiedAuthSession, migrationId: string) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required." };
    }
    const entry = this.register.get(migrationId);
    if (!entry) {
      return { statusCode: 404, error: `Migration entry '${migrationId}' not found.` };
    }
    const chapters = this.getChaptersForMigration(migrationId);
    const ingestedNums = new Set(chapters.map((c) => c.chapterNumber));
    const missingAuthorisedChapters: number[] = [];
    for (let n = 1; n <= entry.totalAuthorisedChapters; n++) {
      if (!ingestedNums.has(n)) missingAuthorisedChapters.push(n);
    }

    return {
      statusCode: 200,
      migrationId,
      textbookTitle: entry.textbookTitle,
      totalAuthorisedChapters: entry.totalAuthorisedChapters,
      chaptersIngested: entry.chaptersIngested,
      chaptersValidated: entry.chaptersValidated,
      chaptersPublished: entry.chaptersPublished,
      missingAuthorisedChapters,
      unresolvedIssues: entry.issues.filter((i) => !i.resolved),
      chapterReports: chapters.map((c) => ({
        chapterNumber: c.chapterNumber,
        chapterStatus: c.chapterStatus,
        publishedToLearner: c.publishedToLearner,
        reconciliation: c.reconciliation
      }))
    };
  }

  /**
   * Builds WaecSubjectDefinition objects ONLY for textbook chapters that have been
   * validated and explicitly published to learners. Unvalidated/ingested-only chapters
   * are strictly invisible to learners.
   */
  public buildPublishedTextbookSubjects(): WaecSubjectDefinition[] {
    const subjects: WaecSubjectDefinition[] = [];

    for (const entry of this.register.values()) {
      if (!entry.readinessEligible) continue;
      const publishedChapters = this.getChaptersForMigration(entry.migrationId).filter(
        (c) => c.chapterStatus === "PUBLISHED" && c.publishedToLearner
      );
      if (publishedChapters.length === 0) continue;

      const topics: WaecTopicDefinition[] = publishedChapters.map((ch) => ({
        topicId: ch.topicId,
        subject: entry.subject,
        unitCode: ch.unitCode,
        title: `Chapter ${ch.chapterNumber}: ${ch.chapterTitle}`,
        order: ch.chapterNumber,
        subtopics: ch.subtopics,
        learningObjectives: ch.learningObjectives,
        overview: ch.introduction,
        lessonSections: ch.lessonSections,
        workedExamples: ch.workedExamples,
        frequentlyMisunderstoodConcepts: ch.frequentlyMisunderstoodConcepts,
        linkedCurriculumUnitIds: [ch.topicId],
        textbookProvenance: {
          migrationId: entry.migrationId,
          textbookTitle: entry.textbookTitle,
          authorByline: entry.authorByline,
          imprint: entry.imprint,
          educationalLevel: entry.educationalLevel,
          chapterNumber: ch.chapterNumber,
          sourceManuscriptFileName: entry.sourceArtifact?.fileName,
          sourceManuscriptSha256: entry.sourceArtifact?.sha256,
          definitions: ch.definitions,
          guidedActivities: ch.guidedActivities,
          independentPractice: ch.independentPractice,
          revisionNotes: ch.revisionNotes,
          tablesHtml: ch.tablesHtml,
          figureReferences: ch.figureReferences,
          unresolvedIssuesCount: entry.issues.filter(
            (i) => i.chapterNumber === ch.chapterNumber && !i.resolved
          ).length,
          chapterStatus: ch.chapterStatus
        }
      }));

      subjects.push({
        id: entry.subject,
        name: entry.subjectDisplayName,
        shortLabel: entry.subjectDisplayName,
        waecCode: `MOOS-${entry.code.toUpperCase()}`,
        isPriorityCore: false,
        trackType: "textbook_mastery",
        educationalLevel: entry.educationalLevel,
        authorByline: entry.authorByline,
        imprint: entry.imprint,
        overview: `${entry.textbookTitle} (${entry.educationalLevel}) by ${entry.authorByline} · Published by ${entry.imprint}.`,
        paperStructureSummary: "Chapter Mastery Assessment · Textbook Exercises & Guided Practice",
        paperPresets: [
          {
            paperId: `${entry.code}-chapter-mastery`,
            label: `${entry.subjectDisplayName} · Chapter Mastery Check`,
            paperName: "End-of-Unit Textbook Assessment",
            questionFormat: "mixed",
            defaultDurationMinutes: 20,
            defaultQuestionCount: 5,
            passingBenchmarkPct: 80,
            description: `Timed mastery assessment built strictly from ${entry.textbookTitle} verified exercises.`
          }
        ],
        topics
      });
    }

    return subjects;
  }

  /**
   * Builds WaecQuestionRecord entries from a chapter's extracted assessmentSeeds.
   * Questions are always created in draft/inactive state upon ingestion and only
   * activated when the chapter reaches PUBLISHED status.
   */
  public buildQuestionRecordsForChapter(
    entry: TextbookMigrationRegisterEntry,
    chapter: MigratedChapterUnitRecord,
    authorEmail: string
  ): WaecQuestionRecord[] {
    const now = new Date().toISOString();
    const active = chapter.chapterStatus === "PUBLISHED" && chapter.publishedToLearner;

    return chapter.assessmentSeeds.map((seed) => ({
      questionId: seed.questionId,
      subject: entry.subject,
      topicId: chapter.topicId,
      topic: `Chapter ${chapter.chapterNumber}: ${chapter.chapterTitle}`,
      subtopic: chapter.subtopics[0] || chapter.chapterTitle,
      questionFormat: seed.questionFormat,
      classification: seed.classification,
      source: `${entry.textbookTitle} (Chapter ${chapter.chapterNumber}) · ${entry.imprint}`,
      examYear: null,
      paper: `Chapter ${chapter.chapterNumber} End-of-Unit Assessment`,
      permissionStatus: "verified",
      attribution: `Author: ${entry.authorByline} · Imprint: ${entry.imprint} · Original Textbook Exercise`,
      reviewStatus: active ? "approved" : "draft",
      active,
      difficulty: seed.difficulty,
      stem: seed.stem,
      mathExpression: seed.mathExpression,
      options: seed.options,
      correctOption: seed.correctOption,
      workedSolution:
        seed.workedSolution.length > 0
          ? seed.workedSolution
          : [`Refer to ${entry.textbookTitle}, Chapter ${chapter.chapterNumber}.`],
      modelAnswerText: seed.modelAnswerText,
      underlyingConcept: seed.underlyingConcept,
      linkedUnitId: chapter.topicId,
      version: chapter.checkpointVersion,
      versionHistory: [],
      createdBy: normalizeEmail(authorEmail),
      createdAt: chapter.ingestedAt || now,
      updatedAt: now
    }));
  }

  public getPublishedChapterByTopicId(topicId: string): {
    entry: TextbookMigrationRegisterEntry;
    chapter: MigratedChapterUnitRecord;
  } | null {
    for (const ch of this.chapters.values()) {
      if (ch.topicId === topicId && ch.chapterStatus === "PUBLISHED" && ch.publishedToLearner) {
        const entry = this.register.get(ch.migrationId);
        if (entry) return { entry, chapter: ch };
      }
    }
    return null;
  }
}

export const textbookMigrationEngine = TextbookMigrationEngine.getInstance();
