import React, { useEffect, useState } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Loader2,
  Play,
  Sparkles,
  XCircle
} from "lucide-react";
import type {
  WaecExamResult,
  WaecExamSession,
  WaecLearnerProgress,
  WaecOptionKey,
  WaecSubjectDefinition,
  WaecSubjectId
} from "../../types/waecSs3";
import { WAEC_CLASSIFICATION_LABELS } from "../../types/waecSs3";
import { waecService } from "../../services/waecService";
import { MathExpressionText } from "../jamb/MathExpressionText";
import { WaecRichText } from "./WaecRichText";
import { WaecSvgDiagram } from "./WaecSvgDiagram";

interface WaecTimedExamWorkspaceProps {
  subjects: WaecSubjectDefinition[];
  selectedSubject: WaecSubjectId;
  progress: WaecLearnerProgress | null;
  onProgressRefresh: () => void;
  onLaunchRemediation: (
    missed: Array<{ questionId: string; chosenAnswer?: string | null }>,
    subject: WaecSubjectId
  ) => void;
}

export const WaecTimedExamWorkspace: React.FC<WaecTimedExamWorkspaceProps> = ({
  subjects,
  selectedSubject,
  progress,
  onProgressRefresh,
  onLaunchRemediation
}) => {
  const activeSubjectDef = subjects.find((s) => s.id === selectedSubject) || subjects[0];

  const [selectedPaperId, setSelectedPaperId] = useState<string>(
    activeSubjectDef?.paperPresets[0]?.paperId || ""
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>("all");
  const [session, setSession] = useState<WaecExamSession | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [examResult, setExamResult] = useState<WaecExamResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [autosaving, setAutosaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setSelectedPaperId(activeSubjectDef?.paperPresets[0]?.paperId || "");
    setSelectedTopicId("all");
  }, [selectedSubject]);

  // Recover any active exam session on mount
  useEffect(() => {
    let mounted = true;
    waecService
      .getActiveExamSession()
      .then((res) => {
        if (!mounted) return;
        if (res.autoSubmittedResult) {
          setExamResult(res.autoSubmittedResult);
          setSession(null);
          onProgressRefresh();
        } else if (res.session && res.session.status === "in_progress") {
          const localSnap = waecService.loadLocalExamSnapshot(res.session.sessionId);
          setSession(res.session);
          setAnswers({ ...(res.session.answers || {}), ...(localSnap?.answers || {}) });
          setFlaggedIds(
            localSnap?.flaggedQuestionIds?.length
              ? localSnap.flaggedQuestionIds
              : res.session.flaggedQuestionIds || []
          );
          const rem = Math.max(
            0,
            Math.floor((Date.parse(res.session.deadlineAt) - Date.now()) / 1000)
          );
          setSecondsLeft(rem);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  // Strict server-deadline countdown
  useEffect(() => {
    if (!session || session.status !== "in_progress") return;
    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.floor((Date.parse(session.deadlineAt) - Date.now()) / 1000)
      );
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        clearInterval(interval);
        handleSubmitExam(`auto-${session.sessionId}`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [session?.sessionId, session?.deadlineAt, session?.status]);

  // Periodic server autosave while active
  useEffect(() => {
    if (!session || session.status !== "in_progress") return;
    const timer = setInterval(() => {
      setAutosaving(true);
      waecService
        .autosaveExamSession(session.sessionId, answers, flaggedIds)
        .catch(() => {})
        .finally(() => setAutosaving(false));
    }, 12000);
    return () => clearInterval(timer);
  }, [session?.sessionId, session?.status, answers, flaggedIds]);

  const handleStartExam = async () => {
    if (!activeSubjectDef) return;
    setLoading(true);
    setError(null);
    setExamResult(null);
    try {
      const sess = await waecService.startExamSession({
        subject: activeSubjectDef.id,
        paperId: selectedPaperId,
        topicIds: selectedTopicId !== "all" ? [selectedTopicId] : undefined
      });
      setSession(sess);
      setAnswers(sess.answers || {});
      setFlaggedIds(sess.flaggedQuestionIds || []);
      setCurrentIndex(0);
      setSecondsLeft(Math.max(0, Math.floor((Date.parse(sess.deadlineAt) - Date.now()) / 1000)));
    } catch (err: any) {
      setError(err?.message || "Unable to start timed WAEC examination.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitExam = async (customKey?: string) => {
    if (!session || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await waecService.submitExamSession(
        session.sessionId,
        answers,
        flaggedIds,
        customKey || `submit-${session.sessionId}`
      );
      setExamResult(res);
      setSession(null);
      onProgressRefresh();
    } catch (err: any) {
      setError(err?.message || "Failed to submit examination.");
    } finally {
      setLoading(false);
    }
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  };

  const formatCountdown = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Post-Exam Result View
  if (examResult) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                {examResult.passedBenchmark ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-amber-600" />
                )}
                <h3 className="text-lg font-extrabold text-slate-900">
                  {examResult.subjectName} · {examResult.paperLabel}
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Score: <strong className="text-slate-900">{examResult.scorePercentage}%</strong> ·{" "}
                {examResult.earnedMarks}/{examResult.maxMarks} marks ·{" "}
                {examResult.passedBenchmark
                  ? `Benchmark Passed (≥${examResult.masteryThresholdPct}%)`
                  : `Below ${examResult.masteryThresholdPct}% — Remediation Required`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {examResult.remediationTriggered && (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchRemediation(
                      examResult.reviewItems
                        .filter((r) => !r.isCorrect)
                        .map((r) => ({ questionId: r.questionId, chosenAnswer: r.userAnswer })),
                      examResult.subject
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Remediate Weak Concepts</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setExamResult(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                New Timed Exam
              </button>
            </div>
          </div>

          {/* Topic Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {examResult.topicBreakdown.map((tb) => (
              <div
                key={tb.topicId}
                className={`rounded-xl border p-3 text-xs ${
                  tb.accuracyPct >= examResult.masteryThresholdPct
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-amber-200 bg-amber-50/50"
                }`}
              >
                <p className="font-bold text-slate-900 truncate">{tb.topic}</p>
                <p className="mt-1 text-slate-700">
                  <strong>{tb.accuracyPct}%</strong> · {tb.earnedMarks}/{tb.maxMarks} marks
                </p>
              </div>
            ))}
          </div>

          {/* Question-by-Question Review */}
          <div className="space-y-3 pt-2">
            {examResult.reviewItems.map((item, idx) => (
              <div
                key={item.questionId}
                className={`rounded-xl border p-4 space-y-2 text-xs ${
                  item.isCorrect
                    ? "border-emerald-200 bg-emerald-50/30"
                    : "border-rose-200 bg-rose-50/30"
                }`}
              >
                <div className="flex flex-wrap justify-between gap-2 font-bold text-slate-800">
                  <span>
                    Q{idx + 1} · {item.topic} · {item.earnedMarks}/{item.maxMarks} marks
                  </span>
                  <span className="text-slate-500">
                    {WAEC_CLASSIFICATION_LABELS[item.classification]}
                    {item.examYear ? ` · ${item.examYear}` : ""}
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  <WaecRichText text={item.stem} />
                </div>
                <p className="text-slate-700">
                  Your answer: <strong>{item.userAnswer || "(Unanswered)"}</strong>
                  {item.correctOption ? ` · Correct key: ${item.correctOption}` : ""}
                </p>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                  {item.workedSolution.map((s, sIdx) => (
                    <li key={sIdx}>
                      <WaecRichText text={s} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Active Timed Examination View
  if (session) {
    const activeQ = session.questions[currentIndex];
    const urgent = secondsLeft <= 120;

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-900 text-white px-5 py-3 shadow-xs">
          <div>
            <p className="text-xs font-bold text-indigo-300">{session.paperLabel}</p>
            <h3 className="text-sm font-extrabold">
              {session.subjectName} · Question {currentIndex + 1} of {session.questions.length}
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-semibold text-slate-300">
              {autosaving ? "Saving snapshot…" : "Autosave active"}
            </span>
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-black tabular-nums ${
                urgent ? "bg-rose-600 text-white" : "bg-slate-800 text-emerald-300"
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatCountdown(secondsLeft)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {activeQ && (
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-500 border-b border-slate-100 pb-2">
                <span className="font-bold text-slate-700">
                  {activeQ.topic} · {activeQ.difficulty} · {activeQ.maxMarks || 1} mark(s)
                </span>
                <span>{WAEC_CLASSIFICATION_LABELS[activeQ.classification]}</span>
              </div>

              <div className="text-base font-semibold text-slate-900 leading-relaxed">
                <WaecRichText text={activeQ.stem} />
              </div>

              {activeQ.mathExpression && (
                <MathExpressionText expression={activeQ.mathExpression} />
              )}

              <WaecSvgDiagram
                diagramUrl={activeQ.diagramUrl}
                diagramSvg={activeQ.diagramSvg}
                caption={activeQ.diagramCaption}
              />

              {activeQ.questionFormat === "objective_mcq" && activeQ.options ? (
                <div className="space-y-2">
                  {(["A", "B", "C", "D"] as WaecOptionKey[]).map((key) => {
                    const selected = answers[activeQ.questionId] === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          const next = { ...answers, [activeQ.questionId]: key };
                          setAnswers(next);
                          waecService.saveLocalExamSnapshot(session.sessionId, next, flaggedIds);
                        }}
                        className={`w-full text-left rounded-xl border p-3.5 text-sm flex items-start gap-3 cursor-pointer transition ${
                          selected
                            ? "border-indigo-600 bg-indigo-50"
                            : "border-slate-200 bg-white hover:border-indigo-300"
                        }`}
                      >
                        <span className="font-extrabold text-slate-700">{key}.</span>
                        <span>
                          <WaecRichText text={activeQ.options![key]} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  rows={5}
                  value={answers[activeQ.questionId] || ""}
                  onChange={(e) => {
                    const next = { ...answers, [activeQ.questionId]: e.target.value };
                    setAnswers(next);
                    waecService.saveLocalExamSnapshot(session.sessionId, next, flaggedIds);
                  }}
                  placeholder="Enter your structured theory working and conclusion…"
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:border-indigo-500 focus:outline-none"
                />
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => toggleFlag(activeQ.questionId)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    flaggedIds.includes(activeQ.questionId)
                      ? "border-amber-400 bg-amber-50 text-amber-900"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>{flaggedIds.includes(activeQ.questionId) ? "Flagged" : "Flag for Review"}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={currentIndex >= session.questions.length - 1}
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(session.questions.length - 1, i + 1))
                    }
                    className="rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Question Palette & Submit */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 space-y-4 h-fit">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Examination Palette
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {session.questions.map((q, idx) => {
                const answered = Boolean(answers[q.questionId]?.trim());
                const flagged = flaggedIds.includes(q.questionId);
                return (
                  <button
                    key={q.questionId}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`relative rounded-lg py-2 text-xs font-bold border cursor-pointer ${
                      idx === currentIndex
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : flagged
                        ? "border-amber-400 bg-amber-50 text-amber-900"
                        : answered
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSubmitExam()}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
            >
              {loading ? "Grading Examination…" : "Submit Timed Examination"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Exam Launcher Screen
  return (
    <div className="space-y-4">
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-800">
          {error}
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Timed WAEC SS3 Examination Simulation · {activeSubjectDef?.name}
            </h3>
            <p className="text-xs text-slate-600">
              Server-enforced countdown clock, answer-key isolation during attempt, autosave recovery, and automatic submission at deadline.
            </p>
          </div>
          <select
            value={selectedTopicId}
            onChange={(e) => setSelectedTopicId(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">Full Subject Coverage (All Topics)</option>
            {(activeSubjectDef?.topics || []).map((t) => (
              <option key={t.topicId} value={t.topicId}>
                Focus: {t.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(activeSubjectDef?.paperPresets || []).map((preset) => {
            const active = selectedPaperId === preset.paperId;
            return (
              <button
                key={preset.paperId}
                type="button"
                onClick={() => setSelectedPaperId(preset.paperId)}
                className={`text-left rounded-2xl border p-4 transition cursor-pointer space-y-1.5 ${
                  active
                    ? "border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-500/30"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <p className="text-xs font-extrabold text-indigo-700">{preset.paperName}</p>
                <h4 className="text-sm font-bold text-slate-900">{preset.label}</h4>
                <p className="text-xs text-slate-600">{preset.description}</p>
                <p className="text-[11px] font-semibold text-slate-500 pt-1">
                  {preset.defaultDurationMinutes} mins · {preset.defaultQuestionCount} items · Target ≥{" "}
                  {progress?.masteryThresholdPct ?? preset.passingBenchmarkPct}%
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            disabled={loading}
            onClick={handleStartExam}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            <span>Start Timed WAEC Simulation</span>
          </button>
        </div>
      </div>

      {/* Historical WAEC Exam Records */}
      {progress && progress.examHistory.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-indigo-600" />
            <h4 className="text-sm font-bold text-slate-900">Recent Timed WAEC Exam History</h4>
          </div>
          <div className="divide-y divide-slate-100 text-xs">
            {progress.examHistory.slice(0, 6).map((h) => (
              <div key={h.resultId} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-bold text-slate-900">{h.subjectName}</span> ·{" "}
                  <span className="text-slate-600">{h.paperLabel}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`font-bold ${
                      h.passedBenchmark ? "text-emerald-700" : "text-amber-700"
                    }`}
                  >
                    {h.scorePercentage}% ({h.passedBenchmark ? "Passed" : "Remediation"})
                  </span>
                  <span className="text-slate-400">
                    {new Date(h.submittedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
