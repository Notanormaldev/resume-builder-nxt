"use client";

import React, { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import ResumePreview from "@/components/ResumePreview";
import ATSModal from "@/components/ATSModal";
import AuthModal from "@/components/AuthModal";

// Step components
import PersonalStep from "@/components/ResumeSteps/PersonalStep";
import SummaryStep from "@/components/ResumeSteps/SummaryStep";
import ExperienceStep from "@/components/ResumeSteps/ExperienceStep";
import EducationStep from "@/components/ResumeSteps/EducationStep";
import ProjectsStep from "@/components/ResumeSteps/ProjectsStep";
import SkillsStep from "@/components/ResumeSteps/SkillsStep";
import ExtraStep from "@/components/ResumeSteps/ExtraStep";

import {
  UserIcon,
  FileTextIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  FolderIcon,
  WrenchIcon,
  AwardIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  SparklesIcon,
} from "@/components/Icons";
import { IResume } from "@/types/resume.type";
import { SAMPLE_RESUME } from "@/lib/sampleResume";

const STEPS = [
  { id: "personal", label: "Profile", icon: UserIcon },
  { id: "summary", label: "Summary", icon: FileTextIcon },
  { id: "experience", label: "Experience", icon: BriefcaseIcon },
  { id: "education", label: "Education", icon: GraduationCapIcon },
  { id: "projects", label: "Projects", icon: FolderIcon },
  { id: "skills", label: "Skills", icon: WrenchIcon },
  { id: "extra", label: "Honors", icon: AwardIcon },
];

export default function ResumeBuilderPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [resumeData, setResumeData] = useState<Partial<IResume>>(() => {
    return {
      title: "Software Engineer Resume",
      summary: "",
      PersonalInfo: {
        fullname: "",
        email: "",
        mobile: "",
        location: "",
        github: "",
        linkdin: "",
        portfolio: "",
      },
      WorkExp: [],
      Education: [],
      Projects: [],
      skills: [],
      certifications: [],
      acheivements: [],
    };
  });

  const [activeResumeId, setActiveResumeId] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [saveStatus, setSaveStatus] = useState<"saved" | "unsaved" | "saving">("saved");
  const [isSaving, setIsSaving] = useState(false);
  const [showAtsModal, setShowAtsModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMobilePreview, setShowMobilePreview] = useState(false);

  // Check auth status on initial load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.success && data.data?.user) {
          setCurrentUser(data.data.user);
          setResumeData((prev) => ({
            ...prev,
            PersonalInfo: {
              ...prev.PersonalInfo!,
              fullname: prev.PersonalInfo?.fullname || data.data.user.name || "",
              email: prev.PersonalInfo?.email || data.data.user.email || "",
              mobile: prev.PersonalInfo?.mobile || data.data.user.mobile || "",
            },
          }));
        }
      } catch {}
    };
    checkAuth();
  }, []);

  // Save to backend
  const handleSaveToCloud = useCallback(async () => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    setIsSaving(true);
    setSaveStatus("saving");

    try {
      if (activeResumeId) {
        const res = await fetch(`/api/resumes/${activeResumeId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(resumeData),
        });
        const json = await res.json();
        if (json.success) {
          setSaveStatus("saved");
        } else {
          setSaveStatus("unsaved");
        }
      } else {
        const res = await fetch("/api/resumes/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });
        const json = await res.json();
        if (json.success && json.data?._id) {
          const newId = json.data._id;
          setActiveResumeId(newId);
          await fetch(`/api/resumes/${newId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(resumeData),
          });
          setSaveStatus("saved");
        }
      }
    } catch {
      setSaveStatus("unsaved");
    } finally {
      setIsSaving(false);
    }
  }, [currentUser, activeResumeId, resumeData]);

  const handleLoadSample = () => {
    setResumeData(SAMPLE_RESUME);
    setSaveStatus("unsaved");
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setCurrentUser(null);
      setActiveResumeId(null);
    } catch {}
  };

  const handleAddSkillFromAts = (skill: string) => {
    const existing = resumeData.skills || [];
    if (!existing.includes(skill)) {
      setResumeData({
        ...resumeData,
        skills: [...existing, skill],
      });
      setSaveStatus("unsaved");
    }
  };

  const canGoPrev = currentStepIndex > 0;
  const canGoNext = currentStepIndex < STEPS.length - 1;

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans selection:bg-zinc-900 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        title={resumeData.title || "My Professional Resume"}
        onTitleChange={(title) => {
          setResumeData({ ...resumeData, title });
          setSaveStatus("unsaved");
        }}
        onOpenATS={() => setShowAtsModal(true)}
        onOpenAuth={() => setShowAuthModal(true)}
        onLoadSample={handleLoadSample}
        onSaveCloud={handleSaveToCloud}
        onPrint={() => window.print()}
        isSaving={isSaving}
        saveStatus={saveStatus}
        currentUser={currentUser}
        onLogout={handleLogout}
        onToggleMobilePreview={() => setShowMobilePreview(!showMobilePreview)}
        showMobilePreview={showMobilePreview}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-4 md:p-6 flex flex-col">
        {/* Step Navigation Bar */}
        <div className="no-print mb-4 bg-white p-1.5 rounded-xl border border-zinc-200/90 shadow-2xs overflow-x-auto">
          <div className="flex items-center min-w-max gap-1">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === currentStepIndex;
              const isPast = idx < currentStepIndex;

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-zinc-900 text-white shadow-2xs"
                      : isPast
                      ? "text-zinc-800 bg-zinc-100/80 hover:bg-zinc-200/70"
                      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-zinc-100" : "text-zinc-500"}`} />
                  <span>
                    {idx + 1}. {step.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Split: Form Editor (Left) + Reading Canvas (Right) */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Form Editor Column */}
          <div
            className={`lg:col-span-6 flex flex-col space-y-3.5 ${
              showMobilePreview ? "hidden lg:flex" : "flex"
            }`}
          >
            <div className="flex-1">
              {currentStepIndex === 0 && (
                <PersonalStep
                  data={resumeData.PersonalInfo!}
                  onChange={(info) => {
                    setResumeData({ ...resumeData, PersonalInfo: info });
                    setSaveStatus("unsaved");
                  }}
                  title={resumeData.title || ""}
                  onTitleChange={(t) => {
                    setResumeData({ ...resumeData, title: t });
                    setSaveStatus("unsaved");
                  }}
                />
              )}

              {currentStepIndex === 1 && (
                <SummaryStep
                  summary={resumeData.summary || ""}
                  onChange={(summary) => {
                    setResumeData({ ...resumeData, summary });
                    setSaveStatus("unsaved");
                  }}
                  defaultRole={resumeData.title || "Software Engineer"}
                  skillsList={resumeData.skills || []}
                />
              )}

              {currentStepIndex === 2 && (
                <ExperienceStep
                  work={resumeData.WorkExp || []}
                  onChange={(work) => {
                    setResumeData({ ...resumeData, WorkExp: work });
                    setSaveStatus("unsaved");
                  }}
                />
              )}

              {currentStepIndex === 3 && (
                <EducationStep
                  education={resumeData.Education || []}
                  onChange={(education) => {
                    setResumeData({ ...resumeData, Education: education });
                    setSaveStatus("unsaved");
                  }}
                />
              )}

              {currentStepIndex === 4 && (
                <ProjectsStep
                  projects={resumeData.Projects || []}
                  onChange={(projects) => {
                    setResumeData({ ...resumeData, Projects: projects });
                    setSaveStatus("unsaved");
                  }}
                  targetRole={resumeData.title || "Software Engineer"}
                />
              )}

              {currentStepIndex === 5 && (
                <SkillsStep
                  skills={resumeData.skills || []}
                  onChange={(skills) => {
                    setResumeData({ ...resumeData, skills });
                    setSaveStatus("unsaved");
                  }}
                  targetRole={resumeData.title || "Software Engineer"}
                />
              )}

              {currentStepIndex === 6 && (
                <ExtraStep
                  certifications={resumeData.certifications || []}
                  onCertsChange={(certifications) => {
                    setResumeData({ ...resumeData, certifications });
                    setSaveStatus("unsaved");
                  }}
                  achievements={resumeData.acheivements || []}
                  onAchievementsChange={(acheivements) => {
                    setResumeData({ ...resumeData, acheivements });
                    setSaveStatus("unsaved");
                  }}
                />
              )}
            </div>

            {/* Stepper Footer Controls */}
            <div className="bg-white p-3.5 rounded-xl border border-zinc-200/90 shadow-2xs flex items-center justify-between">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={() => setCurrentStepIndex((i) => i - 1)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-700 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition disabled:opacity-40"
              >
                <ArrowLeftIcon className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              <div className="text-xs text-zinc-400 font-medium">
                Step {currentStepIndex + 1} of {STEPS.length}
              </div>

              {canGoNext ? (
                <button
                  type="button"
                  onClick={() => setCurrentStepIndex((i) => i + 1)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 shadow-2xs transition"
                >
                  <span>Next Step</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowAtsModal(true)}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium text-white bg-zinc-900 hover:bg-zinc-800 shadow-2xs transition"
                >
                  <SparklesIcon className="w-3.5 h-3.5 text-zinc-300" />
                  <span>Review ATS Score</span>
                </button>
              )}
            </div>
          </div>

          {/* Reading Canvas Column */}
          <div
            className={`lg:col-span-6 lg:sticky lg:top-18 h-[calc(100vh-88px)] ${
              !showMobilePreview ? "hidden lg:block" : "block"
            }`}
          >
            <ResumePreview data={resumeData} onPrint={() => window.print()} />
          </div>
        </div>
      </main>

      {/* ATS Scoring Modal */}
      <ATSModal
        isOpen={showAtsModal}
        onClose={() => setShowAtsModal(false)}
        resumeData={resumeData}
        onAddSkill={handleAddSkillFromAts}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={(user) => {
          setCurrentUser(user);
        }}
      />
    </div>
  );
}
