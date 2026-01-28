import React from 'react';
import { colors, spacing } from '../../../constants/variants';

interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  name?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ 
  label, 
  checked, 
  onChange,
  disabled = false,
  className = '',
  style = {},
  id,
  name,
}) => {
  return (
    <div 
      style={{ 
        display: 'flex', 
        alignItems: 'center',
        marginBottom: spacing.lg,
        ...style 
      }}
      className={className}
    >
      <input
        type="checkbox"
        id={id}
        name={name}
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        style={{
          marginRight: spacing.sm,
          width: '16px',
          height: '16px',
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
        }}
      />
      <label 
        htmlFor={id}
        style={{
          fontSize: '14px',
          color: disabled ? colors.secondary : colors.textPrimary,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.6 : 1,
        }}
      >
        {label}
      </label>
    </div>
  );
};