import React, { useEffect } from 'react';
import { colors, spacing, borderRadius } from '../../../constants/variants';

interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({ 
  message, 
  type, 
  onClose, 
  duration = 3000 
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const getBackgroundColor = () => {
    switch (type) {
      case 'success': return colors.success;
      case 'error': return colors.danger;
      case 'info': return colors.primary;
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: spacing.xl,
      right: spacing.xl,
      backgroundColor: getBackgroundColor(),
      color: colors.white,
      padding: `${spacing.lg} ${spacing.xl}`,
      borderRadius: borderRadius.md,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      zIndex: 1000,
      minWidth: '300px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: colors.white,
          fontSize: '20px',
          cursor: 'pointer',
          marginLeft: spacing.lg,
          padding: 0,
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        ×
      </button>
    </div>
  );
};