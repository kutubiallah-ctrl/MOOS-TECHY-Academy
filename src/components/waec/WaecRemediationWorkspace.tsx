import React, { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Loader2,
  RotateCcw,
  Sparkles
} from "lucide-react";
import type {
  WaecLearnerProgress,
  WaecOptionKey,
  WaecRemediationPackage,
  WaecSubjectId
} from "../../types/waecSs3";
import { waecService } from "../../services/waecService";
import { WaecRichText } from "./WaecRichText";

interface WaecRemediationWorkspaceProps {
  subject: WaecSubjectId;
  remediationPackage: WaecRemediationPackage | null;
  loading: boolean;
  progress: WaecLearnerProgress | null;
  onGenerateForTopic: (topicId?: string) => void;
  onCompleteRemediation: (topicIds: string[]) => Promise<void>;
  onStartReassessment: (topicId?: string) => void;
  onOpenFlashcards: () => void;
}

export const WaecRemediationWorkspace: React.FC<WaecRemediationWorkspaceProps> = ({
  subject,
  remediationPackage,
  loading,
  progress,
  onGenerateForTopic,
  onCompleteRemediation,
  onStartReassessment,
  onOpenFlashcards
}) => {
  const [drillAnswers, setDrillAnswers] = useState<Record<string, WaecOptionKey>>({});
  const [drillSubmitted, setDrillSubmitted] = useState<boolean>(false);
  const [markingDone, setMarkingDone] = useState<boolean>(false);
  const [completedBanner, setCompletedBanner] = useState<boolean>(false);

  const topicsNeedingRepair = Object.values(progress?.topicMastery || {}).filter(
    (t) =>
      t.subject === subject &&
      (t.masteryStatus === "needs_remediation" || t.masteryStatus === "reassessment_pending")
  );

  const handleMarkRemediationComplete = async () => {
    if (!remediationPackage || markingDone) return;
    setMarkingDone(true);
    try {
      const topicIds = Array.from(new Set(remediationPackage.items.map((i) => i.topicId)));
      await onCompleteRemediation(topicIds);
      setCompletedBanner(true);
    } finally {
      setMarkingDone(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-12 text-xs font-semibold text-slate-600">
        <Loader2 className="h-5 w-5 animate-spin text-amber-600" />
        <span>Analysing misconceptions & assembling targeted WAEC concept remediation…</span>
      </div>
    );
  }

  if (!remediationPackage) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              AI-Powered Remediation & Concept Repair
            </h3>
            <p className="text-xs text-slate-600">
              Diagnoses wrong choices, maps underlying concepts, delivers simpler lessons, and prepares fresh reassessment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onGenerateForTopic(topicsNeedingRepair[0]?.topicId)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Generate Remediation Plan</span>
          </button>
        </div>

        {topicsNeedingRepair.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topicsNeedingRepair.map((t) => (
              <div
                key={t.topicId}
                className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-amber-900">{t.topicTitle}</p>
                  <p className="text-[11px] text-amber-800">
                    Latest score: {t.latestAccuracyPct}% · Status: {t.masteryStatus.replace(/_/g, " ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onGenerateForTopic(t.topicId)}
                  className="rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700 cursor-pointer shrink-0"
                >
                  Repair Now
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            No topics in this subject are currently flagged for mandatory remediation. You can still trigger targeted concept reinforcement anytime above.
          </div>
        )}
      </div>
    );
  }

  const primaryTopicId = remediationPackage.items[0]?.topicId;
  const primaryTopicState = primaryTopicId ? progress?.topicMastery?.[primaryTopicId] : undefined;
  const isRemediationFinished =
    completedBanner || Boolean(primaryTopicState?.remediationCompleted);

  return (
    <div className="space-y-5">
      {/* Diagnosis Header */}
      <div className="rounded-2xl border border-amber-200 bg-white p-5 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
              <Sparkles className="h-4 w-4" />
              <span>
                Targeted Concept Repair ·{" "}
                {remediationPackage.generationMode === "gemini-live"
                  ? "AI Diagnostic Tutor"
                  : "Structured Pedagogical Repair"}
              </span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              {remediationPackage.summaryDiagnosis}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onGenerateForTopic(primaryTopicId)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Refresh Plan</span>
          </button>
        </div>
        <p className="text-xs text-slate-600 border-t border-slate-100 pt-2">
          {remediationPackage.provenanceDisclosure}
        </p>
      </div>

      {/* Per-Item Misconception Diagnosis & Simpler Lesson */}
      <div className="space-y-3">
        {remediationPackage.items.map((item, idx) => (
          <div
            key={`${item.questionId}-${idx}`}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="font-bold text-slate-900">
                Concept {idx + 1}: {item.topic}
              </span>
              <span>
                Underlying rule: {item.underlyingConcept} · Tag: {item.misconceptionTag.replace(/_/g, " ")}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 space-y-1 text-xs">
                <p className="font-bold text-rose-900">
                  Why Chosen Answer ({item.chosenAnswer || "Blank"}) Failed
                </p>
                <p className="text-rose-950 leading-relaxed">{item.whyChosenOptionWasWrong}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-1 text-xs">
                <p className="font-bold text-emerald-900">Simpler Explanatory Lesson</p>
                <p className="text-emerald-950 leading-relaxed">
                  <WaecRichText text={item.simplerExplanatoryLesson} />
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1">
              <p className="font-bold text-slate-800">Step-by-Step Correct Reasoning:</p>
              <ol className="list-decimal pl-4 space-y-1 text-slate-700">
                {item.correctReasoningSteps.map((st, sIdx) => (
                  <li key={sIdx}>
                    <WaecRichText text={st} />
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>

      {/* AI-Generated Practice Check (Explicit Provenance Labeling) */}
      <div className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h4 className="text-sm font-extrabold text-slate-900">
              AI-Generated Remediation Practice Drills
            </h4>
            <p className="text-xs text-slate-500">
              Labelled explicitly as AI-Generated Remediation Practice (Unverified Simulation) · No fabricated WAEC year.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-700">
            <Layers className="h-4 w-4" />
            <span>{remediationPackage.recommendedFlashcardIds.length} linked flashcards</span>
            <button
              type="button"
              onClick={onOpenFlashcards}
              className="underline hover:text-indigo-900 cursor-pointer ml-1"
            >
              Open Flashcards
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {remediationPackage.remediationExercises.map((ex, idx) => (
            <div key={ex.exerciseId} className="rounded-xl border border-slate-200 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-indigo-800">
                <span>Drill {idx + 1} · {ex.topic}</span>
                <span>{ex.provenanceLabel}</span>
              </div>
              <p className="text-sm font-semibold text-slate-900">
                <WaecRichText text={ex.stem} />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(["A", "B", "C", "D"] as WaecOptionKey[]).map((opt) => {
                  const picked = drillAnswers[ex.exerciseId] === opt;
                  const isCorrect = ex.correctOption === opt;
                  let cls = "border-slate-200 bg-slate-50 hover:bg-slate-100";
                  if (drillSubmitted) {
                    if (isCorrect) cls = "border-emerald-500 bg-emerald-50";
                    else if (picked) cls = "border-rose-400 bg-rose-50";
                  } else if (picked) {
                    cls = "border-indigo-600 bg-indigo-50";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setDrillAnswers((prev) => ({ ...prev, [ex.exerciseId]: opt }))
                      }
                      className={`text-left rounded-lg border p-2.5 text-xs transition cursor-pointer ${cls}`}
                    >
                      <strong className="mr-1.5">{opt}.</strong>
                      {ex.options[opt]}
                    </button>
                  );
                })}
              </div>
              {drillSubmitted && (
                <p className="text-xs text-slate-700 bg-slate-50 rounded-lg p-2.5">
                  <strong>Answer ({ex.correctOption}):</strong> {ex.explanation}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setDrillSubmitted(true)}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 hover:bg-slate-50 cursor-pointer"
          >
            Check Drill Answers
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {!isRemediationFinished ? (
              <button
                type="button"
                disabled={markingDone}
                onClick={handleMarkRemediationComplete}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
              >
                {markingDone ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                <span>Complete Remediation Step</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Remediation Recorded — Ready for Fresh Reassessment</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => onStartReassessment(primaryTopicId)}
              disabled={!isRemediationFinished}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 py-2 text-xs font-bold text-white cursor-pointer disabled:opacity-40"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Launch Reassessment Quiz (≥{progress?.masteryThresholdPct ?? 80}%)</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
