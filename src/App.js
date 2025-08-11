import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/login";
import Dashboard from "./components/Dashboard";

import AdminLayout from "./components/Layout/AdminLayout";
import InternshipList from "./components/InternShip/InternshipList";
import ConfirmedInterns from "./components/InternShip/ConfirmedInterns";
import InhouseApplication from "./components/InternShip/InhouseApplication";

function App() {
  return (
     <Routes>
      <Route path="/" element={<Login />} />
      
      {/* Wrap dashboard routes inside AdminLayout */}
      <Route element={<AdminLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/internship" element={<InternshipList />} />
        <Route path="/interns" element={<ConfirmedInterns />} />
        <Route path="/inhouse" element={<InhouseApplication />} />
      </Route>
    </Routes>
    
  );
}

export default App;
