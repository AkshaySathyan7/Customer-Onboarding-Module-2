import { useCustomerAdditionalForm } from "../hooks/useCustomerAdditionalForm";
import { OCCUPATION_OPTIONS } from "../constants/additional.constants";

import Input from "../../../../ui/components/input/input";
import Select from "../../../../ui/components/select/select";
import Checkbox from "../../../../ui/components/checkbox/Checkbox";
import Button from "../../../../ui/components/button/Button";
import FormLayout from "../../../../ui/components/form-layout/FormLayout";

export default function CustomerAdditionalForm() {
  const { formData, handleChange } = useCustomerAdditionalForm();

  const handleSubmit = () => {
    console.log("Final Submitted Data:", formData);
    alert("Customer Onboarding Completed ✅");
  };

  return (
    <FormLayout title="Customer Additional Information">
      <Input
        label="Annual Income"
        value={formData.annualIncome}
        onChange={(e) => handleChange("annualIncome", e.target.value)}
        required
      />

      <Select
        label="Occupation"
        options={OCCUPATION_OPTIONS}
        value={formData.occupation}
        onChange={(value) => handleChange("occupation", value)}
      />

      {formData.occupation === "Salaried" && (
        <Input
          label="Employer Name"
          value={formData.employerName}
          onChange={(e) => handleChange("employerName", e.target.value)}
          required
        />
      )}

      <Checkbox
        label="Owns Asset"
        checked={formData.ownsAsset}
        onChange={(checked) => handleChange("ownsAsset", checked)}
      />

      {formData.ownsAsset && (
        <Input
          label="Asset Details"
          value={formData.assetDetails}
          onChange={(e) => handleChange("assetDetails", e.target.value)}
          required
        />
      )}

      <Checkbox
        label="Has Home Loan"
        checked={formData.hasHomeLoan}
        onChange={(checked) => handleChange("hasHomeLoan", checked)}
      />

      {formData.hasHomeLoan && (
        <>
          <Input
            label="Home Loan Amount"
            value={formData.homeLoanAmount}
            onChange={(e) =>
              handleChange("homeLoanAmount", e.target.value)
            }
            required
          />
          <Input
            label="Home Loan Company"
            value={formData.homeLoanCompany}
            onChange={(e) =>
              handleChange("homeLoanCompany", e.target.value)
            }
            required
          />
        </>
      )}

      <Button label="Submit" onClick={handleSubmit} />
    </FormLayout>
  );
}
