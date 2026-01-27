import React, { useState } from 'react';
import { FaBars, FaTimes, FaShoppingBag, FaSearch, FaChevronDown } from 'react-icons/fa';
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigationItems = [
    { name: 'Home', href: '/' },
    { name: 'Request Form', href: '/requestForm' },
    { name: 'Request Form List', href: '/requestFormList' },
    { name: 'Contact', href: '/contact' },
    { name: "About our Company", href: '/aboutPage' },
    { name: "Setting", href: '/setting' },
  ];

  return (
      <aside className="fixed top-0 left-0 h-full w-72 bg-gradient-to-br from-gray-900 to-gray-800 shadow-2xl z-50 flex flex-col border-r border-white/10">
        <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
          <a href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">SP</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            ShipProxy
          </span>
          </a>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-3 text-gray-400 hover:text-white">
            {isMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          <div className="grid gap-2">
            {navigationItems.map((item) => (
                <div key={item.name}>
                  {!item.dropdown ? (
                      <a
                          href={item.href}
                          className="block py-4 px-4 text-gray-300 font-semibold bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-cyan-500/20 hover:text-white hover:border-cyan-500/30 transition-all duration-300"
                      >
                        {item.name}
                      </a>
                  ) : (
                      <div className="space-y-2">
                        <button
                            onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                            className="flex items-center justify-between w-full py-4 px-4 text-gray-300 font-semibold bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-cyan-500/20 hover:text-white hover:border-cyan-500/30 transition-all duration-300"
                        >
                          {item.name}
                          <FaChevronDown
                              className={`text-xs transition-transform duration-300 ${
                                  activeDropdown === item.name ? 'rotate-180 text-cyan-400' : 'text-gray-400'
                              }`}
                          />
                        </button>
                      </div>
                  )}
                </div>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <Link
                to="/signIn"
                className="px-4 py-2 text-gray-300 hover:text-white font-medium transition-colors duration-200 rounded-lg hover:bg-white/10 flex justify-center"
            >
              SignIn
            </Link>

            <a
                href="/signUp"
                className="block text-center py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
            >
              SignUp
            </a>
          </div>

        </div>
      </aside>
  );
};

export default Sidebar;