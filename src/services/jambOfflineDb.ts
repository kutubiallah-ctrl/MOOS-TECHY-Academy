/**
 * MOOS ACADEMY — JAMB CBT INDEXEDDB OFFLINE STORE
 *
 * Stores downloaded subject question packs, live exam autosave snapshots,
 * offline-completed results, and pending deduplicated sync batches.
 * Gracefully degrades to an in-memory store in non-browser/test environments.
 */

import type {
  JambExamAutosaveSnapshot,
  JambExamResult,
  JambOfflinePackBundle,
  JambOptionKey,
  JambReportIssueType,
  JambSubjectId
} from "../types/jambCbt";

export interface PendingSyncItem {
  id: string;
  accountEmail: string;
  kind: "practice" | "exam" | "report";
  createdAt: string;
  payload:
    | {
        practiceSessionId: string;
        subject: JambSubjectId;
        topic?: string;
        subtopic?: string;
        answers: Record<string, JambOptionKey>;
        questionIds: string[];
        responseTimesMs?: Record<string, number>;
      }
    | {
        sessionId: string;
        submissionIdempotencyKey: string;
        subjects: Array<{ subject: JambSubjectId; label: string; questionCount: number; maxMarks: number }>;
        answers: Record<string, JambOptionKey>;
        flaggedQuestionIds: string[];
        questionIdsBySubject: Record<JambSubjectId, string[]>;
        startedAt: string;
        submittedAt: string;
        timeSpentSeconds: number;
      }
    | {
        clientReportKey: string;
        questionId: string;
        issueType: JambReportIssueType;
        description: string;
      };
}

const DB_NAME = "moos_jamb_cbt_v1";
const DB_VERSION = 1;
const STORES = {
  PACKS: "subjectPacks",
  SNAPSHOTS: "activeExamSnapshots",
  RESULTS: "examResults",
  SYNC_QUEUE: "pendingSyncQueue"
} as const;

type StoreName = (typeof STORES)[keyof typeof STORES];

class MemoryFallbackStore {
  private stores: Record<StoreName, Map<string, any>> = {
    subjectPacks: new Map(),
    activeExamSnapshots: new Map(),
    examResults: new Map(),
    pendingSyncQueue: new Map()
  };

  put(store: StoreName, key: string, value: any): void {
    this.stores[store].set(key, value);
  }
  get<T>(store: StoreName, key: string): T | undefined {
    return this.stores[store].get(key);
  }
  getAll<T>(store: StoreName): T[] {
    return Array.from(this.stores[store].values());
  }
  delete(store: StoreName, key: string): void {
    this.stores[store].delete(key);
  }
  clear(store: StoreName): void {
    this.stores[store].clear();
  }
}

class JambOfflineDb {
  private memory = new MemoryFallbackStore();
  private dbPromise: Promise<IDBDatabase | null> | null = null;

  private getKeyPath(store: StoreName): string {
    switch (store) {
      case STORES.PACKS:
        return "subject";
      case STORES.SNAPSHOTS:
        return "sessionId";
      case STORES.RESULTS:
        return "resultId";
      case STORES.SYNC_QUEUE:
        return "id";
    }
  }

