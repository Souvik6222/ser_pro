import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MapPin, CreditCard, Smartphone, Building, Plus, Minus, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'
import StatusBar from '../components/StatusBar'

const CheckoutPage = () => {
  const navigate = useNavigate()
  const { cart, cartTotal, updateCartQuantity, removeFromCart, clearCart, addOrder, user } = useStore()
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)

  // Mock addresses
  const addresses = [
    {
      id: 1,
      type: 'home',
      name: 'Home',
      street: '123 Main Street',
      city: 'Bhopal',
      state: 'MP',
      pincode: '462016',
      isDefault: true
    },
    {
      id: 2,
      type: 'work',
      name: 'Office',
      street: '456 Business Park',
      city: 'Bhopal',
      state: 'MP',
      pincode: '462017',
      isDefault: false
    }
  ]

  const deliveryFee = cartTotal > 500 ? 0 : 50
  const tax = Math.round(cartTotal * 0.18)
  const total = cartTotal + deliveryFee + tax

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'upi', name: 'UPI Payment', icon: Smartphone },
    { id: 'cash', name: 'Cash on Delivery', icon: Building }
  ]

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId)
    } else {
      updateCartQuantity(itemId, newQuantity)
    }
  }

  const handlePlaceOrder = async () => {
    if (!user) {
      toast.error('Please login to place order')
      navigate('/login')
      return
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty')
      return
    }

    if (!selectedAddress) {
      toast.error('Please select a delivery address')
      return
    }

    setIsProcessing(true)

    try {
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      const orderData = {
        items: cart,
        subtotal: cartTotal,
        deliveryFee,
        tax,
        total,
        deliveryAddress: selectedAddress,
        paymentMethod,
        specialInstructions
      }

      addOrder(orderData)
      clearCart()
      
      toast.success('Order placed successfully!')
      navigate('/orders')
    } catch (error) {
      toast.error('Failed to place order. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some delicious items to get started</p>
          <button
            onClick={() => navigate('/home')}
            className="btn-primary"
          >
            Browse Menu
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
        
        <h1 className="text-xl font-bold text-gray-800">Checkout</h1>
        
        <div className="w-10"></div>
      </motion.div>

      <div className="px-6 pb-32">
        {/* Order Items */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
          
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-xl"
                />
                
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{item.name}</h3>
                  <p className="text-primary-600 font-semibold">₹{item.price}</p>
                </div>
                
                <div className="flex items-center space-x-3">
                  <motion.button
                    className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Minus className="w-4 h-4 text-gray-600" />
                  </motion.button>
                  
                  <span className="font-semibold w-8 text-center">{item.quantity}</span>
                  
                  <motion.button
                    className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center"
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </motion.button>
                  
                  <motion.button
                    className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                    onClick={() => removeFromCart(item.id)}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Delivery Address */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Delivery Address</h2>
          
          <div className="space-y-3">
            {addresses.map((address) => (
              <motion.div
                key={address.id}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  selectedAddress?.id === address.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedAddress(address)}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary-500 mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-800">{address.name}</h3>
                      {address.isDefault && (
                        <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mt-1">
                      {address.street}, {address.city}, {address.state} - {address.pincode}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Payment Method</h2>
          
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon
              return (
                <motion.div
                  key={method.id}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === method.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setPaymentMethod(method.id)}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5 text-primary-500" />
                    <span className="font-medium text-gray-800">{method.name}</span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Special Instructions */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Special Instructions</h2>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="Any special requests for your order..."
            className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
            rows={3}
          />
        </motion.div>

        {/* Bill Details */}
        <motion.div
          className="bg-white rounded-2xl p-6 mb-6 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Bill Details</h2>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">₹{cartTotal}</span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Fee</span>
              <span className="font-medium">
                {deliveryFee === 0 ? (
                  <span className="text-green-600">FREE</span>
                ) : (
                  `₹${deliveryFee}`
                )}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600">Taxes & Charges</span>
              <span className="font-medium">₹{tax}</span>
            </div>
            
            <div className="border-t pt-3">
              <div className="flex justify-between">
                <span className="text-lg font-bold text-gray-800">Total</span>
                <span className="text-lg font-bold text-primary-600">₹{total}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Place Order Button */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 bg-white p-6 shadow-2xl"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <motion.button
          className={`w-full btn-primary text-lg py-4 ${
            isProcessing ? 'opacity-75 cursor-not-allowed' : ''
          }`}
          onClick={handlePlaceOrder}
          disabled={isProcessing}
          whileTap={{ scale: 0.98 }}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing Order...</span>
            </div>
          ) : (
            `Place Order • ₹${total}`
          )}
        </motion.button>
      </motion.div>
    </div>
  )
}

export default CheckoutPage
