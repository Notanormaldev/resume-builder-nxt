"use client";

import React, { useState } from "react";
import { IWorkExp } from "@/types/resume.type";
import { PlusIcon, TrashIcon, SparklesIcon, Spinner } from "../Icons";

interface ExperienceStepProps {
  work: IWorkExp[];
  onChange: (items: IWorkExp[]) => void;
}

export default function ExperienceStep({ work = [], onChange }: ExperienceStepProps) {
  const [activeAiIndex, setActiveAiIndex] = useState<number | null>(null);
  const [yoe, setYoe] = useState("3");
  const [expLevel, setExpLevel] = useState("Mid-level");
  const [techStackInput, setTechStackInput] = useState("React, Node.js, AWS");
  const [loadingAi, setLoadingAi] = useState(false);
  const [polishingIndex, setPolishingIndex] = useState<number | null>(null);

  const addExperience = () => {
    const newItem: IWorkExp = {
      company: "",
      position: "",
      startdate: "",
      enddate: "Present",
      description: "",
    };
    onChange([...work, newItem]);
  };

  const removeExperience = (index: number) => {
    const updated = work.filter((_, idx) => idx !== index);
    onChange(updated);
  };

  const updateItem = (index: number, field: keyof IWorkExp, val: string) => {
    const updated = [...work];
    updated[index] = { ...updated[index], [field]: val };
    onChange(updated);
  };

  const generateExpDescription = async (index: number) => {
    const item = work[index];
    const role = item.position || "Software Engineer";
    setLoadingAi(true);
    try {
      const res = await fetch("/api/ai/gen-exp-des", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobrole: role,
          experiencelevel: expLevel,
          yoe: yoe,
          techstack: techStackInput.split(",").map((s) => s.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (data.success && data.data?.workexpdes) {
        updateItem(index, "description", data.data.workexpdes.trim());
        setActiveAiIndex(null);
      } else {
        alert(data.message || "Failed to generate experience description");
      }
    } catch {
      alert("Error generating experience with AI");
    } finally {
      setLoadingAi(false);
    }
  };

  const polishDescription = async (index: number) => {
    const item = work[index];
    if (!item.description || item.description.length < 15) {
      alert("Please write a draft description first to polish.");
      return;
    }
    setPolishingIndex(index);
    try {
      const res = await fetch("/api/ai/improve-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: item.description }),
      });
      const data = await res.json();
      if (data.success && data.data?.newcontent) {
        updateItem(index, "description", data.data.newcontent.trim());
      } else {
        alert(data.message || "Could not polish content");
      }
    } catch {
      alert("Error polishing description");
    } finally {
      setPolishingIndex(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 md:p-6 rounded-xl border border-zinc-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-950 tracking-tight flex items-center gap-2">
              <span>Work Experience</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Highlight professional roles, key contributions, and measurable metrics.
            </p>
          </div>

          <button
            type="button"
            onClick={addExperience}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white shadow-2xs transition"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Add Position</span>
          </button>
        </div>

        {work.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-zinc-200 rounded-lg bg-zinc-50/50">
            <p className="text-xs text-zinc-500 mb-2.5">No work experience entries yet.</p>
            <button
              onClick={addExperience}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Add First Role</span>
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {work.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border border-zinc-200 bg-zinc-50/40 hover:bg-white transition-all space-y-3"
              >
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-800">
                    Role #{index + 1}: {item.position || "Untitled"}
                  </span>
                  <button
                    onClick={() => removeExperience(index)}
                    className="text-xs text-zinc-400 hover:text-rose-600 flex items-center gap-1 hover:bg-zinc-100 px-2 py-0.5 rounded transition"
                    title="Delete position"
                  >
                    <TrashIcon className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Job Title <span className="text-zinc-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.position || ""}
                      onChange={(e) => updateItem(index, "position", e.target.value)}
                      placeholder="e.g. Senior Software Engineer"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Company / Organization <span className="text-zinc-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.company || ""}
                      onChange={(e) => updateItem(index, "company", e.target.value)}
                      placeholder="e.g. Stripe, Google, Linear"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">Start Date</label>
                    <input
                      type="text"
                      value={item.startdate || ""}
                      onChange={(e) => updateItem(index, "startdate", e.target.value)}
                      placeholder="e.g. Jan 2022"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">End Date</label>
                    <input
                      type="text"
                      value={item.enddate || ""}
                      onChange={(e) => updateItem(index, "enddate", e.target.value)}
                      placeholder="e.g. Present"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-medium text-zinc-700">
                      Impact & Responsibilities
                    </label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveAiIndex(activeAiIndex === index ? null : index)
                        }
                        className="flex items-center gap-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 bg-white border border-zinc-200 px-2 py-0.5 rounded-md hover:bg-zinc-50"
                      >
                        <SparklesIcon className="w-3 h-3 text-zinc-500" />
                        <span>AI Assist</span>
                      </button>

                      {item.description && item.description.length > 20 && (
                        <button
                          type="button"
                          disabled={polishingIndex === index}
                          onClick={() => polishDescription(index)}
                          className="flex items-center gap-1 text-[11px] font-medium text-zinc-700 hover:text-zinc-950 bg-white border border-zinc-200 px-2 py-0.5 rounded-md hover:bg-zinc-50"
                        >
                          {polishingIndex === index ? (
                            <Spinner className="w-3 h-3 text-zinc-600" />
                          ) : (
                            <SparklesIcon className="w-3 h-3 text-zinc-400" />
                          )}
                          <span>Polish</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* AI Quick Generator Drawer */}
                  {activeAiIndex === index && (
                    <div className="mb-2.5 p-3 rounded-md bg-zinc-50 border border-zinc-200 text-xs space-y-2">
                      <div className="font-semibold text-zinc-900 flex justify-between">
                        <span>Generate bullet points with AI</span>
                        <button
                          onClick={() => setActiveAiIndex(null)}
                          className="text-zinc-400 hover:text-zinc-700"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <div>
                          <label className="text-[11px] text-zinc-600 block mb-0.5">Seniority</label>
                          <select
                            value={expLevel}
                            onChange={(e) => setExpLevel(e.target.value)}
                            className="w-full text-xs px-2 py-1 rounded bg-white border border-zinc-200"
                          >
                            <option value="Junior">Junior</option>
                            <option value="Mid-level">Mid-level</option>
                            <option value="Senior">Senior</option>
                            <option value="Lead">Lead</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[11px] text-zinc-600 block mb-0.5">Years Experience</label>
                          <input
                            type="number"
                            value={yoe}
                            onChange={(e) => setYoe(e.target.value)}
                            className="w-full text-xs px-2 py-1 rounded bg-white border border-zinc-200"
                            placeholder="3"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] text-zinc-600 block mb-0.5">Tech Stack</label>
                          <input
                            type="text"
                            value={techStackInput}
                            onChange={(e) => setTechStackInput(e.target.value)}
                            className="w-full text-xs px-2 py-1 rounded bg-white border border-zinc-200"
                            placeholder="React, TypeScript, Go"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => generateExpDescription(index)}
                          disabled={loadingAi}
                          className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 hover:bg-zinc-800 text-white rounded text-xs font-medium"
                        >
                          {loadingAi ? <Spinner className="w-3 h-3" /> : <SparklesIcon className="w-3 h-3" />}
                          <span>Generate Bullets</span>
                        </button>
                      </div>
                    </div>
                  )}

                  <textarea
                    rows={4}
                    value={item.description || ""}
                    onChange={(e) => updateItem(index, "description", e.target.value)}
                    placeholder="• Architected microservices supporting 10M daily active requests...&#10;• Mentored 3 junior developers and introduced automated CI/CD pipelines..."
                    className="w-full text-xs p-2.5 rounded-md border border-zinc-200 bg-white leading-relaxed focus:outline-none focus:ring-1 focus:ring-zinc-950"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
