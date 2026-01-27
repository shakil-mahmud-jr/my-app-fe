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
  FaTimes,
  FaShip,
  FaBoxes,
  FaGlobe,
  FaCalendarAlt,
  FaFilter,
  FaFileInvoice,
  FaShoppingCart,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTruck,
  FaWarehouse
} from "react-icons/fa";

const AdminDashboard = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const statsData = [
    {
      icon: FaShip,
      title: "Active Shipments",
      value: "24",
      change: "+12.5%",
      trend: "up",
      period: "This week",
      color: "from-cyan-500 to-blue-600"
    },
    {
      icon: FaDollarSign,
      title: "Monthly Revenue",
      value: "$43,594",
      change: "+8.2%",
      trend: "up",
      period: "vs last month",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: FaBoxes,
      title: "Inventory Items",
      value: "1,254",
      change: "-3.4%",
      trend: "down",
      period: "Total in stock",
      color: "from-amber-500 to-orange-600"
    },
    {
      icon: FaTasks,
      title: "Pending Orders",
      value: "42",
      change: "+24.1%",
      trend: "up",
      period: "Awaiting processing",
      color: "from-purple-500 to-pink-600"
    }
  ];

  const recentOrders = [
    { id: "#ORD-001", customer: "Global Tech Inc.", amount: "$2,450", status: "shipped", date: "Dec 15, 2024" },
    { id: "#ORD-002", customer: "Trade Masters LLC", amount: "$1,850", status: "processing", date: "Dec 14, 2024" },
    { id: "#ORD-003", customer: "Import Express", amount: "$3,200", status: "pending", date: "Dec 13, 2024" },
    { id: "#ORD-004", customer: "Oceanic Imports", amount: "$1,250", status: "delivered", date: "Dec 12, 2024" },
    { id: "#ORD-005", customer: "Global Trade Hub", amount: "$4,500", status: "shipped", date: "Dec 11, 2024" }
  ];

  const recentActivities = [
    { action: "New shipment to Singapore", time: "2 min ago", status: "success", icon: <FaShip /> },
    { action: "Payment received from Global Tech", time: "15 min ago", status: "success", icon: <FaDollarSign /> },
    { action: "Customs clearance completed", time: "1 hour ago", status: "info", icon: <FaCheckCircle /> },
    { action: "Shipment delay alert", time: "2 hours ago", status: "warning", icon: <FaExclamationTriangle /> }
  ];

  const quickActions = [
    { title: "New Shipment", icon: <FaTruck />, color: "from-cyan-500 to-blue-600" },
    { title: "Inventory Check", icon: <FaWarehouse />, color: "from-green-500 to-emerald-600" },
    { title: "Generate Invoice", icon: <FaFileInvoice />, color: "from-amber-500 to-orange-600" },
    { title: "Order Status", icon: <FaShoppingCart />, color: "from-purple-500 to-pink-600" }
  ];

  const shippingProgress = [
    { label: "China to USA", progress: 75, eta: "3 days" },
    { label: "Germany to UAE", progress: 45, eta: "5 days" },
    { label: "Japan to Singapore", progress: 90, eta: "1 day" }
  ];

  return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
        {/* Mobile Header */}
        <div className="lg:hidden bg-gradient-to-r from-gray-800 to-gray-900 border-b border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
              >
                {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
              </button>
              <div>
                <h1 className="text-lg font-bold text-white">TradeFlow</h1>
                <p className="text-gray-400 text-xs">Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="relative p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group">
                <FaBell size={18} className="text-gray-400 group-hover:text-white" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-ping"></span>
              </button>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm">
                JS
              </div>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="mt-4 relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <FaSearch className="text-gray-500 group-hover:text-cyan-400 transition-colors duration-300" />
            </div>
            <input
                type="text"
                placeholder="Search shipments, orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
            <div className="lg:hidden bg-gradient-to-b from-gray-800 to-gray-900 border-b border-white/10 p-4">
              <div className="space-y-2">
                <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 flex items-center gap-3">
                  <FaCog className="text-cyan-400" />
                  Settings
                </button>
                <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 flex items-center gap-3">
                  <FaGlobe className="text-blue-400" />
                  Global View
                </button>
                <button className="w-full px-4 py-3 text-left text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-300 flex items-center gap-3">
                  <FaCalendarAlt className="text-green-400" />
                  Schedule
                </button>
              </div>
            </div>
        )}

        {/* Main Content */}
        <div className="p-4 lg:p-6">
          {/* Desktop Header */}
          <div className="hidden lg:flex justify-between items-center mb-8">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaShip className="text-white text-xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white">Global Trade Dashboard</h1>
                  <p className="text-gray-400 mt-1">Welcome back, John. Here's your operations overview.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-8">
            {statsData.map((stat, index) => (
                <div
                    key={index}
                    className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-6 hover:border-cyan-500/30 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 transform hover:-translate-y-2"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                      <stat.icon size={20} className="text-white" />
                    </div>
                    <span className={`text-sm font-medium flex items-center ${
                        stat.trend === 'up' ? 'text-green-400' : 'text-red-400'
                    }`}>
                  {stat.trend === 'up' ? <FaArrowUp size={12} className="mr-1" /> : <FaArrowDown size={12} className="mr-1" />}
                      {stat.change}
                </span>
                  </div>
                  <h4 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">
                    {stat.title}
                  </h4>
                  <p className="text-3xl font-bold text-white mb-1">
                    {stat.value}
                  </p>
                  <span className="text-gray-500 text-sm">
                {stat.period}
              </span>
                </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                  <button
                      key={index}
                      className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 hover:shadow-xl transition-all duration-300 text-center"
                  >
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${action.color} flex items-center justify-center text-white text-2xl group-hover:scale-110 transition-transform duration-300`}>
                      {action.icon}
                    </div>
                    <span className="text-white font-medium">{action.title}</span>
                  </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            {/* Recent Orders - 2/3 width */}
            <div className="xl:col-span-2 bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-6 hover:border-cyan-500/30 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h3 className="text-xl font-bold text-white">Recent Orders</h3>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                    <FaFilter size={14} />
                    Filter
                  </button>
                  <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors">
                    View all →
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Order ID</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Customer</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Amount</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Status</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-medium text-sm">Date</th>
                  </tr>
                  </thead>
                  <tbody>
                  {recentOrders.map((order, index) => (
                      <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200">
                        <td className="py-3 px-4 text-cyan-400 font-medium">{order.id}</td>
                        <td className="py-3 px-4 text-white font-medium">{order.customer}</td>
                        <td className="py-3 px-4 text-white">{order.amount}</td>
                        <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'shipped' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                                order.status === 'processing' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                                    order.status === 'pending' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' :
                                        'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        }`}>
                          {order.status}
                        </span>
                        </td>
                        <td className="py-3 px-4 text-gray-400">{order.date}</td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Shipping Progress - 1/3 width */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 rounded-3xl p-6 hover:border-cyan-500/30 transition-all duration-300">
              <h3 className="text-xl font-bold text-white mb-6">Shipping Progress</h3>
              <div className="space-y-6">
                {shippingProgress.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-white font-medium">{item.label}</span>
                        <span className="text-gray-400">ETA: {item.eta}</span>
                      </div>
                      <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000"
                            style={{ width: `${item.progress}%` }}
                        ></div>
                      </div>
                      <div className="text-right text-sm text-cyan-400">{item.progress}% complete</div>
                    </div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h4 className="text-lg font-bold text-white mb-4">Recent Activity</h4>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 hover:bg-white/5 rounded-xl transition-colors duration-200">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            activity.status === 'success' ? 'bg-green-500/20 text-green-400' :
                                activity.status === 'warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                        }`}>
                          {activity.icon}
                        </div>
                        <div className="flex-1">
                          <p className="text-white text-sm mb-1">{activity.action}</p>
                          <p className="text-gray-400 text-xs">{activity.time}</p>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Performance Summary */}
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border border-blue-500/30 rounded-3xl p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Performance Summary</h3>
                <p className="text-gray-300 max-w-2xl">
                  Your global operations are growing faster than 85% of similar companies.
                  Keep up the excellent work in managing international shipments and customer satisfaction.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:-translate-y-1">
                  Export Report
                </button>
                <button className="px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar - Bottom */}
        <div className="border-t border-white/10 mt-8">
          <div className="px-6 py-4">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-400">
                Last updated: Today at 14:30 UTC
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-300">Systems: Operational</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                  <span className="text-gray-300">Support: Online</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-300">API: Stable</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default AdminDashboard;