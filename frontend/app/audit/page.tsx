"use client";

import React, { Suspense } from 'react';
import { Scale, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import CitizenPublicAudit from '../../components/CitizenPublicAudit';

export default function CitizenAuditPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <Scale className="w-6 h-6 text-emerald-500" />
          <span className="text-xl font-bold tracking-tight text-zinc-900">M.A.A.N.</span>
        </div>
        <Link href="/" className="flex items-center text-sm font-medium text-slate-600 hover:text-zinc-900 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Home
        </Link>
      </nav>

      {/* Main Container */}
      <main className="max-w-2xl mx-auto py-12 px-4 sm:px-6">
        <Suspense fallback={
          <div className="flex items-center justify-center py-20 text-slate-400 gap-2">
            <Loader2 className="w-6 h-6 animate-spin text-emerald-500" />
            <span>Loading verification...</span>
          </div>
        }>
          <CitizenPublicAudit />
        </Suspense>
      </main>
    </div>
  );
}
