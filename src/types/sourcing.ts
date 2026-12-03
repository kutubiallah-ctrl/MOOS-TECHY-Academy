export type SourcingTargetBank = "jamb" | "waec";

export type SourcingPermissionStatus = "verified" | "pending_rights" | "restricted";

export type SourcingBatchStatus =
  | "pending_rights"
  | "rights_verified_draft"
  | "partially_approved"
  | "approved_live";

export interface SourceReferenceCatalogItem {
  sourceId: string;
  name: string;
  publisherOrDeveloper: string;
  platformCategory: string;
  availabilityStatus: "unlisted_or_unavailable_for_direct_api" | "direct_license_required" | "moos_authored";
  apiExportAvailable: boolean;
  supportedExamCategories: string[];
  supportedSubjects: string[];
  questionOrganisationSummary: string;
  answerAndExplanationFormat: string;
  yearCoverageNotes: string;
  copyrightAndComplianceRule: string;
  authorisedIngestionMethods: string[];
  investigatedAt: string;
}

export interface SourcingImportItemInput {
  subject: string;
  topicId?: string;
  topic: string;
  subtopic?: string;
  difficulty?: string;
  questionFormat?: "objective_mcq" | "structured_theory";
  stem: string;
  mathExpression?: string;
  options?: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer?: "A" | "B" | "C" | "D";
  modelAnswerText?: string;
  explanation: string;
  underlyingConcept?: string;
  examYear?: number | null;
  paper?: string | null;
  classification?:
    | "licensed_waec_past"
    | "independent_waec_style"
    | "other_verified_resource"
    | "textbook_exercise"
    | "supplementary_moos_practice"
    | "licensed"
    | "original";
  sourceReference?: string;
  licenseReference?: string;
  misconceptionTag?: string;
}

export interface SourcingRejectedRow {
  rowIndex: number;
  stemPreview: string;
  reason: string;
}

export interface SourcingDuplicateRow {
  rowIndex: number;
  stemPreview: string;
  matchedQuestionId: string;
  matchedStem: string;
  similarity: number;
}

export interface SourcingImportBatch {
  batchId: string;
  targetBank: SourcingTargetBank;
  sourceName: string;
  sourceFormat: "json" | "csv" | "manual";
  sourceReference: string;
  licenseReference: string;
  permissionStatus: SourcingPermissionStatus;
  rightsVerifiedBy?: string;
  rightsVerifiedAt?: string;
  status: SourcingBatchStatus;
  submittedBy: string;
  createdAt: string;
  updatedAt: string;
  totalRowsReceived: number;
  importedCount: number;
  duplicateCount: number;
  rejectedCount: number;
  importedQuestionIds: string[];
  approvedQuestionIds: string[];
  duplicates: SourcingDuplicateRow[];
  rejectedRows: SourcingRejectedRow[];
}
