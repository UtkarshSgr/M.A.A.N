"use client";

import React, { useState } from "react";
import { Scale } from "lucide-react";
import { AssetDetailsStep } from "./AssetDetailsStep";
import { BusinessDetailsStep } from "./BusinessDetailsStep";
import { ReviewAndPayStep } from "./ReviewAndPayStep";

export function TraderRegistrationWizard() {
  const [step, setStep] = useState(1);
  const [location, setLocation] = useState("");
  const [isLocating, setIsLocating] = useState(false);

  const [contact, setContact] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [serial, setSerial] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [category, setCategory] = useState("Retailer");
  const [appType, setAppType] = useState("New Verification");
  const [instrumentType, setInstrumentType] = useState("Electronic Weighing Scale");
  const [capacity, setCapacity] = useState("10 kg");
  const [accuracyClass, setAccuracyClass] = useState("Class III (Medium / Retail)");

  const handleDetectLocation = () => {
    setIsLocating(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(5);
          const lng = position.coords.longitude.toFixed(5);
          setLocation(`Lat: ${lat}, Lng: ${lng}`);
          setIsLocating(false);
        },
        () => {
          setLocation("Location access denied or unavailable.");
          setIsLocating(false);
        }
      );
    } else {
      setLocation("Geolocation not supported by browser.");
      setIsLocating(false);
    }
  };

  const handleNextStep2 = () => {
    if (!businessName || !ownerName || !contact || !location || location.includes("denied")) {
      setErrorMsg("Please fill out all Business Details and successfully detect Shop Location.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleNextStep3 = () => {
    setErrorMsg("");
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <nav className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200">
        <div className="flex items-center space-x-2">
          <Scale className="w-6 h-6 text-emerald-500" />
          <span className="text-xl font-bold tracking-tight text-zinc-900">M.A.A.N.</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300" />
      </nav>

      <main className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8 border-b border-slate-100">
            <h1 className="text-2xl font-bold tracking-tight text-zinc-900">Register Weighing Instrument</h1>
            <p className="text-sm text-slate-500 mt-1">Apply for Rule 27 Stamping and Verification</p>

            <div className="flex items-center space-x-4 mt-6">
              <div className={`flex items-center space-x-2 ${step !== 1 && "opacity-50"}`}>
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                    step >= 1 ? "bg-zinc-900 text-white" : "bg-white border border-slate-300 text-slate-500"
                  }`}
                >
                  1
                </span>
                <span className="text-sm font-medium text-zinc-900">Business Details</span>
              </div>
              <div className="w-8 h-px bg-slate-200" />

              <div className={`flex items-center space-x-2 ${step !== 2 && "opacity-50"}`}>
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                    step >= 2 ? "bg-zinc-900 text-white" : "bg-white border border-slate-300 text-slate-500"
                  }`}
                >
                  2
                </span>
                <span className={`text-sm font-medium ${step === 2 ? "text-zinc-900" : "text-slate-500"}`}>Asset</span>
              </div>
              <div className="w-8 h-px bg-slate-200" />

              <div className={`flex items-center space-x-2 ${step !== 3 && "opacity-50"}`}>
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                    step === 3 ? "bg-zinc-900 text-white" : "bg-white border border-slate-300 text-slate-500"
                  }`}
                >
                  3
                </span>
                <span className={`text-sm font-medium ${step === 3 ? "text-zinc-900" : "text-slate-500"}`}>
                  Review & Pay
                </span>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {step === 1 && (
              <BusinessDetailsStep
                businessName={businessName}
                setBusinessName={setBusinessName}
                ownerName={ownerName}
                setOwnerName={setOwnerName}
                contact={contact}
                setContact={setContact}
                category={category}
                setCategory={setCategory}
                location={location}
                isLocating={isLocating}
                onDetectLocation={handleDetectLocation}
              />
            )}

            {step === 2 && (
              <AssetDetailsStep
                appType={appType}
                setAppType={setAppType}
                instrumentType={instrumentType}
                setInstrumentType={setInstrumentType}
                make={make}
                setMake={setMake}
                model={model}
                setModel={setModel}
                capacity={capacity}
                setCapacity={setCapacity}
                accuracyClass={accuracyClass}
                setAccuracyClass={setAccuracyClass}
                serial={serial}
                setSerial={setSerial}
              />
            )}

            {step === 3 && (
              <ReviewAndPayStep
                businessName={businessName}
                ownerName={ownerName}
                contact={contact}
                category={category}
                location={location}
                appType={appType}
                instrumentType={instrumentType}
                make={make}
                model={model}
                serial={serial}
                capacity={capacity}
                accuracyClass={accuracyClass}
              />
            )}
          </div>

          {errorMsg && (
            <div className="px-8 py-3 bg-red-50 border-t border-red-200 text-sm font-medium text-red-600">
              {errorMsg}
            </div>
          )}

          <div className="px-8 py-5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
            {step === 1 ? (
              <button className="text-sm font-medium text-slate-500 hover:text-zinc-900 transition-colors">
                Cancel
              </button>
            ) : (
              <button
                onClick={() => {
                  setErrorMsg("");
                  setStep(step - 1);
                }}
                className="text-sm font-medium text-slate-500 hover:text-zinc-900 transition-colors"
              >
                &larr; Back
              </button>
            )}

            {step === 1 && (
              <button
                onClick={handleNextStep2}
                className="h-10 px-6 bg-zinc-900 text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors ml-auto"
              >
                Continue to Asset Details &rarr;
              </button>
            )}
            {step === 2 && (
              <button
                onClick={handleNextStep3}
                className="h-10 px-6 bg-zinc-900 text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition-colors"
              >
                Review Application &rarr;
              </button>
            )}
            {step === 3 && (
              <button
                onClick={() => alert("Payment Processing... e-Challan Generated!")}
                className="h-10 px-6 bg-emerald-500 text-white rounded-md text-sm font-bold hover:bg-emerald-600 transition-colors shadow-sm flex items-center space-x-2"
              >
                <span>Pay ₹250 & Submit</span>
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
