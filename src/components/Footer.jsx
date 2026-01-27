import React from "react";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaTwitter,
  FaGlobe,
  FaShip,
  FaBoxes,
  FaFileInvoiceDollar
} from "react-icons/fa";

const Footer = () => {

  return (
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded-sm"></div>
                <span className="text-xl font-bold">ShipProxy</span>
              </div>
              <p className="text-gray-300 text-sm">
                Global trade software for import/export businesses.
              </p>
              <div className="flex space-x-3">
                <FaLinkedinIn className="cursor-pointer hover:text-blue-400" />
                <FaTwitter className="cursor-pointer hover:text-blue-400" />
                <FaGlobe className="cursor-pointer hover:text-blue-400" />
              </div>
            </div>

            {/* Links */}

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="font-bold text-white mb-3">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <FaPhone className="text-blue-400" />
                  <span>+1 (800) 555-TRADE</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <FaEnvelope className="text-blue-400" />
                  <span>sales@shipProxy.global</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <FaMapMarkerAlt className="text-blue-400" />
                  <span>Global Offices</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-gray-800 pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">
                © 2024 ShipProxy Global. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                <a href="#" className="hover:text-white">Privacy</a>
                <a href="#" className="hover:text-white">Terms</a>
                <a href="#" className="hover:text-white">GDPR</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;