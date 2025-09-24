import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, User, Mail, Phone, MapPin, Heart, ShoppingBag, Settings, LogOut, Edit3, Star, Award } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'
import StatusBar from '../components/StatusBar'

const ProfilePage = () => {
  const navigate = useNavigate()
  const { user, logout } = useStore()
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({
    name: user?.name || '',
    phone: user?.phone || ''
  })

  // Mock user stats
  const userStats = {
    totalOrders: 15,
    totalSpent: 4250,
    favoriteItems: 8,
    loyaltyPoints: 425
  }

  const menuItems = [
    { icon: ShoppingBag, label: 'My Orders', count: userStats.totalOrders, onClick: () => navigate('/orders') },
    { icon: Heart, label: 'Favorites', count: userStats.favoriteItems, onClick: () => {} },
    { icon: MapPin, label: 'Addresses', count: 2, onClick: () => {} },
    { icon: Award, label: 'Loyalty Points', count: userStats.loyaltyPoints, onClick: () => {} },
    { icon: Settings, label: 'Settings', onClick: () => {} },
  ]

  const handleSaveProfile = () => {
    // In real app, make API call to update profile
    toast.success('Profile updated successfully!')
    setIsEditing(false)
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully!')
    navigate('/')
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Please Login</h2>
          <button
            onClick={() => navigate('/login')}
            className="btn-primary"
          >
            Go to Login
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
        
        <h1 className="text-xl font-bold text-gray-800">Profile</h1>
        
        <motion.button
          className="p-2 hover:bg-gray-100 rounded-full"
          onClick={() => setIsEditing(!isEditing)}
          whileTap={{ scale: 0.95 }}
        >
          <Edit3 className="w-5 h-5 text-gray-700" />
        </motion.button>
      </motion.div>

      <div className="px-6 pb-6">
        {/* Profile Info */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
              ) : (
                <User className="w-10 h-10 text-white" />
              )}
            </div>
            
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="input-field"
                    placeholder="Full Name"
                  />
                  <input
                    type="tel"
                    value={editData.phone}
                    onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                    className="input-field"
                    placeholder="Phone Number"
                  />
                  <div className="flex space-x-3">
                    <button
                      onClick={handleSaveProfile}
                      className="btn-primary text-sm py-2 px-4"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="btn-secondary text-sm py-2 px-4"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
                  <div className="flex items-center space-x-2 text-gray-600 mt-1">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600 mt-1">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">{user.phone}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-primary-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-primary-600">{userStats.totalOrders}</div>
              <div className="text-sm text-gray-600">Total Orders</div>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-green-600">₹{userStats.totalSpent}</div>
              <div className="text-sm text-gray-600">Total Spent</div>
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 cursor-pointer hover:bg-gray-50"
                onClick={item.onClick}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="font-medium text-gray-800">{item.label}</span>
                </div>
                
                {item.count !== undefined && (
                  <div className="bg-gray-100 px-3 py-1 rounded-full">
                    <span className="text-sm font-medium text-gray-600">{item.count}</span>
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">Order Delivered</p>
                <p className="text-sm text-gray-600">Tandoori Chicken, Paneer Masala</p>
              </div>
              <span className="text-xs text-gray-500">2h ago</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">Review Added</p>
                <p className="text-sm text-gray-600">Rated Butter Chicken 5 stars</p>
              </div>
              <span className="text-xs text-gray-500">1d ago</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-800">Added to Favorites</p>
                <p className="text-sm text-gray-600">Chicken Lollipop</p>
              </div>
              <span className="text-xs text-gray-500">3d ago</span>
            </div>
          </div>
        </motion.div>

        {/* Logout Button */}
        <motion.button
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center space-x-2"
          onClick={handleLogout}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          whileTap={{ scale: 0.98 }}
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </motion.button>
      </div>
    </div>
  )
}

export default ProfilePage
