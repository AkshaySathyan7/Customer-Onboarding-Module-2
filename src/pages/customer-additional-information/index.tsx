import React from 'react';
import { CustomerAdditionalInformationPage } from './CustomerAdditionalInformationPage';

const CustomerAdditionalInformation: React.FC = () => {
  const handlePrevious = () => {
    console.log('Navigating back to basic information');
    window.location.hash = '#/basic-info';
  };

  const handleComplete = () => {
    console.log('Onboarding completed!');
    alert('Customer onboarding completed successfully!');
  };

  return (
    <CustomerAdditionalInformationPage
      onPrevious={handlePrevious}
      onComplete={handleComplete}
    />
  );
};

export default CustomerAdditionalInformation;