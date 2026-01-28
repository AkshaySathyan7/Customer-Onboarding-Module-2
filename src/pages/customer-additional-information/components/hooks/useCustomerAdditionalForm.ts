import { useState } from "react";
import { type CustomerAdditionalFormData } from "../../../../types/customerAdditional.types";

export const useCustomerAdditionalForm = () => {
  const [formData, setFormData] = useState<CustomerAdditionalFormData>({
    annualIncome: "",
    occupation: "Self-Employed",
    employerName: "",
    ownsAsset: false,
    assetDetails: "",
    hasHomeLoan: false,
    homeLoanAmount: "",
    homeLoanCompany: "",
  });

  const handleChange = (name: string, value: string | boolean) => {
    setFormData((prev) => {
      let updatedData = { ...prev, [name]: value };

      if (name === "annualIncome") {
        if (!/^\d*$/.test(value as string)) {
          return prev;
        }
      }

      if (name === "occupation" && value === "Self-Employed") {
        updatedData.employerName = "";
      }

      if (name === "ownsAsset" && value === false) {
        updatedData.assetDetails = "";
      }

      if (name === "hasHomeLoan" && value === false) {
        updatedData.homeLoanAmount = "";
        updatedData.homeLoanCompany = "";
      }

      return updatedData;
    });
  };

  return {
    formData,
    handleChange,
  };
};
