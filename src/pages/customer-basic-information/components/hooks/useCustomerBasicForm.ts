import { useState, useEffect } from 'react';
import { type CustomerBasicFormData, type CustomerBasicFormErrors } from '../../../../types/customerBasic.types';

export const useCustomerBasicForm = () => {
  const [formData, setFormData] = useState<CustomerBasicFormData>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    age: 0,
    maritalStatus: 'Single',
    spouseName: '',
    mobileNumber: '',
    email: '',
    customerStatus: 'Active',
  });

  const [errors, setErrors] = useState<CustomerBasicFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Auto-calculate age from DOB
  useEffect(() => {
    if (formData.dateOfBirth) {
      const birthDate = new Date(formData.dateOfBirth);
      const today = new Date();
      let calculatedAge = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        calculatedAge--;
      }

      setFormData(prev => ({ ...prev, age: calculatedAge }));
    }
  }, [formData.dateOfBirth]);

  const validateField = (name: keyof CustomerBasicFormData, value: string) => {
    switch (name) {
      case 'firstName':
        return !value.trim() ? 'First name is required' : '';
      case 'lastName':
        return !value.trim() ? 'Last name is required' : '';
      case 'dateOfBirth':
        if (!value) return 'Date of Birth is required';
        const dob = new Date(value);
        const today = new Date();
        if (dob > today) return 'Date of Birth cannot be in the future';
        return '';
      case 'mobileNumber':
        if (!/^\d{10}$/.test(value)) return 'Mobile number must be exactly 10 digits';
        return '';
      case 'email':
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
        return '';
      case 'spouseName':
        if (formData.maritalStatus === 'Married' && !value.trim()) {
          return 'Spouse name is required when married';
        }
        return '';
      default:
        return '';
    }
  };

   const validateForm = () => {
    const newErrors: CustomerBasicFormErrors = {};
    
    // Only validate fields that can have errors
    const fieldsToValidate: (keyof CustomerBasicFormErrors)[] = [
      'firstName',
      'lastName',
      'dateOfBirth',
      'mobileNumber',
      'email',
      'spouseName',
    ];
    
    fieldsToValidate.forEach(fieldName => {
      const error = validateField(fieldName, formData[fieldName] as string);
      if (error) {
        newErrors[fieldName] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof CustomerBasicFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleBlur = (field: keyof CustomerBasicFormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field] as string);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      firstName: true,
      lastName: true,
      dateOfBirth: true,
      mobileNumber: true,
      email: true,
      spouseName: true,
    });

    if (validateForm()) {
      console.log('Form submitted:', formData);
      return true;
    }
    return false;
  };

  return {
    formData,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    validateForm,
  };
};