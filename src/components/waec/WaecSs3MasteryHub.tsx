import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Loader2,
  Play,
  SlidersHorizontal,
  Sparkles,
  TrendingUp
} from "lucide-react";
import type {
  WaecLearnerProgress,
  WaecMasteryStatus,
  WaecRemediationPackage,
  WaecSubjectDefinition,
  WaecSubjectId,
  WaecTopicDefinition,
  WaecUnitAssignmentRecord
} from "../../types/waecSs3";
import { waecService } from "../../services/waecService";
import { MathExpressionText } from "../jamb/MathExpressionText";
import { WaecRichText } from "./WaecRichText";
import { WaecSvgDiagram } from "./WaecSvgDiagram";
import { WaecPracticeWorkspace } from "./WaecPracticeWorkspace";
import { WaecTimedExamWorkspace } from "./WaecTimedExamWorkspace";
import { WaecRemediationWorkspace } from "./WaecRemediationWorkspace";
import { WaecRevisionCentre } from "./WaecRevisionCentre";

export type WaecHubSection = "learn" | "practice" | "exam" | "remediate" | "revision";

interface WaecSs3MasteryHubProps {
  initialSection?: WaecHubSection;
  initialSubject?: WaecSubjectId;
}

function parseHtmlTableRows(tableHtml: string): string[][] {
  const rowMatches = tableHtml.match(/<tr[\s\S]*?<\/tr>/gi) || [];
  return rowMatches
    .map((tr) => {
      const cells = tr.match(/<t[hd][^>]*>[\s\S]*?<\/t[hd]>/gi) || [];
      return cells.map((cell) =>
        cell
          .replace(/<[^>]+>/g, " ")
          .replace(/&nbsp;/g, " ")
          .replace(/&amp;/g, "&")
          .replace(/&lt;/g, "<")
          .replace(/&gt;/g, ">")
          .replace(/\s+/g, " ")
          .trim()
      );
    })
    .filter((r) => r.length > 0);
}

function formatMasteryLabel(status: WaecMasteryStatus): { label: string; colorClass: string } {
  switch (status) {
    case "mastered":
      return { label: "Mastered (Verified)", colorClass: "text-emerald-700" };
    case "reassessment_pending":
      return { label: "Reassessment Pending", colorClass: "text-indigo-700" };
    case "needs_remediation":
      return { label: "Remediation Required", colorClass: "text-amber-700" };
    case "learning":
      return { label: "In Progress (Lesson Studied)", colorClass: "text-sky-700" };
    default:
      return { label: "Not Started", colorClass: "text-slate-500" };
  }
}

