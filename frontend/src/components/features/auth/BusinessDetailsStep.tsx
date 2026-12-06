"use client";

import React from "react";
import { Loader2, MapPin, Zap } from "lucide-react";

interface BusinessDetailsStepProps {
  businessName: string;
  setBusinessName: (val: string) => void;
  ownerName: string;
  setOwnerName: (val: string) => void;
  contact: string;
  setContact: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
  location: string;
  isLocating: boolean;
  onDetectLocation: () => void;
}

export function BusinessDetailsStep({
  businessName,
  setBusinessName,
  ownerName,
  setOwnerName,
  contact,
  setContact,
  category,
  setCategory,
  location,
  isLocating,
  onDetectLocation,
}: BusinessDetailsStepProps) {
  return (
    <>
      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
        <div className="flex items-center space-x-2 mb-3">
          <Zap className="w-5 h-5 text-emerald-500" />
          <h2 className="text-sm font-semibold text-zinc-900">Fast-Track Registration</h2>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Enter GSTIN or Shop License Number"
            className="flex-grow h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
          <button className="h-10 px-4 bg-zinc-900 text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap">
            Auto-Fetch
          </button>
        </div>
        <p className="text-xs font-medium text-emerald-600 mt-2">✓ Connected to Govt. Registry</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-zinc-900">Business Name</label>
          <input
            type="text"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="e.g. Sagar Supermarket"
            className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-zinc-900">Owner Name</label>
          <input
            type="text"
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="e.g. Utkarsh Sagar"
            className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-zinc-900">Contact Number</label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="+91"
            className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-zinc-900">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          >
            <option>Retailer</option>
            <option>Wholesaler</option>
            <option>Packer</option>
          </select>
        </div>

        <div className="col-span-1 md:col-span-2 space-y-1.5">
          <label className="text-sm font-medium text-zinc-900">Shop Location (For LMO Field Visit)</label>
          <div
            onClick={!location ? onDetectLocation : undefined}
            className={`w-full h-32 rounded-lg border flex flex-col items-center justify-center transition-colors ${
              location && !location.includes("denied")
                ? "bg-emerald-50 border-emerald-300 border-solid"
                : "bg-slate-100 border-slate-300 border-dashed hover:bg-slate-200 cursor-pointer"
            }`}
          >
            {isLocating ? (
              <>
                <Loader2 className="w-6 h-6 text-emerald-500 mb-2 animate-spin" />
                <span className="text-sm font-medium text-emerald-600">Acquiring GPS Signal...</span>
              </>
            ) : location ? (
              <>
                <MapPin className={`w-6 h-6 mb-2 ${location.includes("denied") ? "text-red-500" : "text-emerald-500"}`} />
                <span className={`text-sm font-medium ${location.includes("denied") ? "text-red-600" : "text-emerald-700"}`}>
                  {location}
                </span>
                {!location.includes("denied") && (
                  <span className="text-xs text-emerald-600 mt-1 font-medium">✓ Coordinates secured for LMO routing</span>
                )}
              </>
            ) : (
              <>
                <MapPin className="w-6 h-6 text-slate-500 mb-2" />
                <span className="text-sm font-medium text-slate-600">Detect Current Location</span>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
