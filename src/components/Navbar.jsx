import React, { useState, useEffect } from "react";
import { 
  FaSearch, 
  FaUser, 
  FaShoppingBag, 
  FaBars,
  FaTimes
} from "react-icons/fa";

const Navbar = ({ 
  categories = [],
  onSearchClick,
  onUserClick,
  onCartClick,
  cartItemsCount = 0
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Default categories if none provided
  const defaultCategories = [
    { id: "all", name: "All Products" },
    { id: "backpacks", name: "Backpacks" },
    { id: "laptop-bags", name: "Laptop Bags" },
    { id: "travel", name: "Travel" },
    { id: "accessories", name: "Accessories" }
  ];

  const displayCategories = categories.length > 0 ? categories : defaultCategories;

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchClick = () => {
    if (onSearchClick) {
      onSearchClick();
    } else {
      console.log("Search clicked");
    }
  };

  const handleUserClick = () => {
    if (onUserClick) {
      onUserClick();
    } else {
      console.log("User clicked");
    }
  };

  const handleCartClick = () => {
    if (onCartClick) {
      onCartClick();
    } else {
      console.log("Cart clicked");
    }
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100' 
        : 'bg-white'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-gray-900">
              Backpack<span className="text-blue-600">Bang</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {displayCategories.map(category => (
              <a
                key={category.id}
                href="#"
                className="text-gray-700 hover:text-blue-600 font-medium transition-all duration-300"
              >
                {category.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <button 
              onClick={handleSearchClick}
              className="p-2 text-gray-600 hover:text-blue-600 transition-all duration-300 rounded-full hover:bg-gray-100"
            >
              <FaSearch size={18} />
            </button>
            <button 
              onClick={handleUserClick}
              className="p-2 text-gray-600 hover:text-blue-600 transition-all duration-300 rounded-full hover:bg-gray-100"
            >
              <FaUser size={18} />
            </button>
            <button 
              onClick={handleCartClick}
              className="p-2 text-gray-600 hover:text-blue-600 transition-all duration-300 rounded-full hover:bg-gray-100 relative"
            >
              <FaShoppingBag size={18} />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 bg-white">
            <div className="flex flex-col space-y-4">
              {displayCategories.map(category => (
                <a
                  key={category.id}
                  href="#"
                  className="text-gray-700 hover:text-blue-600 font-medium py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </a>
              ))}
              <div className="flex items-center justify-center space-x-4 pt-4 border-t border-gray-200">
                <button 
                  onClick={handleSearchClick}
                  className="p-3 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                >
                  <FaSearch size={18} />
                </button>
                <button 
                  onClick={handleUserClick}
                  className="p-3 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                >
                  <FaUser size={18} />
                </button>
                <button 
                  onClick={handleCartClick}
                  className="p-3 text-gray-600 hover:text-blue-600 transition-colors duration-200 relative"
                >
                  <FaShoppingBag size={18} />
                  {cartItemsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                      {cartItemsCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;