export const WaecSs3MasteryHub: React.FC<WaecSs3MasteryHubProps> = ({
  initialSection = "learn",
  initialSubject = "mathematics"
}) => {
  const [section, setSection] = useState<WaecHubSection>(initialSection);
  const [subjects, setSubjects] = useState<WaecSubjectDefinition[]>([]);
  const [countsBySubject, setCountsBySubject] = useState<Record<string, number>>({});
  const [selectedSubject, setSelectedSubject] = useState<WaecSubjectId>(initialSubject);
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [progress, setProgress] = useState<WaecLearnerProgress | null>(null);
  const [assignments, setAssignments] = useState<WaecUnitAssignmentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Lesson tracking
  const [lessonStartedAtMs, setLessonStartedAtMs] = useState<number>(Date.now());
  const [savingLesson, setSavingLesson] = useState(false);

  // Practice filters forwarded from Revision Centre or Remediation
  const [isReassessmentMode, setIsReassessmentMode] = useState(false);
  const [practiceBookmarkedOnly, setPracticeBookmarkedOnly] = useState(false);
  const [practiceIncorrectOnly, setPracticeIncorrectOnly] = useState(false);

  // Remediation state
  const [remediationPackage, setRemediationPackage] = useState<WaecRemediationPackage | null>(null);
  const [remediationLoading, setRemediationLoading] = useState(false);

  // Threshold setting
  const [thresholdInput, setThresholdInput] = useState<number>(80);

  const loadHub = async () => {
    setLoading(true);
    setError(null);
    try {
      const [syl, prog, unitAssignments] = await Promise.all([
        waecService.getSyllabusOverview(),
        waecService.getProgress(),
        waecService.listUnitAssignments().catch(() => [])
      ]);
      setSubjects(syl.subjects);
      setCountsBySubject(syl.questionCountsBySubject);
      setProgress(prog);
      setAssignments(unitAssignments);
      setThresholdInput(prog.masteryThresholdPct || 80);

      const subjDef = syl.subjects.find((s) => s.id === selectedSubject) || syl.subjects[0];
      if (subjDef && (!selectedTopicId || !subjDef.topics.some((t) => t.topicId === selectedTopicId))) {
        setSelectedTopicId(subjDef.topics[0]?.topicId || "");
      }
    } catch (err: any) {
      setError(err?.message || "Sign in to load your persistent WAEC SS3 Mastery workspace.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHub();
  }, []);

  const refreshProgressOnly = async () => {
    try {
      const prog = await waecService.getProgress();
      setProgress(prog);
    } catch {
      // Ignore
    }
  };

  const activeSubjectDef = subjects.find((s) => s.id === selectedSubject) || subjects[0];
  const activeTopicDef: WaecTopicDefinition | undefined =
    activeSubjectDef?.topics.find((t) => t.topicId === selectedTopicId) ||
    activeSubjectDef?.topics[0];

  const handleSelectSubject = (subjectId: WaecSubjectId) => {
    setSelectedSubject(subjectId);
    const subj = subjects.find((s) => s.id === subjectId);
    setSelectedTopicId(subj?.topics[0]?.topicId || "");
    setLessonStartedAtMs(Date.now());
  };

  const handleCompleteLesson = async () => {
    if (!activeSubjectDef || !activeTopicDef || savingLesson) return;
    setSavingLesson(true);
    try {
      const elapsedSec = Math.max(5, Math.round((Date.now() - lessonStartedAtMs) / 1000));
      const res = await waecService.recordLessonProgress({
        subject: activeSubjectDef.id,
        topicId: activeTopicDef.topicId,
        learningTimeSeconds: elapsedSec,
        completed: true
      });
      setProgress(res.progress);
      setLessonStartedAtMs(Date.now());
    } finally {
      setSavingLesson(false);
    }
  };

  const handleLaunchRemediation = async (
    missed: Array<{ questionId: string; chosenAnswer?: string | null }>,
    subjectOverride?: WaecSubjectId,
    topicIdOverride?: string
  ) => {
    const targetSubj = subjectOverride || selectedSubject;
    setSection("remediate");
    setRemediationLoading(true);
    try {
      const pkg = await waecService.generateRemediation({
        subject: targetSubj,
        topicId: topicIdOverride,
        missedQuestions: missed
      });
      setRemediationPackage(pkg);
    } finally {
      setRemediationLoading(false);
    }
  };

  const handleCompleteRemediationStep = async (topicIds: string[]) => {
    const updated = await waecService.completeRemediation({
      subject: selectedSubject,
      topicIds,
      learningTimeSeconds: 60
    });
    setProgress(updated);
  };

  const handleThresholdUpdate = async (newVal: number) => {
    setThresholdInput(newVal);
    try {
      const updated = await waecService.updateMasteryThreshold(newVal);
      setProgress(updated);
    } catch {
      // Ignore
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-12 text-xs font-semibold text-slate-600">
        <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
        <span>Loading WAEC SS3 Mastery Units & Analytics…</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900 space-y-2">
        <p className="font-bold">WAEC SS3 Workspace</p>
        <p className="text-xs">{error}</p>
      </div>
    );
  }

  const activeSubjectSummary = progress?.subjectSummaries?.[selectedSubject];
  const activeTopicMastery = activeTopicDef
    ? progress?.topicMastery?.[activeTopicDef.topicId]
    : undefined;

  const unfinishedTarget = (() => {
    if (progress?.lastAccessedTopicId && progress?.lastAccessedSubject) {
      return { subject: progress.lastAccessedSubject, topicId: progress.lastAccessedTopicId };
    }
    for (const subj of subjects) {
      for (const t of subj.topics) {
        const tm = progress?.topicMastery?.[t.topicId];
        if (!tm || tm.masteryStatus !== "mastered") {
          return { subject: subj.id, topicId: t.topicId };
        }
      }
    }
    return null;
  })();

  const handleContinueUnfinishedUnit = () => {
    if (!unfinishedTarget) return;
    setSelectedSubject(unfinishedTarget.subject);
    setSelectedTopicId(unfinishedTarget.topicId);
    setSection("learn");
    setLessonStartedAtMs(Date.now());
  };

  const handleOpenAssignment = async (assignment: WaecUnitAssignmentRecord) => {
    setSelectedSubject(assignment.subject);
    setSelectedTopicId(assignment.topicId);
    if (assignment.status === "assigned") {
      try {
        const updated = await waecService.updateUnitAssignmentStatus(assignment.assignmentId, "in_progress");
        setAssignments((prev) => prev.map((a) => (a.assignmentId === updated.assignmentId ? updated : a)));
      } catch {
        // Non-blocking
      }
    }
    if (assignment.kind === "remediation") {
      await handleLaunchRemediation([], assignment.subject, assignment.topicId);
    } else {
      setSection("learn");
      setLessonStartedAtMs(Date.now());
    }
  };

  const handleCompleteAssignment = async (assignmentId: string) => {
    try {
      const updated = await waecService.updateUnitAssignmentStatus(assignmentId, "completed");
      setAssignments((prev) => prev.map((a) => (a.assignmentId === updated.assignmentId ? updated : a)));
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      {/* Top Progressive Learning Flow Header */}
      <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
              <GraduationCap className="h-4 w-4" />
              <span>WAEC SS3 MASTERY UNITS · STRUCTURED LEARNING & CBT</span>
            </div>
            <h2 className="text-xl font-extrabold tracking-tight">
              Subject → Topic → Lesson → Practice → Assessment → Remediation → Mastery → Revision
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div>
              <span className="text-slate-400 block">Overall Accuracy</span>
              <strong className="text-base font-black text-emerald-300 tabular-nums">
                {progress?.overallAccuracyPct ?? 0}%
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Trend</span>
              <strong className="text-base font-black text-sky-300 tabular-nums inline-flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                {(progress?.improvementTrendPct ?? 0) >= 0 ? "+" : ""}
                {progress?.improvementTrendPct ?? 0}%
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Study Time</span>
              <strong className="text-base font-black text-white tabular-nums inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {Math.max(1, Math.round((progress?.totalLearningTimeSeconds ?? 0) / 60))}m
              </strong>
            </div>
            <label className="text-slate-300 space-y-0.5">
              <span className="flex items-center gap-1 text-[11px]">
                <SlidersHorizontal className="h-3 w-3" /> Mastery Target
              </span>
              <select
                value={thresholdInput}
                onChange={(e) => handleThresholdUpdate(Number(e.target.value))}
                className="rounded-lg bg-slate-800 border border-slate-700 px-2 py-1 text-xs font-bold text-white"
              >
                <option value={70}>70%</option>
                <option value={75}>75%</option>
                <option value={80}>80% (Default)</option>
                <option value={85}>85%</option>
                <option value={90}>90%</option>
              </select>
            </label>
          </div>
        </div>

        {/* 5 Priority WAEC SS3 Subjects Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {subjects
            .filter((subj) => subj.trackType !== "textbook_mastery")
            .map((subj) => {
              const active = subj.id === selectedSubject;
              const summary = progress?.subjectSummaries?.[subj.id];
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => handleSelectSubject(subj.id)}
                  className={`text-left rounded-xl border p-3 transition cursor-pointer ${
                    active
                      ? "border-indigo-400 bg-indigo-600/30 text-white"
                      : "border-slate-700/80 bg-slate-800/60 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>{subj.name}</span>
                    <span className="text-[11px] text-indigo-300">
                      {summary?.masteredTopicsCount ?? 0}/{subj.topics.length}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {countsBySubject[subj.id] || 0} items · {summary?.completionPct ?? 0}% mastered
                  </p>
                </button>
              );
            })}
        </div>

        {/* Published MOOS Academy Textbook Mastery Tracks (Only appears for validated & published textbooks) */}
        {subjects.some((subj) => subj.trackType === "textbook_mastery") && (
          <div className="space-y-1.5 pt-1 border-t border-slate-800">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              MOOS Academy Published Textbook Mastery Units
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {subjects
                .filter((subj) => subj.trackType === "textbook_mastery")
                .map((subj) => {
                  const active = subj.id === selectedSubject;
                  const summary = progress?.subjectSummaries?.[subj.id];
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => handleSelectSubject(subj.id)}
                      className={`text-left rounded-xl border p-3 transition cursor-pointer ${
                        active
                          ? "border-emerald-400 bg-emerald-600/25 text-white"
                          : "border-slate-700/80 bg-slate-800/60 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span>{subj.name}</span>
                        <span className="text-[11px] text-emerald-300">
                          {summary?.masteredTopicsCount ?? 0}/{subj.topics.length} ch.
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {subj.educationalLevel || "MOOS Textbook"} · {countsBySubject[subj.id] || 0} exercises · {summary?.completionPct ?? 0}% mastered
                      </p>
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Mode Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setIsReassessmentMode(false);
              setSection("learn");
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              section === "learn" ? "bg-white text-slate-900" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Syllabus & Structured Lessons</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsReassessmentMode(false);
              setPracticeBookmarkedOnly(false);
              setPracticeIncorrectOnly(false);
              setSection("practice");
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              section === "practice" ? "bg-white text-slate-900" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            <span>Topic & Past Practice</span>
          </button>
          <button
            type="button"
            onClick={() => setSection("exam")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              section === "exam" ? "bg-white text-slate-900" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>Timed CBT Exams</span>
          </button>
          <button
            type="button"
            onClick={() => setSection("remediate")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              section === "remediate" ? "bg-amber-400 text-slate-950" : "bg-slate-800 text-amber-300 hover:bg-slate-700"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Remediation</span>
          </button>
          <button
            type="button"
            onClick={() => setSection("revision")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              section === "revision" ? "bg-white text-slate-900" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Revision & Flashcards</span>
          </button>
        </div>
      </div>

      {/* Mastery Dashboard Overview + Continue Unfinished Unit */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs flex-1">
            <div>
              <span className="text-slate-500 block">Enrolled Subjects</span>
              <strong className="text-sm font-extrabold text-slate-900 tabular-nums">
                {subjects.length} Active
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">MOOS Proposed Tier</span>
              <strong className="text-sm font-extrabold text-indigo-700">
                {progress?.overallMasteryBand?.label || "Needs foundational support"}
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Syllabus Coverage</span>
              <strong className="text-sm font-extrabold text-emerald-700 tabular-nums">
                {progress?.syllabusCoveragePct ?? 0}% ({progress?.unitsCompletedCount ?? 0} units)
              </strong>
            </div>
            <div>
              <span className="text-slate-500 block">Remediation Passed</span>
              <strong className="text-sm font-extrabold text-slate-900 tabular-nums">
                {progress?.reassessmentsPassedCount ?? 0} verified
              </strong>
            </div>
          </div>

          {unfinishedTarget && (
            <button
              type="button"
              onClick={handleContinueUnfinishedUnit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white cursor-pointer shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Continue Unfinished Unit</span>
            </button>
          )}
        </div>

        <p className="text-[11px] text-slate-500 border-t border-slate-100 pt-2">
          {progress?.instructionalThresholdNote ||
            "MOOS proposed instructional thresholds (<50% Needs foundational support, 50–69% Developing, 70–79% Approaching mastery, 80–89% Mastered, 90–100% Advanced mastery) — instructional benchmarks only, not official WAEC grades."}
        </p>

        {assignments.length > 0 && (
          <div className="border-t border-slate-100 pt-3 space-y-2">
            <p className="text-xs font-bold text-slate-900">
              Teacher-Assigned Units &amp; Recommended Remediation ({assignments.filter((a) => a.status !== "completed").length} pending)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {assignments.map((a) => (
                <div
                  key={a.assignmentId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-900">
                      {a.topicTitle} ·{" "}
                      <span className="text-indigo-700">
                        {a.kind === "remediation" ? "Recommended Remediation" : "Assigned Unit"}
                      </span>
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Status: <strong>{a.status}</strong>
                      {a.dueDate ? ` · Due ${a.dueDate}` : ""}
                      {a.note ? ` · ${a.note}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenAssignment(a)}
                      className="rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                    >
                      {a.kind === "remediation" ? "Launch Remediation" : "Open Unit"}
                    </button>
                    {a.status !== "completed" && (
                      <button
                        type="button"
                        onClick={() => handleCompleteAssignment(a.assignmentId)}
                        className="rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 cursor-pointer"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SECTION 1: SYLLABUS & STRUCTURED LESSONS */}
      {section === "learn" && activeSubjectDef && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Topic List */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 space-y-3 h-fit">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="text-sm font-extrabold text-slate-900">
                {activeSubjectDef.name} ({activeSubjectDef.waecCode})
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeSubjectSummary?.lessonsCompletedCount ?? 0}/{activeSubjectDef.topics.length} lessons completed ·{" "}
                {activeSubjectSummary?.masteredTopicsCount ?? 0} mastered
              </p>
            </div>

            <div className="space-y-2">
              {activeSubjectDef.topics.map((topic) => {
                const tm = progress?.topicMastery?.[topic.topicId];
                const state = formatMasteryLabel(tm?.masteryStatus || "not_started");
                const isSelected = activeTopicDef?.topicId === topic.topicId;

                return (
                  <button
                    key={topic.topicId}
                    type="button"
                    onClick={() => {
                      setSelectedTopicId(topic.topicId);
                      setLessonStartedAtMs(Date.now());
                    }}
                    className={`w-full text-left rounded-xl border p-3 transition cursor-pointer space-y-1 ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/70"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-500">{topic.unitCode}</span>
                      <span className={state.colorClass}>{state.label}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900">{topic.title}</p>
                    {tm?.masteryBand && tm.attemptsCount > 0 && (
                      <p className="text-[11px] text-slate-500">
                        {tm.masteryBand.label} · Latest: {tm.latestAccuracyPct}% · Best: {tm.bestAccuracyPct}%
                        {tm.weaknessResolved ? " · Weakness Resolved" : ""}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Structured Lesson, Worked Examples & Diagrams Stage */}
          {activeTopicDef && (
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-indigo-700">
                    {activeSubjectDef.name} → {activeTopicDef.syllabusArea || "Core Syllabus"} → {activeTopicDef.unitCode} ·{" "}
                    {activeTopicDef.textbookProvenance
                      ? `${activeTopicDef.textbookProvenance.textbookTitle} (${activeTopicDef.textbookProvenance.educationalLevel})`
                      : "SS3 Learning Unit"}
                  </p>
                  <h3 className="text-lg font-extrabold text-slate-900">{activeTopicDef.title}</h3>
                  <p className="text-xs text-slate-600">{activeTopicDef.overview}</p>
                  {activeTopicDef.nigerianContext && (
                    <p className="text-xs text-emerald-900 bg-emerald-50/70 border border-emerald-200 rounded-lg px-3 py-2 mt-1">
                      <strong>Nigerian Context:</strong> {activeTopicDef.nigerianContext}
                    </p>
                  )}
                  {activeTopicDef.textbookProvenance && (
                    <p className="text-[11px] font-semibold text-emerald-800">
                      Author: {activeTopicDef.textbookProvenance.authorByline} · Imprint:{" "}
                      {activeTopicDef.textbookProvenance.imprint}
                      {activeTopicDef.textbookProvenance.sourceManuscriptFileName
                        ? ` · Source: ${activeTopicDef.textbookProvenance.sourceManuscriptFileName}`
                        : ""}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={savingLesson}
                    onClick={handleCompleteLesson}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    {savingLesson ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {activeTopicMastery?.lessonCompleted
                        ? "Lesson Studied (Mastery requires ≥80% Assessment)"
                        : "Mark Lesson Studied"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsReassessmentMode(false);
                      setSection("practice");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Practice This Topic</span>
                  </button>
                </div>
              </div>

              {/* Learning Objectives & Subtopics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                  <p className="font-bold text-slate-900">Syllabus Subtopics</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                    {activeTopicDef.subtopics.map((st) => (
                      <li key={st}>{st}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
                  <p className="font-bold text-slate-900">WAEC Assessment Objectives</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                    {activeTopicDef.learningObjectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <WaecSvgDiagram
                diagramSvg={activeTopicDef.visualDiagramSvg}
                caption={activeTopicDef.visualDiagramCaption}
              />

              {/* Structured Explanations */}
              <div className="space-y-3">
                {activeTopicDef.lessonSections.map((sec, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 p-4 space-y-2">
                    <h4 className="text-sm font-bold text-slate-900">{sec.heading}</h4>
                    <p className="text-xs font-bold text-indigo-800">{sec.keyRule}</p>
                    <p className="text-xs text-slate-700 leading-relaxed">{sec.explanation}</p>
                    {sec.formulaLatex && (
                      <MathExpressionText expression={sec.formulaLatex} />
                    )}
                    {sec.commonTrap && (
                      <p className="text-xs text-amber-800 font-medium flex items-start gap-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        <span>Common Exam Trap: {sec.commonTrap}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Worked Examples */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-slate-900">Step-by-Step Worked Examples</h4>
                {activeTopicDef.workedExamples.map((ex) => (
                  <div key={ex.id} className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-2 text-xs">
                    <p className="font-bold text-indigo-950">{ex.title}</p>
                    <p className="font-semibold text-slate-900">
                      <WaecRichText text={ex.problemStatement} />
                    </p>
                    <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                      {ex.steps.map((st, sIdx) => (
                        <li key={sIdx}>
                          <WaecRichText text={st} />
                        </li>
                      ))}
                    </ol>
                    <p className="font-bold text-emerald-800">Final Answer: {ex.finalAnswer}</p>
                    <p className="text-slate-600 italic">Examiner tip: {ex.examinerTip}</p>
                  </div>
                ))}
              </div>

              {/* Textbook Definitions & Key Terminology */}
              {activeTopicDef.textbookProvenance &&
                activeTopicDef.textbookProvenance.definitions.length > 0 && (
                  <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 text-xs space-y-2">
                    <p className="font-bold text-sky-950">Definitions &amp; Key Terminology</p>
                    <dl className="space-y-1.5">
                      {activeTopicDef.textbookProvenance.definitions.map((def, idx) => (
                        <div key={idx} className="text-slate-800">
                          <dt className="font-bold inline">{def.term}: </dt>
                          <dd className="inline">{def.definition}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

              {/* Preserved Manuscript Tables (Safely Parsed to React Table) */}
              {activeTopicDef.textbookProvenance &&
                activeTopicDef.textbookProvenance.tablesHtml.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-sm font-extrabold text-slate-900">Reference Tables</h4>
                    {activeTopicDef.textbookProvenance.tablesHtml.map((tblHtml, tIdx) => {
                      const rows = parseHtmlTableRows(tblHtml);
                      if (rows.length === 0) return null;
                      return (
                        <div key={tIdx} className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 border-b border-slate-200 font-bold text-slate-800">
                              <tr>
                                {rows[0].map((cell, cIdx) => (
                                  <th key={cIdx} className="px-3 py-2">
                                    {cell}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {rows.slice(1).map((row, rIdx) => (
                                <tr key={rIdx}>
                                  {row.map((cell, cIdx) => (
                                    <td key={cIdx} className="px-3 py-2 text-slate-700">
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })}
                  </div>
                )}

              {/* Guided & Independent Practice (Native SS3 + Textbook Provenance) */}
              {((activeTopicDef.guidedPracticePrompts && activeTopicDef.guidedPracticePrompts.length > 0) ||
                (activeTopicDef.independentPracticeTasks && activeTopicDef.independentPracticeTasks.length > 0) ||
                (activeTopicDef.textbookProvenance &&
                  (activeTopicDef.textbookProvenance.guidedActivities.length > 0 ||
                    activeTopicDef.textbookProvenance.independentPractice.length > 0))) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {((activeTopicDef.guidedPracticePrompts?.length || 0) > 0 ||
                    (activeTopicDef.textbookProvenance?.guidedActivities.length || 0) > 0) && (
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-1.5">
                      <p className="font-bold text-emerald-950">Guided Practice Activities</p>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        {(activeTopicDef.textbookProvenance?.guidedActivities.length
                          ? activeTopicDef.textbookProvenance.guidedActivities
                          : activeTopicDef.guidedPracticePrompts || []
                        ).map((act, idx) => (
                          <li key={idx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {((activeTopicDef.independentPracticeTasks?.length || 0) > 0 ||
                    (activeTopicDef.textbookProvenance?.independentPractice.length || 0) > 0) && (
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5 space-y-1.5">
                      <p className="font-bold text-indigo-950">Independent Practice Tasks</p>
                      <ul className="list-disc pl-4 space-y-1 text-slate-700">
                        {(activeTopicDef.textbookProvenance?.independentPractice.length
                          ? activeTopicDef.textbookProvenance.independentPractice
                          : activeTopicDef.independentPracticeTasks || []
                        ).map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Topic Revision Notes */}
              {activeTopicDef.textbookProvenance &&
                activeTopicDef.textbookProvenance.revisionNotes.length > 0 && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-1.5">
                    <p className="font-bold text-slate-900">Topic Revision Summary</p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700">
                      {activeTopicDef.textbookProvenance.revisionNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

              {/* Frequently Misunderstood Concepts */}
              {activeTopicDef.frequentlyMisunderstoodConcepts.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-xs space-y-1">
                  <p className="font-bold text-amber-900">
                    {activeTopicDef.textbookProvenance
                      ? "Key Misconceptions & Caution Notes"
                      : "Frequently Misunderstood Concepts in WAEC"}
                  </p>
                  <ul className="list-disc pl-4 space-y-0.5 text-amber-950">
                    {activeTopicDef.frequentlyMisunderstoodConcepts.map((m, idx) => (
                      <li key={idx}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SECTION 2: TOPIC & SUBJECT PRACTICE */}
      {section === "practice" && (
        <WaecPracticeWorkspace
          subjects={subjects}
          selectedSubject={selectedSubject}
          selectedTopicId={selectedTopicId || "all"}
          progress={progress}
          isReassessmentMode={isReassessmentMode}
          initialBookmarkedOnly={practiceBookmarkedOnly}
          initialIncorrectOnly={practiceIncorrectOnly}
          onProgressUpdated={(updated) => setProgress(updated)}
          onLaunchRemediation={(missed, topicId) =>
            handleLaunchRemediation(missed, selectedSubject, topicId)
          }
        />
      )}

      {/* SECTION 3: TIMED WAEC EXAM SIMULATIONS */}
      {section === "exam" && (
        <WaecTimedExamWorkspace
          subjects={subjects}
          selectedSubject={selectedSubject}
          progress={progress}
          onProgressRefresh={refreshProgressOnly}
          onLaunchRemediation={(missed, subj) => handleLaunchRemediation(missed, subj)}
        />
      )}

      {/* SECTION 4: AI REMEDIATION */}
      {section === "remediate" && (
        <WaecRemediationWorkspace
          subject={selectedSubject}
          remediationPackage={remediationPackage}
          loading={remediationLoading}
          progress={progress}
          onGenerateForTopic={(topicId) =>
            handleLaunchRemediation([], selectedSubject, topicId)
          }
          onCompleteRemediation={handleCompleteRemediationStep}
          onStartReassessment={(topicId) => {
            if (topicId) setSelectedTopicId(topicId);
            setIsReassessmentMode(true);
            setSection("practice");
          }}
          onOpenFlashcards={() => setSection("revision")}
        />
      )}

      {/* SECTION 5: REVISION & SPACED FLASHCARD CENTRE */}
      {section === "revision" && (
        <WaecRevisionCentre
          subjects={subjects}
          selectedSubject={selectedSubject}
          onLaunchFilteredPractice={(opts) => {
            setSelectedSubject(opts.subject);
            setSelectedTopicId(opts.topicId || "all");
            setPracticeBookmarkedOnly(Boolean(opts.bookmarkedOnly));
            setPracticeIncorrectOnly(Boolean(opts.previouslyIncorrectOnly));
            setIsReassessmentMode(false);
            setSection("practice");
          }}
        />
      )}
    </div>
  );
};
