import React, { useState } from 'react';
import { Button } from '../../ui/components/button/Button';
import { Toast } from '../../ui/components/toast/toast';
import { CustomerAdditionalForm } from './components/form/CustomerAdditionalForm';
import { useCustomerAdditionalForm } from './components/hooks/useCustomerAdditionalForm';

interface CustomerAdditionalInformationPageProps {
  onPrevious?: () => void;
  onComplete?: () => void;
}

export const CustomerAdditionalInformationPage: React.FC<CustomerAdditionalInformationPageProps> = ({ 
  onPrevious,
  onComplete 
}) => {
  const {
    formData,
    errors,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useCustomerAdditionalForm();

  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
  } | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = handleSubmit(e);
    
    if (isValid) {
      setToast({ message: 'Additional information saved successfully!', type: 'success' });
      if (onComplete) {
        setTimeout(() => onComplete(), 1500);
      }
    } else {
      setToast({ message: 'Please fix the errors in the form', type: 'error' });
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Customer Additional Information</h1>
        <p>Please provide additional financial and employment details. Conditional fields will appear based on your selections.</p>
      </div>

      <div className="form-container">
        <CustomerAdditionalForm
          formData={formData}
          errors={errors}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <div className="navigation-buttons">
          <Button 
            variant="outline" 
            type="button"
            onClick={onPrevious}
          >
            Back
          </Button>
          <Button 
            variant="primary" 
            type="button"
            onClick={onSubmit}
            style={{ marginLeft: '12px' }}
          >
            Complete Onboarding
          </Button>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};