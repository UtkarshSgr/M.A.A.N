"use client";

import React from "react";
import { Check, FileWarning, MapPin, Send, X } from "lucide-react";
import { COMMON_AUDIT_ISSUES, type CommonIssue } from "@/lib/constants";

interface DiscrepancyReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedIssue: CommonIssue;
  onSelectIssue: (issue: CommonIssue) => void;
  customRemarks: string;
  onChangeCustomRemarks: (val: string) => void;
  includeGps: boolean;
  onToggleGps: () => void;
  onSubmit: (e?: React.FormEvent) => void;
}

export function DiscrepancyReportModal({
  isOpen,
  onClose,
  selectedIssue,
  onSelectIssue,
  customRemarks,
  onChangeCustomRemarks,
  includeGps,
  onToggleGps,
  onSubmit,
}: DiscrepancyReportModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-headline"
        className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col animate-in slide-in-from-bottom-6 sm:zoom-in-95 duration-200"
      >
        <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex items-start justify-between bg-slate-50/60">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center flex-shrink-0 mt-0.5">
              <FileWarning className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <h3 id="modal-headline" className="text-lg sm:text-xl font-bold text-zinc-900 leading-tight">
                Report Issue to Legal Metrology
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Discrepancy notice filed under Legal Metrology Act, 2009
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-zinc-700 hover:bg-slate-100 p-1.5 rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-5 overflow-y-auto">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
              Select Observed Issue (Choose one)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {COMMON_AUDIT_ISSUES.map((issue) => {
                const isSelected = selectedIssue === issue;
                return (
                  <button
                    key={issue}
                    type="button"
                    onClick={() => onSelectIssue(issue)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all text-left flex items-center justify-between border cursor-pointer ${
                      isSelected
                        ? "bg-rose-50 border-rose-500 text-rose-800 ring-2 ring-rose-500/20 font-semibold shadow-xs"
                        : "bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100 hover:border-slate-300"
                    }`}
                  >
                    <span className="truncate pr-1">{issue}</span>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected ? "bg-rose-600 border-rose-600 text-white" : "border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {selectedIssue === "Other (Manual Entry)" && (
              <div className="mt-3 animate-in fade-in duration-150">
                <textarea
                  value={customRemarks}
                  onChange={(e) => onChangeCustomRemarks(e.target.value)}
                  placeholder="Provide specific observations (e.g., negative tare reading, calibration seal absent)..."
                  rows={2}
                  className="w-full p-3 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white"
                />
              </div>
            )}
          </div>

          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs sm:text-sm text-slate-600 flex items-start gap-2.5">
            <span className="text-base select-none leading-none mt-0.5">📍</span>
            <div className="leading-relaxed">
              Auto-tagging report to: <span className="font-semibold text-zinc-900">Kerala Supermart, Kozhikode</span>{" "}
              <span className="text-slate-500 font-mono text-xs block sm:inline">(Device SN: 8839201-X).</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <label
              htmlFor="gps-toggle"
              className="flex items-center gap-2.5 cursor-pointer text-xs sm:text-sm font-medium text-zinc-800 select-none flex-1 pr-3"
            >
              <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Include precise GPS coordinates</span>
            </label>
            <button
              type="button"
              id="gps-toggle"
              role="switch"
              aria-checked={includeGps}
              onClick={onToggleGps}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                includeGps ? "bg-emerald-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  includeGps ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {includeGps && (
            <p className="text-[11px] text-emerald-700 font-medium px-1 flex items-center gap-1.5 -mt-2">
              <Check className="w-3 h-3 text-emerald-600" />
              <span>Lat: 11.2588° N, Long: 75.7804° E • Calibrated accuracy ±3m</span>
            </p>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full h-12 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 active:bg-rose-800 transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer text-sm sm:text-base"
            >
              <Send className="w-4 h-4" />
              Submit Report
            </button>
            <p className="text-[11px] text-center text-slate-400 mt-2">
              Forwarded securely to District Metrology Enforcement Console
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
