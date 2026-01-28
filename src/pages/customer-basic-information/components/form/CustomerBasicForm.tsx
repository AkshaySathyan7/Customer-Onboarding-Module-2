import React from 'react';
import { FormLayout } from '../../../../ui/components/form-layout/FormLayout';
import { Input } from '../../../../ui/components/input/input';
import { Select } from '../../../../ui/components/select/select';
import { maritalStatusOptions, customerStatusOptions } from '../constants/basic.constants';
import { type CustomerBasicFormData, type CustomerBasicFormErrors } from '../../../../types/customerBasic.types';

interface CustomerBasicFormProps {
  formData: CustomerBasicFormData;
  errors: CustomerBasicFormErrors;
  onChange: (field: keyof CustomerBasicFormData, value: string) => void;
  onBlur: (field: keyof CustomerBasicFormData) => void;
}

export const CustomerBasicForm: React.FC<CustomerBasicFormProps> = ({
  formData,
  errors,
  onChange,
  onBlur,
}) => {
  return (
    <form>
      <FormLayout title="Basic Information">
        <Input
          label="First Name"
          value={formData.firstName}
          onChange={(e) => onChange('firstName', e.target.value)}
          onBlur={() => onBlur('firstName')}
          error={errors.firstName}
          required
        />
        <Input
          label="Last Name"
          value={formData.lastName}
          onChange={(e) => onChange('lastName', e.target.value)}
          onBlur={() => onBlur('lastName')}
          error={errors.lastName}
          required
        />
      </FormLayout>

      <FormLayout title="Personal Details">
        <Input
          label="Date of Birth"
          type="date"
          value={formData.dateOfBirth}
          onChange={(e) => onChange('dateOfBirth', e.target.value)}
          onBlur={() => onBlur('dateOfBirth')}
          error={errors.dateOfBirth}
          required
        />
        <Input
          label="Age"
          value={formData.age.toString()}
          readOnly
          disabled
        />
      </FormLayout>

      <FormLayout>
        <Select
          label="Marital Status"
          value={formData.maritalStatus}
          onChange={(e) => onChange('maritalStatus', e.target.value)}
          options={maritalStatusOptions}
        />
        {formData.maritalStatus === 'Married' && (
          <Input
            label="Spouse Name"
            value={formData.spouseName}
            onChange={(e) => onChange('spouseName', e.target.value)}
            onBlur={() => onBlur('spouseName')}
            error={errors.spouseName}
            required
          />
        )}
      </FormLayout>

      <FormLayout title="Contact Information">
        <Input
          label="Mobile Number"
          value={formData.mobileNumber}
          onChange={(e) => onChange('mobileNumber', e.target.value)}
          onBlur={() => onBlur('mobileNumber')}
          error={errors.mobileNumber}
          required
        />
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => onChange('email', e.target.value)}
          onBlur={() => onBlur('email')}
          error={errors.email}
        />
      </FormLayout>

      <FormLayout columns={1}>
        <Select
          label="Customer Status"
          value={formData.customerStatus}
          onChange={(e) => onChange('customerStatus', e.target.value)}
          options={customerStatusOptions}
        />
      </FormLayout>
    </form>
  );
};