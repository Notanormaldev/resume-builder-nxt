"use client";

import React, { useState } from "react";
import { SparklesIcon, Spinner } from "../Icons";

interface SummaryStepProps {
  summary: string;
  onChange: (val: string) => void;
  defaultRole?: string;
  skillsList?: string[];
}

export default function SummaryStep({
  summary,
  onChange,
  defaultRole = "",
  skillsList = [],
}: SummaryStepProps) {
  const [showAiModal, setShowAiModal] = useState(false);
  const [jobTitle, setJobTitle] = useState(defaultRole || "Software Engineer");
  const [experienceLevel, setExperienceLevel] = useState("Mid-level (3-5 years)");
  const [customSkills, setCustomSkills] = useState(
    skillsList.slice(0, 6).join(", ") || "TypeScript, React, Node.js"
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [aiError, setAiError] = useState("");

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    setAiError("");
    try {
      const res = await fetch("/api/ai/gen-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle,
          experiencelevel: experienceLevel,
          skills: customSkills,
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.summary) {
        onChange(data.data.summary.trim());
        setShowAiModal(false);
      } else {
        setAiError(data.message || "Failed to generate summary");
      }
    } catch {
      setAiError("Network error while generating summary");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImproveSummary = async () => {
    if (!summary || summary.trim().length < 10) {
      alert("Please enter a few sentences first to improve.");
      return;
    }
    setIsImproving(true);
    try {
      const res = await fetch("/api/ai/improve-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: summary }),
      });
      const data = await res.json();
      if (data.success && data.data?.newcontent) {
        onChange(data.data.newcontent.trim());
      } else {
        alert(data.message || "Failed to polish summary");
      }
    } catch {
      alert("Error polishing summary");
    } finally {
      setIsImproving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 md:p-6 rounded-xl border border-zinc-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-950 tracking-tight flex items-center gap-2">
              <span>Professional Summary</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              A 2–4 sentence high-impact overview of your expertise and accomplishments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAiModal(!showAiModal)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white shadow-2xs transition"
            >
              <SparklesIcon className="w-3.5 h-3.5 text-zinc-300" />
              <span>AI Assist</span>
            </button>

            {summary && summary.length > 20 && (
              <button
                type="button"
                disabled={isImproving}
                onClick={handleImproveSummary}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white border border-zinc-200 hover:bg-zinc-50 text-zinc-700 transition disabled:opacity-50"
              >
                {isImproving ? <Spinner className="w-3.5 h-3.5 text-zinc-600" /> : <SparklesIcon className="w-3.5 h-3.5 text-zinc-500" />}
                <span>{isImproving ? "Polishing..." : "Polish ATS"}</span>
              </button>
            )}
          </div>
        </div>

        {/* AI Helper Accordion */}
        {showAiModal && (
          <div className="mb-4 p-4 rounded-lg bg-zinc-50 border border-zinc-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900 uppercase tracking-wide flex items-center gap-1.5">
                <SparklesIcon className="w-3.5 h-3.5 text-zinc-700" />
                AI Summary Writer
              </span>
              <button
                onClick={() => setShowAiModal(false)}
                className="text-xs text-zinc-400 hover:text-zinc-700"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-medium text-zinc-700 mb-1">Target Job Title</label>
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                />
              </div>

              <div>
                <label className="block font-medium text-zinc-700 mb-1">Experience Level</label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                >
                  <option value="Entry level (0-2 years)">Entry level (0-2 years)</option>
                  <option value="Mid-level (3-5 years)">Mid-level (3-5 years)</option>
                  <option value="Senior (6+ years)">Senior (6+ years)</option>
                  <option value="Staff / Principal">Staff / Principal</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block font-medium text-zinc-700 mb-1">Key Technologies & Domains</label>
                <input
                  type="text"
                  value={customSkills}
                  onChange={(e) => setCustomSkills(e.target.value)}
                  placeholder="e.g. Next.js, TypeScript, PostgreSQL, Distributed Systems"
                  className="w-full px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                />
              </div>
            </div>

            {aiError && <p className="text-xs text-rose-600">{aiError}</p>}

            <div className="flex justify-end pt-1">
              <button
                onClick={handleGenerateSummary}
                disabled={isGenerating}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-900 hover:bg-zinc-800 text-white transition disabled:opacity-50"
              >
                {isGenerating ? <Spinner className="w-3.5 h-3.5 text-white" /> : <SparklesIcon className="w-3.5 h-3.5" />}
                <span>{isGenerating ? "Generating..." : "Generate & Insert"}</span>
              </button>
            </div>
          </div>
        )}

        <div>
          <textarea
            rows={5}
            value={summary || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Staff Software Engineer with 7+ years of experience architecting distributed cloud systems..."
            className="w-full text-xs p-3.5 rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition leading-relaxed bg-zinc-50/40 hover:bg-white focus:bg-white"
          />
          <div className="flex justify-between items-center text-[11px] text-zinc-400 mt-1">
            <span>Recommended length: 50–80 words</span>
            <span>{summary ? summary.trim().split(/\s+/).filter(Boolean).length : 0} words</span>
          </div>
        </div>
      </div>
    </div>
  );
}
