import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, X } from "lucide-react";
import { JambReportIssueType } from "../../types/jambCbt";
import { jambService } from "../../services/jambService";

interface JambReportModalProps {
  questionId: string;
  questionStem: string;
  onClose: () => void;
}

const ISSUE_OPTIONS: Array<{ value: JambReportIssueType; label: string }> = [
  { value: "incorrect_answer", label: "Incorrect answer key" },
  { value: "ambiguous", label: "Ambiguous wording or multiple valid options" },
  { value: "typo", label: "Spelling, symbol, or formula typo" },
  { value: "missing_explanation", label: "Unclear or incomplete explanation" },
  { value: "wrong_syllabus_tag", label: "Mismatched syllabus topic tag" }
];

export const JambReportModal: React.FC<JambReportModalProps> = ({
  questionId,
  questionStem,
  onClose
}) => {
  const [issueType, setIssueType] = useState<JambReportIssueType>("incorrect_answer");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim().length < 5) {
      setErrorMsg("Please describe the issue in at least 5 characters.");
      return;
    }
    setSubmitting(true);
    setErrorMsg(null);
    const res = await jambService.submitQuestionReport({
      questionId,
      issueType,
      description: description.trim()
    });
    setSubmitting(false);
    if (res.ok) {
      setResultMsg(
        res.queuedOffline
          ? "Report saved offline and queued to sync automatically when you reconnect."
          : "Thank you. Your report has been routed to the Teacher Studio review queue."
      );
    } else {
      setErrorMsg(res.error || "Unable to submit report.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0" />
            <div>
              <h3 className="text-base font-semibold text-slate-900">Report Question Issue</h3>
              <p className="text-xs text-slate-500 font-mono">{questionId}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close report dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 line-clamp-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
          {questionStem}
        </p>

        {resultMsg ? (
          <div className="mt-4 space-y-4">
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
              <span>{resultMsg}</span>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
              >
                Return
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Issue Category
              </label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value as JambReportIssueType)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              >
                {ISSUE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Details for Subject Reviewer
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what needs correction (e.g., unit conversion, typo, or option mismatch)..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-sky-600 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {submitting ? "Sending..." : "Submit Report"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
