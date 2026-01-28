import React from 'react';
import { spacing } from '../../../constants/variants';

interface FormLayoutProps {
  children: React.ReactNode;
  title?: string;
  columns?: 1 | 2;
}

export const FormLayout: React.FC<FormLayoutProps> = ({ 
  children, 
  title, 
  columns = 2 
}) => {
  return (
    <div className="form-layout">
      {title && (
        <h3 style={{ 
          marginBottom: spacing.xl, 
          color: '#374151',
          fontSize: '18px',
          fontWeight: 600 
        }}>
          {title}
        </h3>
      )}
      <div 
        className="form-fields"
        style={{
          display: 'grid',
          gridTemplateColumns: columns === 2 ? '1fr 1fr' : '1fr',
          gap: spacing.xl,
        }}
      >
        {children}
      </div>
    </div>
  );
};