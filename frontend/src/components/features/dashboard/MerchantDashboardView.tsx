"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PlusCircle, ShieldCheck } from "lucide-react";
import { MOCK_DASHBOARD_INSTRUMENTS } from "@/lib/constants";
import type { InstrumentData } from "@/types/dashboard";
import { DashboardNavbar } from "./DashboardNavbar";
import { EChallanModal } from "./EChallanModal";
import { InstrumentDetailsModal } from "./InstrumentDetailsModal";
import { InstrumentInventoryTable } from "./InstrumentInventoryTable";
import { MerchantProfileCard } from "./MerchantProfileCard";
import { StatutoryFeeSection } from "./StatutoryFeeSection";

export function MerchantDashboardView() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [selectedInstrument, setSelectedInstrument] = useState<InstrumentData | null>(null);
  const [eChallanGenerated, setEChallanGenerated] = useState(false);

  const filteredInstruments = MOCK_DASHBOARD_INSTRUMENTS.filter((inst) => {
    const matchesSearch =
      inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.serialNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inst.hologramId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "ALL" || inst.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100">
      <DashboardNavbar />

      <main className="max-w-7xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-xs flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-zinc-900 leading-tight">All Weighing Scales Compliant</h2>
                <span className="hidden sm:inline-flex text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-300">
                  Rule 27 Verified
                </span>
              </div>
              <p className="text-sm text-emerald-800 mt-0.5">
                3-layer anti-fraud hardware binding active. Next statutory calibration cadence due in Dec 2027.
              </p>
            </div>
          </div>

          <Link
            href="/register"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm active:scale-[0.98] whitespace-nowrap self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Register New Scale</span>
          </Link>
        </div>

        <MerchantProfileCard />

        <InstrumentInventoryTable
          instruments={filteredInstruments}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          onSelectInstrument={setSelectedInstrument}
        />

        <StatutoryFeeSection onGenerateChallan={() => setEChallanGenerated(true)} />

        <InstrumentDetailsModal
          instrument={selectedInstrument}
          onClose={() => setSelectedInstrument(null)}
        />

        <EChallanModal isOpen={eChallanGenerated} onClose={() => setEChallanGenerated(false)} />
      </main>
    </div>
  );
}
