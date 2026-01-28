import React from 'react';
import { colors, spacing, borderRadius } from '../../../constants/variants';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  required?: boolean;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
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
      <input
        {...props}
        style={{
          width: '100%',
          padding: `${spacing.md} ${spacing.lg}`,
          border: `1px solid ${error ? colors.danger : colors.border}`,
          borderRadius: borderRadius.md,
          fontSize: '14px',
          transition: 'border-color 0.2s',
          outline: 'none',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = colors.borderFocus;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = error ? colors.danger : colors.border;
        }}
      />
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