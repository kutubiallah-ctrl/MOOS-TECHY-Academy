import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { VerifiedAuthSession } from "../src/types/emailAllowlist";
import type {
  SourceReferenceCatalogItem,
  SourcingBatchStatus,
  SourcingDuplicateRow,
  SourcingImportBatch,
  SourcingImportItemInput,
  SourcingPermissionStatus,
  SourcingRejectedRow,
  SourcingTargetBank
} from "../src/types/sourcing";
import { JAMB_SUBJECT_MAP } from "../src/data/jamb";
import type { JambSubjectId } from "../src/types/jambCbt";
import { WAEC_INITIAL_SUBJECTS } from "../src/data/waec";
import { serverJambEngine } from "./jambEngine";
import { serverWaecEngine } from "./waecEngine";

interface PersistedSourcingState {
  version: number;
  savedAt: string;
  batches: SourcingImportBatch[];
}

function resolveDefaultSourcingPersistencePath(): string | null {
  if (process.env.MOOS_SOURCING_STATE_PATH && process.env.MOOS_SOURCING_STATE_PATH.trim().length > 0) {
    return path.resolve(process.env.MOOS_SOURCING_STATE_PATH.trim());
  }
  if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
    return null;
  }
  return path.resolve(process.cwd(), ".data", "moos-sourcing-state.json");
}

function isStaffRole(session: VerifiedAuthSession): boolean {
  return session.role === "teacher" || session.role === "admin" || session.role === "owner";
}

function normalizeEmail(email: string): string {
  return (email || "").trim().toLowerCase();
}

function parseCsvLine(line: string): string[] {
  const fields: string[] = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current.trim());
  return fields;
}

