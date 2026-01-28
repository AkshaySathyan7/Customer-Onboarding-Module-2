import React from 'react';
import { FormLayout } from '../../../../ui/components/form-layout/FormLayout';
import { Input } from '../../../../ui/components/input/input';
import { Select } from '../../../../ui/components/select/select';
import { Radio } from '../../../../ui/components/radio/Rdaio';
import { occupationOptions, yesNoOptions } from '../../components/constants/additional.constants';
import { type CustomerAdditionalFormData, type CustomerAdditionalFormErrors } from '../../../../types/customerAdditional.types';

interface CustomerAdditionalFormProps {
  formData: CustomerAdditionalFormData;
  errors: CustomerAdditionalFormErrors;
  onChange: (field: keyof CustomerAdditionalFormData, value: string) => void;
  onBlur: (field: keyof CustomerAdditionalFormData) => void;
}

export const CustomerAdditionalForm: React.FC<CustomerAdditionalFormProps> = ({
  formData,
  errors,
  onChange,
  onBlur,
}) => {
  return (
    <form>
      <FormLayout title="Employment & Income Details">
        <Select
          label="Occupation"
          value={formData.occupation}
          onChange={(e) => onChange('occupation', e.target.value)}
          options={occupationOptions}
          required
        />
        <Input
          label="Annual Income"
          value={formData.annualIncome}
          onChange={(e) => onChange('annualIncome', e.target.value)}
          onBlur={() => onBlur('annualIncome')}
          error={errors.annualIncome}
          required
        />
      </FormLayout>

      {formData.occupation === 'Salaried' && (
        <FormLayout title="Employer Details (Required for Salaried)">
          <Input
            label="Employer Name"
            value={formData.employerName}
            onChange={(e) => onChange('employerName', e.target.value)}
            onBlur={() => onBlur('employerName')}
            error={errors.employerName}
            required
          />
          <Input
            label="Designation"
            value={formData.designation}
            onChange={(e) => onChange('designation', e.target.value)}
            onBlur={() => onBlur('designation')}
            error={errors.designation}
            required
          />
        </FormLayout>
      )}

      <FormLayout columns={1}>
        <Radio
          label="Do you own any assets?"
          name="ownAsset"
          options={yesNoOptions}
          value={formData.ownAsset}
          onChange={(value) => onChange('ownAsset', value)}
          required
        />
      </FormLayout>

      {formData.ownAsset === 'Yes' && (
        <FormLayout columns={1}>
          <Input
            label="Asset Details"
            value={formData.assetDetails}
            onChange={(e) => onChange('assetDetails', e.target.value)}
            onBlur={() => onBlur('assetDetails')}
            error={errors.assetDetails}
            required
            fullWidth
          />
        </FormLayout>
      )}

      <FormLayout columns={1}>
        <Radio
          label="Do you have any home loan?"
          name="hasHomeLoan"
          options={yesNoOptions}
          value={formData.hasHomeLoan}
          onChange={(value) => onChange('hasHomeLoan', value)}
        />
      </FormLayout>

      {formData.hasHomeLoan === 'Yes' && (
        <FormLayout title="Home Loan Details (Required if Home Loan is Yes)">
          <Input
            label="Home Loan Amount"
            value={formData.homeLoanAmount}
            onChange={(e) => onChange('homeLoanAmount', e.target.value)}
            onBlur={() => onBlur('homeLoanAmount')}
            error={errors.homeLoanAmount}
            required
          />
          <Input
            label="Home Loan Company"
            value={formData.homeLoanCompany}
            onChange={(e) => onChange('homeLoanCompany', e.target.value)}
            onBlur={() => onBlur('homeLoanCompany')}
            error={errors.homeLoanCompany}
            required
          />
        </FormLayout>
      )}
    </form>
  );
};