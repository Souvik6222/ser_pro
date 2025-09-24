import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Plus, Minus, MapPin, Clock, Star, Users, Flame } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'
import StatusBar from '../components/StatusBar'
import CartSummary from '../components/CartSummary'

const DetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { foods, addToCart, cartCount, cartTotal, toggleFavorite, cart } = useStore()
  const [quantity, setQuantity] = useState(1)

  const food = foods.find(f => f.id === parseInt(id))
  const cartItem = cart.find(item => item.id === parseInt(id))

  if (!food) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Food item not found</p>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(food, quantity)
    toast.success(`${quantity} ${food.name} added to cart!`)
  }

  const handleFavoriteToggle = () => {
    toggleFavorite(food.id)
    toast.success(`${food.name} ${food.isFavorite ? 'removed from' : 'added to'} favorites!`)
  }

  const increaseQuantity = () => setQuantity(prev => prev + 1)
  const decreaseQuantity = () => setQuantity(prev => Math.max(1, prev - 1))

  return (
    <div className="min-h-screen bg-gray-50">
      <StatusBar />
      
      {/* Header */}
      <motion.div
        className="flex items-center justify-between p-6 bg-white"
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
        
        <h1 className="font-semibold text-gray-800">Food Details</h1>
        
        <motion.button
          className="p-2 hover:bg-gray-100 rounded-full"
          onClick={handleFavoriteToggle}
          whileTap={{ scale: 0.95 }}
        >
          <Heart
            className={`w-6 h-6 ${
              food.isFavorite ? 'fill-accent-500 text-accent-500' : 'text-gray-400'
            }`}
          />
        </motion.button>
      </motion.div>

      <div className="px-6 pb-32">
        {/* Food Image */}
        <motion.div
          className="relative mb-6 rounded-3xl overflow-hidden shadow-2xl"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-64 object-cover"
          />
          
          {/* Discount Badge */}
          {food.discount > 0 && (
            <div className="absolute top-4 left-4 bg-accent-500 text-white px-3 py-1 rounded-xl font-bold">
              {food.discount}% OFF
            </div>
          )}

          {/* Veg/Non-veg Indicator */}
          <div className={`absolute top-4 right-4 w-6 h-6 rounded border-2 flex items-center justify-center ${
            food.isVeg ? 'border-green-500 bg-white' : 'border-red-500 bg-white'
          }`}>
            <div className={`w-3 h-3 rounded ${
              food.isVeg ? 'bg-green-500' : 'bg-red-500'
            }`}></div>
          </div>
        </motion.div>

        {/* Food Info */}
        <motion.div
          className="space-y-6"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Title and Rating */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{food.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{food.rating}</span>
                  <span>({food.reviews} reviews)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4" />
                  <span>{food.reviews} orders</span>
                </div>
              </div>
            </div>
            
            {/* Quantity Controls */}
            <div className="flex items-center space-x-3 bg-gray-100 rounded-2xl p-2">
              <motion.button
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm"
                onClick={decreaseQuantity}
                whileTap={{ scale: 0.9 }}
              >
                <Minus className="w-4 h-4 text-gray-600" />
              </motion.button>
              
              <span className="font-semibold text-lg w-8 text-center">{quantity}</span>
              
              <motion.button
                className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center shadow-sm"
                onClick={increaseQuantity}
                whileTap={{ scale: 0.9 }}
              >
                <Plus className="w-4 h-4 text-white" />
              </motion.button>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-3">
            <span className="text-3xl font-bold text-primary-600">₹{food.price}</span>
            {food.discount > 0 && (
              <span className="text-lg text-gray-400 line-through">₹{food.originalPrice}</span>
            )}
            <span className="text-sm text-gray-500">per item</span>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
              <Clock className="w-6 h-6 text-primary-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-800">{food.preparationTime} min</p>
              <p className="text-xs text-gray-500">Prep time</p>
            </div>
            
            <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
              <Flame className="w-6 h-6 text-orange-500 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-800">{food.calories} cal</p>
              <p className="text-xs text-gray-500">Calories</p>
            </div>
            
            <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
              <div className="flex justify-center mb-2">
                {[1, 2, 3].map((level) => (
                  <div
                    key={level}
                    className={`w-2 h-2 rounded-full mx-0.5 ${
                      level <= (food.spiceLevel === 'mild' ? 1 : food.spiceLevel === 'medium' ? 2 : 3)
                        ? 'bg-red-500'
                        : 'bg-gray-200'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm font-medium text-gray-800 capitalize">{food.spiceLevel}</p>
              <p className="text-xs text-gray-500">Spice level</p>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed">{food.description}</p>
          </div>

          {/* Ingredients */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-3">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {food.ingredients.map((ingredient, index) => (
                <span
                  key={index}
                  className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {ingredient}
                </span>
              ))}
            </div>
          </div>

          {/* Location & Delivery */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <MapPin className="w-5 h-5 text-primary-500" />
                  <h3 className="font-semibold text-gray-800">Location</h3>
                </div>
                <p className="text-gray-600 text-sm">226, Char Imly, Bhopal-462016</p>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-primary-500" />
                  <h3 className="font-semibold text-gray-800">Delivery</h3>
                </div>
                <p className="text-gray-600 text-sm">{food.preparationTime + 10} min</p>
              </div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <motion.button
            className="w-full btn-primary text-lg py-4"
            onClick={handleAddToCart}
            whileTap={{ scale: 0.98 }}
          >
            Add {quantity} to Cart • ₹{food.price * quantity}
          </motion.button>
        </motion.div>
      </div>

      {/* Cart Summary */}
      {cartCount > 0 && (
        <motion.div
          className="fixed bottom-6 left-6 right-6 z-50"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <CartSummary
            itemCount={cartCount}
            total={cartTotal}
            onPress={() => navigate('/checkout')}
          />
        </motion.div>
      )}
    </div>
  )
}

export default DetailPage
