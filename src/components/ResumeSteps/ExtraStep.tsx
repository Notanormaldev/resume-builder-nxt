"use client";

import React, { useState } from "react";
import { PlusIcon, TrashIcon } from "../Icons";

interface ExtraStepProps {
  certifications: string[];
  onCertsChange: (items: string[]) => void;
  achievements: string[];
  onAchievementsChange: (items: string[]) => void;
}

export default function ExtraStep({
  certifications = [],
  onCertsChange,
  achievements = [],
  onAchievementsChange,
}: ExtraStepProps) {
  const [newCert, setNewCert] = useState("");
  const [newAch, setNewAch] = useState("");

  const addCert = () => {
    if (newCert.trim()) {
      onCertsChange([...certifications, newCert.trim()]);
      setNewCert("");
    }
  };

  const removeCert = (index: number) => {
    onCertsChange(certifications.filter((_, i) => i !== index));
  };

  const addAch = () => {
    if (newAch.trim()) {
      onAchievementsChange([...achievements, newAch.trim()]);
      setNewAch("");
    }
  };

  const removeAch = (index: number) => {
    onAchievementsChange(achievements.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 md:p-6 rounded-xl border border-zinc-200/90 shadow-2xs space-y-5">
        <div className="border-b border-zinc-100 pb-3">
          <h2 className="text-base font-bold text-zinc-950 tracking-tight flex items-center gap-2">
            <span>Certifications & Honors</span>
          </h2>
          <p className="text-xs text-zinc-500 mt-0.5">
            Verified industry certifications, open-source recognition, and competitive honors.
          </p>
        </div>

        {/* Certifications Section */}
        <div className="space-y-2.5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
            Professional Certifications
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={newCert}
              onChange={(e) => setNewCert(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCert();
                }
              }}
              placeholder="e.g. AWS Certified Solutions Architect – Associate"
              className="flex-1 text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
            <button
              type="button"
              onClick={addCert}
              className="flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>

          <div className="space-y-1.5">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 bg-zinc-50 border border-zinc-200/70 rounded-md text-xs"
              >
                <span className="text-zinc-800 font-medium">{cert}</span>
                <button
                  onClick={() => removeCert(idx)}
                  className="text-zinc-400 hover:text-rose-600"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Section */}
        <div className="space-y-2.5 pt-4 border-t border-zinc-100">
          <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700">
            Honors & Achievements
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              value={newAch}
              onChange={(e) => setNewAch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addAch();
                }
              }}
              placeholder="e.g. Winner at Berkeley HackTech 2019 (250+ teams)"
              className="flex-1 text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
            <button
              type="button"
              onClick={addAch}
              className="flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>

          <div className="space-y-1.5">
            {achievements.map((ach, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 bg-zinc-50 border border-zinc-200/70 rounded-md text-xs"
              >
                <span className="text-zinc-800 font-medium">{ach}</span>
                <button
                  onClick={() => removeAch(idx)}
                  className="text-zinc-400 hover:text-rose-600"
                >
                  <TrashIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
