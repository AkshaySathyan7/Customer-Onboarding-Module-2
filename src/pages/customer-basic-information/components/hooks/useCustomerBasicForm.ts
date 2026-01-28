import { useState } from "react";
import {type CustomerBasicFormData} from "../../../../types/customerBasic.types";

import { DEFAULT_STATUS } from "../constants/basic.constants";

const calculateAge = (dob: string): number => {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const useCustomerBasicForm = () => {
  const [formData, setFormData] = useState<CustomerBasicFormData>({
    dob: "",
    age: 0,
    maritalStatus: "Single",
    spouseName: "",
    mobileNumber: "",
    status: DEFAULT_STATUS,
  });

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => {
      let updatedData = { ...prev, [name]: value };

      if (name === "dob") {
        updatedData.age = calculateAge(value);
      }

      if (name === "maritalStatus" && value === "Single") {
        updatedData.spouseName = "";
      }

      if (name === "mobileNumber") {
        if (!/^\d{0,10}$/.test(value)) {
          return prev;
        }
      }

      return updatedData;
    });
  };

  return {
    formData,
    handleChange,
  };
};
