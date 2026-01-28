export const maritalStatusOptions = [
  { value: 'Single', label: 'Single' },
  { value: 'Married', label: 'Married' },
  { value: 'Divorced', label: 'Divorced' },
  { value: 'Widowed', label: 'Widowed' },
];

export const customerStatusOptions = [
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' },
  { value: 'Pending', label: 'Pending' },
];

export const initialFormData = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  age: 0,
  maritalStatus: 'Single' as const,
  spouseName: '',
  mobileNumber: '',
  email: '',
  customerStatus: 'Active' as const,
};