import React from 'react';
import { colors, spacing, borderRadius } from '../../../constants/variants';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  fullWidth = false,
  ...props 
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary,
          color: colors.white,
          border: 'none',
          hoverBackgroundColor: colors.primaryHover,
        };
      case 'secondary':
        return {
          backgroundColor: colors.secondary,
          color: colors.white,
          border: 'none',
          hoverBackgroundColor: '#4b5563',
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: colors.primary,
          border: `1px solid ${colors.primary}`,
          hoverBackgroundColor: '#eff6ff',
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <button
      {...props}
      style={{
        padding: `${spacing.md} ${spacing.xl}`,
        borderRadius: borderRadius.md,
        fontSize: '14px',
        fontWeight: 500,
        cursor: 'pointer',
        transition: 'all 0.2s',
        width: fullWidth ? '100%' : 'auto',
        minWidth: '120px',
        ...styles,
      }}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = styles.hoverBackgroundColor;
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = styles.backgroundColor || 'transparent';
      }}
    >
      {children}
    </button>
  );
};