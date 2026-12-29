export type Lang = "en" | "bn";

export type VerificationStatus =
  | "authentic"
  | "near_expiry"
  | "recalled"
  | "counterfeit";

export interface JourneyStep {
  stage: string;
  stageBn: string;
  location: string;
  timestamp: string;
  verifiedBy: string;
  status: "passed" | "warning" | "failed";
}

export interface MedicineRecord {
  id: string;
  sku: string;
  barcode: string;
  serialCode: string;
  name: string;
  genericName: string;
  dosageForm: string;
  category:
    | "Antibiotics"
    | "Analgesics"
    | "Cardiovascular"
    | "Antidiabetic"
    | "Gastrointestinal"
    | "Respiratory"
    | "Injectables";
  manufacturer: string;
  batchNumber: string;
  mfgDate: string;
  expiryDate: string;
  storageCondition: string;
  supplier: string;
  erpLocation: string;
  sellingPrice: number;
  stockQty: number;
  verificationStatus: VerificationStatus;
  trustScore: number;
  scanCount: number;
  maxExpectedScans: number;
  lastScanLocation: string;
  coldChainCompliant: boolean;
  regulatoryApproval: string;
  issueSummary?: string;
  issueSummaryBn?: string;
  recommendedAction: string;
  recommendedActionBn: string;
  journey: JourneyStep[];
}

export interface CounterfeitReport {
  id: string;
  code: string;
  medicineName: string;
  pharmacyName: string;
  location: string;
  notes: string;
  reporterPhone: string;
  submittedAt: string;
}

export interface BranchInfo {
  id: string;
  name: string;
  code: string;
  city: string;
  address: string;
  phone: string;
  manager: string;
  activeDoctors: number;
  dailyPatients: number;
  diagnosticReferrals: number;
  monthlyVerifiedPacks: number;
  status: "Operational" | "Maintenance";
}
