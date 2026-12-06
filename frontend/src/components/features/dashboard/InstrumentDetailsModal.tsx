"use client";

import React from "react";
import { Scale } from "lucide-react";
import type { InstrumentData } from "@/types/dashboard";
import { InstrumentStatusBadge } from "./InstrumentInventoryTable";

interface InstrumentDetailsModalProps {
  instrument: InstrumentData | null;
  onClose: () => void;
}

export function InstrumentDetailsModal({ instrument, onClose }: InstrumentDetailsModalProps) {
  if (!instrument) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-zinc-900 text-base">{instrument.name}</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-zinc-900 font-bold p-1">
            ✕
          </button>
        </div>

        <div className="py-4 space-y-3 text-xs">
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Serial Number:</span>
            <span className="font-mono font-bold text-zinc-900">{instrument.serialNo}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Hologram Token:</span>
            <span className="font-mono font-semibold text-emerald-700">{instrument.hologramId}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Accuracy & Capacity:</span>
            <span className="font-medium text-zinc-900">
              {instrument.accuracyClass} ({instrument.capacity})
            </span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Statutory Cadence:</span>
            <span className="font-medium text-zinc-900">{instrument.cadence}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Last Official Stamp:</span>
            <span className="font-medium text-zinc-900">{instrument.lastStamped}</span>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-50">
            <span className="text-slate-500">Validity Expiration:</span>
            <span className="font-bold text-zinc-900">{instrument.expiryDate}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-slate-500">Current Status:</span>
            <span>
              <InstrumentStatusBadge status={instrument.status} />
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-2 h-10 bg-zinc-900 text-white rounded-xl text-xs font-semibold hover:bg-zinc-800 transition-colors"
        >
          Close Inspector
        </button>
      </div>
    </div>
  );
}
