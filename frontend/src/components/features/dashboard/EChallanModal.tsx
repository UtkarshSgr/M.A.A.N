"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";

interface EChallanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EChallanModal({ isOpen, onClose }: EChallanModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl border border-slate-200 text-center">
        <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-100">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-zinc-900 text-lg mb-1">e-Challan Generated!</h3>
        <p className="text-xs text-slate-500 mb-4 font-mono">Challan ID: CHL-2026-992-KRL (₹500.00)</p>
        <p className="text-xs text-slate-600 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
          Forwarded to Government Gateway. You can pay via Bharatkosh or Net Banking for instant automated stamp receipt issuance.
        </p>
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 h-10 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold transition-colors"
          >
            Pay via Gateway
          </button>
          <button
            onClick={onClose}
            className="h-10 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
