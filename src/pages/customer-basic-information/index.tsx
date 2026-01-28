import React from 'react';
import { CustomerBasicInformationPage } from './CustomerBasicInformationPage';

const CustomerBasicInformation: React.FC = () => {
  const handleNext = () => {
    // In a real app, this would navigate to the next page
    console.log('Navigating to additional information page');
    window.location.hash = '#/additional-info';
  };

  return <CustomerBasicInformationPage onNext={handleNext} />;
};

export default CustomerBasicInformation;