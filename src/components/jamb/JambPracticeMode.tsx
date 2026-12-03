import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Target,
  XCircle
} from "lucide-react";
import {
  JambDifficulty,
  JambOptionKey,
  JambQuestionRecord,
  JambSubjectId
} from "../../types/jambCbt";
import { JAMB_SUBJECTS, getJambSubjectSyllabusNodes } from "../../data/jamb";
import { jambService } from "../../services/jambService";
import { MathExpressionText } from "./MathExpressionText";
import { JambReportModal } from "./JambReportModal";

interface JambPracticeModeProps {
  initialSubject?: JambSubjectId;
  initialTopic?: string;
  initialWeakOnly?: boolean;
  onPracticeCompleted?: () => void;
}

export const JambPracticeMode: React.FC<JambPracticeModeProps> = ({
  initialSubject = "use_of_english",
  initialTopic = "ALL",
  initialWeakOnly = false,
  onPracticeCompleted
}) => {
  const [subject, setSubject] = useState<JambSubjectId>(initialSubject);
  const [topic, setTopic] = useState<string>(initialTopic);
  const [subtopic, setSubtopic] = useState<string>("ALL");
  const [count, setCount] = useState<number>(10);
  const [difficulty, setDifficulty] = useState<JambDifficulty | "mixed">("mixed");
  const [questionType, setQuestionType] = useState<"all" | "original" | "licensed">("all");
  const [examYear, setExamYear] = useState<string>("all");
  const [weakTopicsOnly, setWeakTopicsOnly] = useState<boolean>(initialWeakOnly);

  const [questions, setQuestions] = useState<JambQuestionRecord[]>([]);
  const [sourceLabel, setSourceLabel] = useState<"server" | "offline_pack">("server");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, JambOptionKey>>({});
  const [responseTimesMs, setResponseTimesMs] = useState<Record<string, number>>({});
  const [questionEnteredAt, setQuestionEnteredAt] = useState<number>(Date.now());
  const [sessionState, setSessionState] = useState<"configure" | "active" | "summary">("configure");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const [socraticPrompt, setSocraticPrompt] = useState("");
  const [socraticResponse, setSocraticResponse] = useState<string | null>(null);
  const [loadingSocratic, setLoadingSocratic] = useState(false);
  const [reportingQuestion, setReportingQuestion] = useState<JambQuestionRecord | null>(null);

  useEffect(() => {
    setSubject(initialSubject);
    setTopic(initialTopic);
    setWeakTopicsOnly(initialWeakOnly);
    setSubtopic("ALL");
  }, [initialSubject, initialTopic, initialWeakOnly]);

  const syllabusNodes = useMemo(() => getJambSubjectSyllabusNodes(subject), [subject]);
  const availableSubtopics = useMemo(() => {
    if (topic === "ALL") {
      return syllabusNodes.flatMap((n) => n.subtopics);
    }
    return syllabusNodes.find((n) => n.topic === topic)?.subtopics || [];
  }, [syllabusNodes, topic]);

  const handleStartPractice = async () => {
    setLoading(true);
    setErrorMsg(null);
    setSyncNotice(null);
    setSocraticResponse(null);
    const res = await jambService.startPractice({
      subject,
      topic: topic === "ALL" ? undefined : topic,
      subtopic: subtopic === "ALL" ? undefined : subtopic,
      count,
      difficulty,
      weakTopicsOnly,
      questionType,
      examYear: examYear === "all" ? "all" : Number(examYear)
    });
    setLoading(false);
    if (res.error || res.questions.length === 0) {
      setErrorMsg(res.error || "No questions matched your filters.");
      return;
    }
    setQuestions(res.questions);
    setSourceLabel(res.source);
    setAnswers({});
    setResponseTimesMs({});
    setCurrentIdx(0);
    setQuestionEnteredAt(Date.now());
    setSessionState("active");
  };

  const currentQuestion = questions[currentIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.questionId] : undefined;

  const handlePickOption = (opt: JambOptionKey) => {
    if (!currentQuestion || selectedOption) return; // Lock answer once graded in Practice Mode
    const elapsed = Math.max(800, Date.now() - questionEnteredAt);
    setAnswers((prev) => ({ ...prev, [currentQuestion.questionId]: opt }));
    setResponseTimesMs((prev) => ({ ...prev, [currentQuestion.questionId]: elapsed }));
    setSocraticResponse(null);
  };

  const handleAdvanceQuestion = (nextIndex: number) => {
    setCurrentIdx(nextIndex);
    setQuestionEnteredAt(Date.now());
    setSocraticResponse(null);
  };

  const handleFinishSession = async () => {
    setSessionState("summary");
    const completion = await jambService.completePractice({
      subject,
      topic: topic === "ALL" ? undefined : topic,
      subtopic: subtopic === "ALL" ? undefined : subtopic,
      questionIds: questions.map((q) => q.questionId),
      answers,
      responseTimesMs
    });
    setSyncNotice(
      completion.synced
        ? "Practice results saved and verified."
        : "Saved offline — queued to sync automatically when you reconnect."
    );
    onPracticeCompleted?.();
  };

  const handleRetryIncorrect = () => {
    const incorrect = questions.filter((q) => answers[q.questionId] !== q.correctAnswer);
    if (incorrect.length === 0) return;
    setQuestions(incorrect);
    setAnswers({});
    setResponseTimesMs({});
    setCurrentIdx(0);
    setQuestionEnteredAt(Date.now());
    setSocraticResponse(null);
    setSessionState("active");
  };

  const handleAskSocratic = async () => {
    if (!currentQuestion) return;
    setLoadingSocratic(true);
    const res = await jambService.askPracticeSocraticFollowUp({
      subject: currentQuestion.subject,
      topic: currentQuestion.topic,
      questionText: currentQuestion.question,
      selectedOption,
      explanation: currentQuestion.explanation,
      prompt: socraticPrompt.trim() || "Why is the correct option valid and why do the distractors fail?"
    });
    setLoadingSocratic(false);
    setSocraticResponse(res.guidance);
  };

  if (sessionState === "configure") {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-sky-600" />
            <h2 className="text-lg font-semibold text-slate-900">
              Practice Mode (Mode A · Guided Study)
            </h2>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Select a subject, syllabus topic, and question count. Immediate step-by-step explanations, distractor breakdowns, and optional Socratic AI follow-up are unlocked after each question.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subject</label>
            <select
              id="jamb-practice-subject"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value as JambSubjectId);
                setTopic("ALL");
                setSubtopic("ALL");
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            >
              {JAMB_SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.track})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Syllabus Topic</label>
            <select
              id="jamb-practice-topic"
              value={topic}
              onChange={(e) => {
                setTopic(e.target.value);
                setSubtopic("ALL");
              }}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            >
              <option value="ALL">All Syllabus Topics (Weighted)</option>
              {syllabusNodes.map((n) => (
                <option key={n.id} value={n.topic}>
                  {n.topic}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subtopic Focus</label>
            <select
              value={subtopic}
              onChange={(e) => setSubtopic(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            >
              <option value="ALL">All Subtopics</option>
              {availableSubtopics.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Question Count</label>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 font-mono focus:border-sky-600 focus:outline-none"
            >
              <option value={5}>5 Questions (Quick Drill)</option>
              <option value={10}>10 Questions (Standard Set)</option>
              <option value={20}>20 Questions (Deep Practice)</option>
              <option value={40}>40 Questions (Full Subject Drill)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Difficulty</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as JambDifficulty | "mixed")}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            >
              <option value="mixed">Mixed UTME Standard</option>
              <option value="easy">Foundational (Easy)</option>
              <option value="medium">Core UTME (Medium)</option>
              <option value="hard">Challenge (Hard)</option>
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-800">
              <input
                type="checkbox"
                checked={weakTopicsOnly}
                onChange={(e) => setWeakTopicsOnly(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600"
              />
              <span>Prioritize Weak Topics</span>
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Source Type</label>
            <select
              value={questionType}
              onChange={(e) => setQuestionType(e.target.value as "all" | "original" | "licensed")}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            >
              <option value="all">All Verified Sources</option>
              <option value="original">MOOS Original Items</option>
              <option value="licensed">Licensed Past Questions</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Exam Year (If Licensed)</label>
            <input
              type="number"
              min={1978}
              max={2026}
              value={examYear === "all" ? "" : examYear}
              onChange={(e) => setExamYear(e.target.value ? e.target.value : "all")}
              placeholder="All Years (Optional e.g. 2019)"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
            />
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
            {errorMsg}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">
            Mode A allows instant remediation and does not record a simulated 400-mark exam score.
          </p>
          <button
            id="jamb-start-practice-btn"
            type="button"
            disabled={loading}
            onClick={handleStartPractice}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <span>{loading ? "Preparing Drill..." : "Start Practice Session"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  if (sessionState === "summary") {
    const totalQ = questions.length;
    const correctCount = questions.filter((q) => answers[q.questionId] === q.correctAnswer).length;
    const incorrectCount = totalQ - correctCount;
    const pct = Math.round((correctCount / Math.max(1, totalQ)) * 100);
    const weakMap = new Map<string, { missed: number; total: number }>();
    questions.forEach((q) => {
      const prev = weakMap.get(q.topic) || { missed: 0, total: 0 };
      prev.total += 1;
      if (answers[q.questionId] !== q.correctAnswer) prev.missed += 1;
      weakMap.set(q.topic, prev);
    });

    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Practice Drill Complete
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
              {correctCount}/{totalQ} Correct · {pct}%
            </h2>
            {syncNotice && <p className="mt-1 text-xs text-emerald-700">{syncNotice}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {incorrectCount > 0 && (
              <button
                type="button"
                onClick={handleRetryIncorrect}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retry {incorrectCount} Incorrect</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setSessionState("configure")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <span>New Practice Filter</span>
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
            Topic Breakdown
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {Array.from(weakMap.entries()).map(([tName, stats]) => {
              const tAcc = Math.round(((stats.total - stats.missed) / stats.total) * 100);
              return (
                <div
                  key={tName}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{tName}</p>
                    <p className="text-xs text-slate-500 font-mono">
                      {stats.total - stats.missed}/{stats.total} accurate
                    </p>
                  </div>
                  <span
                    className={`text-sm font-semibold font-mono tabular-nums ${
                      tAcc >= 70 ? "text-emerald-700" : tAcc >= 50 ? "text-amber-700" : "text-red-600"
                    }`}
                  >
                    {tAcc}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const isCorrect = selectedOption === currentQuestion.correctAnswer;
  const answeredTotal = Object.keys(answers).length;

  return (
    <div className="space-y-5">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="font-semibold text-slate-900 font-mono tabular-nums">
            Question {currentIdx + 1} / {questions.length}
          </span>
          <span>·</span>
          <span>{currentQuestion.topic}</span>
          <span>·</span>
          <span className="capitalize">{currentQuestion.difficulty}</span>
          <span>·</span>
          <span className="font-mono text-slate-500">{currentQuestion.syllabusReference}</span>
          <span>·</span>
          <span className="text-slate-600">
            {currentQuestion.examYear ? `Year ${currentQuestion.examYear}` : "Original"} · {currentQuestion.sourceReference}
          </span>
          {sourceLabel === "offline_pack" && (
            <>
              <span>·</span>
              <span className="font-medium text-amber-700">Offline Pack</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setReportingQuestion(currentQuestion)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            <span>Report Issue</span>
          </button>
          <button
            type="button"
            onClick={handleFinishSession}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Target className="h-3.5 w-3.5" />
            <span>Finish Set ({answeredTotal}/{questions.length})</span>
          </button>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <p className="text-base leading-relaxed text-slate-900 font-medium">
          {currentQuestion.question}
        </p>

        {currentQuestion.mathExpression && (
          <MathExpressionText expression={currentQuestion.mathExpression} />
        )}

        <div className="space-y-2.5">
          {(["A", "B", "C", "D"] as JambOptionKey[]).map((key) => {
            const isPicked = selectedOption === key;
            const isRightOption = currentQuestion.correctAnswer === key;

            let btnStyle = "border-slate-200 bg-white hover:border-sky-300 hover:bg-slate-50 text-slate-800";
            if (selectedOption) {
              if (isRightOption) {
                btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950";
              } else if (isPicked && !isRightOption) {
                btnStyle = "border-red-500 bg-red-50 text-red-950";
              } else {
                btnStyle = "border-slate-200 bg-slate-50 text-slate-500";
              }
            }

            return (
              <button
                key={key}
                type="button"
                disabled={Boolean(selectedOption)}
                onClick={() => handlePickOption(key)}
                className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${btnStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-slate-500">{key}.</span>
                  <span>{currentQuestion.options[key]}</span>
                </div>
                {selectedOption && isRightOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                    Correct
                  </span>
                )}
                {selectedOption && isPicked && !isRightOption && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 shrink-0">
                    <XCircle className="h-4 w-4" />
                    Your choice
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Structured Feedback */}
        {selectedOption && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600" />
              )}
              <span className={`text-sm font-semibold ${isCorrect ? "text-emerald-800" : "text-red-800"}`}>
                {isCorrect
                  ? "Correct Answer Confirmed"
                  : `Incorrect — Option ${currentQuestion.correctAnswer} is correct`}
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
              <p>
                <strong className="text-slate-900">Step-by-step explanation:</strong>{" "}
                {currentQuestion.explanation}
              </p>
              <p>
                <strong className="text-slate-900">Underlying concept:</strong>{" "}
                {currentQuestion.underlyingConcept}
              </p>
              {!isCorrect && (
                <p className="text-red-800">
                  <strong className="text-red-900">Why Option {selectedOption} fails:</strong>{" "}
                  {currentQuestion.distractorReasons[selectedOption]}
                </p>
              )}
              <p>
                <strong className="text-slate-900">Next practice tip:</strong>{" "}
                {currentQuestion.furtherPracticeTip}
              </p>
            </div>

            {/* Optional Socratic Follow-Up (Mode A Only) */}
            <div className="border-t border-slate-200 pt-3 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={socraticPrompt}
                  onChange={(e) => setSocraticPrompt(e.target.value)}
                  placeholder="Ask Tutor Moos a follow-up question about this concept..."
                  className="flex-1 min-w-[200px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-900 focus:border-sky-600 focus:outline-none"
                />
                <button
                  type="button"
                  disabled={loadingSocratic}
                  onClick={handleAskSocratic}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-800 hover:bg-sky-100 whitespace-nowrap shrink-0"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{loadingSocratic ? "Thinking..." : "Ask Socratic Tutor"}</span>
                </button>
              </div>
              {socraticResponse && (
                <div className="flex items-start gap-2 rounded-lg border border-sky-200 bg-white p-3 text-xs text-slate-800">
                  <HelpCircle className="h-4 w-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>{socraticResponse}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Navigation footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => handleAdvanceQuestion(currentIdx - 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          {currentIdx < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => handleAdvanceQuestion(currentIdx + 1)}
              className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap shrink-0"
            >
              <span>Next Question</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishSession}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Complete Practice Set</span>
            </button>
          )}
        </div>
      </div>

      {reportingQuestion && (
        <JambReportModal
          questionId={reportingQuestion.questionId}
          questionStem={reportingQuestion.question}
          onClose={() => setReportingQuestion(null)}
        />
      )}
    </div>
  );
};
