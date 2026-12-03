import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart3,
  BookMarked,
  CheckCircle2,
  Database,
  FileWarning,
  Loader2,
  Plus,
  Send,
  ShieldCheck,
  Upload,
  Users,
  XCircle
} from "lucide-react";
import { TextbookMigrationRegisterPanel } from "./TextbookMigrationRegisterPanel";
import { PastQuestionSourcingPanel } from "../sourcing/PastQuestionSourcingPanel";
import type {
  WaecOptionKey,
  WaecPermissionStatus,
  WaecQuestionClassification,
  WaecQuestionFormat,
  WaecQuestionRecord,
  WaecQuestionReport,
  WaecSubjectDefinition,
  WaecSubjectId,
  WaecTeacherCohortAnalytics,
  WaecUnitAssignmentRecord
} from "../../types/waecSs3";
import { WAEC_CLASSIFICATION_LABELS } from "../../types/waecSs3";
import { waecService } from "../../services/waecService";

export const WaecTeacherStudioTab: React.FC = () => {
  const [subView, setSubView] = useState<"bank" | "sourcing" | "cohort" | "reports" | "migrations">("bank");
  const [subjects, setSubjects] = useState<WaecSubjectDefinition[]>([]);
  const [questions, setQuestions] = useState<WaecQuestionRecord[]>([]);
  const [reports, setReports] = useState<WaecQuestionReport[]>([]);
  const [cohortAnalytics, setCohortAnalytics] = useState<WaecTeacherCohortAnalytics | null>(null);
  const [staffLearners, setStaffLearners] = useState<
    Array<{ email: string; fullName: string; role: string; status: string; targetLevel?: string }>
  >([]);
  const [assignments, setAssignments] = useState<WaecUnitAssignmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Assign Unit / Recommend Remediation Form State
  const [assignStudentEmail, setAssignStudentEmail] = useState<string>("");
  const [assignCustomEmail, setAssignCustomEmail] = useState<string>("");
  const [assignSubject, setAssignSubject] = useState<WaecSubjectId>("mathematics");
  const [assignTopicId, setAssignTopicId] = useState<string>("mth-quadratics-inequalities");
  const [assignKind, setAssignKind] = useState<"learning_unit" | "remediation">("learning_unit");
  const [assignNote, setAssignNote] = useState<string>("");
  const [assignDueDate, setAssignDueDate] = useState<string>("");
  const [assigningUnit, setAssigningUnit] = useState(false);

  // Filters
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [permissionFilter, setPermissionFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  // Authoring Modal State
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [subject, setSubject] = useState<WaecSubjectId>("mathematics");
  const [topicId, setTopicId] = useState<string>("mth-quadratics-inequalities");
  const [questionFormat, setQuestionFormat] = useState<WaecQuestionFormat>("objective_mcq");
  const [classification, setClassification] = useState<WaecQuestionClassification>("independent_waec_style");
  const [permissionStatus, setPermissionStatus] = useState<WaecPermissionStatus>("verified");
  const [source, setSource] = useState<string>("MOOS Academy Senior Secondary Editorial Board");
  const [examYear, setExamYear] = useState<string>("");
  const [paper, setPaper] = useState<string>("Paper 1 (Objective)");
  const [attribution, setAttribution] = useState<string>(
    "Independently authored WAEC-syllabus-aligned educational item (MOOS Academy 2026)"
  );
  const [stem, setStem] = useState<string>("");
  const [optA, setOptA] = useState<string>("");
  const [optB, setOptB] = useState<string>("");
  const [optC, setOptC] = useState<string>("");
  const [optD, setOptD] = useState<string>("");
  const [correctOption, setCorrectOption] = useState<WaecOptionKey>("A");
  const [diagramUrl, setDiagramUrl] = useState<string>("");
  const [workedStep, setWorkedStep] = useState<string>("");
  const [underlyingConcept, setUnderlyingConcept] = useState<string>("");
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);

  const loadAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [syl, bank, reps, analyticsRes, learnersRes, assignmentsRes] = await Promise.all([
        waecService.getSyllabusOverview(),
        waecService.listBankForStaff({
          subject: subjectFilter,
          reviewStatus: statusFilter,
          permissionStatus: permissionFilter,
          search
        }),
        waecService.listReports("all"),
        waecService.getTeacherCohortAnalytics().catch(() => null),
        waecService.listLearnersForStaff().catch(() => []),
        waecService.listUnitAssignments().catch(() => [])
      ]);
      setSubjects(syl.subjects);
      setQuestions(bank);
      setReports(reps);
      setCohortAnalytics(analyticsRes);
      setStaffLearners(learnersRes);
      setAssignments(assignmentsRes);
      if (!assignStudentEmail && learnersRes.length > 0) {
        setAssignStudentEmail(learnersRes[0].email);
      }
    } catch (err: any) {
      setError(err?.message || "Staff sign-in required to manage the WAEC SS3 governance bank.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [subjectFilter, statusFilter, permissionFilter]);

  const activeSubjectTopics = subjects.find((s) => s.id === subject)?.topics || [];

  const handleDuplicateCheck = async () => {
    if (stem.trim().length < 8) return;
    try {
      const res = await waecService.checkDuplicates(subject, stem);
      if (res.matches.length > 0) {
        setDuplicateWarning(
          `Similar stem detected (${Math.round(res.matches[0].similarity * 100)}% match): "${res.matches[0].stem.slice(0, 80)}..."`
        );
      } else {
        setDuplicateWarning(null);
      }
    } catch {
      // Ignore
    }
  };

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    try {
      const topicObj = activeSubjectTopics.find((t) => t.topicId === topicId);
      const parsedYear =
        classification === "independent_waec_style" ||
        classification === "textbook_exercise" ||
        classification === "supplementary_moos_practice" ||
        !examYear.trim()
          ? null
          : Number(examYear);

      await waecService.createBankQuestion({
        subject,
        topicId,
        topic: topicObj?.title || topicId,
        subtopic: topicObj?.subtopics[0] || "SS3 Syllabus",
        questionFormat,
        classification,
        permissionStatus,
        source,
        examYear: parsedYear,
        paper,
        attribution,
        diagramUrl: diagramUrl.trim() || undefined,
        stem,
        options:
          questionFormat === "objective_mcq"
            ? { A: optA, B: optB, C: optC, D: optD }
            : undefined,
        correctOption: questionFormat === "objective_mcq" ? correctOption : undefined,
        workedSolution: workedStep.trim() ? [workedStep.trim()] : ["Apply core WAEC syllabus method."],
        underlyingConcept: underlyingConcept.trim() || topicObj?.title || "SS3 Core Concept"
      });

      setShowCreateModal(false);
      setStem("");
      setOptA("");
      setOptB("");
      setOptC("");
      setOptD("");
      setWorkedStep("");
      setNotice("New WAEC question saved to draft governance queue.");
      await loadAll();
    } catch (err: any) {
      setError(err?.message || "Failed to save question.");
    }
  };

  const handleReview = async (
    questionId: string,
    payload: {
      reviewStatus?: "draft" | "approved" | "rejected";
      active?: boolean;
      permissionStatus?: WaecPermissionStatus;
    }
  ) => {
    setError(null);
    setNotice(null);
    try {
      await waecService.reviewBankQuestion(questionId, payload);
      setNotice(`Updated governance state for ${questionId}.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.message || "Governance action blocked.");
    }
  };

  const handleResolveReport = async (reportId: string, status: "resolved" | "dismissed") => {
    try {
      await waecService.resolveReport(reportId, status, `Marked ${status} by academic QA.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.message || "Failed to update report.");
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const targetEmail = (assignStudentEmail === "__custom__" ? assignCustomEmail : assignStudentEmail).trim().toLowerCase();
    if (!targetEmail) {
      setError("Please select a learner or enter a valid student email.");
      return;
    }
    setAssigningUnit(true);
    try {
      const created = await waecService.createUnitAssignment({
        studentEmail: targetEmail,
        subject: assignSubject,
        topicId: assignTopicId,
        kind: assignKind,
        note: assignNote.trim(),
        dueDate: assignDueDate || undefined
      });
      setNotice(
        `${created.kind === "remediation" ? "Recommended remediation" : "Assigned learning unit"} (${created.topicTitle}) to ${created.studentEmail}.`
      );
      setAssignNote("");
      setAssignDueDate("");
      const updated = await waecService.listUnitAssignments();
      setAssignments(updated);
    } catch (err: any) {
      setError(err?.message || "Failed to assign unit or remediation.");
    } finally {
      setAssigningUnit(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
            <ShieldCheck className="h-4 w-4" />
            <span>WAEC SS3 CONTENT GOVERNANCE, LICENSING & QA GATE</span>
          </div>
          <p className="text-xs text-slate-600 mt-0.5">
            Learners can only access items where Review Status = Approved, Active = True, and Rights = Verified.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubView("bank")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subView === "bank" ? "bg-slate-900 text-white" : "border border-slate-200 text-slate-700"
            }`}
          >
            <Database className="h-3.5 w-3.5" />
            <span>Question Bank ({questions.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("cohort")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subView === "cohort" ? "bg-emerald-700 text-white" : "border border-slate-200 text-slate-700"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            <span>Cohort Mastery &amp; Assignments</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("sourcing")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subView === "sourcing" ? "bg-sky-700 text-white" : "border border-slate-200 text-slate-700"
            }`}
          >
            <Upload className="h-3.5 w-3.5" />
            <span>Authorised Sourcing &amp; Import</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("reports")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subView === "reports" ? "bg-rose-600 text-white" : "border border-slate-200 text-slate-700"
            }`}
          >
            <FileWarning className="h-3.5 w-3.5" />
            <span>Error Reports ({reports.filter((r) => r.status === "open").length} open)</span>
          </button>
          <button
            type="button"
            onClick={() => setSubView("migrations")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subView === "migrations" ? "bg-indigo-700 text-white" : "border border-slate-200 text-slate-700"
            }`}
          >
            <BookMarked className="h-3.5 w-3.5" />
            <span>Textbook Migration Register</span>
          </button>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Author WAEC Item</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-800 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
          {notice}
        </div>
      )}

      {loading && subView !== "migrations" && subView !== "sourcing" ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-10 text-xs font-semibold text-slate-600">
          <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
          <span>Loading WAEC governance bank…</span>
        </div>
      ) : subView === "migrations" ? (
        <TextbookMigrationRegisterPanel
          onStatusBanner={(msg) => setNotice(msg)}
          onErrorBanner={(errMsg) => setError(errMsg)}
        />
      ) : subView === "sourcing" ? (
        <PastQuestionSourcingPanel defaultTargetBank="waec" onBatchChanged={loadAll} />
      ) : subView === "cohort" ? (
        <div className="space-y-4">
          {/* Cohort Summary KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-slate-500">Tracked Learners</p>
              <p className="text-2xl font-black text-slate-900 mt-1 tabular-nums">
                {cohortAnalytics?.totalTrackedLearners ?? 0}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-slate-500">Cohort Avg Accuracy</p>
              <p className="text-2xl font-black text-indigo-700 mt-1 tabular-nums">
                {cohortAnalytics?.averageAccuracyPct ?? 0}%
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-slate-500">Total Mastered Units</p>
              <p className="text-2xl font-black text-emerald-700 mt-1 tabular-nums">
                {cohortAnalytics?.totalMasteredUnits ?? 0}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-bold uppercase text-slate-500">Pending Remediations</p>
              <p className="text-2xl font-black text-amber-700 mt-1 tabular-nums">
                {cohortAnalytics?.totalPendingRemediations ?? 0}
              </p>
            </div>
          </div>

          {cohortAnalytics?.instructionalThresholdNote && (
            <p className="text-[11px] text-slate-500 px-1">
              {cohortAnalytics.instructionalThresholdNote}
            </p>
          )}

          {/* Subject Mastery & Common Difficulties */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">Subject Performance Overview</h4>
              {(cohortAnalytics?.subjectBreakdowns || []).length === 0 ? (
                <p className="text-xs text-slate-500">No learner assessments recorded yet.</p>
              ) : (
                <div className="space-y-2 text-xs">
                  {cohortAnalytics!.subjectBreakdowns.map((sb) => (
                    <div key={sb.subject} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <div>
                        <p className="font-bold text-slate-900">{sb.subjectName}</p>
                        <p className="text-[11px] text-slate-500">
                          Mastered units: {sb.masteredUnitsCount} · Remediation queue: {sb.remediationQueueCount}
                        </p>
                      </div>
                      <strong className="text-sm font-black text-indigo-700 tabular-nums">{sb.averageAccuracyPct}%</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">Common Topic Difficulties</h4>
              {(cohortAnalytics?.commonDifficulties || []).length === 0 ? (
                <p className="text-xs text-slate-500">No topic assessment trends captured yet.</p>
              ) : (
                <div className="space-y-2 text-xs">
                  {cohortAnalytics!.commonDifficulties.slice(0, 6).map((td) => (
                    <div key={td.topicId} className="rounded-xl border border-slate-100 bg-slate-50 p-3 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="font-bold text-slate-900">{td.topicTitle}</p>
                        <span className="font-bold text-amber-800">{td.averageAccuracyPct}% avg</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Assessed: {td.learnersAssessed} · Needing remediation: <strong>{td.learnersNeedingRemediation}</strong>
                        {td.commonMisconception ? ` · Misconception: ${td.commonMisconception}` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Assign Learning Unit or Recommend Remediation */}
          <form onSubmit={handleCreateAssignment} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Users className="h-4 w-4 text-emerald-700" />
              <span>Assign Learning Unit or Recommend Remediation to Student</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Student Account</label>
                <select
                  value={assignStudentEmail}
                  onChange={(e) => setAssignStudentEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 font-semibold"
                >
                  {staffLearners.map((l) => (
                    <option key={l.email} value={l.email}>
                      {l.fullName} ({l.email})
                    </option>
                  ))}
                  <option value="__custom__">Enter student email manually…</option>
                </select>
                {assignStudentEmail === "__custom__" && (
                  <input
                    required
                    type="email"
                    value={assignCustomEmail}
                    onChange={(e) => setAssignCustomEmail(e.target.value)}
                    placeholder="student@moos.academy"
                    className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                )}
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subject &amp; Mastery Topic</label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={assignSubject}
                    onChange={(e) => {
                      const sId = e.target.value as WaecSubjectId;
                      setAssignSubject(sId);
                      const first = subjects.find((s) => s.id === sId)?.topics[0]?.topicId || "";
                      setAssignTopicId(first);
                    }}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 font-semibold"
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <select
                    value={assignTopicId}
                    onChange={(e) => setAssignTopicId(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 font-semibold"
                  >
                    {(subjects.find((s) => s.id === assignSubject)?.topics || []).map((t) => (
                      <option key={t.topicId} value={t.topicId}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Assignment Type &amp; Due Date</label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={assignKind}
                    onChange={(e) => setAssignKind(e.target.value as "learning_unit" | "remediation")}
                    className="rounded-xl border border-slate-200 px-2.5 py-2 font-semibold"
                  >
                    <option value="learning_unit">Assign Learning Unit</option>
                    <option value="remediation">Recommend Remediation</option>
                  </select>
                  <input
                    type="date"
                    value={assignDueDate}
                    onChange={(e) => setAssignDueDate(e.target.value)}
                    className="rounded-xl border border-slate-200 px-2.5 py-2"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 text-xs">
              <input
                type="text"
                value={assignNote}
                onChange={(e) => setAssignNote(e.target.value)}
                placeholder="Teacher note / guidance (e.g. Complete Worked Examples 1–2 before reassessment)…"
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2"
              />
              <button
                type="submit"
                disabled={assigningUnit}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-4 py-2 font-bold text-white disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{assigningUnit ? "Assigning…" : "Assign to Student"}</span>
              </button>
            </div>
          </form>

          {/* Learner Progress & Improvement Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">
                Individual Learner Mastery &amp; Improvement ({cohortAnalytics?.learnerRows.length ?? 0})
              </h4>
              {(cohortAnalytics?.learnerRows || []).length === 0 ? (
                <p className="text-xs text-slate-500">No learner mastery telemetry available yet.</p>
              ) : (
                <div className="space-y-2 text-xs max-h-72 overflow-y-auto pr-1">
                  {cohortAnalytics!.learnerRows.map((lr) => (
                    <div key={lr.accountEmail} className="rounded-xl border border-slate-200 p-3 space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-slate-900">{lr.accountEmail}</strong>
                        <span className="font-bold text-indigo-700">
                          {lr.overallAccuracyPct}% · {lr.overallMasteryBand.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Mastered: {lr.masteredTopicsCount} · Remediations Done: {lr.remediationsCompletedCount} · Reassessments Passed: {lr.reassessmentsPassedCount} · Trend:{" "}
                        {lr.improvementTrendPct >= 0 ? `+${lr.improvementTrendPct}%` : `${lr.improvementTrendPct}%`}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h4 className="text-sm font-bold text-slate-900">
                Assigned Units &amp; Recommended Remediations ({assignments.length})
              </h4>
              {assignments.length === 0 ? (
                <p className="text-xs text-slate-500">No units or remediations assigned yet.</p>
              ) : (
                <div className="space-y-2 text-xs max-h-72 overflow-y-auto pr-1">
                  {assignments.map((a) => (
                    <div key={a.assignmentId} className="rounded-xl border border-slate-200 p-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-slate-900">
                          {a.studentEmail} · {a.topicTitle}
                        </strong>
                        <span className="font-bold uppercase text-[11px] text-emerald-700">{a.status}</span>
                      </div>
                      <p className="text-[11px] text-slate-600">
                        Type: {a.kind === "remediation" ? "Recommended Remediation" : "Learning Unit"}
                        {a.dueDate ? ` · Due ${a.dueDate}` : ""}
                        {a.note ? ` · "${a.note}"` : ""}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : subView === "reports" ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h4 className="text-sm font-bold text-slate-900">Learner Question Error Reports</h4>
          {reports.length === 0 ? (
            <p className="text-xs text-slate-500">No WAEC question reports logged yet.</p>
          ) : (
            reports.map((rep) => (
              <div
                key={rep.reportId}
                className="rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <p className="font-bold text-slate-900">
                    {rep.questionId} · {rep.issueType.replace(/_/g, " ")} · Status: {rep.status}
                  </p>
                  <p className="text-slate-700">{rep.description}</p>
                  <p className="text-slate-400">Reported by {rep.reporterEmail}</p>
                </div>
                {rep.status === "open" && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleResolveReport(rep.reportId, "resolved")}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white cursor-pointer"
                    >
                      Mark Resolved
                    </button>
                    <button
                      type="button"
                      onClick={() => handleResolveReport(rep.reportId, "dismissed")}
                      className="rounded-lg border border-slate-200 px-3 py-1.5 font-bold text-slate-600 cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-semibold"
            >
              <option value="all">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-semibold"
            >
              <option value="all">All Review States</option>
              <option value="approved">Approved</option>
              <option value="draft">Draft</option>
              <option value="rejected">Rejected</option>
            </select>
            <select
              value={permissionFilter}
              onChange={(e) => setPermissionFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs font-semibold"
            >
              <option value="all">All Rights Statuses</option>
              <option value="verified">Rights Verified</option>
              <option value="pending_rights">Pending Rights</option>
              <option value="restricted">Restricted</option>
            </select>
            <div className="flex gap-1">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search stem or source…"
                className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
              <button
                type="button"
                onClick={loadAll}
                className="rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                Go
              </button>
            </div>
          </div>

          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {questions.map((q) => (
              <div
                key={q.questionId}
                className="rounded-xl border border-slate-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1 max-w-3xl">
                  <p className="font-bold text-slate-900">
                    {q.questionId} · {q.subject} · {q.topic} ·{" "}
                    <span className="text-indigo-700">{WAEC_CLASSIFICATION_LABELS[q.classification]}</span>
                  </p>
                  <p className="text-slate-700">{q.stem}</p>
                  <p className="text-[11px] text-slate-500">
                    Review: <strong>{q.reviewStatus}</strong> · Active:{" "}
                    <strong>{q.active ? "Yes" : "No"}</strong> · Rights:{" "}
                    <strong>{q.permissionStatus}</strong> · Year:{" "}
                    <strong>{q.examYear ?? "N/A (Independent)"}</strong> · Source: {q.source}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  {q.permissionStatus !== "verified" && (
                    <button
                      type="button"
                      onClick={() => handleReview(q.questionId, { permissionStatus: "verified" })}
                      className="rounded-lg border border-sky-300 bg-sky-50 px-2.5 py-1.5 font-bold text-sky-800 cursor-pointer"
                    >
                      Verify Rights
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleReview(q.questionId, { reviewStatus: "approved", active: true })}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 font-bold text-white cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReview(q.questionId, { reviewStatus: "draft", active: false })}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-bold text-slate-700 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" />
                    <span>Withdraw</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Author WAEC Item Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 overflow-y-auto">
          <form
            onSubmit={handleCreateQuestion}
            className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl space-y-3 my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="text-sm font-extrabold text-slate-900">
                Author Governed WAEC SS3 Item
              </h4>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="text-xs font-bold text-slate-500 cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <select
                value={subject}
                onChange={(e) => {
                  const sId = e.target.value as WaecSubjectId;
                  setSubject(sId);
                  const firstTopic = subjects.find((s) => s.id === sId)?.topics[0]?.topicId || "";
                  setTopicId(firstTopic);
                }}
                className="rounded-xl border border-slate-200 p-2 font-semibold"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <select
                value={topicId}
                onChange={(e) => setTopicId(e.target.value)}
                className="rounded-xl border border-slate-200 p-2 font-semibold"
              >
                {activeSubjectTopics.map((t) => (
                  <option key={t.topicId} value={t.topicId}>
                    {t.title}
                  </option>
                ))}
              </select>

              <select
                value={questionFormat}
                onChange={(e) => setQuestionFormat(e.target.value as WaecQuestionFormat)}
                className="rounded-xl border border-slate-200 p-2 font-semibold"
              >
                <option value="objective_mcq">Objective MCQ</option>
                <option value="structured_theory">Structured Theory</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <select
                value={classification}
                onChange={(e) =>
                  setClassification(e.target.value as WaecQuestionClassification)
                }
                className="rounded-xl border border-slate-200 p-2 font-semibold"
              >
                <option value="independent_waec_style">B. Independently Authored WAEC-Style</option>
                <option value="licensed_waec_past">A. Licensed WAEC Past Question</option>
                <option value="other_verified_resource">C. Other Verified Resource</option>
                <option value="textbook_exercise">D. Original MOOS Academy Textbook Exercise</option>
                <option value="supplementary_moos_practice">E. Supplementary MOOS Academy Practice</option>
              </select>

              <select
                value={permissionStatus}
                onChange={(e) => setPermissionStatus(e.target.value as WaecPermissionStatus)}
                className="rounded-xl border border-slate-200 p-2 font-semibold"
              >
                <option value="verified">Rights: Verified</option>
                <option value="pending_rights">Rights: Pending Clearance</option>
                <option value="restricted">Rights: Restricted</option>
              </select>

              <input
                type="number"
                disabled={
                  classification === "independent_waec_style" ||
                  classification === "textbook_exercise" ||
                  classification === "supplementary_moos_practice"
                }
                value={
                  classification === "independent_waec_style" ||
                  classification === "textbook_exercise" ||
                  classification === "supplementary_moos_practice"
                    ? ""
                    : examYear
                }
                onChange={(e) => setExamYear(e.target.value)}
                placeholder={
                  classification === "licensed_waec_past" || classification === "other_verified_resource"
                    ? "Verified WAEC Year (e.g. 2019)"
                    : "Exam Year: Null (Non-Past Item)"
                }
                className="rounded-xl border border-slate-200 p-2 disabled:bg-slate-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <input
                required
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Authoritative Source"
                className="rounded-xl border border-slate-200 p-2"
              />
              <input
                required
                value={attribution}
                onChange={(e) => setAttribution(e.target.value)}
                placeholder="Attribution Notice"
                className="rounded-xl border border-slate-200 p-2"
              />
            </div>

            <textarea
              required
              minLength={10}
              rows={3}
              value={stem}
              onChange={(e) => setStem(e.target.value)}
              onBlur={handleDuplicateCheck}
              placeholder="Question stem (min 10 chars)…"
              className="w-full rounded-xl border border-slate-200 p-2.5 text-xs"
            />
            {duplicateWarning && (
              <p className="text-xs font-semibold text-amber-800">{duplicateWarning}</p>
            )}

            {questionFormat === "objective_mcq" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <input required value={optA} onChange={(e) => setOptA(e.target.value)} placeholder="Option A" className="rounded-xl border border-slate-200 p-2" />
                <input required value={optB} onChange={(e) => setOptB(e.target.value)} placeholder="Option B" className="rounded-xl border border-slate-200 p-2" />
                <input required value={optC} onChange={(e) => setOptC(e.target.value)} placeholder="Option C" className="rounded-xl border border-slate-200 p-2" />
                <input required value={optD} onChange={(e) => setOptD(e.target.value)} placeholder="Option D" className="rounded-xl border border-slate-200 p-2" />
                <select
                  value={correctOption}
                  onChange={(e) => setCorrectOption(e.target.value as WaecOptionKey)}
                  className="rounded-xl border border-slate-200 p-2 font-semibold"
                >
                  <option value="A">Correct: A</option>
                  <option value="B">Correct: B</option>
                  <option value="C">Correct: C</option>
                  <option value="D">Correct: D</option>
                </select>
                <input
                  value={diagramUrl}
                  onChange={(e) => setDiagramUrl(e.target.value)}
                  placeholder="Optional Diagram Image URL (https://...)"
                  className="rounded-xl border border-slate-200 p-2"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <input
                value={underlyingConcept}
                onChange={(e) => setUnderlyingConcept(e.target.value)}
                placeholder="Underlying Concept"
                className="rounded-xl border border-slate-200 p-2"
              />
              <input
                value={workedStep}
                onChange={(e) => setWorkedStep(e.target.value)}
                placeholder="Primary Worked Solution Step"
                className="rounded-xl border border-slate-200 p-2"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                Save Draft to Governance Bank
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
