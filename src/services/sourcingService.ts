import { doc, setDoc } from "firebase/firestore";
import { auth, db, handleFirestoreError, OperationType } from "../firebase";
import { emailAllowlistService } from "./emailAllowlistService";
import type {
  SourceReferenceCatalogItem,
  SourcingBatchStatus,
  SourcingImportBatch,
  SourcingImportItemInput,
  SourcingPermissionStatus,
  SourcingTargetBank
} from "../types/sourcing";

function mapBatchStatusForFirestore(
  status: SourcingBatchStatus
): "quarantined_draft" | "partially_approved" | "approved" | "rejected" {
  switch (status) {
    case "approved_live":
      return "approved";
    case "partially_approved":
    case "rights_verified_draft":
      return "partially_approved";
    default:
      return "quarantined_draft";
  }
}

class SourcingClientService {
  private isOnline(): boolean {
    if (typeof navigator === "undefined") return true;
    return navigator.onLine !== false;
  }

  private sanitizeDocId(raw: string): string {
    return raw.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 128) || "batch";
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
      throw new Error(data?.error || data?.message || `Sourcing request failed (${response.status})`);
    }
    return data as T;
  }

  private async mirrorBatchToFirestore(batch: SourcingImportBatch): Promise<void> {
    const safeId = this.sanitizeDocId(batch.batchId);
    const uid = auth.currentUser?.uid;
    if (!uid || !auth.currentUser?.emailVerified || !this.isOnline()) {
      return;
    }

    const cloudSyncedAt = new Date().toISOString();
    const payload = {
      batchId: safeId,
      targetBank: batch.targetBank,
      sourceId: String(batch.sourceName || "authorised_import").slice(0, 128),
      sourceReference: String(batch.sourceReference || batch.sourceName || "MOOS Authorised Import").slice(0, 240),
      licenseReference: String(batch.licenseReference || "").slice(0, 240),
      permissionStatus: batch.permissionStatus,
      batchStatus: mapBatchStatusForFirestore(batch.status),
      importedCount: Number(batch.importedCount || 0),
      ownerUid: uid,
      uploadedBy: String(batch.submittedBy || auth.currentUser.email || "staff@moos.academy").slice(0, 255),
      uploadedAt: String(batch.createdAt || cloudSyncedAt).slice(0, 64),
      cloudSyncedAt
    };

    try {
      await setDoc(doc(db, "sourcingImportBatches", safeId), payload, { merge: true });
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `sourcingImportBatches/${safeId}`);
      } catch {
        // Non-blocking audit backup; diagnostic surfaced via handleFirestoreError
      }
    }
  }

  public async getCatalog(): Promise<{ catalog: SourceReferenceCatalogItem[]; policyNote: string }> {
    return this.apiRequest("/api/sourcing/catalog");
  }

  public async listBatches(targetBank?: SourcingTargetBank): Promise<SourcingImportBatch[]> {
    const query = targetBank ? `?targetBank=${encodeURIComponent(targetBank)}` : "";
    const res = await this.apiRequest<{ batches: SourcingImportBatch[] }>(`/api/sourcing/batches${query}`);
    return res.batches;
  }

  public async importBatch(payload: {
    targetBank: SourcingTargetBank;
    sourceName: string;
    sourceFormat: "json" | "csv" | "manual";
    sourceReference: string;
    licenseReference?: string;
    permissionStatus?: SourcingPermissionStatus;
    items?: SourcingImportItemInput[];
    csvText?: string;
  }): Promise<{ batch: SourcingImportBatch; importedCount: number; duplicateCount: number; rejectedCount: number }> {
    const res = await this.apiRequest<{
      batch: SourcingImportBatch;
      importedCount: number;
      duplicateCount: number;
      rejectedCount: number;
    }>("/api/sourcing/import", {
      method: "POST",
      body: JSON.stringify(payload)
    });
    if (res.batch) {
      this.mirrorBatchToFirestore(res.batch).catch(() => {});
    }
    return res;
  }

  public async verifyBatchRights(
    batchId: string,
    payload: { permissionStatus: SourcingPermissionStatus; licenseReference: string }
  ): Promise<{ batch: SourcingImportBatch }> {
    const res = await this.apiRequest<{ batch: SourcingImportBatch }>(
      `/api/sourcing/batches/${encodeURIComponent(batchId)}/verify-rights`,
      {
        method: "PATCH",
        body: JSON.stringify(payload)
      }
    );
    if (res.batch) {
      this.mirrorBatchToFirestore(res.batch).catch(() => {});
    }
    return res;
  }

  public async approveBatchItems(
    batchId: string,
    questionIds?: string[]
  ): Promise<{ batch: SourcingImportBatch; approvedCount: number }> {
    const res = await this.apiRequest<{ batch: SourcingImportBatch; approvedCount: number }>(
      `/api/sourcing/batches/${encodeURIComponent(batchId)}/approve-items`,
      {
        method: "PATCH",
        body: JSON.stringify({ questionIds })
      }
    );
    if (res.batch) {
      this.mirrorBatchToFirestore(res.batch).catch(() => {});
    }
    return res;
  }
}

export const sourcingService = new SourcingClientService();
