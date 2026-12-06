"use client";

import React from "react";
import { ArrowLeft, Loader2 } from "lucide-react";

interface OtpVerificationFormProps {
  otp: string;
  onOtpChange: (val: string) => void;
  isVerifying: boolean;
  onSubmit: (e?: React.FormEvent) => void;
  onBack: () => void;
}

export function OtpVerificationForm({
  otp,
  onOtpChange,
  isVerifying,
  onSubmit,
  onBack,
}: OtpVerificationFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div>
        <label className="block text-sm font-semibold text-zinc-900 mb-2">Secure OTP</label>
        <input
          type="text"
          maxLength={6}
          value={otp}
          onChange={(e) => onOtpChange(e.target.value.replace(/\D/g, ""))}
          placeholder="0 0 0 0 0 0"
          className="w-full h-12 px-4 rounded-xl border border-slate-300 bg-white text-lg tracking-widest text-center focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow font-mono"
        />
      </div>

      <button
        type="submit"
        disabled={otp.length !== 6 || isVerifying}
        className="w-full h-12 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 active:scale-[0.99]"
      >
        {isVerifying ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify & Login"}
      </button>

      <button
        type="button"
        onClick={onBack}
        className="w-full mt-2 text-sm font-medium text-slate-500 hover:text-zinc-900 transition-colors flex items-center justify-center gap-1.5 py-1"
      >
        <ArrowLeft className="w-4 h-4" /> Back to edit number
      </button>
    </form>
  );
}
