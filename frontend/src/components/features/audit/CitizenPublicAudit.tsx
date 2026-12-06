"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, X } from "lucide-react";
import type { CommonIssue } from "@/lib/constants";
import { isFlaggedAuditIdentifier } from "@/lib/validators";
import type { AuditResultState } from "@/types/audit";
import { AuditResultCard } from "./AuditResultCard";
import { AuditScannerPanel } from "./AuditScannerPanel";
import { DiscrepancyReportModal } from "./DiscrepancyReportModal";

export default function CitizenPublicAudit() {
  const searchParams = useSearchParams();
  const queryParam = searchParams.get("q") || searchParams.get("query") || searchParams.get("id");

  const [activeTab, setActiveTab] = useState<"scan" | "manual">("scan");
  const [inputValue, setInputValue] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyingMode, setVerifyingMode] = useState<"valid" | "tampered" | null>(null);
  const [resultState, setResultState] = useState<AuditResultState>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<CommonIssue>("Broken Hardware Seal");
  const [customRemarks, setCustomRemarks] = useState("");
  const [includeGps, setIncludeGps] = useState(true);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);

  const handleVerify = (mode: "valid" | "tampered") => {
    setIsVerifying(true);
    setVerifyingMode(mode);
    setTimeout(() => {
      setIsVerifying(false);
      setVerifyingMode(null);
      setResultState(mode);
    }, 1200);
  };

  useEffect(() => {
    if (queryParam) {
      setActiveTab("manual");
      setInputValue(queryParam);
      handleVerify(isFlaggedAuditIdentifier(queryParam) ? "tampered" : "valid");
    }
  }, [queryParam]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 5000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isModalOpen) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  const handleManualVerify = () => {
    if (!inputValue) return;
    handleVerify(isFlaggedAuditIdentifier(inputValue) ? "tampered" : "valid");
  };

  const resetAudit = () => {
    setResultState(null);
    setInputValue("");
    setIsModalOpen(false);
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  };

  const handleSubmitComplaint = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsModalOpen(false);
    setTicketNumber("1042");
    setToastMessage("Ticket #1042 Sent to Local LMO");
  };

  return (
    <div className="relative font-sans">
      {toastMessage && (
        <div
          role="alert"
          aria-live="assertive"
          className="fixed bottom-6 right-4 left-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-emerald-950/95 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/40 backdrop-blur-md flex items-start gap-3.5 animate-in slide-in-from-bottom-5 fade-in duration-200"
        >
          <div className="w-9 h-9 rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center flex-shrink-0 text-emerald-400 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0 pr-2">
            <p className="font-bold text-sm text-white tracking-tight">{toastMessage}</p>
            <p className="text-xs text-emerald-200/90 mt-1 leading-relaxed">
              Auto-dispatched to Circle 4 Inspector. Geo-coordinates &amp; merchant serial logged in Legal Metrology Enforcement Registry.
            </p>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            className="text-emerald-300 hover:text-white p-1 rounded-lg transition-colors flex-shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <DiscrepancyReportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedIssue={selectedIssue}
        onSelectIssue={setSelectedIssue}
        customRemarks={customRemarks}
        onChangeCustomRemarks={setCustomRemarks}
        includeGps={includeGps}
        onToggleGps={() => setIncludeGps(!includeGps)}
        onSubmit={handleSubmitComplaint}
      />

      {resultState ? (
        <AuditResultCard
          resultState={resultState}
          ticketNumber={ticketNumber}
          onReset={resetAudit}
          onOpenReportModal={() => setIsModalOpen(true)}
        />
      ) : (
        <AuditScannerPanel
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          inputValue={inputValue}
          setInputValue={setInputValue}
          isVerifying={isVerifying}
          verifyingMode={verifyingMode}
          onVerify={handleVerify}
          onManualVerify={handleManualVerify}
        />
      )}
    </div>
  );
}
