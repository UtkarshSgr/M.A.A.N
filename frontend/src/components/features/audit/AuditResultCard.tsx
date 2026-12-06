"use client";

import React from "react";
import { AlertOctagon, AlertTriangle, ArrowLeft, CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";

interface AuditResultCardProps {
  resultState: "valid" | "tampered";
  ticketNumber: string | null;
  onReset: () => void;
  onOpenReportModal: () => void;
}

export function AuditResultCard({
  resultState,
  ticketNumber,
  onReset,
  onOpenReportModal,
}: AuditResultCardProps) {
  if (resultState === "valid") {
    return (
      <div className="w-full bg-white rounded-2xl shadow-sm border border-emerald-200 overflow-hidden font-sans p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-300">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-200 shadow-xs">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 mb-1">Scale Verified</h2>
          <p className="text-sm text-emerald-600 font-semibold mb-6 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Hardware Binding Authentic
          </p>
        </div>

        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3 mb-6 text-sm">
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Merchant</span>
            <span className="font-semibold text-zinc-900">Kerala Supermart, Kozhikode</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Device SN</span>
            <span className="font-mono font-semibold text-zinc-900">8839201-A</span>
          </div>
          <div className="flex justify-between border-b border-slate-200 pb-2">
            <span className="text-slate-500">Calibration Valid Till</span>
            <span className="font-semibold text-emerald-700">15 Dec 2027</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Inspecting LMO</span>
            <span className="font-semibold text-zinc-900">Circle 4 - Kerala Legal Metrology</span>
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full h-12 bg-zinc-900 text-white rounded-xl font-semibold hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Scan Another Scale
        </button>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-rose-300 ring-1 ring-rose-500/10 overflow-hidden font-sans p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-300">
      <div className="text-center">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-200 shadow-xs">
          <AlertTriangle className="w-8 h-8 text-rose-600" />
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 mb-1">Scale Invalid or Tampered</h2>
        <p className="text-sm text-rose-600 font-semibold mb-6 flex items-center justify-center gap-1.5">
          <ShieldAlert className="w-4 h-4" /> Statutory Security Breach Detected
        </p>
      </div>

      <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 mb-6 text-xs sm:text-sm text-rose-800 flex items-start gap-3">
        <AlertOctagon className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-bold">Statutory Alert:</strong> Commercial weighing scale failed 3-layer anti-fraud binding. Hologram verification key is expired and seal integrity is compromised under Section 24 of the Legal Metrology Act, 2009.
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-3 mb-6 text-sm">
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-500">Merchant</span>
          <span className="font-semibold text-zinc-900">Kerala Supermart, Kozhikode</span>
        </div>
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-500">Device SN</span>
          <span className="font-mono font-semibold text-zinc-900">8839201-X</span>
        </div>
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-500">Calibration Status</span>
          <span className="font-bold text-rose-600 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-600 inline-block animate-pulse" />
            Expired (14 Aug 2024)
          </span>
        </div>
        <div className="flex justify-between border-b border-slate-200 pb-2">
          <span className="text-slate-500">Hardware Seal</span>
          <span className="font-bold text-rose-700 bg-rose-100 border border-rose-200 px-2 py-0.5 rounded text-xs">
            TAMPERED / SEAL BROKEN
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Inspecting LMO</span>
          <span className="font-semibold text-zinc-900">Circle 4 - Kerala Legal Metrology</span>
        </div>
      </div>

      {ticketNumber && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 mb-5 flex items-center gap-2.5 text-xs sm:text-sm text-emerald-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>
            <strong>Ticket #{ticketNumber} active:</strong> Discrepancy report recorded with local Circle 4 LMO inspection team.
          </span>
        </div>
      )}

      <div className="space-y-3">
        <button
          type="button"
          onClick={onOpenReportModal}
          className="w-full h-12 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 active:bg-rose-800 transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer text-sm sm:text-base"
        >
          <AlertTriangle className="w-4 h-4 text-white" />
          Report Discrepancy
        </button>

        <button
          type="button"
          onClick={onReset}
          className="w-full h-11 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Scan Another Scale
        </button>
      </div>
    </div>
  );
}
