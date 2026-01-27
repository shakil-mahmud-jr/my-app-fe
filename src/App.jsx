// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import AppLayout from "./layout/AppLayout";

import AdminDashboard from "./pages/AdminDashboard.jsx";
import LandingPage from "./pages/LandingPage";
import CustomerRequestForm from "./pages/RequestForm/RequestForm";
import CustomerRequestList from "./pages/requestForm/RequestFormList";
import SignUp from "./pages/SignUp/SignUp";
import SignIn from "./pages/SignIn/SignIn.jsx";
import AboutPage from "./pages/aboutPage/AboutPage.jsx";
import ContactPage from "./pages/Contact/ContactPage.jsx";
import SettingsPage from "./pages/setting/Setting.jsx";

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/requestForm" element={<CustomerRequestForm />} />
        <Route path="/requestFormList" element={<CustomerRequestList />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/aboutPage" element={<AboutPage />} />
        <Route path="/Contact" element={<ContactPage />} />
        <Route path="/Setting" element={<SettingsPage />} />
      </Routes>
    </AppLayout>
  );
}

export default App;
