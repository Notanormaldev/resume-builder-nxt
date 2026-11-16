"use client";

import React from "react";
import { IEducation } from "@/types/resume.type";
import { PlusIcon, TrashIcon } from "../Icons";

interface EducationStepProps {
  education: IEducation[];
  onChange: (items: IEducation[]) => void;
}

export default function EducationStep({ education = [], onChange }: EducationStepProps) {
  const addEducation = () => {
    const newItem: IEducation = {
      institute: "",
      degree: "",
      startdate: "",
      enddate: "",
    };
    onChange([...education, newItem]);
  };

  const removeEducation = (index: number) => {
    onChange(education.filter((_, idx) => idx !== index));
  };

  const updateItem = (index: number, field: keyof IEducation, val: string) => {
    const updated = [...education];
    updated[index] = { ...updated[index], [field]: val };
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 md:p-6 rounded-xl border border-zinc-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-950 tracking-tight flex items-center gap-2">
              <span>Education</span>
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Degrees, university background, or notable academic credentials.
            </p>
          </div>

          <button
            type="button"
            onClick={addEducation}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white shadow-2xs transition"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>Add School</span>
          </button>
        </div>

        {education.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-zinc-200 rounded-lg bg-zinc-50/50">
            <p className="text-xs text-zinc-500 mb-2.5">No education history added yet.</p>
            <button
              onClick={addEducation}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Add Degree</span>
            </button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {education.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border border-zinc-200 bg-zinc-50/40 hover:bg-white transition-all space-y-3"
              >
                <div className="flex items-center justify-between border-b border-zinc-100 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-800">
                    Institution #{index + 1}: {item.institute || "Untitled"}
                  </span>
                  <button
                    onClick={() => removeEducation(index)}
                    className="text-xs text-zinc-400 hover:text-rose-600 flex items-center gap-1 hover:bg-zinc-100 px-2 py-0.5 rounded transition"
                  >
                    <TrashIcon className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Degree / Major <span className="text-zinc-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.degree || ""}
                      onChange={(e) => updateItem(index, "degree", e.target.value)}
                      placeholder="e.g. B.S. in Computer Science"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      School / University <span className="text-zinc-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={item.institute || ""}
                      onChange={(e) => updateItem(index, "institute", e.target.value)}
                      placeholder="e.g. UC Berkeley, Stanford"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">Start Year</label>
                    <input
                      type="text"
                      value={item.startdate || ""}
                      onChange={(e) => updateItem(index, "startdate", e.target.value)}
                      placeholder="e.g. 2016"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">Graduation Year</label>
                    <input
                      type="text"
                      value={item.enddate || ""}
                      onChange={(e) => updateItem(index, "enddate", e.target.value)}
                      placeholder="e.g. 2020"
                      className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
