import React, { useState } from "react";
import { 
  FaUsers, 
  FaDollarSign, 
  FaChartPie, 
  FaTasks, 
  FaArrowUp, 
  FaArrowDown, 
  FaSearch, 
  FaBell, 
  FaCog,
  FaBars,
  FaTimes
} from "react-icons/fa";

const Dashboard = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const statsData = [
    {
      icon: FaUsers,
      title: "Total Customers",
      value: "345,678",
      change: "+12.5%",
      trend: "up",
      period: "Feb 1 - Apr 1, 2024",
      color: "blue"
    },
    {
      icon: FaDollarSign,
      title: "Revenue",
      value: "$43,594",
      change: "+8.2%",
      trend: "up",
      period: "Monthly revenue",
      color: "green"
    },
    {
      icon: FaChartPie,
      title: "Traffic Share",
      value: "25.4%",
      change: "-3.4%",
      trend: "down",
      period: "This Month",
      color: "yellow"
    },
    {
      icon: FaTasks,
      title: "Tasks",
      value: "112",
      change: "+24.1%",
      trend: "up",
      period: "Pending tasks",
      color: "red"
    }
  ];

  const topOrders = [
    { name: "Premium Subscription", value: "$299.99", growth: "+12%" },
    { name: "Enterprise License", value: "$599.99", growth: "+8%" },
    { name: "Basic Plan", value: "$99.99", growth: "+15%" },
    { name: "Add-on Services", value: "$149.99", growth: "+5%" }
  ];

  const recentActivities = [
    { action: "New user registration", time: "2 min ago", status: "success" },
    { action: "Payment received", time: "15 min ago", status: "success" },
    { action: "System update", time: "1 hour ago", status: "info" },
    { action: "Failed login attempt", time: "2 hours ago", status: "warning" }
  ];

  const performanceMetrics = [
    { label: "Customer Satisfaction", value: "92%", width: "92%" },
    { label: "Revenue Target", value: "78%", width: "78%" },
    { label: "Task Completion", value: "86%", width: "86%" }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: { bg: "bg-blue-50", text: "text-blue-600" },
      green: { bg: "bg-green-50", text: "text-green-600" },
      yellow: { bg: "bg-yellow-50", text: "text-yellow-600" },
      red: { bg: "bg-red-50", text: "text-red-600" }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white shadow-sm border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
            <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition">
              <FaBell size={18} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              A
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="mt-4 relative">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-lg border-b border-gray-200 p-4">
          <div className="space-y-2">
            <button className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition">
              Settings
            </button>
            <button className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition">
              Profile
            </button>
            <button className="w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 rounded-lg transition">
              Help
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="p-4 lg:p-6">
        {/* Desktop Header */}
        <div className="hidden lg:flex justify-between items-center mb-6 lg:mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
            <p className="text-gray-500 text-sm mt-1">Welcome back, Admin! Here's what's happening today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm lg:text-base"
              />
            </div>
            <button className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition">
              <FaBell size={18} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition">
              <FaCog size={18} />
            </button>
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
              A
            </div>
          </div>
        </div>

        {/* Stats Widgets - Optimized for mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
          {statsData.map((stat, index) => {
            const colorClasses = getColorClasses(stat.color);
            return (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 lg:p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-3 lg:mb-4">
                  <div className={`p-2 lg:p-3 rounded-lg ${colorClasses.bg}`}>
                    <stat.icon size={18} className={colorClasses.text} />
                  </div>
                  <span className={`text-sm font-medium flex items-center ${
                    stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.trend === 'up' ? <FaArrowUp size={10} className="mr-1" /> : <FaArrowDown size={10} className="mr-1" />}
                    {stat.change}
                  </span>
                </div>
                <h4 className="text-gray-500 text-xs lg:text-sm font-medium uppercase tracking-wide">
                  {stat.title}
                </h4>
                <p className="text-xl lg:text-2xl font-bold text-gray-800 my-1 lg:my-2">
                  {stat.value}
                </p>
                <span className="text-gray-400 text-xs">
                  {stat.period}
                </span>
              </div>
            );
          })}
        </div>

        {/* Charts Section - Stack on mobile */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6 mb-6">
          {/* Page Visits - Full width on mobile, 2/3 on desktop */}
          <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-4 lg:p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4 lg:mb-6">
              <h3 className="text-base lg:text-lg font-semibold text-gray-800">Page Visits Analytics</h3>
              <select className="text-xs lg:text-sm border border-gray-300 rounded-lg px-3 py-2 lg:py-1 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 lg:p-8 text-center">
              <div className="w-16 h-16 lg:w-24 lg:h-24 mx-auto mb-3 lg:mb-4 rounded-full bg-white shadow-sm flex items-center justify-center">
                <div className="text-xl lg:text-2xl font-bold text-blue-600">📈</div>
              </div>
              <h4 className="font-semibold text-gray-800 text-sm lg:text-base mb-2">Visual Analytics Chart</h4>
              <p className="text-gray-600 text-xs lg:text-sm">Interactive chart showing page visits and engagement metrics</p>
            </div>
          </div>

          {/* Top Orders - Full width on mobile, 1/3 on desktop */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 lg:p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex justify-between items-center mb-4 lg:mb-6">
              <h3 className="text-base lg:text-lg font-semibold text-gray-800">Top Orders</h3>
              <button className="text-blue-600 text-xs lg:text-sm font-medium hover:text-blue-800 transition">
                View all
              </button>
            </div>
            <div className="space-y-3 lg:space-y-4">
              {topOrders.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2 lg:p-3 hover:bg-gray-50 rounded-lg transition">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 text-sm lg:text-base truncate">{item.name}</p>
                    <p className="text-gray-500 text-xs lg:text-sm">{item.value}</p>
                  </div>
                  <span className="text-green-500 text-xs lg:text-sm font-medium whitespace-nowrap ml-2">
                    {item.growth}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity & Performance - Stack on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 lg:p-6">
            <h3 className="text-base lg:text-lg font-semibold text-gray-800 mb-3 lg:mb-4">Recent Activity</h3>
            <div className="space-y-3 lg:space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-2 lg:p-3 hover:bg-gray-50 rounded-lg transition">
                  <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                    activity.status === 'success' ? 'bg-green-500' : 
                    activity.status === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 text-sm truncate">{activity.action}</p>
                    <p className="text-gray-500 text-xs">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl shadow-sm p-4 lg:p-6 text-white">
            <h3 className="text-base lg:text-lg font-semibold mb-2">Performance Summary</h3>
            <p className="text-blue-100 text-xs lg:text-sm mb-3 lg:mb-4">
              Your business is growing faster than 85% of similar companies
            </p>
            <div className="space-y-3">
              {performanceMetrics.map((metric, index) => (
                <div key={index}>
                  <div className="flex justify-between text-xs lg:text-sm mb-1">
                    <span>{metric.label}</span>
                    <span>{metric.value}</span>
                  </div>
                  <div className="w-full bg-blue-500 rounded-full h-1.5 lg:h-2">
                    <div 
                      className="bg-white h-1.5 lg:h-2 rounded-full transition-all duration-500"
                      style={{ width: metric.width }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;