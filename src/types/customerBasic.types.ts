export interface CustomerBasicFormData {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  maritalStatus: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  spouseName: string;
  mobileNumber: string;
  email: string;
  customerStatus: 'Active' | 'Inactive' | 'Pending';
}

export interface CustomerBasicFormErrors {
  firstName?: string;
  lastName?: string;
  dateOfBirth?: string;
  mobileNumber?: string;
  email?: string;
  spouseName?: string;
}