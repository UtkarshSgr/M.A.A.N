export const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
export const AADHAAR_REGEX = /^\d{12}$/;

export function isValidGstin(value: string): boolean {
  return GSTIN_REGEX.test(value.trim().toUpperCase());
}

export function isValidAadhaar(value: string): boolean {
  return AADHAAR_REGEX.test(value.trim());
}

export function isFlaggedAuditIdentifier(value: string): boolean {
  const upper = value.toUpperCase();
  return (
    upper.includes("TAMPER") ||
    upper.includes("FAIL") ||
    upper.includes("8839201") ||
    upper.includes("INVALID")
  );
}

export function getAuditLookupHelperText(inputValue: string): string {
  if (!inputValue) return "Enter an ID to auto-detect format.";
  const upperVal = inputValue.toUpperCase();
  if (upperVal.includes("TAMPER") || upperVal.includes("8839201")) {
    return "Detected flagged device serial: 8839201-X (Will trigger alert).";
  }
  if (upperVal.startsWith("HL-")) return "Searching by Hologram ID...";
  if (inputValue.length > 15 || /^[0-9a-f]{8}-/i.test(inputValue)) {
    return "Searching by Digital Token...";
  }
  return "Searching by Device Serial Number...";
}
