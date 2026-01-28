import { useState } from 'react';
import { type CustomerAdditionalFormData, type CustomerAdditionalFormErrors } from '../../../../types/customerAdditional.types';

export const useCustomerAdditionalForm = () => {
  const [formData, setFormData] = useState<CustomerAdditionalFormData>({
    occupation: '',
    annualIncome: '',
    employerName: '',
    designation: '',
    ownAsset: '',
    assetDetails: '',
    hasHomeLoan: '',
    homeLoanAmount: '',
    homeLoanCompany: '',
  });

  const [errors, setErrors] = useState<CustomerAdditionalFormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: keyof CustomerAdditionalFormData, value: string) => {
    switch (name) {
      case 'annualIncome':
        if (!value) return 'Annual Income is required';
        if (!/^\d+$/.test(value)) return 'Annual Income must contain numbers only';
        return '';
      case 'employerName':
        if (formData.occupation === 'Salaried' && !value.trim()) {
          return 'Employer name is required for salaried occupation';
        }
        return '';
      case 'designation':
        if (formData.occupation === 'Salaried' && !value.trim()) {
          return 'Designation is required for salaried occupation';
        }
        return '';
      case 'assetDetails':
        if (formData.ownAsset === 'Yes' && !value.trim()) {
          return 'Asset details are required when Own Asset is Yes';
        }
        return '';
      case 'homeLoanAmount':
        if (formData.hasHomeLoan === 'Yes') {
          if (!value) return 'Home loan amount is required';
          if (!/^\d+$/.test(value)) return 'Home loan amount must contain numbers only';
        }
        return '';
      case 'homeLoanCompany':
        if (formData.hasHomeLoan === 'Yes' && !value.trim()) {
          return 'Home loan company is required';
        }
        return '';
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors: CustomerAdditionalFormErrors = {};
    
    // Only validate fields that can have errors (match the CustomerAdditionalFormErrors type)
    const fieldsToValidate: (keyof CustomerAdditionalFormErrors)[] = [
      'annualIncome',
      'employerName',
      'designation',
      'assetDetails',
      'homeLoanAmount',
      'homeLoanCompany',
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

  const handleChange = (field: keyof CustomerAdditionalFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear dependent fields when parent field changes
    if (field === 'occupation' && value !== 'Salaried') {
      setFormData(prev => ({ 
        ...prev, 
        employerName: '', 
        designation: '' 
      }));
      setErrors(prev => ({ 
        ...prev, 
        employerName: '', 
        designation: '' 
      }));
    }
    
    if (field === 'ownAsset' && value !== 'Yes') {
      setFormData(prev => ({ ...prev, assetDetails: '' }));
      setErrors(prev => ({ ...prev, assetDetails: '' }));
    }
    
    if (field === 'hasHomeLoan' && value !== 'Yes') {
      setFormData(prev => ({ 
        ...prev, 
        homeLoanAmount: '', 
        homeLoanCompany: '' 
      }));
      setErrors(prev => ({ 
        ...prev, 
        homeLoanAmount: '', 
        homeLoanCompany: '' 
      }));
    }
    
    // Only validate if the field has been touched and is in the error type
    if (touched[field] && field in errors) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleBlur = (field: keyof CustomerAdditionalFormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // Only validate fields that can have errors
    const errorFields: (keyof CustomerAdditionalFormErrors)[] = [
      'annualIncome',
      'employerName',
      'designation',
      'assetDetails',
      'homeLoanAmount',
      'homeLoanCompany',
    ];
    
    if (errorFields.includes(field as keyof CustomerAdditionalFormErrors)) {
      const error = validateField(field, formData[field] as string);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all relevant fields as touched for validation
    const fieldsToTouch = [
      'annualIncome',
      'employerName',
      'designation',
      'assetDetails',
      'homeLoanAmount',
      'homeLoanCompany',
    ];
    
    const touchedState: Record<string, boolean> = {};
    fieldsToTouch.forEach(field => {
      touchedState[field] = true;
    });
    setTouched(touchedState);

    if (validateForm()) {
      console.log('Additional form submitted:', formData);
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