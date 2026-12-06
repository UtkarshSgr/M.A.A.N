import { useState } from "react";
import { useRouter } from "next/navigation";
import { isValidAadhaar, isValidGstin } from "@/lib/validators";

export function useTraderAuth() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"signin" | "register">("signin");
  const [authMode, setAuthMode] = useState<"gstin" | "aadhaar">("gstin");
  const [inputValue, setInputValue] = useState("");

  const [isSending, setIsSending] = useState(false);
  const [showOtpForm, setShowOtpForm] = useState(false);
  const [otp, setOtp] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const [enteredIdentifier, setEnteredIdentifier] = useState("");
  const [maskedPhone, setMaskedPhone] = useState("");

  const trimmedInput = inputValue.trim();
  const isValid = authMode === "gstin" ? isValidGstin(trimmedInput) : isValidAadhaar(trimmedInput);
  const showError = trimmedInput.length > 0 && !isValid;

  const handleTabChange = (tab: "signin" | "register") => {
    setActiveTab(tab);
    setInputValue("");
  };

  const handleAuthModeChange = (mode: "gstin" | "aadhaar") => {
    setAuthMode(mode);
    setInputValue("");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (authMode === "gstin") {
      setInputValue(val.toUpperCase().slice(0, 15));
    } else {
      setInputValue(val.replace(/\D/g, "").slice(0, 12));
    }
  };

  const handleSendOtp = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isValid || isSending) return;
    setIsSending(true);

    setTimeout(() => {
      const finalId = authMode === "gstin" ? trimmedInput.toUpperCase() : trimmedInput;
      setEnteredIdentifier(finalId);
      setMaskedPhone("+91 ******9821");
      setIsSending(false);
      setShowOtpForm(true);
    }, 1200);
  };

  const handleVerify = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otp.length !== 6 || isVerifying) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      router.push("/dashboard");
    }, 1200);
  };

  const handleBackToEdit = () => {
    setShowOtpForm(false);
    setOtp("");
  };

  return {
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
  };
}

export default useTraderAuth;
