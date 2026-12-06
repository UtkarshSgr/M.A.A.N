"use client";

import React from "react";
import { AlertTriangle, Loader2, QrCode, Search, ShieldCheck } from "lucide-react";
import { getAuditLookupHelperText } from "@/lib/validators";

interface AuditScannerPanelProps {
  activeTab: "scan" | "manual";
  setActiveTab: (tab: "scan" | "manual") => void;
  inputValue: string;
  setInputValue: (val: string) => void;
  isVerifying: boolean;
  verifyingMode: "valid" | "tampered" | null;
  onVerify: (mode: "valid" | "tampered") => void;
  onManualVerify: () => void;
}

export function AuditScannerPanel({
  activeTab,
  setActiveTab,
  inputValue,
  setInputValue,
  isVerifying,
  verifyingMode,
  onVerify,
  onManualVerify,
}: AuditScannerPanelProps) {
  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden font-sans">
      <div className="p-6 sm:p-8 pb-6 text-center">
        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4 border border-emerald-100">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">Citizen Public Audit</h2>
        <p className="text-sm text-slate-500 max-w-lg mx-auto">
          Instantly verify the statutory calibration and 3-layer anti-fraud hardware binding of any commercial weighing scale.
        </p>
      </div>

      <div className="px-6 sm:px-8 pb-6">
        <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200 max-w-md mx-auto">
          <button
            type="button"
            onClick={() => setActiveTab("scan")}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "scan" ? "bg-white text-zinc-900 shadow-sm" : "text-slate-500 hover:text-zinc-700"
            }`}
          >
            <QrCode className="w-4 h-4" /> Scan QR Code
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("manual")}
            className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeTab === "manual" ? "bg-white text-zinc-900 shadow-sm" : "text-slate-500 hover:text-zinc-700"
            }`}
          >
            <Search className="w-4 h-4" /> Manual Lookup
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 p-6 sm:p-8">
        {activeTab === "scan" && (
          <div className="animate-in fade-in duration-300 max-w-md mx-auto space-y-4">
            <div className="bg-slate-50 shadow-inner rounded-2xl p-6 sm:p-8 flex flex-col items-center justify-center border border-slate-200 min-h-[260px]">
              <div className="w-48 h-48 border-2 border-dashed border-emerald-500 rounded-xl relative flex items-center justify-center bg-white/60">
                <QrCode className="w-10 h-10 text-emerald-600 opacity-40" />
              </div>
              <p className="text-sm text-slate-500 mt-6 font-medium text-center">
                Align the Holographic QR sticker inside the frame
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onVerify("valid")}
                disabled={isVerifying}
                className="w-full min-h-[48px] py-3 px-4 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 active:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 text-xs sm:text-sm cursor-pointer"
              >
                {isVerifying && verifyingMode === "valid" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <QrCode className="w-4 h-4" />
                )}
                <span>
                  {isVerifying && verifyingMode === "valid" ? "Verifying..." : "Simulate Successful QR Scan"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onVerify("tampered")}
                disabled={isVerifying}
                className="w-full min-h-[48px] py-3 px-4 bg-rose-600 text-white rounded-xl font-semibold hover:bg-rose-700 active:bg-rose-800 transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 text-xs sm:text-sm cursor-pointer"
              >
                {isVerifying && verifyingMode === "tampered" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <AlertTriangle className="w-4 h-4" />
                )}
                <span>
                  {isVerifying && verifyingMode === "tampered"
                    ? "Checking Seal..."
                    : "Simulate Expired/Tampered Scan"}
                </span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "manual" && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 max-w-md mx-auto py-6">
            <label className="block text-sm font-semibold text-zinc-900 mb-2">Device Identifier</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onManualVerify();
                }}
                placeholder="Enter ID from physical sticker (e.g., 8839201-X)"
                className="flex-1 h-12 px-4 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow"
              />
              <button
                type="button"
                onClick={onManualVerify}
                disabled={!inputValue || isVerifying}
                className="h-12 w-28 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer text-sm"
              >
                {isVerifying ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify"}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 transition-all duration-200">
                {getAuditLookupHelperText(inputValue)}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setInputValue("HL-99214-KL");
                    onVerify("valid");
                  }}
                  className="text-[11px] text-emerald-700 hover:underline font-medium"
                >
                  Demo Valid
                </button>
                <span className="text-slate-300 text-xs">•</span>
                <button
                  type="button"
                  onClick={() => {
                    setInputValue("8839201-X");
                    onVerify("tampered");
                  }}
                  className="text-[11px] text-rose-600 hover:underline font-medium"
                >
                  Demo Tampered
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
