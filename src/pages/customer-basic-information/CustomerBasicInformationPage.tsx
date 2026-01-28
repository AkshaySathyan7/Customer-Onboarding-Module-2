import React, { useState } from 'react';
import { Button } from '../../ui/components/button/Button';
import { Toast } from '../../ui/components/toast/toast';
import { CustomerBasicForm } from './components/form/CustomerBasicForm';
import { useCustomerBasicForm } from './components/hooks/useCustomerBasicForm';
//  import { colors } from '../../constants/variants';

interface CustomerBasicInformationPageProps {
  onNext?: () => void;
}

export const CustomerBasicInformationPage: React.FC<CustomerBasicInformationPageProps> = ({ 
  onNext 
}) => {
  const {
    formData,
    errors,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useCustomerBasicForm();

  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
  } | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = handleSubmit(e);
    
    if (isValid) {
      setToast({ message: 'Basic information saved successfully!', type: 'success' });
      if (onNext) {
        setTimeout(() => onNext(), 1500);
      }
    } else {
      setToast({ message: 'Please fix the errors in the form', type: 'error' });
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Customer Basic Information</h1>
        <p>Please fill in the basic details of the customer. Fields marked with * are mandatory.</p>
      </div>

      <div className="form-container">
        <CustomerBasicForm
          formData={formData}
          errors={errors}
          onChange={handleChange}
          onBlur={handleBlur}
        />

        <div className="navigation-buttons">
          <Button variant="outline" type="button">
            Cancel
          </Button>
          <Button 
            variant="primary" 
            type="button"
            onClick={onSubmit}
            style={{ marginLeft: '12px' }}
          >
            Save & Continue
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