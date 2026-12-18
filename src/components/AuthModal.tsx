"use client";

import React, { useState } from "react";
import { Spinner, BrandLogo } from "./Icons";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const body =
      mode === "login"
        ? { email, password }
        : { name, email, mobile, password };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success && data.data?.user) {
        onSuccess(data.data.user);
        onClose();
      } else {
        setError(data.message || "Authentication failed. Check your inputs.");
      }
    } catch {
      setError("Network error occurred during authentication.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-xl max-w-sm w-full shadow-2xl border border-zinc-200 overflow-hidden">
        {/* Header Tabs */}
        <div className="flex border-b border-zinc-200 bg-zinc-50/70">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`flex-1 py-2.5 text-xs font-semibold transition-all ${
              mode === "login"
                ? "text-zinc-950 border-b-2 border-zinc-950 bg-white"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError(null);
            }}
            className={`flex-1 py-2.5 text-xs font-semibold transition-all ${
              mode === "register"
                ? "text-zinc-950 border-b-2 border-zinc-950 bg-white"
                : "text-zinc-500 hover:text-zinc-900"
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 md:p-6 space-y-3.5">
          <div className="flex flex-col items-center text-center pb-1">
            <BrandLogo className="w-8 h-8 mb-2" />
            <h3 className="text-sm font-bold text-zinc-950">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h3>
            <p className="text-[11px] text-zinc-500 mt-0.5">
              {mode === "login"
                ? "Sign in to synchronize your resumes"
                : "Sign up to enable instant cloud auto-save"}
            </p>
          </div>

          {error && (
            <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-md text-xs text-rose-700">
              {error}
            </div>
          )}

          {mode === "register" && (
            <>
              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-700 mb-1">
                  10-Digit Mobile (Optional)
                </label>
                <input
                  type="tel"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. alex@example.com"
              className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full text-xs px-2.5 py-1.5 rounded-md border border-zinc-200 bg-white focus:outline-none focus:ring-1 focus:ring-zinc-950"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-md text-xs font-medium shadow-2xs transition disabled:opacity-50 flex items-center justify-center gap-2 mt-2"
          >
            {loading ? <Spinner className="w-3.5 h-3.5 text-white" /> : null}
            <span>{mode === "login" ? "Sign In" : "Create Account"}</span>
          </button>

          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={onClose}
              className="text-xs text-zinc-500 hover:text-zinc-950 transition"
            >
              Continue without signing in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
