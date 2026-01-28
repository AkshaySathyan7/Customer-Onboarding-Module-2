import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CustomerBasicInformation from "./pages/customer-basic-information";
import CustomerAdditionalInformation from "./pages/customer-additional-information";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/customer-basic-information" />}
        />

        <Route
          path="/customer-basic-information"
          element={<CustomerBasicInformation />}
        />

        <Route
          path="/customer-additional-information"
          element={<CustomerAdditionalInformation />}
        />
      </Routes>
    </BrowserRouter>
  );
}
