import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Lock,
  ShieldCheck,
  WifiOff,
  XCircle
} from "lucide-react";
import {
  JambExamAutosaveSnapshot,
  JambExamResult,
  JambOptionKey,
  JambSubjectId
} from "../../types/jambCbt";
import {
  JAMB_SUBJECTS,
  JAMB_SUBJECT_MAP,
  MOOS_SAMPLING_POLICY_DISCLOSURE,
  MOOS_SCORE_DISCLOSURE
} from "../../data/jamb/syllabusMap";
import { jambService } from "../../services/jambService";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { MathExpressionText } from "./MathExpressionText";
import { JambReportModal } from "./JambReportModal";

interface JambExamModeProps {
  onExamSubmitted?: (result: JambExamResult) => void;
  onPracticeWeakTopic?: (subject: JambSubjectId, topic: string) => void;
  initialViewedResult?: JambExamResult | null;
}

function formatHms(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

export const JambExamMode: React.FC<JambExamModeProps> = ({
  onExamSubmitted,
  onPracticeWeakTopic,
  initialViewedResult = null
}) => {
  const isOnline = useOnlineStatus();
  const electivesPool = JAMB_SUBJECTS.filter((s) => !s.isCompulsory);

  const [selectedElectives, setSelectedElectives] = useState<JambSubjectId[]>([
    "mathematics",
    "physics",
    "chemistry"
  ]);
  const [snapshot, setSnapshot] = useState<JambExamAutosaveSnapshot | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(7200);
  const [examResult, setExamResult] = useState<JambExamResult | null>(initialViewedResult);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [setupError, setSetupError] = useState<string | null>(null);
  const [autosaveStatus, setAutosaveStatus] = useState<string>("Saved locally");
  const [reviewSubjectFilter, setReviewSubjectFilter] = useState<JambSubjectId | "all">("all");
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);
  const [reportingInfo, setReportingInfo] = useState<{ id: string; text: string } | null>(null);

  const autosaveTimerRef = useRef<any>(null);
  const autoSubmittingRef = useRef(false);

  useEffect(() => {
    if (initialViewedResult) {
      setExamResult(initialViewedResult);
      setSnapshot(null);
      setLoading(false);
      return;
    }

    let mounted = true;
    (async () => {
      setLoading(true);
      const recovered = await jambService.recoverActiveExam();
      if (!mounted) return;
      if (recovered.autoSubmittedResult) {
        setExamResult(recovered.autoSubmittedResult);
        onExamSubmitted?.(recovered.autoSubmittedResult);
      } else if (recovered.snapshot) {
        setSnapshot(recovered.snapshot);
        setRemainingSeconds(Math.ceil(recovered.remainingMs / 1000));
        setAutosaveStatus(
          recovered.snapshot.verificationMode === "server_verified"
            ? "Resumed · Server deadline active"
            : "Resumed · Offline local clock"
        );
      }
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, [initialViewedResult]);

  // Continuous wall-clock countdown anchored strictly to deadlineAt
  useEffect(() => {
    if (!snapshot || examResult) return;

    const tick = () => {
      const msLeft = new Date(snapshot.deadlineAt).getTime() - Date.now();
      const secsLeft = Math.max(0, Math.ceil(msLeft / 1000));
      setRemainingSeconds(secsLeft);
      if (secsLeft <= 0 && !autoSubmittingRef.current) {
        autoSubmittingRef.current = true;
        handleFinalizeExam(snapshot);
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [snapshot?.sessionId, snapshot?.deadlineAt, examResult]);

  const scheduleAutosave = (nextSnap: JambExamAutosaveSnapshot) => {
    setAutosaveStatus("Saving...");
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    autosaveTimerRef.current = setTimeout(async () => {
      const res = await jambService.autosaveExamSnapshot(nextSnap);
      if (res.autoSubmittedResult) {
        setSnapshot(null);
        setExamResult(res.autoSubmittedResult);
        onExamSubmitted?.(res.autoSubmittedResult);
      } else {
        setAutosaveStatus(res.serverSynced ? "Saved locally · Synced" : "Saved offline (IndexedDB)");
      }
    }, 350);
  };

  const toggleElective = (id: JambSubjectId) => {
    setSetupError(null);
    setSelectedElectives((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const handleStartExam = async () => {
    if (selectedElectives.length !== 3) {
      setSetupError("Please select exactly 3 elective subjects alongside Use of English.");
      return;
    }
    setLoading(true);
    setSetupError(null);
    autoSubmittingRef.current = false;
    const res = await jambService.startExam(selectedElectives);
    setLoading(false);
    if (res.error || !res.snapshot) {
      setSetupError(res.error || "Unable to launch examination session.");
      return;
    }
    setExamResult(null);
    setSnapshot(res.snapshot);
    setRemainingSeconds(Math.ceil((res.remainingMs || 7200000) / 1000));
    setAutosaveStatus(
      res.snapshot.verificationMode === "server_verified"
        ? "Server timed · Autosave active"
        : "Offline mode · Local IndexedDB autosave"
    );
  };

  const handleFinalizeExam = async (targetSnap?: JambExamAutosaveSnapshot) => {
    const snap = targetSnap || snapshot;
    if (!snap || submitting) return;
    setSubmitting(true);
    setConfirmSubmitOpen(false);
    if (autosaveTimerRef.current) clearTimeout(autosaveTimerRef.current);
    const result = await jambService.submitExam(snap);
    setSubmitting(false);
    setSnapshot(null);
    setExamResult(result);
    onExamSubmitted?.(result);
  };

  const updateSnapshotState = (updater: (prev: JambExamAutosaveSnapshot) => JambExamAutosaveSnapshot) => {
    setSnapshot((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      scheduleAutosave(next);
      return next;
    });
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Checking active UTME examination session...
      </div>
    );
  }

  // =========================================================================
  // POST-EXAM 400-MARK SCORECARD & SYLLABUS REVIEW
  // =========================================================================
  if (examResult) {
    const filteredReview = examResult.reviewItems.filter((item) => {
      if (reviewSubjectFilter !== "all" && item.subject !== reviewSubjectFilter) return false;
      if (reviewWrongOnly && item.isCorrect) return false;
      return true;
    });

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-sky-700">
                <Award className="h-4 w-4" />
                <span>{examResult.scoreLabel}</span>
                <span>·</span>
                <span
                  className={
                    examResult.verificationStatus === "server_verified"
                      ? "text-emerald-700"
                      : "text-amber-700"
                  }
                >
                  {examResult.verificationStatus === "server_verified"
                    ? "Server Verified"
                    : "Offline Pending Sync"}
                </span>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-semibold text-slate-900 font-mono tabular-nums">
                  {examResult.totalScore}
                </span>
                <span className="text-lg font-medium text-slate-500 font-mono">/ 400</span>
              </div>
              <p className="mt-1 text-xs text-slate-600 font-mono">
                {examResult.totalCorrect}/{examResult.totalQuestions} correct · Duration{" "}
                {formatHms(examResult.timeSpentSeconds)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setExamResult(null);
                setSnapshot(null);
              }}
              className="rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
            >
              Configure Another UTME Mock
            </button>
          </div>

          <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
            {MOOS_SCORE_DISCLOSURE} {examResult.samplingPolicyNote}
          </p>

          {/* Subject 100-Mark Breakdown */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {examResult.subjectScores.map((s) => (
              <div key={s.subject} className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-semibold text-slate-500">{s.label}</p>
                <div className="mt-1.5 flex items-baseline justify-between">
                  <span className="text-2xl font-semibold text-slate-900 font-mono tabular-nums">
                    {s.scaledScore}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">/ 100</span>
                </div>
                <p className="mt-1 text-xs text-slate-600 font-mono">
                  {s.correctCount}/{s.totalQuestions} correct ({s.accuracyPct}%)
                </p>
              </div>
            ))}
          </div>

          {/* Syllabus Topic Coverage Breakdown */}
          <div className="space-y-3 pt-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Syllabus Topic Coverage Breakdown (MOOS Syllabus-Weighted Sampling)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {examResult.topicCoverage.map((t) => (
                <div
                  key={`${t.subject}-${t.topic}`}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">{t.topic}</p>
                    <p className="text-[11px] text-slate-500">
                      {JAMB_SUBJECT_MAP[t.subject]?.shortLabel} · {t.correctCount}/{t.totalQuestions}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-xs font-semibold font-mono tabular-nums ${
                        t.accuracyPct >= 70
                          ? "text-emerald-700"
                          : t.accuracyPct >= 50
                          ? "text-amber-700"
                          : "text-red-600"
                      }`}
                    >
                      {t.accuracyPct}%
                    </span>
                    {t.accuracyPct < 60 && onPracticeWeakTopic && (
                      <button
                        type="button"
                        onClick={() => onPracticeWeakTopic(t.subject, t.topic)}
                        className="rounded-lg border border-sky-200 bg-white px-2 py-1 text-[11px] font-semibold text-sky-700 hover:bg-sky-50 whitespace-nowrap"
                      >
                        Practice
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Unlocked Post-Exam Review */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h3 className="text-base font-semibold text-slate-900">
              Unlocked Answer Key &amp; Detailed Solutions
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={reviewSubjectFilter}
                onChange={(e) => setReviewSubjectFilter(e.target.value as JambSubjectId | "all")}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800"
              >
                <option value="all">All 4 Subjects ({examResult.reviewItems.length})</option>
                {examResult.subjectScores.map((s) => (
                  <option key={s.subject} value={s.subject}>
                    {s.label} ({s.totalQuestions})
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reviewWrongOnly}
                  onChange={(e) => setReviewWrongOnly(e.target.checked)}
                />
                <span>Incorrect / Unanswered Only</span>
              </label>
            </div>
          </div>

          <div className="space-y-4 max-h-[680px] overflow-y-auto pr-1">
            {filteredReview.map((item, idx) => (
              <div
                key={item.questionId}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-slate-500">
                    #{idx + 1} · {JAMB_SUBJECT_MAP[item.subject]?.shortLabel} · {item.topic} ·{" "}
                    {item.syllabusReference}
                  </span>
                  <div className="flex items-center gap-2">
                    {item.isCorrect ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Correct ({item.correctAnswer})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                        <XCircle className="h-3.5 w-3.5" />
                        Selected: {item.selectedOption || "None"} · Answer: {item.correctAnswer}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setReportingInfo({ id: item.questionId, text: item.question })
                      }
                      className="text-slate-500 hover:text-amber-700"
                      title="Report issue with this question"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-sm font-medium text-slate-900">{item.question}</p>
                {item.mathExpression && <MathExpressionText expression={item.mathExpression} />}
                <p className="text-xs text-slate-700 leading-relaxed">
                  <strong>Explanation:</strong> {item.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {reportingInfo && (
          <JambReportModal
            questionId={reportingInfo.id}
            questionStem={reportingInfo.text}
            onClose={() => setReportingInfo(null)}
          />
        )}
      </div>
    );
  }

  // =========================================================================
  // PRE-EXAM SETUP SCREEN
  // =========================================================================
  if (!snapshot) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              UTME Examination Mode (Mode B · 180 Questions / 400 Marks / 120 Mins)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Compulsory Use of English (60 questions, 100 marks) plus 3 electives (40 questions, 100 marks each). Hints, AI tutor, live feedback, and answer keys remain locked until submission.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                1. Compulsory Subject (Locked)
              </span>
              <span className="font-mono text-xs text-slate-500">60 Qs · 100 Marks</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-sky-200 bg-sky-50 px-4 py-3.5">
              <div>
                <p className="text-sm font-semibold text-slate-900">Use of English</p>
                <p className="text-xs text-slate-600">Lexis, Concord, Sentence Logic, Oral English, Comprehension</p>
              </div>
              <Lock className="h-4 w-4 text-sky-700 shrink-0" />
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs text-slate-700">
              <p className="font-semibold text-slate-900">Examination Integrity &amp; Clock Rules</p>
              <p>• Continuous 120:00 (02:00:00) server-anchored deadline countdown.</p>
              <p>• Refreshing the browser preserves answers and does not reset time.</p>
              <p>• {MOOS_SCORE_DISCLOSURE}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                2. Select 3 Elective Subjects ({selectedElectives.length}/3)
              </span>
              <span className="font-mono text-xs text-slate-500">40 Qs × 3 = 120 Qs</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {electivesPool.map((subj) => {
                const picked = selectedElectives.includes(subj.id);
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => toggleElective(subj.id)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                      picked
                        ? "border-sky-600 bg-sky-50 text-sky-950 font-semibold"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div>
                      <p className="text-sm">{subj.name}</p>
                      <p className="text-[11px] text-slate-500">{subj.track} · 40 Qs</p>
                    </div>
                    {picked && <CheckCircle2 className="h-4 w-4 text-sky-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {setupError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
            {setupError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="text-xs text-slate-600 font-mono">
            Paper Combo: English (60) +{" "}
            {selectedElectives.map((id) => `${JAMB_SUBJECT_MAP[id]?.shortLabel} (40)`).join(" + ")}
          </div>
          <button
            id="jamb-start-exam-btn"
            type="button"
            disabled={selectedElectives.length !== 3 || loading}
            onClick={handleStartExam}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            Begin 180-Question UTME Mock
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // ACTIVE DISTRACTION-FREE CBT EXAMINATION STAGE
  // =========================================================================
  const activeSubject = snapshot.activeSubject;
  const activeQuestions = snapshot.questionsBySubject[activeSubject] || [];
  const currentIndex = snapshot.currentIndexBySubject[activeSubject] || 0;
  const currentQ = activeQuestions[currentIndex];
  const totalQuestionsAll = snapshot.subjects.reduce((s, x) => s + x.questionCount, 0);
  const totalAnsweredAll = Object.keys(snapshot.answers).length;
  const lowTime = remainingSeconds < 600;

  const setActiveSubjectTab = (subj: JambSubjectId) => {
    updateSnapshotState((prev) => ({
      ...prev,
      activeSubject: subj
    }));
  };

  const setCurrentIndexForSubject = (nextIdx: number) => {
    updateSnapshotState((prev) => ({
      ...prev,
      currentIndexBySubject: {
        ...prev.currentIndexBySubject,
        [activeSubject]: Math.max(0, Math.min(activeQuestions.length - 1, nextIdx))
      }
    }));
  };

  const handleSelectExamOption = (opt: JambOptionKey) => {
    if (!currentQ) return;
    updateSnapshotState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQ.questionId]: opt
      }
    }));
  };

  const handleClearChoice = () => {
    if (!currentQ) return;
    updateSnapshotState((prev) => {
      const nextAns = { ...prev.answers };
      delete nextAns[currentQ.questionId];
      return { ...prev, answers: nextAns };
    });
  };

  const handleToggleFlag = () => {
    if (!currentQ) return;
    updateSnapshotState((prev) => {
      const exists = prev.flaggedQuestionIds.includes(currentQ.questionId);
      const nextFlags = exists
        ? prev.flaggedQuestionIds.filter((id) => id !== currentQ.questionId)
        : [...prev.flaggedQuestionIds, currentQ.questionId];
      return { ...prev, flaggedQuestionIds: nextFlags };
    });
  };

  const activeAnsweredCount = activeQuestions.filter((q) => Boolean(snapshot.answers[q.questionId])).length;

  return (
    <div className="space-y-4">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            MOOS UTME CBT Examination · Strict Mode
          </p>
          <p className="text-xs text-slate-600 font-mono">
            {totalAnsweredAll}/{totalQuestionsAll} Total Answered ·{" "}
            {!isOnline ? (
              <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                <WifiOff className="h-3 w-3" /> Offline autosave
              </span>
            ) : (
              autosaveStatus
            )}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div
            id="jamb-exam-timer"
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-base font-semibold tabular-nums ${
              lowTime
                ? "border-red-300 bg-red-50 text-red-700"
                : "border-slate-200 bg-slate-50 text-slate-900"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{formatHms(remainingSeconds)}</span>
          </div>

          <button
            id="jamb-submit-exam-trigger"
            type="button"
            disabled={submitting}
            onClick={() => setConfirmSubmitOpen(true)}
            className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
          >
            {submitting ? "Submitting..." : "Submit Exam"}
          </button>
        </div>
      </div>

      {/* Subject Switcher Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {snapshot.subjects.map((alloc) => {
          const qs = snapshot.questionsBySubject[alloc.subject] || [];
          const done = qs.filter((q) => Boolean(snapshot.answers[q.questionId])).length;
          const isSelected = alloc.subject === activeSubject;
          return (
            <button
              key={alloc.subject}
              type="button"
              onClick={() => setActiveSubjectTab(alloc.subject)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                isSelected
                  ? "border-sky-600 bg-sky-600 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span>{alloc.label}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isSelected ? "text-sky-100" : "text-slate-500"
                }`}
              >
                {done}/{qs.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* 68% / 32% Two-Zone CBT Stage */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* Left Question Pane (~68%) */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          {currentQ && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {JAMB_SUBJECT_MAP[activeSubject]?.name} · Q{currentIndex + 1} of{" "}
                  {activeQuestions.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleFlag}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                      snapshot.flaggedQuestionIds.includes(currentQ.questionId)
                        ? "border-amber-500 bg-amber-50 text-amber-800"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" />
                    <span>
                      {snapshot.flaggedQuestionIds.includes(currentQ.questionId)
                        ? "Flagged"
                        : "Flag"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setReportingInfo({ id: currentQ.questionId, text: currentQ.question })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                    <span>Report</span>
                  </button>
                </div>
              </div>

              <p className="text-base leading-relaxed text-slate-900 font-medium">
                {currentQ.question}
              </p>

              {currentQ.mathExpression && (
                <MathExpressionText expression={currentQ.mathExpression} />
              )}

              <div className="space-y-2.5">
                {(["A", "B", "C", "D"] as JambOptionKey[]).map((key) => {
                  const chosen = snapshot.answers[currentQ.questionId] === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectExamOption(key)}
                      className={`w-full flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                        chosen
                          ? "border-sky-600 bg-sky-50 text-sky-950 font-medium"
                          : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-md border font-mono text-xs font-semibold shrink-0 ${
                          chosen
                            ? "border-sky-600 bg-sky-600 text-white"
                            : "border-slate-300 text-slate-600"
                        }`}
                      >
                        {key}
                      </span>
                      <span>{currentQ.options[key]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() => setCurrentIndexForSubject(currentIndex - 1)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    disabled={!snapshot.answers[currentQ.questionId]}
                    onClick={handleClearChoice}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap"
                  >
                    <Eraser className="h-3.5 w-3.5" />
                    <span>Clear Choice</span>
                  </button>
                </div>

                <button
                  type="button"
                  disabled={currentIndex >= activeQuestions.length - 1}
                  onClick={() => setCurrentIndexForSubject(currentIndex + 1)}
                  className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-40 whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Right Navigator Palette (~32%) */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-700">
              {JAMB_SUBJECT_MAP[activeSubject]?.shortLabel} Navigator
            </h3>
            <span className="font-mono text-xs text-slate-600 tabular-nums">
              {activeAnsweredCount}/{activeQuestions.length} Answered
            </span>
          </div>

          <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-6 gap-1.5">
            {activeQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(snapshot.answers[q.questionId]);
              const isFlagged = snapshot.flaggedQuestionIds.includes(q.questionId);

              let cellCls = "border-slate-200 bg-white text-slate-600 hover:bg-slate-50";
              if (isCurrent) {
                cellCls = "border-sky-600 bg-sky-600 text-white font-semibold";
              } else if (isFlagged) {
                cellCls = "border-amber-400 bg-amber-50 text-amber-900 font-semibold";
              } else if (isAnswered) {
                cellCls = "border-emerald-300 bg-emerald-50 text-emerald-800 font-semibold";
              }

              return (
                <button
                  key={q.questionId}
                  type="button"
                  onClick={() => setCurrentIndexForSubject(idx)}
                  aria-label={`Question ${idx + 1}${isAnswered ? " answered" : ""}${
                    isFlagged ? " flagged" : ""
                  }`}
                  className={`h-8 rounded-lg border font-mono text-xs tabular-nums transition ${cellCls}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-sky-600 bg-sky-600 inline-block" />
              <span>Current</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-emerald-400 bg-emerald-50 inline-block" />
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-amber-400 bg-amber-50 inline-block" />
              <span>Flagged</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-slate-300 bg-white inline-block" />
              <span>Unanswered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Confirm Submit Dialog */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">
              Submit UTME Examination?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              You have answered <strong className="font-mono">{totalAnsweredAll}</strong> of{" "}
              <strong className="font-mono">{totalQuestionsAll}</strong> questions with{" "}
              <strong className="font-mono">{formatHms(remainingSeconds)}</strong> remaining. Once submitted, answers lock permanently and your 400-mark scorecard is computed.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmSubmitOpen(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Continue Exam
              </button>
              <button
                id="jamb-confirm-submit-btn"
                type="button"
                disabled={submitting}
                onClick={() => handleFinalizeExam()}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
              >
                {submitting ? "Grading..." : "Confirm Final Submit"}
              </button>
            </div>
          </div>
        </div>
      )}

      {reportingInfo && (
        <JambReportModal
          questionId={reportingInfo.id}
          questionStem={reportingInfo.text}
          onClose={() => setReportingInfo(null)}
        />
      )}
    </div>
  );
};
