"use client";

import React from "react";
import { CheckCircle2, Scale, Store } from "lucide-react";

export function MerchantProfileCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shadow-2xs">
              <Store className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Kerala Supermart</h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  ACTIVE TRADER
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Proprietor: <strong className="text-zinc-700">Utkarsh Sagar</strong> • Commercial Food & Grain Retail
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px] font-medium uppercase tracking-wider">
                License Number
              </span>
              <span className="font-mono font-bold text-zinc-900 text-sm mt-0.5 block">LM-KER-2024-88419</span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px] font-medium uppercase tracking-wider">
                Jurisdiction
              </span>
              <span className="font-semibold text-zinc-900 text-sm mt-0.5 block truncate">
                Circle 4, Kozhikode Urban
              </span>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="text-slate-500 block text-[11px] font-medium uppercase tracking-wider">
                Inspection Office
              </span>
              <span className="font-semibold text-zinc-900 text-sm mt-0.5 block">Officer #408 (Kerala LMD)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:w-80 flex-shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Total Instruments
              </span>
              <Scale className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="mt-3">
              <div className="text-3xl font-extrabold text-zinc-900 tracking-tight">4 Units</div>
              <p className="text-[11px] font-medium text-slate-500 mt-1 flex items-center gap-1">
                <span className="text-emerald-600 font-semibold">3 Active</span> • 1 In-Renewal
              </p>
            </div>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/90 shadow-2xs flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Compliance Ratio
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="mt-3">
              <div className="text-3xl font-extrabold text-emerald-600 tracking-tight">100%</div>
              <p className="text-[11px] font-medium text-slate-500 mt-1">Zero Statutory Violations</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
