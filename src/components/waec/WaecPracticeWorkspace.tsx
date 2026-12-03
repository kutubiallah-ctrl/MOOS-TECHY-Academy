import React, { useEffect, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Flag,
  HelpCircle,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  XCircle
} from "lucide-react";
import type {
  WaecDifficulty,
  WaecFeedbackMode,
  WaecLearnerProgress,
  WaecOptionKey,
  WaecPracticeResult,
  WaecQuestionClassification,
  WaecQuestionFormat,
  WaecQuestionRecord,
  WaecReportIssueType,
  WaecSubjectDefinition,
  WaecSubjectId
} from "../../types/waecSs3";
import { WAEC_CLASSIFICATION_LABELS } from "../../types/waecSs3";
import { waecService } from "../../services/waecService";
import { MathExpressionText } from "../jamb/MathExpressionText";
import { WaecRichText } from "./WaecRichText";
import { WaecSvgDiagram } from "./WaecSvgDiagram";

interface WaecPracticeWorkspaceProps {
  subjects: WaecSubjectDefinition[];
  selectedSubject: WaecSubjectId;
  selectedTopicId: string | "all";
  progress: WaecLearnerProgress | null;
  isReassessmentMode?: boolean;
  initialBookmarkedOnly?: boolean;
  initialIncorrectOnly?: boolean;
  onProgressUpdated: (progress: WaecLearnerProgress) => void;
  onLaunchRemediation: (missed: Array<{ questionId: string; chosenAnswer?: string | null }>, topicId?: string) => void;
}

