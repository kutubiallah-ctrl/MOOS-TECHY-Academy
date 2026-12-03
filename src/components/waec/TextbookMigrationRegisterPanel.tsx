import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  FileUp,
  Lock,
  RefreshCw,
  Rocket,
  ShieldCheck
} from "lucide-react";
import type {
  MigratedChapterUnitRecord,
  TextbookMigrationRegisterEntry
} from "../../types/waecSs3";
import { waecService } from "../../services/waecService";

interface TextbookMigrationRegisterPanelProps {
  onStatusBanner?: (msg: string | null) => void;
  onErrorBanner?: (err: string | null) => void;
}

const STATUS_BADGE_MAP: Record<string, string> = {
  "NOT STARTED": "bg-slate-100 text-slate-700 border-slate-300",
  "INGESTION IN PROGRESS": "bg-sky-50 text-sky-800 border-sky-200",
  INGESTED: "bg-indigo-50 text-indigo-800 border-indigo-200",
  "VALIDATION IN PROGRESS": "bg-amber-50 text-amber-800 border-amber-200",
  VALIDATED: "bg-teal-50 text-teal-800 border-teal-200",
  PUBLISHED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  BLOCKED: "bg-rose-50 text-rose-800 border-rose-200"
};

export const TextbookMigrationRegisterPanel: React.FC<TextbookMigrationRegisterPanelProps> = ({
  onStatusBanner,
  onErrorBanner
}) => {
  const [register, setRegister] = useState<TextbookMigrationRegisterEntry[]>([]);
  const [chaptersByMigration, setChaptersByMigration] = useState<
    Record<string, MigratedChapterUnitRecord[]>
  >({});
  const [selectedMigrationId, setSelectedMigrationId] = useState<string>("mig-jss1-math-v3");
  const [loading, setLoading] = useState(true);
  const [busyAction, setBusyAction] = useState<string | null>(null);

  const loadRegister = async () => {
    setLoading(true);
    try {
      const res = await waecService.getMigrationOverview();
      setRegister(res.register);
      setChaptersByMigration(res.chaptersByMigration);
    } catch (err: any) {
      onErrorBanner?.(err?.message || "Unable to load Textbook Migration Register.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRegister();
  }, []);

  const handleUploadDocx = async (migrationId: string, file: File | undefined) => {
    if (!file) return;
    setBusyAction(`upload-${migrationId}`);
    onErrorBanner?.(null);
    onStatusBanner?.(null);
    try {
      const res = await waecService.ingestMigrationDocx(migrationId, file);
      const boundaryNotice =
        res.excludedBoundaryChaptersDetected.length > 0
          ? ` Excluded out-of-boundary chapter(s): ${res.excludedBoundaryChaptersDetected.join(", ")}.`
          : "";
      onStatusBanner?.(
        `Ingested ${res.ingestedChapters.length} chapter(s) from "${file.name}" into validation staging.${boundaryNotice}`
      );
      await loadRegister();
    } catch (err: any) {
      onErrorBanner?.(err?.message || "Failed to ingest .docx manuscript.");
    } finally {
      setBusyAction(null);
    }
  };

  const handleValidateChapter = async (migrationId: string, chapterNumber: number) => {
    setBusyAction(`val-${migrationId}-${chapterNumber}`);
    onErrorBanner?.(null);
    try {
      await waecService.validateMigrationChapter(migrationId, chapterNumber);
      onStatusBanner?.(`Chapter ${chapterNumber} passed reconciliation and validation.`);
      await loadRegister();
    } catch (err: any) {
      onErrorBanner?.(err?.message || `Validation failed for Chapter ${chapterNumber}.`);
    } finally {
      setBusyAction(null);
    }
  };

  const handlePublishChapter = async (migrationId: string, chapterNumber: number) => {
    setBusyAction(`pub-${migrationId}-${chapterNumber}`);
    onErrorBanner?.(null);
    try {
      await waecService.publishMigrationChapter(migrationId, chapterNumber);
      onStatusBanner?.(`Chapter ${chapterNumber} published to MOOS Academy learners.`);
      await loadRegister();
    } catch (err: any) {
      onErrorBanner?.(err?.message || `Failed to publish Chapter ${chapterNumber}.`);
    } finally {
      setBusyAction(null);
    }
  };

  const handlePublishAll = async (migrationId: string) => {
    setBusyAction(`puball-${migrationId}`);
    onErrorBanner?.(null);
    try {
      const res = await waecService.publishAllValidatedMigrationChapters(migrationId);
      onStatusBanner?.(`Published ${res.publishedChaptersCount} validated chapter(s) to learners.`);
      await loadRegister();
    } catch (err: any) {
      onErrorBanner?.(err?.message || "Unable to publish validated chapters.");
    } finally {
      setBusyAction(null);
    }
  };

  const handleResolveIssue = async (migrationId: string, issueId: string) => {
    setBusyAction(`res-${issueId}`);
    onErrorBanner?.(null);
    try {
      await waecService.resolveMigrationIssue(
        migrationId,
        issueId,
        "Reviewed and verified by MOOS Academy academic staff."
      );
      onStatusBanner?.("Migration issue marked resolved.");
      await loadRegister();
    } catch (err: any) {
      onErrorBanner?.(err?.message || "Failed to resolve migration issue.");
    } finally {
      setBusyAction(null);
    }
  };

  const selectedEntry = register.find((r) => r.migrationId === selectedMigrationId) || register[0];
  const selectedChapters = selectedEntry
    ? chaptersByMigration[selectedEntry.migrationId] || []
    : [];

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-xs font-semibold text-slate-600 flex items-center justify-center gap-2">
        <RefreshCw className="h-4 w-4 animate-spin text-indigo-600" />
        <span>Loading MOOS Academy Textbook Migration &amp; Readiness Register…</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Directive & Safeguard Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <BookMarked className="h-4 w-4 text-indigo-600" />
            <span>MOOS ACADEMY TEXTBOOK-TO-MASTERY-UNIT MIGRATION &amp; READINESS REGISTER</span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            Wave 1 (JSS1 Maths, 20 ch.) → Wave 2 (C.E.E.M. English, Ch 1–26 only) → Wave 3 (Blocked until approved)
          </span>
        </div>
        <p className="text-xs text-slate-600">
          Original Word (.docx) manuscripts are ingested idempotently into validation staging before any learner publication. Unvalidated chapters remain invisible to learners, and Wave 2 stays locked until Wave 1 passes verification.
        </p>
      </div>

      {/* Administrative Register Table */}
      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase">
              <tr>
                <th className="px-3 py-2.5">Wave &amp; Textbook</th>
                <th className="px-3 py-2.5">Subject / Level</th>
                <th className="px-3 py-2.5">Auth. Ch</th>
                <th className="px-3 py-2.5">Ingested</th>
                <th className="px-3 py-2.5">Validated</th>
                <th className="px-3 py-2.5">Published</th>
                <th className="px-3 py-2.5">Issues</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {register.map((item) => {
                const badgeCls =
                  STATUS_BADGE_MAP[item.overallStatus] || STATUS_BADGE_MAP["NOT STARTED"];
                const isSelected = selectedEntry?.migrationId === item.migrationId;
                return (
                  <tr
                    key={item.migrationId}
                    onClick={() => setSelectedMigrationId(item.migrationId)}
                    className={`cursor-pointer transition ${
                      isSelected ? "bg-indigo-50/50" : "hover:bg-slate-50"
                    }`}
                  >
                    <td className="px-3 py-2.5">
                      <div className="font-bold text-slate-900">
                        Wave {item.wave} · {item.textbookTitle}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Author: {item.authorByline} · {item.imprint}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700">
                      <div className="font-semibold">{item.subjectDisplayName}</div>
                      <div className="text-[11px] text-slate-500">{item.educationalLevel}</div>
                    </td>
                    <td className="px-3 py-2.5 font-bold tabular-nums">
                      {item.totalAuthorisedChapters || "—"}
                    </td>
                    <td className="px-3 py-2.5 font-semibold tabular-nums">{item.chaptersIngested}</td>
                    <td className="px-3 py-2.5 font-semibold tabular-nums">{item.chaptersValidated}</td>
                    <td className="px-3 py-2.5 font-semibold tabular-nums text-emerald-700">
                      {item.chaptersPublished}
                    </td>
                    <td className="px-3 py-2.5 font-semibold tabular-nums">
                      {item.outstandingIssuesCount > 0 ? (
                        <span className="text-amber-700">{item.outstandingIssuesCount}</span>
                      ) : (
                        "0"
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className={`inline-block rounded-md border px-2 py-0.5 text-[10px] font-bold ${badgeCls}`}>
                        {item.overallStatus}
                      </span>
                    </td>
                    <td className="px-3 py-2.5" onClick={(e) => e.stopPropagation()}>
                      {item.readinessEligible ? (
                        <label className="inline-flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-slate-800 px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer">
                          <FileUp className="h-3 w-3" />
                          <span>
                            {busyAction === `upload-${item.migrationId}` ? "Ingesting…" : "Upload .docx"}
                          </span>
                          <input
                            type="file"
                            accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            className="hidden"
                            disabled={busyAction !== null}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = "";
                              handleUploadDocx(item.migrationId, file);
                            }}
                          />
                        </label>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                          <Lock className="h-3 w-3" />
                          <span>Awaiting Approval</span>
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Textbook Detail, Reconciliation & Chapter Gate */}
      {selectedEntry && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="space-y-1">
              <p className="text-xs font-bold text-indigo-700">
                Wave {selectedEntry.wave} · {selectedEntry.sourceManuscriptLabel}
              </p>
              <h4 className="text-base font-extrabold text-slate-900">
                {selectedEntry.textbookTitle} ({selectedEntry.educationalLevel})
              </h4>
              <p className="text-xs text-slate-600">
                Author: <strong>{selectedEntry.authorByline}</strong> · Imprint:{" "}
                <strong>{selectedEntry.imprint}</strong> · Integration: Assessment ({selectedEntry.assessmentIntegrationStatus}), Mastery ({selectedEntry.masteryIntegrationStatus}), Remediation ({selectedEntry.remediationIntegrationStatus})
              </p>
              {selectedEntry.excludedBoundaryNote && (
                <p className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span>{selectedEntry.excludedBoundaryNote}</span>
                </p>
              )}
              {selectedEntry.sourceArtifact && (
                <p className="text-[11px] text-slate-500 font-mono">
                  Preserved Source: {selectedEntry.sourceArtifact.fileName} ({selectedEntry.sourceArtifact.sizeBytes} bytes, SHA-256: {selectedEntry.sourceArtifact.sha256.slice(0, 16)}…)
                </p>
              )}
            </div>

            {selectedEntry.readinessEligible && selectedChapters.some((c) => c.chapterStatus === "VALIDATED") && (
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => handlePublishAll(selectedEntry.migrationId)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
              >
                <Rocket className="h-3.5 w-3.5" />
                <span>Publish All Validated Chapters</span>
              </button>
            )}
          </div>

          {/* Unresolved Issues Queue */}
          {selectedEntry.issues.filter((i) => !i.resolved).length > 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 space-y-2">
              <p className="text-xs font-bold text-amber-900">
                Flagged Migration &amp; Reconciliation Issues
              </p>
              <div className="space-y-2">
                {selectedEntry.issues
                  .filter((i) => !i.resolved)
                  .map((iss) => (
                    <div
                      key={iss.issueId}
                      className="rounded-lg border border-amber-200 bg-white p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-slate-900">
                          [{iss.severity.toUpperCase()} · {iss.category.replace(/_/g, " ")}]
                          {iss.chapterNumber ? ` Ch. ${iss.chapterNumber}: ` : " "}
                        </span>
                        <span className="text-slate-700">{iss.description}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleResolveIssue(selectedEntry.migrationId, iss.issueId)}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-800 cursor-pointer"
                      >
                        Mark Verified
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Ingested Chapters Audit List */}
          {selectedChapters.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-600 space-y-1">
              <p className="font-bold text-slate-800">
                {selectedEntry.readinessEligible
                  ? "No chapters ingested yet — awaiting original Word (.docx) manuscript upload."
                  : "Excluded from initial migration (Wave 3)."}
              </p>
              <p>
                {selectedEntry.readinessEligible
                  ? `Upload the authorised .docx file for "${selectedEntry.textbookTitle}" above to run checkpointed extraction and reconciliation.`
                  : "No placeholder chapters or synthetic lessons have been created for this title."}
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {selectedChapters.map((ch) => (
                <div
                  key={ch.topicId}
                  className="rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 max-w-2xl">
                    <p className="font-bold text-slate-900">
                      Chapter {ch.chapterNumber}: {ch.chapterTitle} ({ch.unitCode})
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Words: {ch.reconciliation.sourceWordCount} · Sections: {ch.lessonSections.length} · Examples: {ch.workedExamples.length} · Exercises: {ch.assessmentSeeds.length} · Tables: {ch.tablesHtml.length} · Status:{" "}
                      <strong>{ch.chapterStatus}</strong>
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {ch.chapterStatus === "INGESTED" && (
                      <button
                        type="button"
                        onClick={() => handleValidateChapter(selectedEntry.migrationId, ch.chapterNumber)}
                        className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-2.5 py-1.5 font-bold text-white cursor-pointer"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Validate</span>
                      </button>
                    )}
                    {ch.chapterStatus === "VALIDATED" && (
                      <button
                        type="button"
                        onClick={() => handlePublishChapter(selectedEntry.migrationId, ch.chapterNumber)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-2.5 py-1.5 font-bold text-white cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Publish to Learners</span>
                      </button>
                    )}
                    {ch.chapterStatus === "PUBLISHED" && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Published</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
