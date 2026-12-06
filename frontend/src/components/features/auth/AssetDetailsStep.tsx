"use client";

import React from "react";
import { Camera } from "lucide-react";

interface AssetDetailsStepProps {
  appType: string;
  setAppType: (val: string) => void;
  instrumentType: string;
  setInstrumentType: (val: string) => void;
  make: string;
  setMake: (val: string) => void;
  model: string;
  setModel: (val: string) => void;
  capacity: string;
  setCapacity: (val: string) => void;
  accuracyClass: string;
  setAccuracyClass: (val: string) => void;
  serial: string;
  setSerial: (val: string) => void;
}

export function AssetDetailsStep({
  appType,
  setAppType,
  instrumentType,
  setInstrumentType,
  make,
  setMake,
  model,
  setModel,
  capacity,
  setCapacity,
  accuracyClass,
  setAccuracyClass,
  serial,
  setSerial,
}: AssetDetailsStepProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-zinc-900">Application Type</label>
        <select
          value={appType}
          onChange={(e) => setAppType(e.target.value)}
          className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
        >
          <option>New Verification</option>
          <option>Re-Verification (Annual)</option>
        </select>
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-zinc-900">Instrument Type</label>
        <select
          value={instrumentType}
          onChange={(e) => setInstrumentType(e.target.value)}
          className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
        >
          <option>Electronic Weighing Scale</option>
          <option>Mechanical Scale</option>
          <option>Dispensing Pump</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-zinc-900">Make / Manufacturer</label>
        <input
          type="text"
          value={make}
          onChange={(e) => setMake(e.target.value)}
          placeholder="e.g. Casio, Essae, Avery"
          className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
        />
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-zinc-900">Model Number</label>
        <input
          type="text"
          value={model}
          onChange={(e) => setModel(e.target.value)}
          placeholder="e.g. DS-852"
          className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-sm font-medium text-zinc-900">Max Capacity</label>
        <select
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
        >
          <option>10 kg</option>
          <option>30 kg</option>
          <option>50 kg</option>
          <option>100+ kg</option>
        </select>
      </div>
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-zinc-900">Accuracy Class</label>
        <select
          value={accuracyClass}
          onChange={(e) => setAccuracyClass(e.target.value)}
          className="w-full h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
        >
          <option>Class III (Medium / Retail)</option>
          <option>Class II (High Accuracy)</option>
          <option>Class I (Special Accuracy)</option>
        </select>
      </div>

      <div className="col-span-1 md:col-span-2 space-y-1.5 mt-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-zinc-900">Machine Serial Number</label>
          <span className="text-xs text-emerald-600 font-medium flex items-center">
            <Camera className="w-3 h-3 mr-1" /> Auto-OCR enabled
          </span>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            value={serial}
            onChange={(e) => setSerial(e.target.value)}
            placeholder="Enter Serial No. manually or upload photo"
            className="flex-grow h-10 px-3 rounded-md border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-zinc-900"
          />
          <button className="h-10 px-4 bg-slate-100 border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-200 transition-colors whitespace-nowrap">
            Upload Photo
          </button>
        </div>
        <p className="text-xs text-slate-500">Uploading the serial number plate pre-fills data for the LMO&apos;s field app.</p>
      </div>
    </div>
  );
}
