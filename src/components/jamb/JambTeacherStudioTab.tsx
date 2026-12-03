import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Edit3,
  History,
  Plus,
  Search,
  ShieldCheck,
  Upload,
  XCircle
} from "lucide-react";
import { PastQuestionSourcingPanel } from "../sourcing/PastQuestionSourcingPanel";
import {
  JambDifficulty,
  JambOptionKey,
  JambQuestionRecord,
  JambQuestionReport,
  JambQuestionReviewStatus,
  JambQuestionType,
  JambSubjectId
} from "../../types/jambCbt";
import { JAMB_SUBJECTS, getJambSubjectSyllabusNodes } from "../../data/jamb";
import { jambService } from "../../services/jambService";

export const JambTeacherStudioTab: React.FC = () => {
  const [subTab, setSubTab] = useState<"queue" | "author" | "sourcing" | "reports">("queue");
  const [questions, setQuestions] = useState<JambQuestionRecord[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [reports, setReports] = useState<JambQuestionReport[]>([]);
  const [subjectFilter, setSubjectFilter] = useState<JambSubjectId | "all">("all");
  const [statusFilter, setStatusFilter] = useState<JambQuestionReviewStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [historyItem, setHistoryItem] = useState<JambQuestionRecord | null>(null);

  // Authoring / Editing State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formSubject, setFormSubject] = useState<JambSubjectId>("mathematics");
  const [formTopic, setFormTopic] = useState<string>("Algebra, Quadratics & Sequences");
  const [formSubtopic, setFormSubtopic] = useState<string>("Linear & Quadratic Equations");
  const [formStem, setFormStem] = useState("");
  const [formMath, setFormMath] = useState("");
  const [formOptA, setFormOptA] = useState("");
  const [formOptB, setFormOptB] = useState("");
  const [formOptC, setFormOptC] = useState("");
  const [formOptD, setFormOptD] = useState("");
  const [formCorrect, setFormCorrect] = useState<JambOptionKey>("A");
  const [formExplanation, setFormExplanation] = useState("");
  const [formConcept, setFormConcept] = useState("");
  const [formDifficulty, setFormDifficulty] = useState<JambDifficulty>("medium");
  const [formType, setFormType] = useState<JambQuestionType>("original");
  const [formSource, setFormSource] = useState("MOOS Educator Original (2026)");
  const [changeNote, setChangeNote] = useState("Editorial refinement");
  const [duplicates, setDuplicates] = useState<Array<{ questionId: string; question: string; similarity: number }>>([]);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setErrorMsg(null);
    const [bankRes, repRes] = await Promise.all([
      jambService.fetchStaffBank({
        subject: subjectFilter,
        reviewStatus: statusFilter,
        search: searchQuery
      }),
      jambService.fetchStaffReports("all")
    ]);
    if (bankRes.error) {
      setErrorMsg(bankRes.error);
    } else {
      setQuestions(bankRes.questions);
      setSummary(bankRes.summary);
    }
    if (!repRes.error) {
      setReports(repRes.reports);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [subjectFilter, statusFilter]);

  const handleDuplicateCheck = async (stemText: string) => {
    if (stemText.trim().length < 15) {
      setDuplicates([]);
      return;
    }
    const matches = await jambService.checkDuplicateStem(formSubject, stemText, editingId || undefined);
    setDuplicates(matches);
  };

  const resetAuthorForm = () => {
    setEditingId(null);
    setFormStem("");
    setFormMath("");
    setFormOptA("");
    setFormOptB("");
    setFormOptC("");
    setFormOptD("");
    setFormCorrect("A");
    setFormExplanation("");
    setFormConcept("");
    setDuplicates([]);
  };

  const startEditingQuestion = (q: JambQuestionRecord) => {
    setEditingId(q.questionId);
    setFormSubject(q.subject);
    setFormTopic(q.topic);
    setFormSubtopic(q.subtopic);
    setFormStem(q.question);
    setFormMath(q.mathExpression || "");
    setFormOptA(q.options.A);
    setFormOptB(q.options.B);
    setFormOptC(q.options.C);
    setFormOptD(q.options.D);
    setFormCorrect(q.correctAnswer);
    setFormExplanation(q.explanation);
    setFormConcept(q.underlyingConcept);
    setFormDifficulty(q.difficulty);
    setFormType(q.questionType);
    setFormSource(q.sourceReference);
    setSubTab("author");
    setActionNotice(null);
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setActionNotice(null);
    setErrorMsg(null);

    const payload = {
      subject: formSubject,
      topic: formTopic,
      subtopic: formSubtopic,
      question: formStem,
      mathExpression: formMath || undefined,
      options: { A: formOptA, B: formOptB, C: formOptC, D: formOptD },
      correctAnswer: formCorrect,
      explanation: formExplanation,
      underlyingConcept: formConcept || "Core UTME principle.",
      difficulty: formDifficulty,
      questionType: formType,
      sourceReference: formSource
    };

    const res = editingId
      ? await jambService.updateBankQuestion(editingId, { ...payload, changeNote })
      : await jambService.createBankQuestion(payload);

    setSaving(false);
    if (!res.ok) {
      setErrorMsg(res.error || "Unable to save question.");
      if (Array.isArray(res.duplicates)) setDuplicates(res.duplicates);
      return;
    }

    setActionNotice(
      editingId
        ? `Updated ${editingId} to v${res.question?.version} (queued as draft for fresh review).`
        : `Created ${res.question?.questionId} in draft status. Approve it in Quality Queue to make it live.`
    );
    resetAuthorForm();
    setSubTab("queue");
    await loadData();
  };

  const handleReviewStatus = async (qId: string, reviewStatus: JambQuestionReviewStatus, active?: boolean) => {
    setActionNotice(null);
    const res = await jambService.reviewBankQuestion(qId, reviewStatus, active);
    if (res.ok) {
      setActionNotice(`Question ${qId} marked ${reviewStatus} (${res.question?.active ? "active" : "inactive"}).`);
      await loadData();
    } else {
      setErrorMsg(res.error || "Unable to update review status.");
    }
  };

  const handleResolveReport = async (
    reportId: string,
    status: "resolved" | "dismissed",
    deactivateQuestion = false
  ) => {
    const res = await jambService.resolveReport(reportId, {
      status,
      deactivateQuestion,
      resolutionNote: deactivateQuestion
        ? "Resolved and question deactivated pending editorial fix."
        : "Reviewed by Teacher Studio moderator."
    });
    if (res.ok) {
      setActionNotice(`Report ${reportId} marked ${status}.`);
      await loadData();
    }
  };

  const syllabusNodes = getJambSubjectSyllabusNodes(formSubject);
  const openReportsCount = reports.filter((r) => r.status === "open").length;

  return (
    <div className="space-y-5">
      {/* Header & Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-sky-600" />
              <h2 className="text-lg font-semibold text-slate-900">
                Channel 3 · JAMB UTME Question Bank, QA &amp; Reports
              </h2>
            </div>
            {summary && (
              <p className="mt-1 text-xs text-slate-600 font-mono">
                Total: {summary.total} · Approved &amp; Active: {summary.approvedActive} · Drafts:{" "}
                {summary.drafts} · Rejected: {summary.rejected} · Open Reports: {openReportsCount}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubTab("queue")}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                subTab === "queue"
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              Quality &amp; Approval Queue
            </button>
            <button
              type="button"
              onClick={() => {
                resetAuthorForm();
                setSubTab("author");
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                subTab === "author"
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Author Question</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab("sourcing")}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                subTab === "sourcing"
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Authorised Sourcing &amp; Import</span>
            </button>
            <button
              type="button"
              onClick={() => setSubTab("reports")}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 ${
                subTab === "reports"
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Learner Reports ({openReportsCount})</span>
            </button>
          </div>
        </div>

        {actionNotice && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900">
            {actionNotice}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-900">
            {errorMsg}
          </div>
        )}
      </div>

      {/* SubTab 1: Quality & Approval Queue */}
      {subTab === "queue" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as JambSubjectId | "all")}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
            >
              <option value="all">All Subjects</option>
              {JAMB_SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as JambQuestionReviewStatus | "all")}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800"
            >
              <option value="all">All Review States</option>
              <option value="draft">Drafts Awaiting Approval</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>

            <div className="flex flex-1 min-w-[200px] items-center gap-2">
              <div className="relative flex-1">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && loadData()}
                  placeholder="Search question ID, topic, or stem..."
                  className="w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3 py-2 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={loadData}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
              >
                Filter
              </button>
            </div>
          </div>

          {loading ? (
            <div className="py-8 text-center text-xs text-slate-500">Loading question bank...</div>
          ) : (
            <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {questions.slice(0, 60).map((q) => (
                <div
                  key={q.questionId}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-slate-600">
                      <span className="font-semibold text-slate-900">{q.questionId}</span>
                      <span>·</span>
                      <span>{q.subject}</span>
                      <span>·</span>
                      <span>{q.topic}</span>
                      <span>·</span>
                      <span>v{q.version}</span>
                      <span>·</span>
                      <span
                        className={
                          q.reviewStatus === "approved" && q.active
                            ? "font-semibold text-emerald-700"
                            : q.reviewStatus === "rejected"
                            ? "font-semibold text-red-700"
                            : "font-semibold text-amber-700"
                        }
                      >
                        {q.reviewStatus} ({q.active ? "active" : "inactive"})
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => startEditingQuestion(q)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <Edit3 className="h-3 w-3" />
                        <span>Edit</span>
                      </button>
                      {q.versionHistory.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setHistoryItem(q)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          <History className="h-3 w-3" />
                          <span>History ({q.versionHistory.length})</span>
                        </button>
                      )}
                      {q.reviewStatus !== "approved" || !q.active ? (
                        <button
                          type="button"
                          onClick={() => handleReviewStatus(q.questionId, "approved", true)}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          <span>Approve</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleReviewStatus(q.questionId, "approved", false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 hover:bg-amber-100"
                        >
                          <span>Deactivate</span>
                        </button>
                      )}
                      {q.reviewStatus !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => handleReviewStatus(q.questionId, "rejected", false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-50"
                        >
                          <XCircle className="h-3 w-3" />
                          <span>Reject</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-xs font-medium text-slate-900">{q.question}</p>
                  <p className="text-[11px] text-slate-600">
                    Answer: <strong className="font-mono">{q.correctAnswer}</strong> · Type:{" "}
                    {q.questionType} · Year: <strong>{q.examYear ?? "N/A (Original)"}</strong> · Rights:{" "}
                    <strong>{q.permissionStatus || "verified"}</strong> · Source: {q.sourceReference}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SubTab 2b: Authorised Past-Question Sourcing & Quarantine Import */}
      {subTab === "sourcing" && (
        <PastQuestionSourcingPanel defaultTargetBank="jamb" onBatchChanged={loadData} />
      )}

      {/* SubTab 2: Author / Edit Form */}
      {subTab === "author" && (
        <form onSubmit={handleSaveQuestion} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-semibold text-slate-900">
              {editingId ? `Edit Question ${editingId} (Creates New Version)` : "Author New Original / Licensed UTME Question"}
            </h3>
            {editingId && (
              <button
                type="button"
                onClick={resetAuthorForm}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900"
              >
                Switch to New Draft
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Subject</label>
              <select
                value={formSubject}
                disabled={Boolean(editingId)}
                onChange={(e) => {
                  const nextSubj = e.target.value as JambSubjectId;
                  setFormSubject(nextSubj);
                  const nodes = getJambSubjectSyllabusNodes(nextSubj);
                  if (nodes[0]) {
                    setFormTopic(nodes[0].topic);
                    setFormSubtopic(nodes[0].subtopics[0] || "Core");
                  }
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
              >
                {JAMB_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Syllabus Topic</label>
              <select
                value={formTopic}
                onChange={(e) => {
                  setFormTopic(e.target.value);
                  const found = syllabusNodes.find((n) => n.topic === e.target.value);
                  if (found?.subtopics[0]) setFormSubtopic(found.subtopics[0]);
                }}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900"
              >
                {syllabusNodes.map((n) => (
                  <option key={n.id} value={n.topic}>
                    {n.topic}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Difficulty &amp; Provenance</label>
              <div className="flex gap-2">
                <select
                  value={formDifficulty}
                  onChange={(e) => setFormDifficulty(e.target.value as JambDifficulty)}
                  className="w-1/2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs"
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value as JambQuestionType)}
                  className="w-1/2 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs"
                >
                  <option value="original">Original</option>
                  <option value="licensed">Licensed</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Question Stem</label>
            <textarea
              rows={3}
              required
              value={formStem}
              onChange={(e) => {
                setFormStem(e.target.value);
                handleDuplicateCheck(e.target.value);
              }}
              placeholder="Write a clear, unambiguous UTME multiple-choice stem..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900"
            />
            {duplicates.length > 0 && (
              <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 space-y-1">
                <p className="font-semibold">Potential Similar / Duplicate Questions Detected:</p>
                {duplicates.map((d) => (
                  <p key={d.questionId} className="truncate font-mono">
                    {d.questionId} ({Math.round(d.similarity * 100)}% match): {d.question}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Optional LaTeX Formula Expression
            </label>
            <input
              type="text"
              value={formMath}
              onChange={(e) => setFormMath(e.target.value)}
              placeholder="e.g. x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-xs text-slate-900"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Option A</label>
              <input
                type="text"
                required
                value={formOptA}
                onChange={(e) => setFormOptA(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Option B</label>
              <input
                type="text"
                required
                value={formOptB}
                onChange={(e) => setFormOptB(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Option C</label>
              <input
                type="text"
                required
                value={formOptC}
                onChange={(e) => setFormOptC(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Option D</label>
              <input
                type="text"
                required
                value={formOptD}
                onChange={(e) => setFormOptD(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Correct Option</label>
              <select
                value={formCorrect}
                onChange={(e) => setFormCorrect(e.target.value as JambOptionKey)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-mono"
              >
                <option value="A">Option A</option>
                <option value="B">Option B</option>
                <option value="C">Option C</option>
                <option value="D">Option D</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Source Attribution</label>
              <input
                type="text"
                required
                value={formSource}
                onChange={(e) => setFormSource(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Step-by-Step Pedagogical Explanation
            </label>
            <textarea
              rows={2}
              required
              value={formExplanation}
              onChange={(e) => setFormExplanation(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
            />
          </div>

          {editingId && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Version Change Note</label>
              <input
                type="text"
                value={changeNote}
                onChange={(e) => setChangeNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{saving ? "Saving..." : editingId ? "Save New Version to Draft Queue" : "Submit Draft to QA Queue"}</span>
            </button>
          </div>
        </form>
      )}

      {/* SubTab 3: Learner Question Reports */}
      {subTab === "reports" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Learner-Reported Question Issues
          </h3>
          {reports.length === 0 ? (
            <p className="text-xs text-slate-600 py-4">
              No learner question reports have been filed yet.
            </p>
          ) : (
            <div className="space-y-2.5">
              {reports.map((rep) => (
                <div
                  key={rep.reportId}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-mono text-slate-600">
                      {rep.reportId} · Question {rep.questionId} (v{rep.questionVersion}) ·{" "}
                      <strong className="text-slate-900">{rep.issueType}</strong> · Status:{" "}
                      <span
                        className={
                          rep.status === "open"
                            ? "font-semibold text-amber-700"
                            : "font-semibold text-emerald-700"
                        }
                      >
                        {rep.status}
                      </span>
                    </p>
                    <p className="text-xs text-slate-900">{rep.description}</p>
                    <p className="text-[11px] text-slate-500">
                      Reported by {rep.reportedByEmail} on {new Date(rep.reportedAt).toLocaleString()}
                    </p>
                  </div>

                  {rep.status === "open" && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleResolveReport(rep.reportId, "resolved", false)}
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                      >
                        Mark Resolved
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResolveReport(rep.reportId, "resolved", true)}
                        className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700"
                      >
                        Resolve &amp; Deactivate Q
                      </button>
                      <button
                        type="button"
                        onClick={() => handleResolveReport(rep.reportId, "dismissed", false)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Version History Drawer/Modal */}
      {historyItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-semibold text-slate-900">
                Version History · {historyItem.questionId} (Current v{historyItem.version})
              </h3>
              <button
                type="button"
                onClick={() => setHistoryItem(null)}
                className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600"
              >
                Close
              </button>
            </div>
            <div className="space-y-3">
              {historyItem.versionHistory.map((snap) => (
                <div key={snap.version} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs">
                  <p className="font-mono font-semibold text-slate-800">
                    v{snap.version} · {new Date(snap.updatedAt).toLocaleString()} · by {snap.updatedBy}
                  </p>
                  <p className="text-slate-600">Note: {snap.changeNote}</p>
                  <p className="font-medium text-slate-900">{snap.question}</p>
                  <p className="text-slate-700">Answer: {snap.correctAnswer} — {snap.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
