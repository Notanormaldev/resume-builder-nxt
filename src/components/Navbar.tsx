"use client";

import React from "react";
import { BrandLogo, SparklesIcon, PrinterIcon, Spinner, CloudCheckIcon } from "./Icons";

interface NavbarProps {
   title: string;
    onTitleChange: (val: string) => void;
    onOpenATS: () => void;
  onOpenAuth: () => void;
  onLoadSample: () => void;
  onSaveCloud: () => void;
  onPrint: () => void;
  isSaving: boolean;
  saveStatus: "saved" | "unsaved" | "saving";
  currentUser: any;
  onLogout: () => void;
  onToggleMobilePreview: () => void;
  showMobilePreview: boolean;
}

export default function Navbar({
  title,
  onTitleChange,
  onOpenATS,
  onOpenAuth,
  onLoadSample,
  onSaveCloud,
  onPrint,
  isSaving,
  saveStatus,
  currentUser,
  onLogout,
  onToggleMobilePreview,
  showMobilePreview,
}: NavbarProps) {
  return (
    <header className="no-print bg-white border-b border-zinc-200/80 sticky top-0 z-40 px-4 md:px-6 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Brand & Document Name */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2.5 shrink-0">
            <BrandLogo />
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm tracking-tight text-zinc-950">
                Resume<span className="text-zinc-500 font-normal">Craft</span>
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-600 rounded border border-zinc-200/70">
                Studio
              </span>
            </div>
          </div>

          <div className="h-4 w-px bg-zinc-200 hidden sm:block shrink-0" />

          {/* Editable Document Title */}
          <div className="flex items-center gap-2 min-w-0">
            <input
              type="text"
              value={title || ""}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Untitled Document"
              className="text-xs font-medium text-zinc-700 hover:text-zinc-950 bg-transparent hover:bg-zinc-100/70 focus:bg-white focus:text-zinc-950 focus:ring-1 focus:ring-zinc-400 rounded-md px-2 py-1 truncate max-w-[130px] sm:max-w-[200px] md:max-w-[260px] transition border border-transparent hover:border-zinc-200 focus:border-zinc-300"
            />
            {saveStatus === "saved" && (
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium shrink-0">
                <CloudCheckIcon className="w-3.5 h-3.5" />
                <span>Saved</span>
              </span>
            )}
            {saveStatus === "saving" && (
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-zinc-500 font-medium shrink-0">
                <Spinner className="w-3.5 h-3.5" />
                <span>Saving...</span>
              </span>
            )}
            {saveStatus === "unsaved" && (
              <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-amber-600 font-medium shrink-0" title="Unsaved changes">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>Unsaved</span>
              </span>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Mobile Preview Toggle */}
          <button
            onClick={onToggleMobilePreview}
            className="lg:hidden text-xs font-medium px-2.5 py-1.5 rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 hover:bg-zinc-100"
          >
            {showMobilePreview ? "Editor" : "Preview"}
          </button>

          {/* Load Sample Button */}
          <button
            type="button"
            onClick={onLoadSample}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200/80 rounded-lg transition"
            title="Load sample content to test formatting"
          >
            <span>Sample Data</span>
          </button>

          {/* ATS Audit Button */}
          <button
            type="button"
            onClick={onOpenATS}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white shadow-2xs transition"
          >
            <SparklesIcon className="w-3.5 h-3.5 text-zinc-300" />
            <span>ATS Audit</span>
          </button>

          {/* Cloud Save Button */}
          <button
            type="button"
            onClick={onSaveCloud}
            disabled={isSaving}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white hover:bg-zinc-50 border border-zinc-200/90 rounded-lg text-zinc-700 hover:text-zinc-950 transition disabled:opacity-50"
          >
            {isSaving ? <Spinner className="w-3.5 h-3.5" /> : null}
            <span>Save</span>
          </button>

          {/* Export PDF Button */}
          <button
            type="button"
            onClick={onPrint}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-100 hover:bg-zinc-200/80 border border-zinc-200 text-zinc-800 transition"
          >
            <PrinterIcon className="w-3.5 h-3.5 text-zinc-600" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>

          {/* User Session */}
          {currentUser ? (
            <div className="flex items-center gap-2 pl-2 border-l border-zinc-200">
              <span className="text-xs font-medium text-zinc-700 max-w-[80px] truncate hidden md:inline">
                {currentUser.name}
              </span>
              <button
                onClick={onLogout}
                className="text-xs text-zinc-500 hover:text-zinc-950 px-2 py-1 rounded-md hover:bg-zinc-100 transition"
                title="Log out"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="text-xs font-medium px-3 py-1.5 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 rounded-lg transition"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
