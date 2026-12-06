"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, Download, Eye, QrCode, Search, XCircle } from "lucide-react";
import type { InstrumentData } from "@/types/dashboard";

export function InstrumentStatusBadge({ status }: { status: InstrumentData["status"] }) {
  switch (status) {
    case "VALID":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Valid
        </span>
      );
    case "DUE_SOON":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
          Due Soon
        </span>
      );
    case "EXPIRED":
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
          <XCircle className="w-3.5 h-3.5 text-red-600" />
          Expired
        </span>
      );
  }
}

interface InstrumentInventoryTableProps {
  instruments: InstrumentData[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedStatus: string;
  onStatusChange: (val: string) => void;
  onSelectInstrument: (inst: InstrumentData) => void;
}

export function InstrumentInventoryTable({
  instruments,
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  onSelectInstrument,
}: InstrumentInventoryTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 tracking-tight">Registered Weights & Measures</h2>
          <p className="text-xs text-slate-500 mt-1">
            Statutory calibration ledger maintaining Rule 27 verification certificates and tamper-evident hardware bindings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search serial, model, or hologram..."
              className="pl-9 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs w-52 sm:w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
            />
          </div>

          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            className="py-1.5 px-3 rounded-xl border border-slate-300 text-xs bg-white text-zinc-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium cursor-pointer"
          >
            <option value="ALL">All Status</option>
            <option value="VALID">Valid</option>
            <option value="DUE_SOON">Due Soon</option>
            <option value="EXPIRED">Expired</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="bg-slate-50/80 text-slate-500 border-b border-slate-200 text-xs uppercase tracking-wider font-semibold">
              <th className="py-3.5 px-5">Instrument / Serial</th>
              <th className="py-3.5 px-5">Class / Capacity</th>
              <th className="py-3.5 px-5">Statutory Cadence</th>
              <th className="py-3.5 px-5">Last Stamped</th>
              <th className="py-3.5 px-5">Expiry Date</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-zinc-800">
            {instruments.length > 0 ? (
              instruments.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors group">
                  <td className="py-4 px-5">
                    <div className="font-semibold text-zinc-900 group-hover:text-emerald-700 transition-colors">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500 font-mono mt-0.5 flex items-center gap-1.5">
                      <span>SN: {item.serialNo}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-emerald-600 font-medium">{item.hologramId}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5">
                    <span className="font-semibold text-zinc-900 block">{item.capacity}</span>
                    <span className="text-xs text-slate-500 font-medium">{item.accuracyClass}</span>
                  </td>
                  <td className="py-4 px-5 text-xs text-slate-600 font-medium">{item.cadence}</td>
                  <td className="py-4 px-5 text-xs font-medium text-slate-600">{item.lastStamped}</td>
                  <td className="py-4 px-5 text-xs font-semibold text-zinc-900">{item.expiryDate}</td>
                  <td className="py-4 px-5">
                    <InstrumentStatusBadge status={item.status} />
                  </td>
                  <td className="py-4 px-5 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button
                        onClick={() => onSelectInstrument(item)}
                        title="Inspect Certificate Details"
                        className="p-1.5 text-slate-400 hover:text-zinc-900 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <Link
                        href="/audit"
                        title="Verify Hologram QR Code"
                        className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                      >
                        <QrCode className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => alert(`Downloading statutory calibration certificate for ${item.serialNo}...`)}
                        title="Download Official Stamp Certificate"
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-10 text-slate-400 text-sm">
                  No instruments found matching &quot;{searchQuery}&quot;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
