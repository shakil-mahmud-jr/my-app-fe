// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage";
import CustomerRequestForm from "./pages/RequestForm/RequestForm";
import CustomerRequestList from "./pages/requestForm/RequestFormList";
import SignUp from "./pages/SignUp/SignUp";
import SignIn from "./pages/SignIn/SignIn.jsx";

function App() {
  return (
    <AppLayout>
      <Routes>

        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/requestForm" element={<CustomerRequestForm />} />
        <Route path="/requestFormList" element={<CustomerRequestList />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        
        {/* Add these routes for the missing pages */}
        <Route path="/about" element={<div>About Page - Create this component</div>} />
        <Route path="/contact" element={<div>Contact Page - Create this component</div>} />
        <Route path="/orders" element={<div>Orders Page - Create this component</div>} />
      </Routes>
    </AppLayout>
  );
}

export default App;