export const WaecPracticeWorkspace: React.FC<WaecPracticeWorkspaceProps> = ({
  subjects,
  selectedSubject,
  selectedTopicId,
  progress,
  isReassessmentMode = false,
  initialBookmarkedOnly = false,
  initialIncorrectOnly = false,
  onProgressUpdated,
  onLaunchRemediation
}) => {
  const activeSubjectDef = subjects.find((s) => s.id === selectedSubject) || subjects[0];

  // Filters
  const [topicFilter, setTopicFilter] = useState<string>(selectedTopicId || "all");
  const [classificationFilter, setClassificationFilter] = useState<WaecQuestionClassification | "all">("all");
  const [examYearFilter, setExamYearFilter] = useState<string>("all");
  const [formatFilter, setFormatFilter] = useState<WaecQuestionFormat | "all">("all");
  const [difficultyFilter, setDifficultyFilter] = useState<WaecDifficulty | "all">("all");
  const [misconceptionFilter, setMisconceptionFilter] = useState<string>("all");
  const [bookmarkedOnly, setBookmarkedOnly] = useState<boolean>(initialBookmarkedOnly);
  const [incorrectOnly, setIncorrectOnly] = useState<boolean>(initialIncorrectOnly);
  const [randomize, setRandomize] = useState<boolean>(false);
  const [feedbackMode, setFeedbackMode] = useState<WaecFeedbackMode>(
    isReassessmentMode ? "end_of_test" : "immediate"
  );

  // Loaded pool
  const [questions, setQuestions] = useState<WaecQuestionRecord[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [availableMisconceptions, setAvailableMisconceptions] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Practice session state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selfVerifiedTheory, setSelfVerifiedTheory] = useState<Record<string, boolean>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [startedAtMs, setStartedAtMs] = useState<number>(Date.now());
  const [submitting, setSubmitting] = useState(false);
  const [practiceResult, setPracticeResult] = useState<WaecPracticeResult | null>(null);

  // Bookmarks local mirror
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(
    progress?.bookmarkedQuestionIds || []
  );

  // Report Modal
  const [reportingQuestionId, setReportingQuestionId] = useState<string | null>(null);
  const [reportType, setReportType] = useState<WaecReportIssueType>("ambiguous_wording");
  const [reportText, setReportText] = useState("");
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  useEffect(() => {
    setTopicFilter(selectedTopicId || "all");
  }, [selectedTopicId, selectedSubject]);

  useEffect(() => {
    if (progress?.bookmarkedQuestionIds) {
      setBookmarkedIds(progress.bookmarkedQuestionIds);
    }
  }, [progress]);

  const loadQuestions = async () => {
    setLoading(true);
    setError(null);
    setPracticeResult(null);
    setAnswers({});
    setRevealedIds({});
    setSelfVerifiedTheory({});
    setCurrentIndex(0);
    setStartedAtMs(Date.now());

    try {
      const res = await waecService.getPracticeQuestions({
        subject: selectedSubject,
        topicId: topicFilter,
        classification: classificationFilter,
        examYear: examYearFilter === "all" ? "all" : Number(examYearFilter),
        questionFormat: formatFilter,
        difficulty: difficultyFilter,
        misconceptionTag: misconceptionFilter,
        bookmarkedOnly,
        previouslyIncorrectOnly: incorrectOnly,
        randomize
      });
      setQuestions(res.questions);
      setAvailableYears(res.availableExamYears);
      setAvailableMisconceptions(res.availableMisconceptionTags);
    } catch (err: any) {
      setError(err?.message || "Failed to load WAEC practice questions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [
    selectedSubject,
    topicFilter,
    classificationFilter,
    examYearFilter,
    formatFilter,
    difficultyFilter,
    misconceptionFilter,
    bookmarkedOnly,
    incorrectOnly,
    randomize
  ]);

  const currentQuestion = questions[currentIndex] || null;

  const handleToggleBookmark = async (questionId: string) => {
    try {
      const res = await waecService.toggleBookmark(questionId);
      setBookmarkedIds(res.bookmarkedQuestionIds);
    } catch {
      // Ignore transient bookmark errors
    }
  };

  const handleSelectOption = (questionId: string, option: WaecOptionKey) => {
    if (practiceResult) return;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
    if (feedbackMode === "immediate" && !isReassessmentMode) {
      setRevealedIds((prev) => ({ ...prev, [questionId]: true }));
    }
  };

  const handleSubmitPractice = async () => {
    if (questions.length === 0 || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const timeSpentSeconds = Math.max(1, Math.round((Date.now() - startedAtMs) / 1000));
      const result = await waecService.completePractice({
        subject: selectedSubject,
        topicId: topicFilter !== "all" ? topicFilter : undefined,
        feedbackMode,
        timeSpentSeconds,
        isReassessment: isReassessmentMode,
        responses: questions.map((q) => ({
          questionId: q.questionId,
          answer: answers[q.questionId] || "",
          isSelfVerifiedTheory: Boolean(selfVerifiedTheory[q.questionId])
        }))
      });
      setPracticeResult(result);
      onProgressUpdated(result.updatedProgress);
    } catch (err: any) {
      setError(err?.message || "Failed to submit WAEC practice attempt.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportingQuestionId || reportText.trim().length < 5) return;
    try {
      await waecService.submitQuestionReport({
        questionId: reportingQuestionId,
        issueType: reportType,
        description: reportText.trim()
      });
      setReportFeedback("Report logged for Teacher Studio QA review.");
      setReportText("");
      setTimeout(() => {
        setReportingQuestionId(null);
        setReportFeedback(null);
      }, 1400);
    } catch (err: any) {
      setReportFeedback(err?.message || "Could not submit report.");
    }
  };

  return (
    <div className="space-y-4">
      {/* Control & Filter Deck */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              {isReassessmentMode
                ? `Reassessment Verification Quiz · ${activeSubjectDef?.name}`
                : `Subject & Topic Practice · ${activeSubjectDef?.name}`}
            </h3>
            <p className="text-xs text-slate-500">
              {isReassessmentMode
                ? `Score ≥ ${progress?.masteryThresholdPct ?? 80}% after completing remediation to unlock Mastery.`
                : "Filter verified syllabus items by topic, format, difficulty, classification, bookmarks, or missed items."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!isReassessmentMode && (
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setFeedbackMode("immediate")}
                  className={`rounded-lg px-2.5 py-1 cursor-pointer transition ${
                    feedbackMode === "immediate" ? "bg-indigo-600 text-white" : "text-slate-600"
                  }`}
                >
                  Immediate Feedback
                </button>
                <button
                  type="button"
                  onClick={() => setFeedbackMode("end_of_test")}
                  className={`rounded-lg px-2.5 py-1 cursor-pointer transition ${
                    feedbackMode === "end_of_test" ? "bg-indigo-600 text-white" : "text-slate-600"
                  }`}
                >
                  End-of-Test
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={loadQuestions}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Clean Single-Row Filter Selects */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
          <select
            aria-label="Filter by topic"
            value={topicFilter}
            onChange={(e) => setTopicFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">All SS3 Topics</option>
            {(activeSubjectDef?.topics || []).map((t) => (
              <option key={t.topicId} value={t.topicId}>
                {t.unitCode} · {t.title}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by question format"
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value as WaecQuestionFormat | "all")}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">All Formats (MCQ + Theory)</option>
            <option value="objective_mcq">Objective MCQ</option>
            <option value="structured_theory">Structured Theory</option>
          </select>

          <select
            aria-label="Filter by difficulty"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as WaecDifficulty | "all")}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">All Difficulties</option>
            <option value="foundational">Foundational</option>
            <option value="standard">Standard</option>
            <option value="challenging">Challenging</option>
          </select>

          <select
            aria-label="Filter by source classification"
            value={classificationFilter}
            onChange={(e) => setClassificationFilter(e.target.value as WaecQuestionClassification | "all")}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">All Provenance Types</option>
            <option value="independent_waec_style">B. Independently Authored WAEC-Style</option>
            <option value="licensed_waec_past">A. Licensed WAEC Past</option>
            <option value="other_verified_resource">C. Other Verified Resource</option>
          </select>

          <select
            aria-label="Filter by verified exam year"
            value={examYearFilter}
            onChange={(e) => setExamYearFilter(e.target.value)}
            disabled={availableYears.length === 0}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 disabled:opacity-60"
          >
            <option value="all">
              {availableYears.length === 0 ? "Exam Year: N/A (Independent)" : "All Verified Years"}
            </option>
            {availableYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                WAEC {yr}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by misconception tag"
            value={misconceptionFilter}
            onChange={(e) => setMisconceptionFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800"
          >
            <option value="all">All Concept Traps</option>
            {availableMisconceptions.map((tag) => (
              <option key={tag} value={tag}>
                {tag.replace(/_/g, " ")}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-slate-700">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={bookmarkedOnly}
              onChange={(e) => setBookmarkedOnly(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600"
            />
            <span>Bookmarked only</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={incorrectOnly}
              onChange={(e) => setIncorrectOnly(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600"
            />
            <span>Previously incorrect only</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={randomize}
              onChange={(e) => setRandomize(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600"
            />
            <span>Randomize order</span>
          </label>
          <span className="ml-auto text-slate-500">
            {questions.length} verified item{questions.length === 1 ? "" : "s"} matched
          </span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-800">
          {error}
        </div>
      )}

      {/* Results View */}
      {practiceResult ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2">
                {practiceResult.passedThreshold ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                ) : (
                  <XCircle className="h-5 w-5 text-amber-600" />
                )}
                <h4 className="text-lg font-extrabold text-slate-900">
                  {practiceResult.passedThreshold
                    ? isReassessmentMode
                      ? "Reassessment Passed — Mastery Threshold Met"
                      : "Practice Complete — Above Mastery Benchmark"
                    : "Remediation Triggered — Targeted Repair Recommended"}
                </h4>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Score: <strong className="text-slate-900">{practiceResult.scorePercentage}%</strong> ·{" "}
                {practiceResult.earnedMarks}/{practiceResult.maxMarks} marks · Target ≥{" "}
                {practiceResult.masteryThresholdPct}%
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {practiceResult.remediationRecommended && (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchRemediation(
                      practiceResult.reviewItems
                        .filter((r) => !r.isCorrect)
                        .map((r) => ({ questionId: r.questionId, chosenAnswer: r.userAnswer })),
                      topicFilter !== "all" ? topicFilter : undefined
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Start AI Remediation</span>
                </button>
              )}
              <button
                type="button"
                onClick={loadQuestions}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Practice Again</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {practiceResult.reviewItems.map((item, idx) => (
              <div
                key={item.questionId}
                className={`rounded-xl border p-4 space-y-2 ${
                  item.isCorrect
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-rose-200 bg-rose-50/40"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-800">
                    Q{idx + 1} · {item.topic} · {item.earnedMarks}/{item.maxMarks} marks
                  </span>
                  <span className="font-semibold text-slate-500">
                    {WAEC_CLASSIFICATION_LABELS[item.classification]}
                    {item.examYear ? ` · WAEC ${item.examYear}` : ""}
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900">
                  <WaecRichText text={item.stem} />
                </div>
                {item.questionFormat === "objective_mcq" ? (
                  <p className="text-xs text-slate-700">
                    Your choice: <strong>{item.userAnswer || "No answer"}</strong> · Verified key:{" "}
                    <strong className="text-emerald-700">{item.correctOption}</strong>
                  </p>
                ) : (
                  <div className="text-xs text-slate-700 space-y-1">
                    <p>
                      <strong>Your response:</strong> {item.userAnswer || "(Blank)"}
                    </p>
                    {item.modelAnswerText && (
                      <p className="text-emerald-800">
                        <strong>Model WAEC Response:</strong> {item.modelAnswerText}
                      </p>
                    )}
                  </div>
                )}
                <div className="rounded-lg bg-white/80 border border-slate-200/80 p-3 text-xs text-slate-700 space-y-1">
                  <p className="font-bold text-slate-800">Step-by-step Worked Solution:</p>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {item.workedSolution.map((step, sIdx) => (
                      <li key={sIdx}>
                        <WaecRichText text={step} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-10 text-xs font-semibold text-slate-600">
          <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
          <span>Loading verified WAEC SS3 practice items…</span>
        </div>
      ) : !currentQuestion ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center space-y-2">
          <HelpCircle className="h-6 w-6 mx-auto text-slate-400" />
          <p className="text-sm font-bold text-slate-800">No items match the selected filters</p>
          <p className="text-xs text-slate-500">
            Clear one or more filters (e.g. Exam Year or Bookmarked Only) to view verified items.
          </p>
        </div>
      ) : (
        /* Active Question Stage + Palette */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
            {/* Inline Provenance Metadata (Zero-Pill Rule) */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                Item {currentIndex + 1} of {questions.length} · {currentQuestion.topic} ·{" "}
                {currentQuestion.difficulty}
              </span>
              <span className="font-medium">
                {WAEC_CLASSIFICATION_LABELS[currentQuestion.classification]}
                {currentQuestion.examYear ? ` · ${currentQuestion.examYear}` : ""}
              </span>
            </div>

            <div className="text-base font-semibold text-slate-900 leading-relaxed">
              <WaecRichText text={currentQuestion.stem} />
            </div>

            {currentQuestion.mathExpression && (
              <MathExpressionText expression={currentQuestion.mathExpression} />
            )}

            <WaecSvgDiagram
              diagramUrl={currentQuestion.diagramUrl}
              diagramSvg={currentQuestion.diagramSvg}
              caption={currentQuestion.diagramCaption}
            />

            {currentQuestion.questionFormat === "objective_mcq" && currentQuestion.options ? (
              <div className="space-y-2">
                {(["A", "B", "C", "D"] as WaecOptionKey[]).map((key) => {
                  const isSelected = answers[currentQuestion.questionId] === key;
                  const isRevealed = Boolean(revealedIds[currentQuestion.questionId]);
                  const isCorrectOpt = currentQuestion.correctOption === key;
                  let style = "border-slate-200 bg-white hover:border-indigo-300";
                  if (isRevealed) {
                    if (isCorrectOpt) style = "border-emerald-500 bg-emerald-50";
                    else if (isSelected) style = "border-rose-400 bg-rose-50";
                  } else if (isSelected) {
                    style = "border-indigo-600 bg-indigo-50";
                  }

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectOption(currentQuestion.questionId, key)}
                      className={`w-full text-left rounded-xl border p-3.5 text-sm transition flex items-start gap-3 cursor-pointer ${style}`}
                    >
                      <span className="font-extrabold text-slate-700 shrink-0">{key}.</span>
                      <span className="text-slate-800">
                        <WaecRichText text={currentQuestion.options![key]} />
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* Structured Theory Working Space */
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700">
                  Your Structured Working & Final Answer ({currentQuestion.maxMarks || 5} marks):
                </label>
                <textarea
                  rows={5}
                  value={answers[currentQuestion.questionId] || ""}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [currentQuestion.questionId]: e.target.value }))
                  }
                  placeholder="Write your clear steps, formulas, reasons, and final SI units/value…"
                  className="w-full rounded-xl border border-slate-300 p-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
                {feedbackMode === "immediate" && !isReassessmentMode && (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedIds((prev) => ({ ...prev, [currentQuestion.questionId]: true }))
                    }
                    className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                  >
                    Reveal WAEC Marking Scheme & Worked Steps
                  </button>
                )}
              </div>
            )}

            {/* Immediate Feedback Panel */}
            {revealedIds[currentQuestion.questionId] && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
                <p className="font-bold text-slate-900">
                  Source Attribution: {currentQuestion.source} · {currentQuestion.attribution}
                </p>
                {currentQuestion.questionFormat === "objective_mcq" &&
                  answers[currentQuestion.questionId] &&
                  currentQuestion.distractorFeedback?.[answers[currentQuestion.questionId] as WaecOptionKey] && (
                    <p className="text-slate-800 font-medium">
                      <strong>Feedback:</strong>{" "}
                      {currentQuestion.distractorFeedback[answers[currentQuestion.questionId] as WaecOptionKey]}
                    </p>
                  )}
                {currentQuestion.markingScheme && (
                  <div className="space-y-1">
                    <p className="font-bold text-slate-800">Marking Guide Rubric:</p>
                    <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                      {currentQuestion.markingScheme.map((m) => (
                        <li key={m.step}>
                          Step {m.step} ({m.marks} mk): {m.criterion}
                        </li>
                      ))}
                    </ul>
                    <label className="inline-flex items-center gap-2 pt-1 font-bold text-emerald-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(selfVerifiedTheory[currentQuestion.questionId])}
                        onChange={(e) =>
                          setSelfVerifiedTheory((prev) => ({
                            ...prev,
                            [currentQuestion.questionId]: e.target.checked
                          }))
                        }
                      />
                      <span>Confirm my written working covers these marking steps</span>
                    </label>
                  </div>
                )}
                <div className="space-y-1 pt-1">
                  <p className="font-bold text-slate-800">Worked Solution:</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-700">
                    {currentQuestion.workedSolution.map((s, idx) => (
                      <li key={idx}>
                        <WaecRichText text={s} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Question Action Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleBookmark(currentQuestion.questionId)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer transition ${
                    bookmarkedIds.includes(currentQuestion.questionId)
                      ? "border-amber-300 bg-amber-50 text-amber-800"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>
                    {bookmarkedIds.includes(currentQuestion.questionId) ? "Bookmarked" : "Bookmark"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setReportingQuestionId(currentQuestion.questionId)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>Report Error</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>
                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                    className="rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
                  >
                    Next Item
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmitPractice}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                    <span>{isReassessmentMode ? "Submit Reassessment" : "Complete & Score Practice"}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Question Palette & Finish Deck */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs space-y-4 h-fit">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Practice Navigator
              </h4>
              <p className="mt-1 text-xs text-slate-600">
                {Object.values(answers).filter((v) => v && v.trim().length > 0).length} of{" "}
                {questions.length} answered
              </p>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const answered = Boolean(answers[q.questionId]?.trim());
                const active = idx === currentIndex;
                return (
                  <button
                    key={q.questionId}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`rounded-lg py-2 text-xs font-bold border transition cursor-pointer ${
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : answered
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              disabled={submitting}
              onClick={handleSubmitPractice}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
            >
              {submitting ? "Grading…" : isReassessmentMode ? "Submit Reassessment Now" : "Finish & Grade Session"}
            </button>
          </div>
        </div>
      )}

      {/* Report Question Modal */}
      {reportingQuestionId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <form
            onSubmit={handleReportSubmit}
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl space-y-3"
          >
            <h4 className="text-sm font-bold text-slate-900">Report WAEC Question Issue</h4>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value as WaecReportIssueType)}
              className="w-full rounded-xl border border-slate-200 p-2 text-xs font-semibold"
            >
              <option value="wrong_answer_key">Wrong Answer Key / Rubric</option>
              <option value="ambiguous_wording">Ambiguous Wording</option>
              <option value="typo_or_formatting">Typo / Math Formatting</option>
              <option value="syllabus_mismatch">Syllabus Mismatch</option>
              <option value="rights_or_attribution_concern">Rights or Attribution Concern</option>
              <option value="diagram_issue">Diagram / Visual Issue</option>
            </select>
            <textarea
              required
              minLength={5}
              rows={3}
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              placeholder="Describe the issue clearly for our academic reviewers…"
              className="w-full rounded-xl border border-slate-200 p-2.5 text-xs"
            />
            {reportFeedback && (
              <p className="text-xs font-semibold text-emerald-700">{reportFeedback}</p>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportingQuestionId(null)}
                className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                Submit Report
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
