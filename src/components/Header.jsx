import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaShoppingBag, FaSearch, FaChevronDown } from 'react-icons/fa';
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navigationItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Orders', href: '/orders' },
    { name: 'RequestForm', href: '/requestForm' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/95 shadow-lg backdrop-blur-lg border-b border-gray-100/80'
        : 'bg-white border-b border-gray-100'
    }`}>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 text-sm text-center">
        <p className="font-medium">
          ✨ Free shipping on orders over $50 | Use code: <span className="font-bold">WELCOME10</span>
        </p>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <a 
              href="/" 
              className="flex items-center space-x-2 group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">yB</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:to-purple-700 transition-all duration-300">
                yourBrand
              </span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                    className="flex items-center px-4 py-3 text-gray-800 hover:text-blue-600 font-medium transition-all duration-300 rounded-xl hover:bg-blue-50 group"
                  >
                    {item.name}
                    <FaChevronDown className={`ml-2 text-xs transition-transform duration-300 ${
                      activeDropdown === item.name ? 'rotate-180 text-blue-600' : 'text-gray-400 group-hover:text-blue-600'
                    }`} />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="px-4 py-3 text-gray-800 hover:text-blue-600 font-medium transition-all duration-300 rounded-xl hover:bg-blue-50"
                  >
                    {item.name}
                  </a>
                )}

                {/* Enhanced Dropdown Menu */}
                {item.dropdown && activeDropdown === item.name && (
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 py-4 z-50">
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-gray-100"></div>
                    {productCategories.map((category) => (
                      <a
                        key={category.name}
                        href={category.href}
                        className="flex items-center px-6 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 group"
                        onClick={() => setActiveDropdown(null)}
                      >
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="font-medium">{category.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Right Section */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* Enhanced Search */}
            <div className="relative">
              <div className="relative">

              </div>
            </div>
            {/* Cart */}
            <button className="relative p-3 text-gray-700 hover:text-blue-600 transition-all duration-300 hover:bg-blue-50 rounded-2xl group">
              <FaShoppingBag className="text-xl group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                3
              </span>
            </button>

            {/* Auth Buttons - KEPT EXACTLY AS THEY WERE */}
            <div className="flex items-center space-x-3">
              <a 
                href="/signIn" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 rounded-lg hover:bg-gray-50"
              >
                SignIn
              </a>
              <a 
                href="/signUp" 
                className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                SignUp
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-4">
            {/* Mobile Search */}
            <button className="p-3 text-gray-700 hover:text-blue-600 transition-colors duration-200">
              <FaSearch className="text-lg" />
            </button>

            {/* Mobile Cart */}
            <button className="relative p-3 text-gray-700">
              <FaShoppingBag className="text-lg" />
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
            </button>

            <button 
              className="p-3 text-gray-700 hover:text-blue-600 transition-all duration-300 hover:bg-blue-50 rounded-xl"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? 'max-h-screen opacity-100 py-6' : 'max-h-0 opacity-0'
        } border-t border-gray-200/80`}>
          <div className="flex flex-col space-y-6">
            {/* Mobile Search */}
            <div className="flex items-center bg-gray-100 rounded-xl px-4 py-3">
              <FaSearch className="text-gray-500 text-sm" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="ml-3 bg-transparent border-none outline-none text-gray-700 placeholder-gray-500 flex-1"
              />
            </div>

            {/* Navigation Links */}
            <div className="grid gap-2">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  {item.dropdown ? (
                    <div className="space-y-2">
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === item.name ? null : item.name)}
                        className="flex items-center justify-between w-full py-4 px-4 text-gray-800 font-semibold bg-gray-50 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                      >
                        {item.name}
                        <FaChevronDown className={`text-xs transition-transform duration-300 ${
                          activeDropdown === item.name ? 'rotate-180 text-blue-600' : ''
                        }`} />
                      </button>
                      
                      {/* Mobile Dropdown */}
                      <div className={`transition-all duration-300 overflow-hidden ${
                        activeDropdown === item.name ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className="ml-4 space-y-3 py-2 border-l-2 border-blue-100">
                          {productCategories.map((category) => (
                            <a
                              key={category.name}
                              href={category.href}
                              className="block py-3 px-6 text-gray-600 hover:text-blue-600 font-medium transition-colors duration-200 hover:bg-blue-50 rounded-xl"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {category.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={item.href}
                      className="block py-4 px-4 text-gray-800 font-semibold bg-gray-50 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Auth Buttons - KEPT EXACTLY AS THEY WERE */}
            <div className="pt-6 border-t border-gray-200 space-y-3">
              <Link 
                to="/signIn" 
                className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 rounded-lg hover:bg-gray-50"
                >
                SignIn
                </Link>
              <a 
                href="/signUp" 
                className="block w-full text-center py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                SignUp
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
