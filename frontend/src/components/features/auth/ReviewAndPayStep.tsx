"use client";

import React from "react";
import { Scale } from "lucide-react";

interface ReviewAndPayStepProps {
  businessName: string;
  ownerName: string;
  contact: string;
  category: string;
  location: string;
  appType: string;
  instrumentType: string;
  make: string;
  model: string;
  serial: string;
  capacity: string;
  accuracyClass: string;
}

export function ReviewAndPayStep({
  businessName,
  ownerName,
  contact,
  category,
  location,
  appType,
  instrumentType,
  make,
  model,
  serial,
  capacity,
  accuracyClass,
}: ReviewAndPayStepProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
        <h3 className="text-lg font-bold text-zinc-900 mb-1">Review Application</h3>
        <p className="text-sm text-emerald-800">
          Please verify your details. Once submitted, these will be locked for the LMO&apos;s field inspection.
        </p>
      </div>

      <div className="bg-slate-50 rounded-lg p-6 border border-slate-200 space-y-5">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500 block mb-1">Business Name</span>
            <p className="font-medium text-zinc-900">{businessName}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Owner Name</span>
            <p className="font-medium text-zinc-900">{ownerName}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Contact</span>
            <p className="font-medium text-zinc-900">{contact}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Category</span>
            <p className="font-medium text-zinc-900">{category}</p>
          </div>
          <div className="col-span-2">
            <span className="text-slate-500 block mb-1">Location Coordinates</span>
            <p className="font-medium text-zinc-900">{location}</p>
          </div>
        </div>
        <div className="h-px w-full bg-slate-200" />
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-slate-500 block mb-1">Application Type</span>
            <p className="font-medium text-zinc-900">{appType}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Instrument</span>
            <p className="font-medium text-zinc-900">{instrumentType}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Make / Model</span>
            <p className="font-medium text-zinc-900">
              {make} / {model}
            </p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Serial Number</span>
            <p className="font-medium text-zinc-900">{serial}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Capacity</span>
            <p className="font-medium text-zinc-900">{capacity}</p>
          </div>
          <div>
            <span className="text-slate-500 block mb-1">Accuracy Class</span>
            <p className="font-medium text-zinc-900">{accuracyClass}</p>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 text-white rounded-xl p-6 flex items-center justify-between shadow-md">
        <div>
          <p className="text-sm text-zinc-400 font-medium mb-1">Statutory Fee (Schedule XI)</p>
          <p className="text-3xl font-bold">₹250.00</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-emerald-400 font-medium mb-2">Secure Government Gateway</p>
          <Scale className="w-8 h-8 text-emerald-500 ml-auto" />
        </div>
      </div>
    </div>
  );
}
