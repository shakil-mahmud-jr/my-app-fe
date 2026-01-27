import React from 'react';
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const AppLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex">

      {/* Sidebar */}
      <Sidebar />

      {/* Main page content */}
      <div className="flex-1 flex flex-col pl-72">  {/* Sidebar width space */}

        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="flex-1 ">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>

    </div>
  );
};

export default AppLayout;
