export interface InspectionItem {
  id: string;
  shopName: string;
  address: string;
  circle: string;
  tradeType: string;
  licenseNo: string;
  deviceType: string;
  deviceSerial: string;
  lastCalibrationDate: string;
  overdueText?: string;
  riskLevel: "HIGH" | "MEDIUM" | "LOW";
  riskLabel: string;
  riskReason: string;
  distance: string;
  phone: string;
  lat: number;
  lng: number;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
}

export interface DirectiveItem {
  id: string;
  orderRef: string;
  priority: "HIGH" | "STANDARD" | "POLICY";
  priorityLabel: string;
  senderTitle: string;
  senderDept: string;
  senderAvatarBadge: string;
  subject: string;
  messageBody: string;
  timestamp: string;
  targetArea: string;
  targetShopCount: number;
  filterKeyword: string;
  acknowledged: boolean;
  acknowledgedAt?: string;
}

export interface OffenseItem {
  id: string;
  section: string;
  label: string;
  penalty: number;
}

export interface ChallanData {
  challanNo: string;
  timestamp: string;
  trader: InspectionItem;
  totalFine: number;
  offenses: string[];
  seized: boolean;
}
