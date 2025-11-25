import React from "react";
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaLinkedinIn, 
  FaTwitter, 
  FaInstagram,
  FaArrowRight,
  FaShieldAlt,
  FaAward,
  FaHeadset
} from "react-icons/fa";

const Footer = () => {
  const footerSections = [
    {
      title: "Solutions",
      links: [
        "Digital Transformation",
        "Strategic Consulting",
        "Executive Leadership",
        "Enterprise Security",
        "Cloud Migration",
        "Process Automation"
      ]
    },
    {
      title: "Industries",
      links: [
        "Financial Services",
        "Healthcare",
        "Technology",
        "Manufacturing",
        "Retail & E-commerce",
        "Energy & Utilities"
      ]
    },
    {
      title: "Company",
      links: [
        "About Us",
        "Leadership Team",
        "Case Studies",
        "Careers",
        "News & Insights",
        "Contact"
      ]
    },
    {
      title: "Resources",
      links: [
        "White Papers",
        "Industry Reports",
        "Webinars",
        "Blog",
        "Client Portal",
        "Support Center"
      ]
    }
  ];

  const certifications = [
    { name: "ISO 27001 Certified", icon: <FaShieldAlt /> },
    { name: "Forbes Advisor", icon: <FaAward /> },
    { name: "24/7 Premium Support", icon: <FaHeadset /> }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-blue-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-amber-500/5 rounded-full -translate-x-36 -translate-y-36"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full translate-x-48 translate-y-48"></div>
      
      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-6 py-20">
          {/* Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Company Info */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-4 h-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
                  <div className="absolute -inset-1 bg-amber-500/20 rounded-full blur-sm"></div>
                </div>
                <span className="text-2xl font-light tracking-widest">ELITE</span>
                <div className="w-px h-6 bg-gradient-to-b from-transparent via-amber-400 to-transparent opacity-60"></div>
                <span className="text-sm font-light tracking-widest text-amber-300">CONSULTING</span>
              </div>
              
              <p className="text-gray-300 font-light leading-relaxed max-w-md text-lg">
                Transforming enterprises through strategic innovation and unparalleled execution excellence. 
                Partner with us to redefine your industry leadership.
              </p>
              
              <div className="flex space-x-4">
                {[FaLinkedinIn, FaTwitter, FaInstagram].map((Icon, index) => (
                  <button 
                    key={index}
                    className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-amber-500 transform hover:scale-110 transition-all duration-300 group border border-white/10"
                  >
                    <Icon className="text-white text-sm group-hover:text-white transition-colors duration-300" />
                  </button>
                ))}
              </div>
            </div>
            
            {/* Newsletter */}
            <div className="space-y-6">
              <h3 className="text-2xl font-light text-white">Stay Informed</h3>
              <p className="text-gray-300 font-light leading-relaxed">
                Subscribe to receive exclusive insights and strategic updates from our executive team.
              </p>
              
              <div className="flex bg-white/5 backdrop-blur-lg rounded-2xl p-2 border border-white/10">
                <input
                  type="email"
                  placeholder="Enter your corporate email"
                  className="flex-1 px-6 py-4 bg-transparent text-white placeholder-gray-400 focus:outline-none font-light"
                />
                <button className="bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-4 rounded-xl font-light hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2">
                  <span>Subscribe</span>
                  <FaArrowRight className="text-sm" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-light text-lg text-white mb-6 relative">
                  {section.title}
                  <div className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gradient-to-r from-amber-500 to-orange-500"></div>
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href="#" 
                        className="text-gray-300 font-light hover:text-amber-400 transition-all duration-300 flex items-center space-x-2 group"
                      >
                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span>{link}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          {/* Certifications */}
          <div className="border-t border-gray-800 pt-12">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex flex-wrap items-center gap-8">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-3 text-amber-400">
                    <div className="text-lg">{cert.icon}</div>
                    <span className="font-light text-sm">{cert.name}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center space-x-8 text-sm font-light text-gray-300">
                <span>Privacy Policy</span>
                <span>Terms of Service</span>
                <span>Cookie Policy</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container mx-auto px-6 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
              <div className="text-gray-400 font-light text-sm">
                © 2024 Elite Consulting Group. All rights reserved. | Excellence in Enterprise Transformation
              </div>
              
              <div className="flex items-center space-x-6 text-sm font-light text-gray-400">
                <div className="flex items-center space-x-2">
                  <FaMapMarkerAlt className="text-amber-400 text-xs" />
                  <span>Global Headquarters: New York, London, Singapore</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;