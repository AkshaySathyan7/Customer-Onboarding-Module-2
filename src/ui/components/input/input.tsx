import React from "react";

interface InputProps {
  label: string;
  value: string;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({
  label,
  value,
  type = "text",
  disabled = false,
  required = false,
  onChange,
}: InputProps) {
  return (
    <div className="form-field">
      <label>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        value={value}
        disabled={disabled}
        onChange={onChange}
      />
    </div>
  );
}
