import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, CheckCircle, Truck, Package, Star, RotateCcw } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'
import StatusBar from '../components/StatusBar'

const OrdersPage = () => {
  const navigate = useNavigate()
  const { user, orders } = useStore()
  const [activeTab, setActiveTab] = useState('all')

  // Mock orders data
  const mockOrders = [
    {
      id: 1001,
      items: [
        { name: 'Tandoori Chicken', quantity: 2, price: 320 },
        { name: 'Paneer Masala', quantity: 1, price: 200 }
      ],
      total: 840,
      status: 'delivered',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      deliveredAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000).toISOString(),
      rating: 5
    },
    {
      id: 1002,
      items: [
        { name: 'Butter Chicken', quantity: 1, price: 380 },
        { name: 'Biryani', quantity: 1, price: 250 }
      ],
      total: 630,
      status: 'preparing',
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      estimatedDelivery: new Date(Date.now() + 15 * 60 * 1000).toISOString()
    },
    {
      id: 1003,
      items: [
        { name: 'Chicken Lollipop', quantity: 3, price: 330 },
        { name: 'Pav Bhaji', quantity: 2, price: 100 }
      ],
      total: 1190,
      status: 'cancelled',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      cancelledAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000 + 10 * 60 * 1000).toISOString()
    }
  ]

  const tabs = [
    { id: 'all', label: 'All Orders' },
    { id: 'active', label: 'Active' },
    { id: 'delivered', label: 'Delivered' },
    { id: 'cancelled', label: 'Cancelled' }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'preparing':
      case 'confirmed':
        return <Clock className="w-5 h-5 text-orange-500" />
      case 'out_for_delivery':
        return <Truck className="w-5 h-5 text-blue-500" />
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'cancelled':
        return <RotateCcw className="w-5 h-5 text-red-500" />
      default:
        return <Package className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'preparing':
      case 'confirmed':
        return 'text-orange-600 bg-orange-100'
      case 'out_for_delivery':
        return 'text-blue-600 bg-blue-100'
      case 'delivered':
        return 'text-green-600 bg-green-100'
      case 'cancelled':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const filteredOrders = mockOrders.filter(order => {
    if (activeTab === 'all') return true
    if (activeTab === 'active') return ['preparing', 'confirmed', 'out_for_delivery'].includes(order.status)
    return order.status === activeTab
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleReorder = (order) => {
    // Add items to cart and navigate to checkout
    toast.success('Items added to cart!')
    navigate('/checkout')
  }

  const handleTrackOrder = (orderId) => {
    // Navigate to order tracking page
    toast.info('Order tracking feature coming soon!')
  }

  const handleRateOrder = (orderId) => {
    // Open rating modal
    toast.info('Rating feature coming soon!')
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
        
        <h1 className="text-xl font-bold text-gray-800">My Orders</h1>
        
        <div className="w-10"></div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        className="bg-white px-6 py-4 shadow-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex space-x-1 bg-gray-100 rounded-xl p-1">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
              onClick={() => setActiveTab(tab.id)}
              whileTap={{ scale: 0.98 }}
            >
              {tab.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Orders List */}
      <div className="px-6 py-6">
        {filteredOrders.length === 0 ? (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">No orders found</h3>
            <p className="text-gray-600 mb-6">You haven't placed any orders yet</p>
            <button
              onClick={() => navigate('/home')}
              className="btn-primary"
            >
              Start Ordering
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                className="bg-white rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {/* Order Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(order.status)}
                    <div>
                      <h3 className="font-semibold text-gray-800">Order #{order.id}</h3>
                      <p className="text-sm text-gray-600">{formatDate(order.createdAt)}</p>
                    </div>
                  </div>
                  
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {order.status.replace('_', ' ').toUpperCase()}
                  </div>
                </div>

                {/* Order Items */}
                <div className="space-y-2 mb-4">
                  {order.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-medium">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                {/* Order Total */}
                <div className="flex justify-between items-center mb-4 pt-4 border-t border-gray-100">
                  <span className="font-semibold text-gray-800">Total</span>
                  <span className="font-bold text-lg text-primary-600">₹{order.total}</span>
                </div>

                {/* Order Actions */}
                <div className="flex space-x-3">
                  {order.status === 'delivered' && (
                    <>
                      <motion.button
                        className="flex-1 btn-secondary text-sm py-2"
                        onClick={() => handleReorder(order)}
                        whileTap={{ scale: 0.98 }}
                      >
                        Reorder
                      </motion.button>
                      {!order.rating && (
                        <motion.button
                          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-xl text-sm flex items-center justify-center space-x-1"
                          onClick={() => handleRateOrder(order.id)}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Star className="w-4 h-4" />
                          <span>Rate</span>
                        </motion.button>
                      )}
                    </>
                  )}
                  
                  {['preparing', 'confirmed', 'out_for_delivery'].includes(order.status) && (
                    <motion.button
                      className="flex-1 btn-primary text-sm py-2"
                      onClick={() => handleTrackOrder(order.id)}
                      whileTap={{ scale: 0.98 }}
                    >
                      Track Order
                    </motion.button>
                  )}
                  
                  {order.status === 'cancelled' && (
                    <motion.button
                      className="flex-1 btn-secondary text-sm py-2"
                      onClick={() => handleReorder(order)}
                      whileTap={{ scale: 0.98 }}
                    >
                      Order Again
                    </motion.button>
                  )}
                </div>

                {/* Delivery Info */}
                {order.status === 'preparing' && order.estimatedDelivery && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                    <p className="text-sm text-blue-800">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Estimated delivery: {formatDate(order.estimatedDelivery)}
                    </p>
                  </div>
                )}

                {order.status === 'delivered' && order.deliveredAt && (
                  <div className="mt-4 p-3 bg-green-50 rounded-xl">
                    <p className="text-sm text-green-800">
                      <CheckCircle className="w-4 h-4 inline mr-1" />
                      Delivered on: {formatDate(order.deliveredAt)}
                    </p>
                  </div>
                )}

                {order.rating && (
                  <div className="mt-4 p-3 bg-yellow-50 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-yellow-800">Your rating:</span>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= order.rating
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default OrdersPage
