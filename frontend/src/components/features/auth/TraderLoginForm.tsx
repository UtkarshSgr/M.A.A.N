"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface TraderLoginFormProps {
  authMode: "gstin" | "aadhaar";
  onAuthModeChange: (mode: "gstin" | "aadhaar") => void;
  inputValue: string;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isValid: boolean;
  showError: boolean;
  isSending: boolean;
  onSubmit: (e?: React.FormEvent) => void;
}

export function TraderLoginForm({
  authMode,
  onAuthModeChange,
  inputValue,
  onInputChange,
  isValid,
  showError,
  isSending,
  onSubmit,
}: TraderLoginFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
      <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200 mb-4">
        <button
          type="button"
          onClick={() => onAuthModeChange("gstin")}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            authMode === "gstin" ? "bg-white text-zinc-900 shadow-sm" : "text-slate-500 hover:text-zinc-700"
          }`}
        >
          Registered GSTIN
        </button>
        <button
          type="button"
          onClick={() => onAuthModeChange("aadhaar")}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
            authMode === "aadhaar" ? "bg-white text-zinc-900 shadow-sm" : "text-slate-500 hover:text-zinc-700"
          }`}
        >
          Aadhaar (Micro-Vendor)
        </button>
      </div>

      <div>
        <label className="block text-sm font-semibold text-zinc-900 mb-2">
          {authMode === "gstin" ? "Registered GSTIN" : "Aadhaar / Mobile Number"}
        </label>
        <input
          type="text"
          value={inputValue}
          onChange={onInputChange}
          placeholder={authMode === "gstin" ? "e.g. 29GGGGG1314R9Z6" : "Enter 12-digit Aadhaar number"}
          className={`w-full h-12 px-4 rounded-xl border bg-white text-sm focus:outline-none transition-shadow ${
            showError ? "border-red-300 focus:ring-2 focus:ring-red-400" : "border-slate-300 focus:ring-2 focus:ring-emerald-500"
          }`}
        />
        {showError && (
          <p className="text-xs text-red-600 font-medium mt-1.5 animate-in fade-in">
            {authMode === "gstin" ? "Invalid GSTIN format" : "Please enter a valid 12-digit Aadhaar number"}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={!isValid || isSending}
        className="w-full h-12 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.99]"
      >
        {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Secure OTP"}
      </button>

      <div className="mt-6 pt-4 border-t border-slate-100">
        <button
          type="button"
          className="w-full h-11 bg-white border border-slate-200 text-emerald-700 rounded-xl font-medium text-sm hover:bg-emerald-50 hover:border-emerald-200 transition-all flex items-center justify-center gap-2"
        >
          VLE / Agent Login via Digital Seva
        </button>
      </div>
    </form>
  );
}
