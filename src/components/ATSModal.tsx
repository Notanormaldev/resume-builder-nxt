"use client";

import React, { useState } from "react";
import { SparklesIcon, Spinner, CheckIcon } from "./Icons";
import { IResume } from "@/types/resume.type";

interface ATSModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeData: Partial<IResume>;
    onAddSkill: (skill: string) => void;
}

 export default function ATSModal({
  isOpen,
    onClose,
   resumeData,
  onAddSkill,
}: ATSModalProps) {
  const [loading, setLoading] = useState(false);
  const [atsResult, setAtsResult] = useState<any>(null);
  const [addedKeywords, setAddedKeywords] = useState<{ [key: string]: boolean }>({});
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const compileResumeText = () => {
    const lines: string[] = [];
    if (resumeData.title) lines.push(`Title: ${resumeData.title}`);
    if (resumeData.PersonalInfo) {
      const p = resumeData.PersonalInfo;
      lines.push(`Name: ${p.fullname || ""}`);
      lines.push(`Contact: ${p.email || ""} ${p.mobile || ""} ${p.location || ""}`);
      lines.push(`Links: ${p.portfolio || ""} ${p.linkdin || ""} ${p.github || ""}`);
    }
    if (resumeData.summary) {
      lines.push(`\nSummary:\n${resumeData.summary}`);
    }
    if (resumeData.skills && resumeData.skills.length > 0) {
      lines.push(`\nSkills:\n${resumeData.skills.join(", ")}`);
    }
    if (resumeData.WorkExp && resumeData.WorkExp.length > 0) {
      lines.push("\nWork Experience:");
      resumeData.WorkExp.forEach((w) => {
        lines.push(`${w.position} at ${w.company} (${w.startdate} - ${w.enddate})`);
        if (w.description) lines.push(w.description);
      });
    }
    if (resumeData.Projects && resumeData.Projects.length > 0) {
      lines.push("\nProjects:");
      resumeData.Projects.forEach((pr) => {
        lines.push(`${pr.title} [${pr.techStack?.join(", ")}]`);
        if (pr.description) lines.push(pr.description);
      });
    }
    if (resumeData.Education && resumeData.Education.length > 0) {
      lines.push("\nEducation:");
      resumeData.Education.forEach((e) => {
        lines.push(`${e.degree} - ${e.institute} (${e.startdate} - ${e.enddate})`);
      });
    }
    return lines.join("\n");
  };

  const handleRunAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const text = compileResumeText();
      if (!text || text.length < 50) {
        setError("Please fill out more sections of your resume before running ATS analysis.");
        setLoading(false);
        return;
      }

      const res = await fetch("/api/ai/ats-score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumetext: text }),
      });
      const data = await res.json();
      if (data.success && data.data?.atsdata) {
        setAtsResult(data.data.atsdata);
      } else {
        setError(data.message || "Failed to analyze resume");
      }
    } catch {
      setError("Network error while connecting to ATS engine");
    } finally {
      setLoading(false);
    }
  };

  const breakdown = atsResult?.breakdown || {
    keywords: 0,
    sections: 0,
    content: 0,
    formatting: 0,
  };
  const totalScore = Math.min(
    100,
    (breakdown.keywords || 0) +
      (breakdown.sections || 0) +
      (breakdown.content || 0) +
      (breakdown.formatting || 0)
  );

  const getScoreBadgeColor = (score: number) => {
    if (score >= 80) return "text-emerald-700 bg-emerald-50 border-emerald-300";
    if (score >= 60) return "text-amber-700 bg-amber-50 border-amber-300";
    return "text-rose-700 bg-rose-50 border-rose-300";
  };

  const handleAddKeyword = (kw: string) => {
    onAddSkill(kw);
    setAddedKeywords({ ...addedKeywords, [kw]: true });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-zinc-200 overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-zinc-900 text-white rounded-lg">
              <SparklesIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-zinc-950">
                ATS Compatibility & Keyword Audit
              </h2>
              <p className="text-[11px] text-zinc-500">
                Parser compliance, keyword frequency, and readability scoring
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-800 text-base p-1 rounded-md"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-5">
          {!atsResult && !loading && (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 mx-auto bg-zinc-100 text-zinc-800 rounded-xl flex items-center justify-center text-xl font-bold border border-zinc-200">
                📊
              </div>
              <h3 className="text-sm font-bold text-zinc-900">
                Evaluate your resume against recruiter ATS filters
              </h3>
              <p className="text-xs text-zinc-500 max-w-md mx-auto">
                Evaluates keyword density, formatting structure, quantifiable metrics, and section completeness.
              </p>
              {error && <p className="text-xs text-rose-600">{error}</p>}
              <button
                onClick={handleRunAnalysis}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-xs font-medium shadow-2xs transition"
              >
                <SparklesIcon className="w-3.5 h-3.5" />
                <span>Run Full ATS Audit</span>
              </button>
            </div>
          )}

          {loading && (
            <div className="text-center py-12 space-y-2.5">
              <Spinner className="w-6 h-6 text-zinc-900 mx-auto" />
              <p className="text-xs font-medium text-zinc-800">
                Running automated candidate screening audit...
              </p>
              <p className="text-[11px] text-zinc-400">
                Benchmarking against industry ATS parsing standards
              </p>
            </div>
          )}

          {atsResult && !loading && (
            <div className="space-y-5">
              {/* Score Card */}
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200/90 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 mb-0.5">
                    Compatibility Index
                  </div>
                  <div className="text-xl font-bold text-zinc-950">
                    {totalScore >= 80
                      ? "High Interview Probability"
                      : totalScore >= 60
                      ? "Moderate Match — Action Needed"
                      : "Low Match — Revisions Required"}
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Calculated out of 100 based on keyword match & structure
                  </p>
                </div>

                <div
                  className={`w-18 h-18 rounded-xl border flex flex-col items-center justify-center font-bold ${getScoreBadgeColor(
                    totalScore
                  )}`}
                >
                  <span className="text-2xl leading-none">{totalScore}</span>
                  <span className="text-[10px] font-medium opacity-70">/ 100</span>
                </div>
              </div>

              {/* Breakdown Bars */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-700">
                  Scoring Criteria
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-200/80">
                    <div className="flex justify-between mb-1">
                      <span className="text-zinc-700 font-medium">Keywords Match</span>
                      <span className="font-semibold text-zinc-900">{breakdown.keywords || 0} / 30</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-900 rounded-full"
                        style={{ width: `${((breakdown.keywords || 0) / 30) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-200/80">
                    <div className="flex justify-between mb-1">
                      <span className="text-zinc-700 font-medium">Section Completeness</span>
                      <span className="font-semibold text-zinc-900">{breakdown.sections || 0} / 25</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-900 rounded-full"
                        style={{ width: `${((breakdown.sections || 0) / 25) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-200/80">
                    <div className="flex justify-between mb-1">
                      <span className="text-zinc-700 font-medium">Content Impact & Verbs</span>
                      <span className="font-semibold text-zinc-900">{breakdown.content || 0} / 25</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-900 rounded-full"
                        style={{ width: `${((breakdown.content || 0) / 25) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="p-2.5 bg-zinc-50 rounded-lg border border-zinc-200/80">
                    <div className="flex justify-between mb-1">
                      <span className="text-zinc-700 font-medium">Formatting & Readability</span>
                      <span className="font-semibold text-zinc-900">{breakdown.formatting || 0} / 20</span>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-zinc-900 rounded-full"
                        style={{ width: `${((breakdown.formatting || 0) / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Missing Sections */}
              {atsResult.missingSections && atsResult.missingSections.length > 0 && (
                <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-lg">
                  <h4 className="text-xs font-bold text-rose-900 mb-1">
                    Missing Recommended Sections
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {atsResult.missingSections.map((sec: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-white text-rose-700 border border-rose-200 rounded text-xs"
                      >
                        {sec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Strengths & Improvements */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="p-3.5 bg-zinc-50 rounded-lg border border-zinc-200/80 space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-800">
                    Profile Strengths
                  </h4>
                  <ul className="text-xs text-zinc-700 space-y-1.5">
                    {atsResult.strengths?.map((str: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 bg-zinc-50 rounded-lg border border-zinc-200/80 space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-800">
                    Targeted Improvements
                  </h4>
                  <ul className="text-xs text-zinc-700 space-y-1.5">
                    {atsResult.improvements?.map((imp: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-zinc-500 font-bold shrink-0 mt-0.5">•</span>
                        <span>{imp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Suggested Keywords */}
              {atsResult.suggestedKeywords && atsResult.suggestedKeywords.length > 0 && (
                <div className="p-3.5 bg-zinc-50 rounded-lg border border-zinc-200/80 space-y-2">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-zinc-800">
                    Recommended Keywords to Append
                  </h4>
                  <p className="text-xs text-zinc-500">
                    Click any keyword below to directly append it to your resume skills list.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {atsResult.suggestedKeywords.map((kw: string, idx: number) => (
                      <button
                        key={idx}
                        onClick={() => handleAddKeyword(kw)}
                        disabled={addedKeywords[kw]}
                        className={`text-xs px-2.5 py-1 rounded-md border font-medium flex items-center gap-1 transition ${
                          addedKeywords[kw]
                            ? "bg-zinc-200/70 text-zinc-500 border-zinc-300"
                            : "bg-white text-zinc-800 border-zinc-300 hover:bg-zinc-100"
                        }`}
                      >
                        <span>{addedKeywords[kw] ? "✓" : "+"}</span>
                        <span>{kw}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-zinc-200 bg-zinc-50/70 flex justify-between items-center">
          {atsResult ? (
            <button
              onClick={handleRunAnalysis}
              disabled={loading}
              className="text-xs text-zinc-700 hover:text-zinc-950 font-medium flex items-center gap-1"
            >
              <SparklesIcon className="w-3.5 h-3.5" />
              <span>Re-run Audit</span>
            </button>
          ) : (
            <div />
          )}
          <button
            onClick={onClose}
            className="px-3.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-200 bg-zinc-100 rounded-lg transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
