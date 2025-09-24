import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Plus, Star, Clock } from 'lucide-react'

const FoodCard = ({ food, onAddToCart, onFavoriteToggle, onClick }) => {
  return (
    <motion.div
      className="card p-4 cursor-pointer relative overflow-hidden"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Discount Badge */}
      {food.discount > 0 && (
        <div className="absolute top-3 left-3 bg-accent-500 text-white px-2 py-1 rounded-lg text-xs font-bold z-10">
          {food.discount}% OFF
        </div>
      )}

      {/* Food Image */}
      <div className="relative mb-3 rounded-xl overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-24 object-cover"
        />
        
        {/* Favorite Button */}
        <motion.button
          className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full"
          onClick={onFavoriteToggle}
          whileTap={{ scale: 0.9 }}
        >
          <Heart
            className={`w-4 h-4 ${
              food.isFavorite ? 'fill-accent-500 text-accent-500' : 'text-gray-400'
            }`}
          />
        </motion.button>

        {/* Veg/Non-veg Indicator */}
        <div className={`absolute bottom-2 left-2 w-3 h-3 rounded-sm border-2 ${
          food.isVeg ? 'border-green-500 bg-green-500' : 'border-red-500 bg-red-500'
        }`}>
          {food.isVeg && <div className="w-1 h-1 bg-green-600 rounded-full m-0.5"></div>}
          {!food.isVeg && <div className="w-1 h-1 bg-red-600 rounded-full m-0.5"></div>}
        </div>
      </div>

      {/* Food Info */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-800 text-sm leading-tight">{food.name}</h3>
        
        {/* Rating and Time */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span>{food.rating}</span>
            <span>({food.reviews})</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{food.preparationTime}m</span>
          </div>
        </div>

        {/* Price and Add Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-primary-600">₹{food.price}</span>
            {food.discount > 0 && (
              <span className="text-xs text-gray-400 line-through">₹{food.originalPrice}</span>
            )}
          </div>
          
          <motion.button
            className="bg-primary-500 hover:bg-primary-600 text-white p-2 rounded-full shadow-lg"
            onClick={(e) => {
              e.stopPropagation()
              onAddToCart()
            }}
            whileTap={{ scale: 0.9 }}
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Spice Level Indicator */}
        <div className="flex items-center space-x-1">
          <span className="text-xs text-gray-500">Spice:</span>
          <div className="flex space-x-0.5">
            {[1, 2, 3].map((level) => (
              <div
                key={level}
                className={`w-1.5 h-1.5 rounded-full ${
                  level <= (food.spiceLevel === 'mild' ? 1 : food.spiceLevel === 'medium' ? 2 : 3)
                    ? 'bg-red-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default FoodCard
