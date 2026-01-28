import { useNavigate } from "react-router-dom";
import { useCustomerBasicForm } from "../hooks/useCustomerBasicForm";
import { MARITAL_STATUS_OPTIONS } from "../constants/basic.constants";

import Input from "../../../../ui/components/input/input";
import Select from "../../../../ui/components/select/select";
import Button from "../../../../ui/components/button/Button";
import FormLayout from "../../../../ui/components/form-layout/FormLayout";

export default function CustomerBasicForm() {
  const { formData, handleChange } = useCustomerBasicForm();
  const navigate = useNavigate();

  const handleNext = () => {
    // later this can be API call
    navigate("/customer-additional-information");
  };

  return (
    <FormLayout title="Customer Basic Information">
      <Input
        label="Date of Birth"
        type="date"
        value={formData.dob}
        onChange={(e) => handleChange("dob", e.target.value)}
        required
      />

      {/* <Input label="Age" value={formData.age.toString()} disabled /> */}

      <Select
        label="Marital Status"
        options={MARITAL_STATUS_OPTIONS}
        value={formData.maritalStatus}
        onChange={(value) => handleChange("maritalStatus", value)}
      />

      {formData.maritalStatus === "Married" && (
        <Input
          label="Spouse Name"
          value={formData.spouseName}
          onChange={(e) => handleChange("spouseName", e.target.value)}
          required
        />
      )}

      <Input
        label="Mobile Number"
        value={formData.mobileNumber}
        onChange={(e) => handleChange("mobileNumber", e.target.value)}
        required
      />

      {/* <Input label="Customer Status" value={formData.status} disabled /> */}

      <Button label="Next" onClick={handleNext} />
    </FormLayout>
  );
}
