import React, { useEffect, useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  Play,
  RotateCw,
  XCircle
} from "lucide-react";
import type { WaecSubjectDefinition, WaecSubjectId } from "../../types/waecSs3";
import { waecService, WaecFlashcardsResponse } from "../../services/waecService";
import { MathExpressionText } from "../jamb/MathExpressionText";
import { WaecRichText } from "./WaecRichText";

interface WaecRevisionCentreProps {
  subjects: WaecSubjectDefinition[];
  selectedSubject: WaecSubjectId | "all";
  onLaunchFilteredPractice: (opts: {
    subject: WaecSubjectId;
    topicId?: string;
    bookmarkedOnly?: boolean;
    previouslyIncorrectOnly?: boolean;
  }) => void;
}

export const WaecRevisionCentre: React.FC<WaecRevisionCentreProps> = ({
  subjects,
  selectedSubject,
  onLaunchFilteredPractice
}) => {
  const [subTab, setSubTab] = useState<"flashcards" | "incorrect" | "bookmarks" | "recommended">(
    "flashcards"
  );
  const [data, setData] = useState<WaecFlashcardsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [savingReview, setSavingReview] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await waecService.getFlashcards(selectedSubject);
      setData(res);
      setCardIndex(0);
      setFlipped(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedSubject]);

  const cards = data?.flashcards || [];
  const activeCard = cards[cardIndex] || null;

  const handleGradeCard = async (confidence: "again" | "hard" | "good" | "easy") => {
    if (!activeCard || savingReview) return;
    setSavingReview(true);
    try {
      const schedule = await waecService.reviewFlashcard(activeCard.cardId, confidence);
      setData((prev) =>
        prev
          ? {
              ...prev,
              flashcards: prev.flashcards.map((c) =>
                c.cardId === activeCard.cardId ? { ...c, schedule, isDue: false } : c
              ),
              dueCount: Math.max(0, prev.dueCount - (activeCard.isDue ? 1 : 0))
            }
          : prev
      );
      setFlipped(false);
      setCardIndex((i) => (cards.length > 0 ? (i + 1) % cards.length : 0));
    } finally {
      setSavingReview(false);
    }
  };

  const recommendedTopics = (data?.recommendedRevisionTopicIds || []).map((tid) => {
    for (const s of subjects) {
      const t = s.topics.find((top) => top.topicId === tid);
      if (t) return { subject: s, topic: t };
    }
    return null;
  }).filter((x): x is NonNullable<typeof x> => Boolean(x));

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-10 text-xs font-semibold text-slate-600">
        <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
        <span>Loading spaced-revision flashcards and revision queues…</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab("flashcards")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === "flashcards" ? "bg-indigo-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Spaced Flashcards ({data?.dueCount ?? 0} due)</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("incorrect")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === "incorrect" ? "bg-rose-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <XCircle className="h-3.5 w-3.5" />
            <span>Previously Incorrect ({data?.incorrectQuestions.length ?? 0})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("bookmarks")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === "bookmarks" ? "bg-amber-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Bookmarked ({data?.bookmarkedQuestions.length ?? 0})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("recommended")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer ${
              subTab === "recommended" ? "bg-emerald-600 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Recommended Topics ({recommendedTopics.length})</span>
          </button>
        </div>
      </div>

      {subTab === "flashcards" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-5">
          {activeCard ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-bold text-slate-800">
                  Card {cardIndex + 1} of {cards.length} · {activeCard.topic} ·{" "}
                  <span className="uppercase">{activeCard.category}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-medium">
                  <Clock className="h-3.5 w-3.5" />
                  {activeCard.schedule
                    ? `Next review: ${new Date(activeCard.schedule.nextReviewAt).toLocaleDateString()} (${activeCard.schedule.intervalDays}d)`
                    : "Due now (New card)"}
                </span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="min-h-[190px] rounded-2xl border border-indigo-100 bg-slate-50/70 p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:border-indigo-300 transition space-y-3"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  {flipped ? "Verified Answer & Examiner Note" : "Prompt (Click to Flip)"}
                </span>
                <div className="text-base font-bold text-slate-900 max-w-2xl leading-relaxed">
                  <WaecRichText text={flipped ? activeCard.back : activeCard.front} />
                </div>
                {flipped && activeCard.formulaLatex && (
                  <MathExpressionText expression={activeCard.formulaLatex} />
                )}
                {flipped && activeCard.examinerNote && (
                  <p className="text-xs text-amber-800 font-medium max-w-xl">
                    Examiner tip: {activeCard.examinerNote}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>{flipped ? "Show Prompt" : "Flip Card"}</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={savingReview}
                    onClick={() => handleGradeCard("again")}
                    className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 cursor-pointer"
                  >
                    Again (1d)
                  </button>
                  <button
                    type="button"
                    disabled={savingReview}
                    onClick={() => handleGradeCard("hard")}
                    className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 cursor-pointer"
                  >
                    Hard
                  </button>
                  <button
                    type="button"
                    disabled={savingReview}
                    onClick={() => handleGradeCard("good")}
                    className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100 cursor-pointer"
                  >
                    Good
                  </button>
                  <button
                    type="button"
                    disabled={savingReview}
                    onClick={() => handleGradeCard("easy")}
                    className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    Easy
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-xs text-slate-600">No flashcards available for this filter.</p>
          )}
        </div>
      )}

      {subTab === "incorrect" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900">Previously Incorrect Questions</h4>
            {(data?.incorrectQuestions.length ?? 0) > 0 && (
              <button
                type="button"
                onClick={() =>
                  onLaunchFilteredPractice({
                    subject: data!.incorrectQuestions[0].subject,
                    previouslyIncorrectOnly: true
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Re-Practice Missed Queue</span>
              </button>
            )}
          </div>
          {(data?.incorrectQuestions.length ?? 0) === 0 ? (
            <p className="text-xs text-slate-500">
              No unresolved incorrect questions right now. Missed items from practice or timed exams appear here automatically.
            </p>
          ) : (
            data!.incorrectQuestions.map((q) => (
              <div key={q.questionId} className="rounded-xl border border-slate-200 p-3.5 space-y-1 text-xs">
                <p className="font-bold text-slate-800">{q.topic} · {q.underlyingConcept}</p>
                <p className="text-slate-700">
                  <WaecRichText text={q.stem} />
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === "bookmarks" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-sm font-bold text-slate-900">Bookmarked Revision Questions</h4>
            {(data?.bookmarkedQuestions.length ?? 0) > 0 && (
              <button
                type="button"
                onClick={() =>
                  onLaunchFilteredPractice({
                    subject: data!.bookmarkedQuestions[0].subject,
                    bookmarkedOnly: true
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>Practice Bookmarked Set</span>
              </button>
            )}
          </div>
          {(data?.bookmarkedQuestions.length ?? 0) === 0 ? (
            <p className="text-xs text-slate-500">
              Bookmark challenging questions during Practice to build a custom high-yield revision deck.
            </p>
          ) : (
            data!.bookmarkedQuestions.map((q) => (
              <div key={q.questionId} className="rounded-xl border border-slate-200 p-3.5 space-y-1 text-xs">
                <p className="font-bold text-slate-800">{q.topic} · {q.difficulty}</p>
                <p className="text-slate-700">
                  <WaecRichText text={q.stem} />
                </p>
              </div>
            ))
          )}
        </div>
      )}

      {subTab === "recommended" && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <h4 className="text-sm font-bold text-slate-900">Recommended Revision Topics</h4>
          {recommendedTopics.length === 0 ? (
            <p className="text-xs text-slate-500">
              Complete practice drills or timed exams to populate prioritised revision recommendations.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {recommendedTopics.map(({ subject: s, topic: t }) => (
                <div
                  key={t.topicId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {s.name} · {t.title}
                    </p>
                    <p className="text-[11px] text-slate-600">
                      {t.frequentlyMisunderstoodConcepts[0] || t.overview}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onLaunchFilteredPractice({
                        subject: s.id,
                        topicId: t.topicId
                      })
                    }
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white shrink-0 cursor-pointer"
                  >
                    Revise
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
