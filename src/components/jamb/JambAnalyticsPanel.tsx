import React from "react";
import {
  Activity,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  TrendingUp
} from "lucide-react";
import { JambLearnerProgress, JambSubjectId } from "../../types/jambCbt";

interface JambAnalyticsPanelProps {
  progress: JambLearnerProgress | null;
  onLaunchWeakTopicPractice: (subject: JambSubjectId, topic: string) => void;
  onInspectExamResult: (resultId: string) => void;
}

export const JambAnalyticsPanel: React.FC<JambAnalyticsPanelProps> = ({
  progress,
  onLaunchWeakTopicPractice,
  onInspectExamResult
}) => {
  if (!progress || (progress.totalAttempts === 0 && progress.examHistory.length === 0)) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
        <Activity className="h-8 w-8 text-slate-400 mx-auto" />
        <h3 className="text-base font-semibold text-slate-900">
          No JAMB CBT Attempt History Yet
        </h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Complete a Mode A topic practice drill or a Mode B 180-question mock exam to unlock subject performance curves, mastered topics, response speed, and personalized revision recommendations.
        </p>
      </div>
    );
  }

  const avgSeconds = progress.avgResponseTimeMs
    ? (progress.avgResponseTimeMs / 1000).toFixed(1)
    : "0.0";
  const exposedQuestionsCount = Object.keys(progress.questionExposure || {}).length;

  return (
    <div className="space-y-6">
      {/* KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Latest Simulated Score</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {progress.latestSimulatedScore !== null ? `${progress.latestSimulatedScore}/400` : "—"}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 font-mono">
            Best: {progress.bestSimulatedScore !== null ? `${progress.bestSimulatedScore}/400` : "—"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Average Mock Score</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {progress.averageSimulatedScore !== null ? `${progress.averageSimulatedScore}/400` : "—"}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 font-mono">
            {progress.examHistory.length} mock exam(s)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Overall Accuracy</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {progress.overallAccuracyPct}%
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 font-mono">
            {progress.totalCorrect}/{progress.totalAttempts} attempts
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Avg Pace &amp; Exposure</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900 font-mono tabular-nums">
            {avgSeconds}s
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 font-mono">
            {exposedQuestionsCount} unique Qs seen
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 col-span-2 lg:col-span-1">
          <p className="text-xs font-medium text-slate-500">Subject Insights</p>
          <p className="mt-1 text-xs font-semibold text-emerald-700 truncate">
            Strongest: {progress.strongestSubject || "Pending"}
          </p>
          <p className="mt-1 text-xs font-semibold text-amber-700 truncate">
            Focus: {progress.weakestSubject || "Balanced"}
          </p>
          <p className="mt-1 text-[11px] text-slate-500 font-mono flex items-center gap-1">
            <TrendingUp className="h-3 w-3" /> Trend: {progress.improvementRatePct >= 0 ? "+" : ""}
            {progress.improvementRatePct}%
          </p>
        </div>
      </div>

      {/* Personalized Revision Recommendations & Mastered/Weak Topics */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Weak Areas &amp; Recommended Practice
          </h3>
          {progress.weakAreas.length === 0 ? (
            <p className="text-xs text-slate-600">
              No weak topics flagged below 60% right now. Keep practicing across syllabus domains.
            </p>
          ) : (
            <div className="space-y-2.5">
              {progress.weakAreas.slice(0, 6).map((w) => (
                <div
                  key={w.key}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-900 truncate">{w.topic}</p>
                    <p className="text-[11px] text-slate-500 font-mono">
                      {w.correct}/{w.attempts} correct · {w.accuracyPct}%
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLaunchWeakTopicPractice(w.subject, w.topic)}
                    className="rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
                  >
                    Practice Topic
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Mastered Topics (≥75% Accuracy)
          </h3>
          {progress.masteredTopics.length === 0 ? (
            <p className="text-xs text-slate-600">
              Answer at least 2 questions with ≥75% accuracy in a topic to confirm mastery here.
            </p>
          ) : (
            <div className="space-y-2">
              {progress.masteredTopics.slice(0, 6).map((m) => (
                <div
                  key={m.key}
                  className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span className="font-semibold text-slate-900 truncate">{m.topic}</span>
                  </div>
                  <span className="font-mono font-semibold text-emerald-700 shrink-0">
                    {m.accuracyPct}% ({m.correct}/{m.attempts})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mock Exam History */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Award className="h-4 w-4 text-sky-600" />
          <h3 className="text-sm font-semibold text-slate-900">
            UTME Mock Examination History
          </h3>
        </div>

        {progress.examHistory.length === 0 ? (
          <p className="text-xs text-slate-600">
            Complete a full Mode B UTME examination to record your 400-mark simulated score history.
          </p>
        ) : (
          <div className="space-y-2.5">
            {progress.examHistory.map((ex) => (
              <div
                key={ex.resultId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                      {ex.totalScore} / 400
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="font-mono text-slate-600">
                      {ex.totalCorrect}/{ex.totalQuestions} correct
                    </span>
                    <span className="text-slate-400">·</span>
                    <span
                      className={
                        ex.verificationStatus === "server_verified"
                          ? "font-medium text-emerald-700"
                          : "font-medium text-amber-700"
                      }
                    >
                      {ex.verificationStatus === "server_verified"
                        ? "Server Verified"
                        : "Offline Pending Sync"}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(ex.submittedAt).toLocaleString()}</span>
                    <span>·</span>
                    <span>
                      {ex.subjects.map((s) => `${s.label}: ${s.scaledScore}`).join(" · ")}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectExamResult(ex.resultId)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Scorecard</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
