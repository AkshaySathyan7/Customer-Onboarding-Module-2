import React from 'react';
import { colors, spacing, borderRadius } from '../../../constants/variants';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: SelectOption[];
  error?: string;
  required?: boolean;
  fullWidth?: boolean;
}

export const Select: React.FC<SelectProps> = ({ 
  label, 
  options, 
  error, 
  required, 
  fullWidth = false,
  ...props 
}) => {
  return (
    <div style={{ 
      marginBottom: spacing.lg,
      width: fullWidth ? '100%' : 'auto' 
    }}>
      <label style={{
        display: 'block',
        marginBottom: spacing.xs,
        fontSize: '14px',
        fontWeight: 500,
        color: colors.textPrimary,
      }}>
        {label}
        {required && <span style={{ color: colors.danger, marginLeft: 2 }}>*</span>}
      </label>
      <select
        {...props}
        style={{
          width: '100%',
          padding: `${spacing.md} ${spacing.lg}`,
          border: `1px solid ${error ? colors.danger : colors.border}`,
          borderRadius: borderRadius.md,
          fontSize: '14px',
          backgroundColor: 'white',
          cursor: 'pointer',
          transition: 'border-color 0.2s',
          outline: 'none',
          appearance: 'none',
          backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 12px center',
          backgroundSize: '16px',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = colors.borderFocus;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? colors.danger : colors.border;
        }}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p style={{
          color: colors.danger,
          fontSize: '12px',
          marginTop: spacing.xs,
          marginBottom: 0,
        }}>
          {error}
        </p>
      )}
    </div>
  );
};