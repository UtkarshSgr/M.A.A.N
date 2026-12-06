export interface InstrumentData {
  id: string;
  name: string;
  serialNo: string;
  accuracyClass: string;
  capacity: string;
  cadence: string;
  lastStamped: string;
  expiryDate: string;
  status: "VALID" | "DUE_SOON" | "EXPIRED";
  hologramId: string;
}

export interface InstrumentItem {
  id: string;
  serialNo: string;
  hologramId: string;
  category: string;
  accuracyClass: string;
  capacity: string;
  cadenceMonths: number;
  lastStamped: string;
  expiryDate: string;
  status: "COMPLIANT" | "DUE_SOON" | "EXPIRED";
  certToken: string;
}

export interface PortalInstrumentFormData {
  serialNo: string;
  hologramId: string;
  category: string;
  accuracyClass: string;
  capacity: string;
  scaleInterval: string;
}