export function parseCsvSourcingItems(csvText: string): {
  items: SourcingImportItemInput[];
  parseErrors: SourcingRejectedRow[];
} {
  const lines = (csvText || "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .filter((l) => l.trim().length > 0);

  if (lines.length < 2) {
    return {
      items: [],
      parseErrors: [
        {
          rowIndex: 1,
          stemPreview: "CSV input",
          reason: "CSV must contain a header row and at least one data row."
        }
      ]
    };
  }

  const headers = parseCsvLine(lines[0]).map((h) => h.toLowerCase().trim());
  const idx = (name: string) => headers.indexOf(name.toLowerCase());

  const items: SourcingImportItemInput[] = [];
  const parseErrors: SourcingRejectedRow[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const cols = parseCsvLine(lines[i]);
    const get = (key: string) => {
      const kIdx = idx(key);
      return kIdx >= 0 && kIdx < cols.length ? cols[kIdx].trim() : "";
    };

    const rawYear = get("examYear");
    let examYear: number | null = null;
    if (rawYear.length > 0 && rawYear.toLowerCase() !== "null") {
      const parsedYear = Number(rawYear);
      if (!Number.isInteger(parsedYear)) {
        parseErrors.push({
          rowIndex: i + 1,
          stemPreview: (get("stem") || `Row ${i + 1}`).slice(0, 80),
          reason: `Invalid non-integer examYear '${rawYear}'. Leave blank for original/style questions.`
        });
        continue;
      }
      examYear = parsedYear;
    }

    const rawFormat = get("questionFormat");
    const questionFormat =
      rawFormat === "structured_theory" ? "structured_theory" : "objective_mcq";

    const rawAns = get("correctAnswer").toUpperCase();
    const correctAnswer =
      rawAns === "A" || rawAns === "B" || rawAns === "C" || rawAns === "D"
        ? (rawAns as "A" | "B" | "C" | "D")
        : undefined;

    items.push({
      subject: get("subject"),
      topicId: get("topicId") || undefined,
      topic: get("topic"),
      subtopic: get("subtopic") || undefined,
      difficulty: get("difficulty") || undefined,
      questionFormat,
      stem: get("stem"),
      mathExpression: get("mathExpression") || undefined,
      options:
        questionFormat === "objective_mcq"
          ? {
              A: get("optionA"),
              B: get("optionB"),
              C: get("optionC"),
              D: get("optionD")
            }
          : undefined,
      correctAnswer,
      modelAnswerText: get("modelAnswerText") || undefined,
      explanation: get("explanation"),
      underlyingConcept: get("underlyingConcept") || undefined,
      examYear,
      paper: get("paper") || null,
      classification: (get("classification") as any) || undefined,
      sourceReference: get("sourceReference") || undefined,
      licenseReference: get("licenseReference") || undefined,
      misconceptionTag: get("misconceptionTag") || undefined
    });
  }

  return { items, parseErrors };
}

export const AUTHORISED_SOURCING_CATALOG: SourceReferenceCatalogItem[] = [
  {
    sourceId: "src-2sure-pq-reference",
    name: "2sure Past Questions (P/Q) — Google Play Reference Study",
    publisherOrDeveloper: "2sure Educational Apps (Android / Google Play)",
    platformCategory: "Mobile Past-Question & Examination Preparation Reference",
    availabilityStatus: "unlisted_or_unavailable_for_direct_api",
    apiExportAvailable: false,
    supportedExamCategories: ["WAEC (SSCE/WASSCE)", "NECO", "GCE"],
    supportedSubjects: [
      "Mathematics",
      "English Language",
      "Physics",
      "Chemistry",
      "Biology",
      "Economics",
      "Commerce",
      "Financial Accounting",
      "Government",
      "Literature-in-English"
    ],
    questionOrganisationSummary:
      "Organises offline past questions by exam body, subject, examination year, and study/timed CBT modes with flashcard bookmarking and literature summaries.",
    answerAndExplanationFormat:
      "Objective A–D answer keys paired with step-by-step written explanations and topic study guides.",
    yearCoverageNotes:
      "Historical multi-year WAEC/NECO/GCE sets inside the mobile package; no public year-index feed or export API exists externally.",
    copyrightAndComplianceRule:
      "Play Store inspection found no public API, open export endpoint, or programmatic redistribution license. MOOS Academy strictly prohibits scraping, APK reverse-engineering, access-control bypass, or unverified past-year attribution. External past questions may ONLY enter via educator-uploaded licensed files or authorised structured entry with verified license references.",
    authorisedIngestionMethods: [
      "Structured JSON batch upload with license/source provenance",
      "Structured CSV spreadsheet import with exam-year & answer-key validation",
      "Authorised Teacher Studio structured entry with editorial QA quarantine"
    ],
    investigatedAt: "2026-12-03T08:00:00.000Z"
  },
  {
    sourceId: "src-moos-authorised-curation",
    name: "MOOS Academy Authorised Curriculum & Licensed Question Workflow",
    publisherOrDeveloper: "MOOS Academy Editorial & Academic Board",
    platformCategory: "Authorised First-Party & Licensed Content Pipeline",
    availabilityStatus: "moos_authored",
    apiExportAvailable: true,
    supportedExamCategories: ["JAMB UTME", "WAEC WASSCE SS3", "JSS1–SS3 Textbooks"],
    supportedSubjects: [
      "Use of English / English Language",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Economics",
      "Commerce",
      "Financial Accounting",
      "Government"
    ],
    questionOrganisationSummary:
      "Hierarchy maps Subject -> Syllabus Area -> Topic -> Subtopic -> Learning Unit -> Assessment -> Remediation -> Mastery Record.",
    answerAndExplanationFormat:
      "Option-level distractor rationale, step-by-step worked solutions, Theory marking rubrics, and misconception tags.",
    yearCoverageNotes:
      "Original and syllabus-aligned MOOS questions strictly retain examYear = null; licensed past questions carry verified integer exam years.",
    copyrightAndComplianceRule:
      "All imported items enter quarantined editorial draft state (active = false). Items with permissionStatus = pending_rights or restricted are blocked from learner delivery until rights verification and staff QA approval.",
    authorisedIngestionMethods: [
      "JSON batch import",
      "CSV spreadsheet import",
      "Teacher Studio editorial authoring"
    ],
    investigatedAt: "2026-12-03T08:00:00.000Z"
  }
];

function computeNormalizedSimilarity(a: string, b: string): number {
  const cleanA = (a || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const cleanB = (b || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const compactA = cleanA.replace(/\s+/g, "");
  const compactB = cleanB.replace(/\s+/g, "");
  if (!compactA || !compactB) return 0;
  if (compactA === compactB) return 1;
  const toksA = new Set(cleanA.split(/\s+/).filter((t) => t.length > 2));
  const toksB = new Set(cleanB.split(/\s+/).filter((t) => t.length > 2));
  if (toksA.size === 0 || toksB.size === 0) return 0;
  let shared = 0;
  for (const t of toksA) {
    if (toksB.has(t)) shared += 1;
  }
  const union = toksA.size + toksB.size - shared;
  return union === 0 ? 0 : shared / union;
}

function normalizeWaecSubjectId(raw: string): string {
  const s = (raw || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (s === "english" || s === "use_of_english") return "english_language";
  if (s === "maths") return "mathematics";
  return s;
}

function normalizeJambSubjectId(raw: string): JambSubjectId | null {
  const s = (raw || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
  if (s === "english" || s === "english_language") return "use_of_english";
  if (s === "maths") return "mathematics";
  if (s === "accounting") return "financial_accounting";
  return JAMB_SUBJECT_MAP[s as JambSubjectId] ? (s as JambSubjectId) : null;
}

export class ServerSourcingRegistry {
  private static instance: ServerSourcingRegistry;
  private batches: Map<string, SourcingImportBatch> = new Map();
  private persistenceFilePath: string | null = null;

  private constructor() {
    this.persistenceFilePath = resolveDefaultSourcingPersistencePath();
    this.loadPersistedState();
  }

  public static getInstance(): ServerSourcingRegistry {
    if (!ServerSourcingRegistry.instance) {
      ServerSourcingRegistry.instance = new ServerSourcingRegistry();
    }
    return ServerSourcingRegistry.instance;
  }

  private loadPersistedState(): void {
    if (!this.persistenceFilePath) return;
    try {
      if (!fs.existsSync(this.persistenceFilePath)) return;
      const raw = fs.readFileSync(this.persistenceFilePath, "utf8");
      if (!raw.trim()) return;
      const parsed = JSON.parse(raw) as PersistedSourcingState;
      if (Array.isArray(parsed.batches)) {
        for (const b of parsed.batches) {
          if (b && b.batchId) this.batches.set(b.batchId, b);
        }
      }
    } catch (err) {
      console.warn("[SourcingRegistry] Failed to load persisted sourcing batches:", err);
    }
  }

  private persistState(): void {
    if (!this.persistenceFilePath) return;
    try {
      fs.mkdirSync(path.dirname(this.persistenceFilePath), { recursive: true });
      const payload: PersistedSourcingState = {
        version: 1,
        savedAt: new Date().toISOString(),
        batches: Array.from(this.batches.values())
      };
      const tmp = `${this.persistenceFilePath}.tmp-${process.pid}-${Date.now()}`;
      fs.writeFileSync(tmp, JSON.stringify(payload, null, 2), "utf8");
      fs.renameSync(tmp, this.persistenceFilePath);
    } catch (err) {
      console.warn("[SourcingRegistry] Failed to persist sourcing batches:", err);
    }
  }

  public getCatalog() {
    return {
      statusCode: 200,
      sources: AUTHORISED_SOURCING_CATALOG,
      compliancePolicy: {
        scrapingPermitted: false,
        reverseEngineeringPermitted: false,
        fabricatedYearsPermitted: false,
        quarantineByDefault: true,
        supportedImportFormats: ["json", "csv", "manual"]
      }
    };
  }

  public listBatches(session: VerifiedAuthSession) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff credentials required to view sourcing batches." };
    }
    const batches = Array.from(this.batches.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    return { statusCode: 200, batches };
  }

  public importBatch(
    session: VerifiedAuthSession,
    body: {
      targetBank?: SourcingTargetBank;
      sourceName?: string;
      sourceFormat?: "json" | "csv" | "manual";
      sourceReference?: string;
      licenseReference?: string;
      permissionStatus?: SourcingPermissionStatus;
      items?: SourcingImportItemInput[];
      csvText?: string;
    }
  ) {
    if (!isStaffRole(session)) {
      return {
        statusCode: 403,
        error: "Forbidden: Only authorized educators, admins, or the owner may import question batches."
      };
    }

    const targetBank: SourcingTargetBank = body.targetBank === "waec" ? "waec" : "jamb";
    const sourceFormat =
      body.sourceFormat === "csv" || body.sourceFormat === "manual" ? body.sourceFormat : "json";
    const sourceName =
      body.sourceName?.trim() || "Authorised MOOS / Licensed Source Upload";
    const sourceReference = body.sourceReference?.trim() || "";
    const licenseReference = body.licenseReference?.trim() || "";
    const permissionStatus: SourcingPermissionStatus =
      body.permissionStatus === "verified" || body.permissionStatus === "restricted"
        ? body.permissionStatus
        : "pending_rights";

    if (!sourceReference || sourceReference.length < 4) {
      return {
        statusCode: 400,
        error: "sourceReference (min 4 characters) is mandatory for provenance tracking."
      };
    }

    if (permissionStatus === "verified" && (!licenseReference || licenseReference.length < 4)) {
      return {
        statusCode: 400,
        error: "licenseReference is required whenever marking imported rights as 'verified'."
      };
    }

    let rawItems: SourcingImportItemInput[] = Array.isArray(body.items) ? [...body.items] : [];
    const rejectedRows: SourcingRejectedRow[] = [];

    if (sourceFormat === "csv" || (typeof body.csvText === "string" && body.csvText.trim().length > 0 && rawItems.length === 0)) {
      const csvParsed = parseCsvSourcingItems(body.csvText || "");
      rawItems = csvParsed.items;
      rejectedRows.push(...csvParsed.parseErrors);
    }

    if (rawItems.length === 0 && rejectedRows.length === 0) {
      return {
        statusCode: 400,
        error: "No question items supplied. Provide 'items' JSON array or 'csvText'."
      };
    }

    const batchId = `srcbatch-${targetBank}-${crypto.randomUUID().slice(0, 8)}`;
    const duplicates: SourcingDuplicateRow[] = [];
    const acceptedPayloads: SourcingImportItemInput[] = [];
    const seenBatchStems: Array<{ rowIndex: number; stem: string }> = [];
    const currentMaxYear = new Date().getFullYear() + 1;

    rawItems.forEach((raw, idx) => {
      const rowNumber = idx + 1;
      const stem = (raw?.stem || "").trim();
      const stemPreview = stem.slice(0, 80) || `Row ${rowNumber}`;

      if (!stem || stem.length < 10) {
        rejectedRows.push({
          rowIndex: rowNumber,
          stemPreview,
          reason: "Question stem must be at least 10 characters."
        });
        return;
      }

      if (!raw?.topic || !raw.topic.trim()) {
        rejectedRows.push({
          rowIndex: rowNumber,
          stemPreview,
          reason: "Topic classification is required."
        });
        return;
      }

      if (!raw?.explanation || raw.explanation.trim().length < 10) {
        rejectedRows.push({
          rowIndex: rowNumber,
          stemPreview,
          reason: "Explanatory solution (at least 10 characters) is required."
        });
        return;
      }

      const format = raw.questionFormat === "structured_theory" ? "structured_theory" : "objective_mcq";
      if (targetBank === "jamb" && format !== "objective_mcq") {
        rejectedRows.push({
          rowIndex: rowNumber,
          stemPreview,
          reason: "JAMB UTME bank strictly requires objective_mcq format."
        });
        return;
      }

      if (format === "objective_mcq") {
        if (!raw.options || !raw.options.A || !raw.options.B || !raw.options.C || !raw.options.D) {
          rejectedRows.push({
            rowIndex: rowNumber,
            stemPreview,
            reason: "Objective MCQ requires non-empty options A, B, C, and D."
          });
          return;
        }
        if (
          raw.correctAnswer !== "A" &&
          raw.correctAnswer !== "B" &&
          raw.correctAnswer !== "C" &&
          raw.correctAnswer !== "D"
        ) {
          rejectedRows.push({
            rowIndex: rowNumber,
            stemPreview,
            reason: "Objective MCQ requires a valid correctAnswer key (A, B, C, or D)."
          });
          return;
        }
      }

      // Check subject validity
      let normalizedSubject = raw.subject;
      if (targetBank === "jamb") {
        const mapped = normalizeJambSubjectId(raw.subject);
        if (!mapped) {
          rejectedRows.push({
            rowIndex: rowNumber,
            stemPreview,
            reason: `Unknown JAMB subject '${raw.subject}'.`
          });
          return;
        }
        normalizedSubject = mapped;
      } else {
        normalizedSubject = normalizeWaecSubjectId(raw.subject);
        if (!normalizedSubject) {
          rejectedRows.push({
            rowIndex: rowNumber,
            stemPreview,
            reason: "Valid WAEC subject identifier is required."
          });
          return;
        }
      }

      // Year integrity rule: never fabricate years for non-licensed/original material
      const itemYear = raw.examYear !== undefined ? raw.examYear : null;
      const isLicensedPast =
        raw.classification === "licensed" || raw.classification === "licensed_waec_past";

      if (itemYear !== null) {
        if (typeof itemYear !== "number" || !Number.isInteger(itemYear) || itemYear < 1960 || itemYear > currentMaxYear) {
          rejectedRows.push({
            rowIndex: rowNumber,
            stemPreview,
            reason: `Invalid examYear '${itemYear}'. Must be null or integer 1960–${currentMaxYear}.`
          });
          return;
        }
        if (!isLicensedPast && raw.classification) {
          rejectedRows.push({
            rowIndex: rowNumber,
            stemPreview,
            reason: `Classification '${raw.classification}' cannot attach historical examYear ${itemYear}. Use examYear = null or licensed past classification with verified license.`
          });
          return;
        }
      } else if (targetBank === "waec" && raw.classification === "licensed_waec_past") {
        rejectedRows.push({
          rowIndex: rowNumber,
          stemPreview,
          reason: "licensed_waec_past requires a verified integer examYear."
        });
        return;
      }

      // Intra-batch duplicate check
      const intraMatch = seenBatchStems.find(
        (prev) => computeNormalizedSimilarity(prev.stem, stem) >= 0.82
      );
      if (intraMatch) {
        duplicates.push({
          rowIndex: rowNumber,
          stemPreview,
          matchedQuestionId: `batch-row-${intraMatch.rowIndex}`,
          matchedStem: intraMatch.stem,
          similarity: Number(computeNormalizedSimilarity(intraMatch.stem, stem).toFixed(2))
        });
        return;
      }

      // Cross-bank duplicate check against live target bank
      if (targetBank === "jamb") {
        const bankMatches = serverJambEngine.checkStemDuplicates(
          normalizedSubject as JambSubjectId,
          stem
        );
        const blocking = bankMatches.find((m) => m.similarity >= 0.82);
        if (blocking) {
          duplicates.push({
            rowIndex: rowNumber,
            stemPreview,
            matchedQuestionId: blocking.questionId,
            matchedStem: blocking.question,
            similarity: blocking.similarity
          });
          return;
        }
      } else {
        const bankMatches = serverWaecEngine.checkStemDuplicates(normalizedSubject, stem);
        const blocking = bankMatches.find((m) => m.similarity >= 0.80);
        if (blocking) {
          duplicates.push({
            rowIndex: rowNumber,
            stemPreview,
            matchedQuestionId: blocking.questionId,
            matchedStem: blocking.stem,
            similarity: blocking.similarity
          });
          return;
        }
      }

      seenBatchStems.push({ rowIndex: rowNumber, stem });
      acceptedPayloads.push({
        ...raw,
        subject: normalizedSubject,
        examYear: itemYear,
        sourceReference: raw.sourceReference?.trim() || sourceReference,
        licenseReference: raw.licenseReference?.trim() || licenseReference
      });
    });

    // Persist accepted items into target engine in quarantined draft state
    let importedQuestionIds: string[] = [];
    if (acceptedPayloads.length > 0) {
      if (targetBank === "jamb") {
        importedQuestionIds = serverJambEngine.importSourcedQuestions(session, acceptedPayloads, {
          batchId,
          permissionStatus,
          sourceReference,
          licenseReference
        });
      } else {
        importedQuestionIds = serverWaecEngine.importSourcedQuestions(session, acceptedPayloads, {
          batchId,
          permissionStatus,
          sourceReference,
          licenseReference
        });
      }
    }

    const now = new Date().toISOString();
    const initialStatus: SourcingBatchStatus =
      permissionStatus === "verified" ? "rights_verified_draft" : "pending_rights";

    const batch: SourcingImportBatch = {
      batchId,
      targetBank,
      sourceName,
      sourceFormat,
      sourceReference,
      licenseReference,
      permissionStatus,
      rightsVerifiedBy: permissionStatus === "verified" ? normalizeEmail(session.email) : undefined,
      rightsVerifiedAt: permissionStatus === "verified" ? now : undefined,
      status: initialStatus,
      submittedBy: normalizeEmail(session.email),
      createdAt: now,
      updatedAt: now,
      totalRowsReceived: rawItems.length + rejectedRows.filter((r) => r.stemPreview === "CSV input").length,
      importedCount: importedQuestionIds.length,
      duplicateCount: duplicates.length,
      rejectedCount: rejectedRows.length,
      importedQuestionIds,
      approvedQuestionIds: [],
      duplicates,
      rejectedRows
    };

    this.batches.set(batchId, batch);
    this.persistState();

    return {
      statusCode: importedQuestionIds.length > 0 ? 201 : 200,
      batch,
      summary: {
        importedCount: batch.importedCount,
        duplicateCount: batch.duplicateCount,
        rejectedCount: batch.rejectedCount,
        quarantinedAsDraft: true,
        permissionStatus: batch.permissionStatus
      }
    };
  }

  public verifyBatchRights(
    session: VerifiedAuthSession,
    batchId: string,
    payload: { permissionStatus?: SourcingPermissionStatus; licenseReference?: string }
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff privileges required to verify batch rights." };
    }
    const batch = this.batches.get(batchId);
    if (!batch) {
      return { statusCode: 404, error: "Sourcing import batch not found." };
    }

    const nextPerm = payload.permissionStatus || "verified";
    const nextLicense = payload.licenseReference?.trim() || batch.licenseReference;

    if (nextPerm === "verified" && (!nextLicense || nextLicense.length < 4)) {
      return {
        statusCode: 400,
        error: "Valid licenseReference (min 4 chars) is required before verifying rights."
      };
    }

    batch.permissionStatus = nextPerm;
    batch.licenseReference = nextLicense;
    if (nextPerm === "verified") {
      batch.rightsVerifiedBy = normalizeEmail(session.email);
      batch.rightsVerifiedAt = new Date().toISOString();
      if (batch.status === "pending_rights") {
        batch.status = "rights_verified_draft";
      }
    } else {
      batch.status = "pending_rights";
    }
    batch.updatedAt = new Date().toISOString();

    if (batch.targetBank === "jamb") {
      serverJambEngine.updateSourcedBatchRights(
        session,
        batch.importedQuestionIds,
        nextPerm,
        nextLicense,
        false
      );
    } else {
      serverWaecEngine.updateSourcedBatchRights(
        session,
        batch.importedQuestionIds,
        nextPerm,
        nextLicense,
        false
      );
    }

    this.batches.set(batchId, batch);
    this.persistState();
    return { statusCode: 200, batch };
  }

  public approveBatchItems(
    session: VerifiedAuthSession,
    batchId: string,
    payload: { questionIds?: string[] } = {}
  ) {
    if (!isStaffRole(session)) {
      return { statusCode: 403, error: "Forbidden: Staff QA credentials required to publish items." };
    }
    const batch = this.batches.get(batchId);
    if (!batch) {
      return { statusCode: 404, error: "Sourcing import batch not found." };
    }
    if (batch.permissionStatus !== "verified") {
      return {
        statusCode: 400,
        error: "Copyright protection block: verify batch rights & licenseReference before approving items for learners."
      };
    }

    const targetIds =
      Array.isArray(payload.questionIds) && payload.questionIds.length > 0
        ? payload.questionIds.filter((id) => batch.importedQuestionIds.includes(id))
        : batch.importedQuestionIds;

    if (targetIds.length === 0) {
      return { statusCode: 400, error: "No matching imported questionIds found in this batch." };
    }

    let approvedIds: string[] = [];
    if (batch.targetBank === "jamb") {
      approvedIds = serverJambEngine.updateSourcedBatchRights(
        session,
        targetIds,
        batch.permissionStatus,
        batch.licenseReference,
        true
      );
    } else {
      approvedIds = serverWaecEngine.updateSourcedBatchRights(
        session,
        targetIds,
        batch.permissionStatus,
        batch.licenseReference,
        true
      );
    }

    batch.approvedQuestionIds = Array.from(new Set([...batch.approvedQuestionIds, ...approvedIds]));
    batch.status =
      batch.approvedQuestionIds.length >= batch.importedQuestionIds.length
        ? "approved_live"
        : "partially_approved";
    batch.updatedAt = new Date().toISOString();

    this.batches.set(batchId, batch);
    this.persistState();
    return { statusCode: 200, batch, approvedCount: approvedIds.length };
  }

  // Test helpers
  public setPersistencePathForTesting(filePath: string | null): void {
    if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
      this.persistenceFilePath = filePath ? path.resolve(filePath) : null;
    }
  }

  public simulateRestartReloadForTesting(): void {
    if (process.env.MOOS_SKIP_AUTO_LISTEN === "true" || process.env.NODE_ENV === "test") {
      this.batches.clear();
      this.loadPersistedState();
    }
  }

  public resetForTesting(): void {
    this.batches.clear();
    this.persistenceFilePath = null;
  }
}

export const serverSourcingRegistry = ServerSourcingRegistry.getInstance();
