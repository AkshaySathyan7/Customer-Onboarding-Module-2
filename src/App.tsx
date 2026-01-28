import React from 'react';
import CustomerBasicInformation from './pages/customer-basic-information';
import CustomerAdditionalInformation from './pages/customer-additional-information';
import './styles/global.css';

const App: React.FC = () => {
  const getCurrentPage = () => {
    const hash = window.location.hash;
    
    switch (hash) {
      case '#/additional-info':
        return <CustomerAdditionalInformation />;
      case '#/basic-info':
      default:
        return <CustomerBasicInformation />;
    }
  };

  return (
    <div className="app-container">
      {getCurrentPage()}
    </div>
  );
};

export default App;