  private async openDb(): Promise<IDBDatabase | null> {
    if (typeof window === "undefined" || typeof indexedDB === "undefined") {
      return null;
    }
    if (this.dbPromise) return this.dbPromise;

    this.dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORES.PACKS)) {
            db.createObjectStore(STORES.PACKS, { keyPath: "subject" });
          }
          if (!db.objectStoreNames.contains(STORES.SNAPSHOTS)) {
            db.createObjectStore(STORES.SNAPSHOTS, { keyPath: "sessionId" });
          }
          if (!db.objectStoreNames.contains(STORES.RESULTS)) {
            db.createObjectStore(STORES.RESULTS, { keyPath: "resultId" });
          }
          if (!db.objectStoreNames.contains(STORES.SYNC_QUEUE)) {
            db.createObjectStore(STORES.SYNC_QUEUE, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return this.dbPromise;
  }

  private async runPut(store: StoreName, value: any, key: string): Promise<void> {
    this.memory.put(store, key, value);
    const db = await this.openDb();
    if (!db) return;
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(store, "readwrite");
        tx.objectStore(store).put(value);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  private async runGet<T>(store: StoreName, key: string): Promise<T | undefined> {
    const db = await this.openDb();
    if (!db) return this.memory.get<T>(store, key);
    return new Promise<T | undefined>((resolve) => {
      try {
        const tx = db.transaction(store, "readonly");
        const req = tx.objectStore(store).get(key);
        req.onsuccess = () => resolve((req.result as T) ?? this.memory.get<T>(store, key));
        req.onerror = () => resolve(this.memory.get<T>(store, key));
      } catch {
        resolve(this.memory.get<T>(store, key));
      }
    });
  }

  private async runGetAll<T>(store: StoreName): Promise<T[]> {
    const db = await this.openDb();
    if (!db) return this.memory.getAll<T>(store);
    return new Promise<T[]>((resolve) => {
      try {
        const tx = db.transaction(store, "readonly");
        const req = tx.objectStore(store).getAll();
        req.onsuccess = () => resolve((req.result as T[]) || []);
        req.onerror = () => resolve(this.memory.getAll<T>(store));
      } catch {
        resolve(this.memory.getAll<T>(store));
      }
    });
  }

  private async runDelete(store: StoreName, key: string): Promise<void> {
    this.memory.delete(store, key);
    const db = await this.openDb();
    if (!db) return;
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(store, "readwrite");
        tx.objectStore(store).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  // Subject Packs
  public async savePack(bundle: JambOfflinePackBundle): Promise<void> {
    const record = {
      subject: bundle.meta.subject,
      meta: {
        ...bundle.meta,
        downloadedAt: new Date().toISOString(),
        isDownloaded: true
      },
      syllabus: bundle.syllabus,
      questions: bundle.questions
    };
    await this.runPut(STORES.PACKS, record, bundle.meta.subject);
  }

  public async getPack(subject: JambSubjectId): Promise<JambOfflinePackBundle | undefined> {
    return this.runGet<JambOfflinePackBundle>(STORES.PACKS, subject);
  }

  public async getAllPacks(): Promise<JambOfflinePackBundle[]> {
    return this.runGetAll<JambOfflinePackBundle>(STORES.PACKS);
  }

  public async deletePack(subject: JambSubjectId): Promise<void> {
    await this.runDelete(STORES.PACKS, subject);
  }

  // Active Exam Autosave Snapshots
  public async saveExamSnapshot(snapshot: JambExamAutosaveSnapshot): Promise<void> {
    await this.runPut(STORES.SNAPSHOTS, snapshot, snapshot.sessionId);
  }

  public async getExamSnapshot(sessionId: string): Promise<JambExamAutosaveSnapshot | undefined> {
    return this.runGet<JambExamAutosaveSnapshot>(STORES.SNAPSHOTS, sessionId);
  }

  public async getLatestActiveSnapshot(accountEmail: string): Promise<JambExamAutosaveSnapshot | undefined> {
    const norm = (accountEmail || "").trim().toLowerCase();
    const all = await this.runGetAll<JambExamAutosaveSnapshot>(STORES.SNAPSHOTS);
    return all
      .filter((s) => s.accountEmail.toLowerCase() === norm && s.status === "in_progress")
      .sort((a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime())[0];
  }

  public async deleteExamSnapshot(sessionId: string): Promise<void> {
    await this.runDelete(STORES.SNAPSHOTS, sessionId);
  }

  // Exam Results
  public async saveExamResult(result: JambExamResult): Promise<void> {
    await this.runPut(STORES.RESULTS, result, result.resultId);
  }

  public async getExamResultsForAccount(accountEmail: string): Promise<JambExamResult[]> {
    const norm = (accountEmail || "").trim().toLowerCase();
    const all = await this.runGetAll<JambExamResult>(STORES.RESULTS);
    return all
      .filter((r) => r.accountEmail.toLowerCase() === norm)
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }

  public async removeExamResult(resultId: string): Promise<void> {
    await this.runDelete(STORES.RESULTS, resultId);
  }

  // Pending Sync Queue
  public async enqueueSync(item: PendingSyncItem): Promise<void> {
    await this.runPut(STORES.SYNC_QUEUE, item, item.id);
  }

  public async getPendingSyncItems(accountEmail?: string): Promise<PendingSyncItem[]> {
    const all = await this.runGetAll<PendingSyncItem>(STORES.SYNC_QUEUE);
    if (!accountEmail) return all;
    const norm = accountEmail.trim().toLowerCase();
    return all.filter((item) => item.accountEmail.toLowerCase() === norm);
  }

  public async removeSyncItem(id: string): Promise<void> {
    await this.runDelete(STORES.SYNC_QUEUE, id);
  }

  public resetMemoryForTesting(): void {
    this.memory.clear(STORES.PACKS);
    this.memory.clear(STORES.SNAPSHOTS);
    this.memory.clear(STORES.RESULTS);
    this.memory.clear(STORES.SYNC_QUEUE);
  }
}

export const jambOfflineDb = new JambOfflineDb();
