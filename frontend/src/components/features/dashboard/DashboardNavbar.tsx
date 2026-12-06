"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Home, LogOut, Scale } from "lucide-react";

export function DashboardNavbar() {
  return (
    <nav className="sticky top-0 z-30 bg-white border-b border-slate-200 px-6 sm:px-8 py-4 shadow-2xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link
            href="/"
            className="flex items-center space-x-3 group transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl"
            title="Return to M.A.A.N. Home"
          >
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-200 shadow-xs group-hover:scale-105 group-hover:bg-emerald-100 transition-all">
              <Scale className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-zinc-900 group-hover:text-emerald-700 transition-colors">
                  Merchant Desk
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold bg-slate-100 text-slate-600 rounded border border-slate-200 uppercase tracking-wider group-hover:bg-emerald-50 group-hover:text-emerald-700 group-hover:border-emerald-200 transition-colors">
                  M.A.A.N.
                </span>
              </div>
              <span className="block text-xs font-medium text-slate-500">
                GSTIN: <span className="font-mono text-zinc-700 font-semibold">32AABCK9182Z1ZU</span> • Legal Metrology Act, 2009
              </span>
            </div>
          </Link>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-600 transition-colors px-3 py-2 rounded-xl hover:bg-slate-100"
            title="Return to Portal Home"
          >
            <Home className="w-3.5 h-3.5 text-slate-500" />
            <span>Home</span>
          </Link>
          <Link
            href="/audit"
            className="hidden md:flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-600 transition-colors px-3 py-2 rounded-xl hover:bg-slate-100"
          >
            Public Audit <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/login"
            className="flex items-center text-sm font-semibold text-slate-600 hover:text-red-600 transition-colors bg-slate-100 hover:bg-red-50 border border-slate-200 hover:border-red-200 px-4 py-2 rounded-xl shadow-2xs"
          >
            <LogOut className="w-4 h-4 mr-2" />
            <span>Logout</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
