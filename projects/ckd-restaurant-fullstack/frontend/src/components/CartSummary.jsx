import React from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, ArrowRight } from 'lucide-react'

const CartSummary = ({ itemCount, total, onPress }) => {
  return (
    <motion.button
      className="w-full bg-primary-500 hover:bg-primary-600 text-white rounded-2xl p-4 shadow-2xl flex items-center justify-between"
      onClick={onPress}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center space-x-3">
        <div className="bg-white/20 p-2 rounded-xl">
          <ShoppingCart className="w-5 h-5" />
        </div>
        <div className="text-left">
          <p className="font-semibold">{itemCount} Items</p>
          <p className="text-sm text-white/80">View Cart</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="text-right">
          <p className="font-bold text-lg">₹{total}</p>
          <p className="text-xs text-white/80">Total</p>
        </div>
        <ArrowRight className="w-5 h-5" />
      </div>
    </motion.button>
  )
}

export default CartSummary
