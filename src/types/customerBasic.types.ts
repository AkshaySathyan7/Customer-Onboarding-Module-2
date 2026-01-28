export type MaritalStatus = "Single" | "Married";
export type CustomerStatus = "Active" | "Inactive";

export interface CustomerBasicFormData {
  dob: string;
  age: number;
  maritalStatus: MaritalStatus;
  spouseName: string;
  mobileNumber: string;
  status: CustomerStatus;
}
