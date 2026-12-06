import type { InstrumentData, InstrumentItem } from "@/types/dashboard";

export const COMMON_AUDIT_ISSUES = [
  "Broken Hardware Seal",
  "Display Screen Hidden",
  "Weighing Seems Inaccurate",
  "Other (Manual Entry)",
] as const;

export type CommonIssue = (typeof COMMON_AUDIT_ISSUES)[number];

export const PORTAL_LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "bn", label: "বাংলা (Bengali)" },
  { code: "mr", label: "मराठी (Marathi)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
] as const;

export const MOCK_DASHBOARD_INSTRUMENTS: InstrumentData[] = [
  {
    id: "INST-001",
    name: "Electronic Counter Scale",
    serialNo: "SN-8839201-X",
    accuracyClass: "Class III",
    capacity: "30 kg (e = 5g)",
    cadence: "24 Months (Biennial)",
    lastStamped: "15 Aug 2026",
    expiryDate: "14 Aug 2028",
    status: "VALID",
    hologramId: "HOLO-992-KRL",
  },
  {
    id: "INST-002",
    name: "Electronic Weighbridge",
    serialNo: "WB-449102-M",
    accuracyClass: "Class III",
    capacity: "50 Ton (e = 10kg)",
    cadence: "12 Months (Annual)",
    lastStamped: "10 Oct 2025",
    expiryDate: "09 Oct 2026",
    status: "DUE_SOON",
    hologramId: "HOLO-881-KRL",
  },
  {
    id: "INST-003",
    name: "Precision Lab Balance",
    serialNo: "PB-299381-Z",
    accuracyClass: "Class II",
    capacity: "1200 g (e = 0.01g)",
    cadence: "12 Months (Annual)",
    lastStamped: "01 Nov 2025",
    expiryDate: "31 Oct 2026",
    status: "VALID",
    hologramId: "HOLO-773-KRL",
  },
  {
    id: "INST-004",
    name: "Manual Mechanical Platform",
    serialNo: "MP-110294-A",
    accuracyClass: "Class III",
    capacity: "100 kg (e = 50g)",
    cadence: "24 Months (Biennial)",
    lastStamped: "20 Jul 2024",
    expiryDate: "19 Jul 2026",
    status: "EXPIRED",
    hologramId: "HOLO-331-KRL",
  },
];

export const MOCK_PORTAL_INSTRUMENTS: InstrumentItem[] = [
  {
    id: "INST-001",
    serialNo: "SN-8839201-X",
    hologramId: "HOLO-992-KRL",
    category: "Counter Scale (General)",
    accuracyClass: "III",
    capacity: "30 kg",
    cadenceMonths: 24,
    lastStamped: "2026-08-15",
    expiryDate: "2028-08-14",
    status: "COMPLIANT",
    certToken: "demo-hash-123",
  },
  {
    id: "INST-002",
    serialNo: "WB-449102-M",
    hologramId: "HOLO-881-KRL",
    category: "Electronic Weighbridge",
    accuracyClass: "III",
    capacity: "50 Ton",
    cadenceMonths: 12,
    lastStamped: "2025-10-10",
    expiryDate: "2026-10-09",
    status: "DUE_SOON",
    certToken: "demo-wb-449",
  },
  {
    id: "INST-003",
    serialNo: "PREC-11029-A",
    hologramId: "HOLO-773-KRL",
    category: "Precision Laboratory Balance",
    accuracyClass: "II",
    capacity: "500 g",
    cadenceMonths: 24,
    lastStamped: "2024-05-12",
    expiryDate: "2026-05-11",
    status: "EXPIRED",
    certToken: "demo-prec-110",
  },
];
