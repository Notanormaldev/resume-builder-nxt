"use client";

import  React, { useState } from "react";
import { IResume } from "@/types/resume.type";
import {  PrinterIcon } from "./Icons";

interface ResumePreviewProps {
  data: Partial<IResume>;
  onPrint?: () => void;
}

export type TemplateType = "modern" | "classic" | "tech";

export default function ResumePreview({ data, onPrint }: ResumePreviewProps) {
    const [template, setTemplate] = useState<TemplateType>("modern");
    const [scale, setScale] = useState<number>(100);

   const {
     PersonalInfo,
     summary,
    WorkExp = [],
    Education = [],
    Projects = [],
    skills = [],
    certifications = [],
    acheivements = [],
  } = data;

  const handlePrint = () => {
    if (onPrint) {
      onPrint();
    } else {
      window.print();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#e8eaed] rounded-xl border border-zinc-200/90 overflow-hidden shadow-2xs">
      {/* Top Preview Controls Bar */}
      <div className="no-print bg-white px-3.5 py-2 border-b border-zinc-200/90 flex flex-wrap items-center justify-between gap-2.5">
        {/* Template Switcher */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider mr-1 hidden sm:inline">
            Style:
          </span>
          <div className="flex bg-zinc-100 p-0.5 rounded-lg border border-zinc-200/80 text-xs">
            <button
              onClick={() => setTemplate("modern")}
              className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                template === "modern"
                  ? "bg-white text-zinc-950 shadow-2xs font-semibold"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Modern
            </button>
            <button
              onClick={() => setTemplate("classic")}
              className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                template === "classic"
                  ? "bg-white text-zinc-950 shadow-2xs font-semibold"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Executive
            </button>
            <button
              onClick={() => setTemplate("tech")}
              className={`px-2.5 py-1 rounded-md transition-all font-medium ${
                template === "tech"
                  ? "bg-white text-zinc-950 shadow-2xs font-semibold"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              Tech
            </button>
          </div>
        </div>

        {/* Zoom & Action Controls */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-zinc-100 border border-zinc-200/80 rounded-lg p-0.5 text-xs text-zinc-700">
            <button
              onClick={() => setScale((s) => Math.max(70, s - 10))}
              className="px-2 py-0.5 hover:bg-zinc-200 rounded font-bold transition"
              title="Zoom out"
            >
              -
            </button>
            <button
              onClick={() => setScale(100)}
              className="px-1.5 py-0.5 text-[11px] font-mono hover:bg-zinc-200 rounded transition"
              title="Reset zoom"
            >
              {scale}%
            </button>
            <button
              onClick={() => setScale((s) => Math.min(130, s + 10))}
              className="px-2 py-0.5 hover:bg-zinc-200 rounded font-bold transition"
              title="Zoom in"
            >
              +
            </button>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-800 bg-white hover:bg-zinc-50 border border-zinc-200/90 rounded-lg shadow-2xs transition"
          >
            <PrinterIcon className="w-3.5 h-3.5 text-zinc-600" />
            <span>Print</span>
          </button>
        </div>
      </div>

      {/* Canvas Workspace Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-5 flex justify-center items-start">
        <div
          style={{
            transform: scale !== 100 ? `scale(${scale / 100})` : undefined,
            transformOrigin: "top center",
          }}
          className="transition-transform duration-150 ease-out w-full max-w-[620px]"
        >
          {/* Authentic A4 Paper Canvas */}
          <div
            id="resume-content-print"
            className="resume-paper bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)] rounded-sm text-zinc-900 border border-zinc-200/80 p-7 sm:p-9 min-h-[920px] transition-all"
          >
            {template === "modern" && (
              <ModernLayout
                info={PersonalInfo}
                summary={summary}
                work={WorkExp}
                edu={Education}
                projects={Projects}
                skills={skills}
                certs={certifications}
                achievements={acheivements}
              />
            )}
            {template === "classic" && (
              <ClassicLayout
                info={PersonalInfo}
                summary={summary}
                work={WorkExp}
                edu={Education}
                projects={Projects}
                skills={skills}
                certs={certifications}
                achievements={acheivements}
              />
            )}
            {template === "tech" && (
              <TechLayout
                info={PersonalInfo}
                summary={summary}
                work={WorkExp}
                edu={Education}
                projects={Projects}
                skills={skills}
                certs={certifications}
                achievements={acheivements}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------- TEMPLATE 1: MODERN ARCHITECTURAL -----------------
function ModernLayout({
  info,
  summary,
  work,
  edu,
  projects,
  skills,
  certs,
  achievements,
}: any) {
  return (
    <div className="space-y-5 text-zinc-800 text-[12.5px] leading-relaxed font-sans">
      {/* Header */}
      <header className="border-b border-zinc-900 pb-3">
        <h1 className="text-2xl font-bold text-zinc-950 tracking-tight">
          {info?.fullname || "Full Name"}
        </h1>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1.5 text-xs text-zinc-600">
          {info?.email && <span>{info.email}</span>}
          {info?.mobile && <span>• {info.mobile}</span>}
          {info?.location && <span>• {info.location}</span>}
          {info?.portfolio && <span>• {info.portfolio}</span>}
          {info?.linkdin && <span>• {info.linkdin}</span>}
          {info?.github && <span>• {info.github}</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-950">
              Summary
            </span>
            <div className="flex-1 h-px bg-zinc-200" />
          </div>
          <p className="text-zinc-700 leading-normal text-justify">{summary}</p>
        </section>
      )}

      {/* Work Experience */}
      {work && work.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-950">
              Experience
            </span>
            <div className="flex-1 h-px bg-zinc-200" />
          </div>
          <div className="space-y-3">
            {work.map((item: any, i: number) => (
              <div key={i}>
                <div className="flex justify-between items-baseline font-semibold text-zinc-950 text-xs">
                  <span>
                    {item.position || "Position"}{" "}
                    <span className="text-zinc-600 font-normal">| {item.company || "Company"}</span>
                  </span>
                  <span className="text-[11px] text-zinc-500 font-normal">
                    {item.startdate} {item.startdate && item.enddate ? "–" : ""} {item.enddate}
                  </span>
                </div>
                {item.description && (
                  <p className="text-zinc-700 mt-1 whitespace-pre-line text-xs leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-950">
              Key Projects
            </span>
            <div className="flex-1 h-px bg-zinc-200" />
          </div>
          <div className="space-y-2.5">
            {projects.map((proj: any, i: number) => (
              <div key={i}>
                <div className="flex justify-between items-baseline text-xs">
                  <div className="font-semibold text-zinc-950">
                    <span>{proj.title || "Project Title"}</span>
                    {proj.liveurl && (
                      <span className="text-zinc-500 font-normal ml-2">[{proj.liveurl}]</span>
                    )}
                  </div>
                  {proj.githuburl && (
                    <span className="text-[11px] text-zinc-400 font-mono">{proj.githuburl}</span>
                  )}
                </div>
                {proj.description && (
                  <p className="text-zinc-700 mt-0.5 text-xs leading-relaxed">{proj.description}</p>
                )}
                {proj.techStack && proj.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {proj.techStack.map((tech: string, tidx: number) => (
                      <span
                        key={tidx}
                        className="bg-zinc-100 text-zinc-700 text-[10px] px-1.5 py-0.5 rounded border border-zinc-200/60 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills && skills.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-950">
              Technical Skills
            </span>
            <div className="flex-1 h-px bg-zinc-200" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((skill: string, i: number) => (
              <span
                key={i}
                className="bg-zinc-100 text-zinc-800 border border-zinc-200/80 px-2 py-0.5 rounded text-xs font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {edu && edu.length > 0 && (
        <section>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-950">
              Education
            </span>
            <div className="flex-1 h-px bg-zinc-200" />
          </div>
          <div className="space-y-1.5">
            {edu.map((item: any, i: number) => (
              <div key={i} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-semibold text-zinc-950">{item.degree}</span>
                  <span className="text-zinc-600 ml-1.5">• {item.institute}</span>
                </div>
                <span className="text-zinc-500 text-[11px]">
                  {item.startdate} {item.startdate && item.enddate ? "–" : ""} {item.enddate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications & Achievements */}
      {((certs && certs.length > 0) || (achievements && achievements.length > 0)) && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 border-t border-zinc-200">
          {certs && certs.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-900 block mb-1">
                Certifications
              </span>
              <ul className="list-disc list-inside text-xs space-y-0.5 text-zinc-700">
                {certs.map((c: string, idx: number) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}
          {achievements && achievements.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-900 block mb-1">
                Achievements
              </span>
              <ul className="list-disc list-inside text-xs space-y-0.5 text-zinc-700">
                {achievements.map((a: string, idx: number) => (
                  <li key={idx}>{a}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

// ----------------- TEMPLATE 2: EXECUTIVE EDITORIAL -----------------
function ClassicLayout({
  info,
  summary,
  work,
  edu,
  projects,
  skills,
  certs,
  achievements,
}: any) {
  return (
    <div className="space-y-4 text-zinc-900 text-[12.5px] font-serif leading-relaxed">
      {/* Centered Editorial Header */}
      <header className="text-center border-b border-zinc-400 pb-3">
        <h1 className="text-2xl font-bold tracking-wide text-zinc-950 uppercase font-serif">
          {info?.fullname || "Full Name"}
        </h1>
        <div className="flex flex-wrap justify-center items-center gap-x-2 mt-1.5 text-xs text-zinc-600 font-sans">
          {info?.location && <span>{info.location}</span>}
          {info?.email && <span>| {info.email}</span>}
          {info?.mobile && <span>| {info.mobile}</span>}
          {info?.portfolio && <span>| {info.portfolio}</span>}
          {info?.linkdin && <span>| {info.linkdin}</span>}
        </div>
      </header>

      {summary && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-200 pb-0.5 mb-1.5 font-sans">
            Executive Summary
          </h2>
          <p className="text-zinc-800 text-justify leading-normal">{summary}</p>
        </section>
      )}

      {work && work.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-200 pb-0.5 mb-2 font-sans">
            Professional Experience
          </h2>
          <div className="space-y-2.5">
            {work.map((item: any, i: number) => (
              <div key={i}>
                <div className="flex justify-between font-bold text-zinc-900 text-xs">
                  <span>
                    {item.company} <span className="font-normal italic">({item.position})</span>
                  </span>
                  <span className="text-[11px] font-sans text-zinc-600">
                    {item.startdate} {item.startdate && item.enddate ? "–" : ""} {item.enddate}
                  </span>
                </div>
                {item.description && <p className="text-zinc-700 mt-0.5 text-xs">{item.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {edu && edu.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-200 pb-0.5 mb-1.5 font-sans">
            Education
          </h2>
          <div className="space-y-1.5">
            {edu.map((item: any, i: number) => (
              <div key={i} className="flex justify-between text-xs">
                <div>
                  <span className="font-bold text-zinc-900">{item.institute}</span>
                  <span className="italic text-zinc-700 ml-2">— {item.degree}</span>
                </div>
                <span className="text-[11px] font-sans text-zinc-600">
                  {item.startdate} {item.startdate && item.enddate ? "–" : ""} {item.enddate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {skills && skills.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-200 pb-0.5 mb-1.5 font-sans">
            Core Competencies
          </h2>
          <p className="text-zinc-800 text-xs font-sans leading-relaxed">
            {skills.join(" • ")}
          </p>
        </section>
      )}

      {projects && projects.length > 0 && (
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-900 border-b border-zinc-200 pb-0.5 mb-1.5 font-sans">
            Notable Projects
          </h2>
          <div className="space-y-2">
            {projects.map((proj: any, i: number) => (
              <div key={i}>
                <div className="font-bold text-zinc-900 text-xs">
                  {proj.title}
                  {proj.liveurl && <span className="text-xs font-normal text-zinc-500 font-sans ml-2">[{proj.liveurl}]</span>}
                </div>
                {proj.description && <p className="text-zinc-700 text-xs mt-0.5">{proj.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// ----------------- TEMPLATE 3: TECH DEVELOPER -----------------
function TechLayout({
  info,
  summary,
  work,
  edu,
  projects,
  skills,
  certs,
  achievements,
}: any) {
  return (
    <div className="space-y-4 text-zinc-900 text-xs font-mono leading-relaxed">
      {/* Clean Developer Header - No horizontal collision! */}
      <header className="border-b border-zinc-950 pb-3">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-950 font-sans">
          {info?.fullname || "Full Name"}
        </h1>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-[11px] text-zinc-600 font-sans">
          {info?.email && <span>{info.email}</span>}
          {info?.mobile && <span>• {info.mobile}</span>}
          {info?.location && <span>• {info.location}</span>}
          {info?.portfolio && <span>• {info.portfolio}</span>}
          {info?.github && <span>• {info.github}</span>}
        </div>
      </header>

      {summary && (
        <section>
          <div className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase mb-1">
            // SUMMARY
          </div>
          <p className="text-zinc-800 font-sans text-xs leading-normal">{summary}</p>
        </section>
      )}

      {skills && skills.length > 0 && (
        <section>
          <div className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase mb-1.5">
            // TECH_STACK
          </div>
          <div className="flex flex-wrap gap-1">
            {skills.map((s: string, idx: number) => (
              <span key={idx} className="bg-zinc-100 text-zinc-900 border border-zinc-300/80 px-1.5 py-0.5 rounded text-[10px]">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {work && work.length > 0 && (
        <section>
          <div className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase mb-2">
            // EXPERIENCE
          </div>
          <div className="space-y-2.5 font-sans">
            {work.map((w: any, idx: number) => (
              <div key={idx}>
                <div className="flex justify-between font-mono text-xs font-bold text-zinc-950">
                  <span>{w.position} @ {w.company}</span>
                  <span className="text-[11px] text-zinc-500 font-normal">{w.startdate} – {w.enddate}</span>
                </div>
                <p className="text-zinc-700 text-xs mt-0.5 leading-relaxed">{w.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {projects && projects.length > 0 && (
        <section>
          <div className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase mb-2">
            // PROJECTS
          </div>
          <div className="space-y-2 font-sans">
            {projects.map((p: any, idx: number) => (
              <div key={idx}>
                <div className="font-mono text-xs font-bold text-zinc-950 flex justify-between">
                  <span>{p.title}</span>
                  {p.liveurl && <span className="text-[10px] text-zinc-500 font-mono">{p.liveurl}</span>}
                </div>
                <p className="text-zinc-700 text-xs mt-0.5 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {edu && edu.length > 0 && (
        <section>
          <div className="text-[10px] font-bold tracking-wider text-zinc-400 uppercase mb-1">
            // EDUCATION
          </div>
          {edu.map((e: any, idx: number) => (
            <div key={idx} className="flex justify-between text-xs">
              <span>{e.degree} - {e.institute}</span>
              <span className="text-zinc-500 text-[11px]">{e.startdate} - {e.enddate}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
