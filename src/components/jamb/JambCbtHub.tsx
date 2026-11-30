import React, { useEffect, useState } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  HardDrive,
  ShieldCheck,
  Wifi,
  WifiOff
} from "lucide-react";
import {
  JambExamResult,
  JambLearnerProgress,
  JambSubjectId
} from "../../types/jambCbt";
import { jambService } from "../../services/jambService";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { JAMB_SUBJECTS, MOOS_SAMPLING_POLICY_DISCLOSURE } from "../../data/jamb/syllabusMap";
import { JambPracticeMode } from "./JambPracticeMode";
import { JambExamMode } from "./JambExamMode";
import { JambOfflinePackManager } from "./JambOfflinePackManager";
import { JambAnalyticsPanel } from "./JambAnalyticsPanel";

type JambHubTab = "overview" | "practice" | "examination" | "offline" | "analytics";

export const JambCbtHub: React.FC = () => {
  const isOnline = useOnlineStatus();
  const [activeTab, setActiveTab] = useState<JambHubTab>("overview");
  const [progress, setProgress] = useState<JambLearnerProgress | null>(null);
  const [pendingSyncCount, setPendingSyncCount] = useState<number>(0);
  const [practiceFilter, setPracticeFilter] = useState<{
    subject: JambSubjectId;
    topic: string;
    weakOnly: boolean;
  }>({
    subject: "use_of_english",
    topic: "ALL",
    weakOnly: false
  });
  const [viewedResult, setViewedResult] = useState<JambExamResult | null>(null);

  const refreshHubMetrics = async () => {
    const [prog, pending] = await Promise.all([
      jambService.getLearnerAnalytics(),
      jambService.getPendingSyncCount()
    ]);
    setProgress(prog);
    setPendingSyncCount(pending);
  };

  useEffect(() => {
    refreshHubMetrics();
    // Auto-resume active UTME session cleanly if learner refreshed mid-exam
    jambService.recoverActiveExam().then((rec) => {
      if (rec.snapshot) {
        setActiveTab("examination");
      }
    });
  }, []);

  const handleLaunchWeakTopicPractice = (subject: JambSubjectId, topic: string) => {
    setPracticeFilter({ subject, topic, weakOnly: true });
    setActiveTab("practice");
  };

  const handleInspectExamResult = async (resultId: string) => {
    const res = await jambService.fetchExamResult(resultId);
    if (res) {
      setViewedResult(res);
      setActiveTab("examination");
    }
  };

  const tabs: Array<{ id: JambHubTab; label: string; icon: React.ReactNode }> = [
    { id: "overview", label: "UTME Overview", icon: <Award className="h-4 w-4" /> },
    { id: "practice", label: "Practice Mode", icon: <BookOpen className="h-4 w-4" /> },
    { id: "examination", label: "Examination Mode (180 Qs)", icon: <ShieldCheck className="h-4 w-4" /> },
    { id: "offline", label: "Offline Packs", icon: <HardDrive className="h-4 w-4" /> },
    { id: "analytics", label: "Analytics & History", icon: <BarChart3 className="h-4 w-4" /> }
  ];

  return (
    <div id="jamb-cbt-hub" className="space-y-6 max-w-6xl mx-auto">
      {/* Compact Readiness Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">
              MOOS Academy · JAMB UTME CBT Examination Engine
            </p>
            <h1 className="text-2xl font-semibold text-slate-900">
              Unified Tertiary Matriculation Exam (UTME) Preparation Studio
            </h1>
            <p className="text-xs text-slate-600 max-w-3xl">
              Separate guided Practice Mode (Mode A) from distraction-free 180-question, 400-mark, 120-minute Examination Mode (Mode B) across Use of English, STEM, and Commercial subjects.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium shrink-0">
            {isOnline ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <Wifi className="h-3.5 w-3.5" />
                Online · Server Ready
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-amber-700">
                <WifiOff className="h-3.5 w-3.5" />
                Offline Mode
              </span>
            )}
            {pendingSyncCount > 0 && (
              <span className="font-mono text-amber-700">· {pendingSyncCount} pending sync</span>
            )}
          </div>
        </div>

        {/* Readiness Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Latest MOOS Simulated Score
            </p>
            <p className="mt-0.5 text-xl font-semibold text-slate-900 font-mono tabular-nums">
              {progress?.latestSimulatedScore !== null && progress?.latestSimulatedScore !== undefined
                ? `${progress.latestSimulatedScore} / 400`
                : "Not attempted"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Personal Best / Avg
            </p>
            <p className="mt-0.5 text-xl font-semibold text-slate-900 font-mono tabular-nums">
              {progress?.bestSimulatedScore !== null && progress?.bestSimulatedScore !== undefined
                ? `${progress.bestSimulatedScore} / ${progress.averageSimulatedScore ?? "—"}`
                : "—"}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Strongest / Weakest Subject
            </p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900 truncate">
              {progress?.strongestSubject || "Pending"} ·{" "}
              <span className="text-amber-700">{progress?.weakestSubject || "—"}</span>
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wide">
              Cumulative Accuracy
            </p>
            <p className="mt-0.5 text-xl font-semibold text-slate-900 font-mono tabular-nums">
              {progress ? `${progress.overallAccuracyPct}%` : "0%"}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto border-t border-slate-100 pt-4">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`jamb-tab-${tab.id}`}
                type="button"
                onClick={() => {
                  if (tab.id !== "examination") setViewedResult(null);
                  setActiveTab(tab.id);
                }}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition ${
                  active
                    ? "border-sky-600 bg-sky-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Views */}
      {activeTab === "overview" && (
        <div className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sky-700">
                  <BookOpen className="h-5 w-5" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Mode A · Practice &amp; Guided Remediation
                  </h2>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Filter by subject, syllabus topic, subtopic, or difficulty. Receive immediate grading, step-by-step explanations, distractor reasons, syllabus references, optional Socratic AI guidance, and Retry Incorrect drills.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("practice")}
                className="self-start rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 whitespace-nowrap"
              >
                Open Practice Mode
              </button>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-emerald-700">
                  <ShieldCheck className="h-5 w-5" />
                  <h2 className="text-base font-semibold text-slate-900">
                    Mode B · 180-Question UTME Examination
                  </h2>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  True 4-subject UTME structure: compulsory Use of English (60 questions) + 3 electives (40 questions each) under a strict 120-minute continuous server deadline clock with navigator palette and 400-mark scorecard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setViewedResult(null);
                  setActiveTab("examination");
                }}
                className="self-start rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
              >
                Configure UTME Mock Exam
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">
              Original Approved UTME Subject Banks ({JAMB_SUBJECTS.length} Subjects)
            </h3>
            <p className="text-xs text-slate-600">{MOOS_SAMPLING_POLICY_DISCLOSURE}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
              {JAMB_SUBJECTS.map((subj) => (
                <div
                  key={subj.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">{subj.name}</span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {subj.standardExamQuestions} Qs / {subj.maxMarks} Marks
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600">
                    {subj.track} · {subj.isCompulsory ? "Compulsory" : "Elective"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "practice" && (
        <JambPracticeMode
          initialSubject={practiceFilter.subject}
          initialTopic={practiceFilter.topic}
          initialWeakOnly={practiceFilter.weakOnly}
          onPracticeCompleted={refreshHubMetrics}
        />
      )}

      {activeTab === "examination" && (
        <JambExamMode
          initialViewedResult={viewedResult}
          onExamSubmitted={() => refreshHubMetrics()}
          onPracticeWeakTopic={handleLaunchWeakTopicPractice}
        />
      )}

      {activeTab === "offline" && (
        <JambOfflinePackManager onPacksChanged={refreshHubMetrics} />
      )}

      {activeTab === "analytics" && (
        <JambAnalyticsPanel
          progress={progress}
          onLaunchWeakTopicPractice={handleLaunchWeakTopicPractice}
          onInspectExamResult={handleInspectExamResult}
        />
      )}
    </div>
  );
};
