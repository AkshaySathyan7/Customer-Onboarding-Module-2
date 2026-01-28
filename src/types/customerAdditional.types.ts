export type OccupationType = "Salaried" | "Self-Employed";

export interface CustomerAdditionalFormData {
  annualIncome: string;
  occupation: OccupationType;
  employerName: string;
  ownsAsset: boolean;
  assetDetails: string;
  hasHomeLoan: boolean;
  homeLoanAmount: string;
  homeLoanCompany: string;
}
