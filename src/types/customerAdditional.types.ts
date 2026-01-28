export interface CustomerAdditionalFormData {
  occupation: 'Salaried' | 'Business' | 'Student' | 'Unemployed' | '';
  annualIncome: string;
  employerName: string;
  designation: string;
  ownAsset: 'Yes' | 'No' | '';
  assetDetails: string;
  hasHomeLoan: 'Yes' | 'No' | '';
  homeLoanAmount: string;
  homeLoanCompany: string;
}

export interface CustomerAdditionalFormErrors {
  annualIncome?: string;
  employerName?: string;
  designation?: string;
  assetDetails?: string;
  homeLoanAmount?: string;
  homeLoanCompany?: string;
}