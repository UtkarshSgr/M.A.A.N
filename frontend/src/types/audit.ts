export interface CertificateData {
  cert_id: string;
  verification_token: string;
  trade_name: string;
  accuracy_class: string;
  capacity: string;
  scale_interval_e: string;
  hologram_id: string;
  serial_no: string;
  eeprom_counter: string;
  stamping_date: string;
  expiry_date: string;
  lmo_id: string;
  data_source: string;
  is_valid: boolean;
  status: string;
  days_remaining: number;
  rule_reference: string;
  tamper_seal_intact: boolean;
  tamper_seal_status: string;
  latitude: number | null;
  longitude: number | null;
  chassis_photo_url?: string | null;
  wire_seal_photo_url?: string | null;
}

export type AuditResultState = "valid" | "tampered" | null;
