"use client";

import React from "react";
import { Coins, FileText, Receipt } from "lucide-react";

interface StatutoryFeeSectionProps {
  onGenerateChallan: () => void;
}

export function StatutoryFeeSection({ onGenerateChallan }: StatutoryFeeSectionProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 tracking-tight">
          Eleventh Schedule Statutory Stamping Fees
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Automated statutory cadence fees prescribed under Section 24 of the Legal Metrology Act, 2009 for verification and stamping.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Statutory Cadence
              </span>
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                <Receipt className="w-5 h-5 text-slate-600" />
              </div>
            </div>
            <span className="text-sm font-semibold text-slate-700 block">Upcoming Renewal Fee</span>
            <div className="text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">₹450.00</div>
          </div>
          <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-100">
            Statutory calibration fee for Class III retail scale (valid 24 months under Rule 27).
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Digital Portal Charge
              </span>
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                <Coins className="w-5 h-5 text-slate-600" />
              </div>
            </div>
            <span className="text-sm font-semibold text-slate-700 block">User Charges</span>
            <div className="text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">₹50.00</div>
          </div>
          <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-100">
            Includes tamper-evident 3-layer security hologram foil and national digital register sync.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white rounded-2xl border border-blue-800 p-6 shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300 px-2 py-0.5 rounded-full bg-blue-800/60 border border-blue-700">
                Schedule XI Challan
              </span>
              <span className="text-xs font-mono text-blue-200">Ref: CHL-2026-992</span>
            </div>
            <span className="text-sm font-semibold text-blue-100 block">Total Payable Challan</span>
            <div className="text-3xl font-extrabold text-white tracking-tight mt-1">₹500.00</div>
            <p className="text-xs text-blue-200/80 mt-2">
              Consolidated fee for next statutory stamping cadence.
            </p>
          </div>

          <div className="mt-6">
            <button
              onClick={onGenerateChallan}
              className="w-full h-11 bg-emerald-500 hover:bg-emerald-600 active:scale-[0.98] text-white font-bold text-sm rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-emerald-100" />
              <span>Generate e-Challan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
