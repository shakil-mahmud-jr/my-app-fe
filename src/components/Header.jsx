import React from "react";
import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaCog,
  FaQuestionCircle,
  FaChevronDown,
  FaGlobe,
  FaShip,
  FaChartLine,
  FaEnvelope,
  FaCalendarAlt,
  FaFilter
} from "react-icons/fa";

const Header = () => {
  return (
      <header className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-white/10 shadow-2xl">
        <div className="px-8 py-4 flex items-center justify-between">
          {/* Center Section: Search & Filters */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaSearch className="text-gray-500 group-hover:text-cyan-400 transition-colors duration-300" />
              </div>
              <input
                  type="text"
                  placeholder="Search shipments, invoices, customs docs..."
                  className="w-full pl-12 pr-32 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                <button className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300">
                  <FaFilter className="text-xs" />
                  Filters
                </button>
              </div>
            </div>
          </div>

          {/* Right Section: User & Controls */}
          <div className="flex items-center space-x-3">

            {/* Quick Actions */}
            <div className="hidden md:flex items-center space-x-2">
              {/* Date */}
              <div className="flex items-center space-x-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300 cursor-pointer">
                <FaCalendarAlt className="text-sm" />
                <span className="text-sm font-medium">Dec 15, 2024</span>
              </div>

              {/* Notifications */}
              <button className="relative p-2.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300 group">
                <FaBell className="text-lg group-hover:text-cyan-400" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-ping"></span>
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full"></span>
              </button>

              {/* Help */}
              <button className="hidden xl:flex items-center space-x-2 px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-300">
                <FaQuestionCircle className="text-green-400" />
                <span className="text-sm font-medium">Help</span>
              </button>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-8 bg-white/10"></div>

            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <div className="text-right hidden md:block">
                <p className="text-white font-semibold text-sm">John Smith</p>
                <p className="text-gray-400 text-xs">Global Operations Manager</p>
              </div>

              <div className="relative group">
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 p-0.5">
                    <div className="w-full h-full bg-gray-900 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                      JS
                    </div>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl blur-sm opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                </div>

                {/* Dropdown indicator */}
                <div className="absolute -bottom-1.5 -right-1.5 w-5 h-5 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center border-2 border-gray-900 shadow-lg">
                  <FaChevronDown className="text-white text-xs group-hover:rotate-180 transition-transform duration-300" />
                </div>

                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-2 w-56 bg-gray-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="p-3 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                        JS
                      </div>
                      <div>
                        <p className="text-white font-semibold">John Smith</p>
                        <p className="text-gray-400 text-xs">john@tradefow.global</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-2 space-y-1">
                    <div className="pt-2 border-t border-white/10">
                      <button className="w-full px-4 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg text-sm transition-colors duration-200">
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="lg:hidden px-6 pb-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-gray-500" />
            </div>
            <input
                type="text"
                placeholder="Search shipments..."
                className="w-full pl-12 pr-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
            <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-cyan-400">
              <FaFilter className="text-sm" />
            </button>
          </div>
        </div>
      </header>
  );
};

export default Header;