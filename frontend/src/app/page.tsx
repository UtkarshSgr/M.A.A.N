import React from "react";
import Hero from "@/components/features/layout/Hero";
import Navbar from "@/components/features/layout/Navbar";
import PillarCards from "@/components/features/layout/PillarCards";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-200">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6 pt-16 sm:pt-20 pb-16 text-center">
        <Hero />
        <PillarCards />
      </main>
    </div>
  );
}
