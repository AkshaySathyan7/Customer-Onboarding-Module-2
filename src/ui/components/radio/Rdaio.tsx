import React from 'react';
import { colors, spacing } from '../../../constants/variants';

interface RadioOption {
  value: string;
  label: string;
}

interface RadioProps {
  label: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export const Radio: React.FC<RadioProps> = ({ 
  label, 
  name, 
  options, 
  value, 
  onChange,
  required 
}) => {
  return (
    <div style={{ marginBottom: spacing.lg }}>
      <label style={{
        display: 'block',
        marginBottom: spacing.md,
        fontSize: '14px',
        fontWeight: 500,
        color: colors.textPrimary,
      }}>
        {label}
        {required && <span style={{ color: colors.danger, marginLeft: 2 }}>*</span>}
      </label>
      <div style={{ display: 'flex', gap: spacing.xl }}>
        {options.map((option) => (
          <div key={option.value} style={{ display: 'flex', alignItems: 'center' }}>
            <input
              type="radio"
              id={`${name}-${option.value}`}
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e.target.value)}
              style={{
                marginRight: spacing.sm,
                width: '16px',
                height: '16px',
                cursor: 'pointer',
              }}
            />
            <label 
              htmlFor={`${name}-${option.value}`}
              style={{
                fontSize: '14px',
                color: colors.textPrimary,
                cursor: 'pointer',
              }}
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};