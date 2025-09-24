import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, Search, Home, Heart, UtensilsCrossed, ShoppingCart, MapPin, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'
import StatusBar from '../components/StatusBar'
import FoodCard from '../components/FoodCard'
import CartSummary from '../components/CartSummary'

const HomePage = () => {
  const navigate = useNavigate()
  const { foods, addToCart, cartCount, cartTotal, toggleFavorite } = useStore()
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)

  const categories = [
    { id: 'all', icon: Home, label: 'All' },
    { id: 'favorites', icon: Heart, label: 'Favorites' },
    { id: 'chicken', icon: UtensilsCrossed, label: 'Chicken' },
    { id: 'vegetarian', icon: UtensilsCrossed, label: 'Veg' },
  ]

  const filteredFoods = foods.filter(food => {
    const matchesCategory = activeCategory === 'all' || 
                           (activeCategory === 'favorites' && food.isFavorite) ||
                           food.category === activeCategory
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAddToCart = (food) => {
    addToCart(food)
    toast.success(`${food.name} added to cart!`)
  }

  const handleFoodClick = (food) => {
    navigate(`/detail/${food.id}`)
  }

  const handleFavoriteToggle = (e, foodId) => {
    e.stopPropagation()
    toggleFavorite(foodId)
    const food = foods.find(f => f.id === foodId)
    toast.success(`${food.name} ${food.isFavorite ? 'removed from' : 'added to'} favorites!`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <StatusBar />
      
      {/* Header */}
      <motion.div
        className="bg-white rounded-b-3xl shadow-lg px-6 pb-6"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Top Navigation */}
        <div className="flex justify-between items-center py-4">
          <motion.button
            className="p-2"
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/profile')}
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </motion.button>
          
          <motion.button
            className="p-2"
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search className="w-6 h-6 text-gray-700" />
          </motion.button>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <motion.div
            className="mb-4"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <input
              type="text"
              placeholder="Search for food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field"
            />
          </motion.div>
        )}

        {/* Location Info */}
        <div className="mb-6">
          <div className="flex items-center mb-2">
            <h2 className="text-2xl font-bold text-gray-800 mr-2">Work Place</h2>
            <MapPin className="w-5 h-5 text-primary-500" />
          </div>
          <p className="text-gray-600">Choose your delicious food</p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-between px-4">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <motion.button
                key={category.id}
                className={`flex flex-col items-center p-3 rounded-2xl transition-all duration-200 ${
                  activeCategory === category.id
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                onClick={() => setActiveCategory(category.id)}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-6 h-6 mb-1" />
                <span className="text-xs font-medium">{category.label}</span>
              </motion.button>
            )
          })}
        </div>
      </motion.div>

      {/* Food Grid */}
      <div className="px-6 py-6">
        <motion.div
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {filteredFoods.map((food, index) => (
            <motion.div
              key={food.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <FoodCard
                food={food}
                onAddToCart={() => handleAddToCart(food)}
                onFavoriteToggle={(e) => handleFavoriteToggle(e, food.id)}
                onClick={() => handleFoodClick(food)}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredFoods.length === 0 && (
          <motion.div
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-500 text-lg">No items found</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your search or category</p>
          </motion.div>
        )}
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

export default HomePage
