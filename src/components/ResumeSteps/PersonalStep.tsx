"use client";

import React from "react";
import { IPersonalInfo } from "@/types/resume.type";

interface PersonalStepProps {
  data: IPersonalInfo;
  onChange: (updated: IPersonalInfo) => void;
  title: string;
  onTitleChange: (title: string) => void;
}

export default function PersonalStep({
  data,
  onChange,
  title,
  onTitleChange,
}: PersonalStepProps) {
  const handleChange = (field: keyof IPersonalInfo, val: string) => {
    onChange({
      ...data,
      [field]: val,
    });
  };

  return (
    <div className="space-y-4">
      <div className="bg-white p-5 md:p-6 rounded-xl border border-zinc-200/90 shadow-2xs">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3 mb-4">
          <div>
            <h2 className="text-base font-bold text-zinc-950 tracking-tight">
              Personal Information
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Enter your core contact and professional profile details.
            </p>
          </div>
          <span className="text-[11px] font-medium text-zinc-500 bg-zinc-100 px-2 py-0.5 rounded border border-zinc-200/60">
            Step 1 of 7
          </span>
        </div>

        {/* Resume Title */}
        <div className="mb-4 pb-4 border-b border-zinc-100">
          <label className="block text-xs font-medium text-zinc-700 mb-1">
            Target Job Title / Resume Label
          </label>
          <input
            type="text"
            value={title || ""}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="e.g. Senior Frontend Engineer"
            className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-zinc-50/50 hover:bg-white focus:bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Full Name <span className="text-zinc-400">*</span>
            </label>
            <input
              type="text"
              value={data?.fullname || ""}
              onChange={(e) => handleChange("fullname", e.target.value)}
              placeholder="e.g. Alex Morgan"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Email Address <span className="text-zinc-400">*</span>
            </label>
            <input
              type="email"
              value={data?.email || ""}
              onChange={(e) => handleChange("email", e.target.value)}
              placeholder="e.g. alex.morgan@example.com"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              value={data?.mobile || ""}
              onChange={(e) => handleChange("mobile", e.target.value)}
              placeholder="e.g. +1 (555) 234-8901"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Location / City
            </label>
            <input
              type="text"
              value={data?.location || ""}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="e.g. San Francisco, CA (or Remote)"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              LinkedIn Profile
            </label>
            <input
              type="text"
              value={data?.linkdin || ""}
              onChange={(e) => handleChange("linkdin", e.target.value)}
              placeholder="e.g. linkedin.com/in/alexmorgan"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              GitHub Profile
            </label>
            <input
              type="text"
              value={String(data?.github || "")}
              onChange={(e) => handleChange("github", e.target.value)}
              placeholder="e.g. github.com/alexmorgan"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Portfolio / Website
            </label>
            <input
              type="text"
              value={data?.portfolio || ""}
              onChange={(e) => handleChange("portfolio", e.target.value)}
              placeholder="e.g. alexmorgan.tech"
              className="w-full text-xs px-3 py-2 rounded-lg border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950 focus:border-zinc-950 transition"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
