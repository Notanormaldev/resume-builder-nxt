"use client";

import React, { useState } from "react";
import { PlusIcon, SparklesIcon, Spinner } from "../Icons";

interface SkillsStepProps {
  skills: string[];
  onChange: (items: string[]) => void;
  targetRole?: string;
}

const COMMON_PRESETS = [
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "GraphQL",
  "Docker",
  "AWS",
  "Kubernetes",
  "REST APIs",
  "Tailwind CSS",
  "Microservices",
  "System Design",
  "Git & GitHub",
  "Redis",
];

export default function SkillsStep({
  skills = [],
  onChange,
  targetRole = "Software Engineer",
}: SkillsStepProps) {
  const [inputVal, setInputVal] = useState("");
  const [roleInput, setRoleInput] = useState(targetRole || "Software Developer");
  const [expLevel, setExpLevel] = useState("Mid-level");
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [showAiSuggest, setShowAiSuggest] = useState(false);

  const addSkill = (name: string) => {
    const trimmed = name.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onChange([...skills, trimmed]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(inputVal);
      setInputVal("");
    }
  };

  const removeSkill = (index: number) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  const handleAiSuggestSkills = async () => {
    setIsLoadingAi(true);
    try {
      const res = await fetch("/api/ai/gen-skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobTitle: roleInput,
          experiencelevel: expLevel,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.data?.skills)) {
        const newSet = new Set([...skills, ...data.data.skills]);
        onChange(Array.from(newSet));
        setShowAiSuggest(false);
      } else {
        alert(data.message || "Could not fetch AI skills");
      }
    } catch {
      alert("Error generating skills with AI");
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 md:p-6 rounded-xl border border-zinc-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-950 tracking-tight flex items-center gap-2">
              <span>Skills & Competencies</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Keywords matched by ATS filters against open role requirements.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAiSuggest(!showAiSuggest)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white shadow-2xs transition"
          >
            <SparklesIcon className="w-3.5 h-3.5 text-zinc-300" />
            <span>AI Recommender</span>
          </button>
        </div>

        {/* AI Skills Drawer */}
        {showAiSuggest && (
          <div className="mb-4 p-4 rounded-lg bg-zinc-50 border border-zinc-200 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-900">
              <span className="flex items-center gap-1.5">
                <SparklesIcon className="w-3.5 h-3.5 text-zinc-700" />
                Tailor in-demand keywords for role
              </span>
              <button
                onClick={() => setShowAiSuggest(false)}
                className="text-zinc-400 hover:text-zinc-700"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-zinc-700 font-medium mb-1">Target Job Title</label>
                <input
                  type="text"
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value)}
                  placeholder="e.g. Full Stack Developer"
                  className="w-full px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                />
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-1">Seniority Level</label>
                <select
                  value={expLevel}
                  onChange={(e) => setExpLevel(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                >
                  <option value="Entry-level">Entry-level</option>
                  <option value="Mid-level">Mid-level</option>
                  <option value="Senior">Senior</option>
                  <option value="Staff/Principal">Staff / Principal</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                onClick={handleAiSuggestSkills}
                disabled={isLoadingAi}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-zinc-900 hover:bg-zinc-800 text-white transition disabled:opacity-50"
              >
                {isLoadingAi ? <Spinner className="w-3.5 h-3.5 text-white" /> : <SparklesIcon className="w-3.5 h-3.5" />}
                <span>Fetch & Add Skills</span>
              </button>
            </div>
          </div>
        )}

        {/* Manual Add Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type skill & press Enter or comma (e.g. Next.js, GraphQL)"
            className="flex-1 text-xs px-3 py-2 rounded-lg border border-zinc-200 focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
          />
          <button
            type="button"
            onClick={() => {
              addSkill(inputVal);
              setInputVal("");
            }}
            className="flex items-center gap-1 px-3.5 py-2 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white transition"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>

        {/* Selected Skills Cloud */}
        <div>
          <label className="block text-xs font-semibold text-zinc-700 mb-2">
            Selected Competencies ({skills.length})
          </label>
          {skills.length === 0 ? (
            <div className="text-xs text-zinc-400 italic py-2">
              No skills added yet. Type above or pick from presets below.
            </div>
          ) : (
            <div className="flex flex-wrap gap-1.5 p-3 bg-zinc-50 rounded-lg border border-zinc-200/70 min-h-[50px]">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-zinc-200 text-zinc-800 rounded-md text-xs font-medium shadow-2xs"
                >
                  <span>{skill}</span>
                  <button
                    onClick={() => removeSkill(index)}
                    className="text-zinc-400 hover:text-zinc-900 font-bold ml-0.5"
                    title="Remove skill"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Popular Presets */}
        <div className="mt-4 pt-4 border-t border-zinc-100">
          <span className="block text-[11px] font-semibold text-zinc-500 uppercase tracking-wider mb-2">
            Suggested Presets:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {COMMON_PRESETS.filter((p) => !skills.includes(p)).map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => addSkill(preset)}
                className="text-xs px-2.5 py-1 bg-zinc-100 hover:bg-zinc-200/80 text-zinc-700 rounded-md transition flex items-center gap-1"
              >
                <span className="text-zinc-400">+</span>
                <span>{preset}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
