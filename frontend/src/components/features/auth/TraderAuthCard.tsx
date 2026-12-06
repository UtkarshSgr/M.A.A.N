"use client";

import React from "react";
import { useTraderAuth } from "@/hooks/useTraderAuth";
import { OtpVerificationForm } from "./OtpVerificationForm";
import { TraderLoginForm } from "./TraderLoginForm";

export function TraderAuthCard() {
  const {
    activeTab,
    authMode,
    inputValue,
    isSending,
    showOtpForm,
    otp,
    setOtp,
    isVerifying,
    enteredIdentifier,
    maskedPhone,
    isValid,
    showError,
    handleTabChange,
    handleAuthModeChange,
    handleInputChange,
    handleSendOtp,
    handleVerify,
    handleBackToEdit,
  } = useTraderAuth();

  const authTypeLabel = authMode === "gstin" ? "GSTIN" : "Aadhaar";

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 font-sans text-slate-900">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-8">
        {!showOtpForm && (
          <div className="flex p-1 bg-slate-100 rounded-xl border border-slate-200 mb-8">
            <button
              type="button"
              onClick={() => handleTabChange("signin")}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "signin" ? "bg-white text-zinc-900 shadow-sm" : "text-slate-500 hover:text-zinc-700"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("register")}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                activeTab === "register" ? "bg-white text-zinc-900 shadow-sm" : "text-slate-500 hover:text-zinc-700"
              }`}
            >
              Register Business
            </button>
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-zinc-900 mb-2">
            {showOtpForm ? "Verify OTP" : activeTab === "signin" ? "Trader / Shop Access" : "New Registration"}
          </h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            {showOtpForm ? (
              <>
                We&apos;ve sent a 6-digit secure code to{" "}
                <span className="font-semibold text-zinc-800">{maskedPhone}</span> linked to {authTypeLabel}:{" "}
                <span className="font-mono font-semibold text-zinc-800">{enteredIdentifier}</span>.
              </>
            ) : activeTab === "signin" ? (
              "Secure access for traders and shop owners to register scales, view notices, and pay e-Challans."
            ) : (
              "Initiate a new Legal Metrology registration for your business or shop."
            )}
          </p>
        </div>

        {showOtpForm ? (
          <OtpVerificationForm
            otp={otp}
            onOtpChange={setOtp}
            isVerifying={isVerifying}
            onSubmit={handleVerify}
            onBack={handleBackToEdit}
          />
        ) : (
          <TraderLoginForm
            authMode={authMode}
            onAuthModeChange={handleAuthModeChange}
            inputValue={inputValue}
            onInputChange={handleInputChange}
            isValid={isValid}
            showError={showError}
            isSending={isSending}
            onSubmit={handleSendOtp}
          />
        )}
      </div>
    </div>
  );
}
