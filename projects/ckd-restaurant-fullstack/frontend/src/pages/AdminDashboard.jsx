import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Users, ShoppingBag, DollarSign, TrendingUp, Clock, CheckCircle, Package, BarChart3 } from 'lucide-react'
import useStore from '../store/useStore'
import StatusBar from '../components/StatusBar'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const { user } = useStore()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock admin data
  const stats = {
    totalOrders: 1247,
    totalRevenue: 156780,
    totalCustomers: 892,
    pendingOrders: 12,
    todayOrders: 67,
    todayRevenue: 8950,
    averageOrderValue: 285
  }

  const recentOrders = [
    {
      id: 1001,
      customerName: 'John Doe',
      items: 3,
      total: 650,
      status: 'preparing',
      time: '15 min ago'
    },
    {
      id: 1002,
      customerName: 'Jane Smith',
      items: 2,
      total: 420,
      status: 'confirmed',
      time: '25 min ago'
    },
    {
      id: 1003,
      customerName: 'Mike Johnson',
      items: 1,
      total: 280,
      status: 'delivered',
      time: '1 hour ago'
    }
  ]

  const topItems = [
    { name: 'Tandoori Chicken', orders: 156, revenue: 49920 },
    { name: 'Paneer Masala', orders: 134, revenue: 26800 },
    { name: 'Butter Chicken', orders: 98, revenue: 37240 }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'menu', label: 'Menu', icon: Package }
  ]

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Access Denied</h2>
          <p className="text-gray-600 mb-6">You don't have admin privileges</p>
          <button
            onClick={() => navigate('/home')}
            className="btn-primary"
          >
            Go to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <StatusBar />
      
      {/* Header */}
      <motion.div
        className="flex items-center justify-between p-6 bg-white shadow-sm"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.button
          className="p-2 hover:bg-gray-100 rounded-full"
          onClick={() => navigate(-1)}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </motion.button>
        
        <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
        
        <div className="w-10"></div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        className="bg-white px-6 py-4 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex space-x-1 bg-gray-100 rounded-xl p-1 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <motion.button
                key={tab.id}
                className={`flex items-center space-x-2 py-2 px-4 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
                onClick={() => setActiveTab(tab.id)}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      <div className="px-6 py-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-800">{stats.totalOrders}</p>
                  </div>
                </div>
                <p className="text-xs text-green-600">+{stats.todayOrders} today</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Revenue</p>
                    <p className="text-2xl font-bold text-gray-800">₹{stats.totalRevenue.toLocaleString()}</p>
                  </div>
                </div>
                <p className="text-xs text-green-600">+₹{stats.todayRevenue} today</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Customers</p>
                    <p className="text-2xl font-bold text-gray-800">{stats.totalCustomers}</p>
                  </div>
                </div>
                <p className="text-xs text-green-600">+12 this week</p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Avg Order</p>
                    <p className="text-2xl font-bold text-gray-800">₹{stats.averageOrderValue}</p>
                  </div>
                </div>
                <p className="text-xs text-green-600">+5% vs last month</p>
              </div>
            </motion.div>

            {/* Recent Orders */}
            <motion.div
              className="bg-white rounded-2xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Orders</h3>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        order.status === 'preparing' ? 'bg-orange-500' :
                        order.status === 'confirmed' ? 'bg-blue-500' :
                        'bg-green-500'
                      }`}></div>
                      <div>
                        <p className="font-medium text-gray-800">#{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customerName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-800">₹{order.total}</p>
                      <p className="text-xs text-gray-500">{order.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Selling Items */}
            <motion.div
              className="bg-white rounded-2xl p-6 shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Selling Items</h3>
              <div className="space-y-4">
                {topItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-bold text-primary-600">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.orders} orders</p>
                      </div>
                    </div>
                    <p className="font-medium text-gray-800">₹{item.revenue.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {activeTab === 'orders' && (
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Order Management</h3>
            <p className="text-gray-600">Order management features coming soon...</p>
          </motion.div>
        )}

        {activeTab === 'customers' && (
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Customer Management</h3>
            <p className="text-gray-600">Customer management features coming soon...</p>
          </motion.div>
        )}

        {activeTab === 'menu' && (
          <motion.div
            className="bg-white rounded-2xl p-6 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Menu Management</h3>
            <p className="text-gray-600">Menu management features coming soon...</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
