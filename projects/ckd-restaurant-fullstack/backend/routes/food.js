import express from 'express'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from './auth.js'

const router = express.Router()

// Mock food database
let foods = [
  {
    id: 1,
    name: "Tandoori Chicken",
    price: 320,
    originalPrice: 320,
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=400&fit=crop&crop=center",
    category: "chicken",
    description: "Tandoori chicken is a dish of roasted chicken marinated in yogurt and generously spiced, giving the meat its trademark red colour. It is named for the cylindrical clay oven in which it is cooked, a tandoor.",
    ingredients: ["Chicken", "Yogurt", "Spices", "Lemon", "Garlic", "Ginger"],
    preparationTime: 30,
    rating: 4.5,
    reviews: 128,
    isVeg: false,
    spiceLevel: "medium",
    calories: 280,
    discount: 0,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    name: "Chicken Lollipop",
    price: 330,
    originalPrice: 330,
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=400&fit=crop&crop=center",
    category: "chicken",
    description: "Chicken lollipop is a popular appetizer made from chicken wings. The meat is pushed to one end of the bone to create a lollipop-like appearance, then marinated and fried until crispy.",
    ingredients: ["Chicken Wings", "Flour", "Spices", "Oil", "Soy Sauce"],
    preparationTime: 25,
    rating: 4.3,
    reviews: 95,
    isVeg: false,
    spiceLevel: "mild",
    calories: 220,
    discount: 0,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    name: "Paneer Masala",
    price: 200,
    originalPrice: 333,
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=400&fit=crop&crop=center",
    category: "vegetarian",
    description: "Paneer masala is a rich and creamy Indian curry made with paneer (cottage cheese) cooked in a spiced tomato-based gravy with onions, garlic, and aromatic spices.",
    ingredients: ["Paneer", "Tomatoes", "Onions", "Cream", "Spices", "Garlic"],
    preparationTime: 20,
    rating: 4.7,
    reviews: 156,
    isVeg: true,
    spiceLevel: "medium",
    calories: 320,
    discount: 40,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 4,
    name: "Pav Bhaji",
    price: 100,
    originalPrice: 100,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=400&fit=crop&crop=center",
    category: "street-food",
    description: "Pav bhaji is a popular Mumbai street food consisting of a thick vegetable curry served with soft bread rolls. The bhaji is made with mixed vegetables and aromatic spices.",
    ingredients: ["Mixed Vegetables", "Pav Bread", "Butter", "Spices", "Onions"],
    preparationTime: 15,
    rating: 4.4,
    reviews: 203,
    isVeg: true,
    spiceLevel: "mild",
    calories: 350,
    discount: 0,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 5,
    name: "Butter Chicken",
    price: 380,
    originalPrice: 380,
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&h=400&fit=crop&crop=center",
    category: "chicken",
    description: "Butter chicken is a creamy and mildly spiced Indian curry made with tender chicken pieces in a rich tomato and butter sauce.",
    ingredients: ["Chicken", "Butter", "Cream", "Tomatoes", "Spices", "Cashews"],
    preparationTime: 35,
    rating: 4.8,
    reviews: 245,
    isVeg: false,
    spiceLevel: "mild",
    calories: 420,
    discount: 0,
    isAvailable: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 6,
    name: "Biryani",
    price: 250,
    originalPrice: 250,
    image: "https://images.unsplash.com/photo-1563379091339-03246963d7d3?w=400&h=400&fit=crop&crop=center",
    category: "rice",
    description: "Aromatic basmati rice cooked with tender meat and fragrant spices, layered and slow-cooked to perfection.",
    ingredients: ["Basmati Rice", "Chicken", "Saffron", "Spices", "Fried Onions"],
    preparationTime: 45,
    rating: 4.6,
    reviews: 189,
    isVeg: false,
    spiceLevel: "medium",
    calories: 450,
    discount: 0,
    isAvailable: true,
    createdAt: new Date().toISOString()
  }
]

// Get all foods with filtering and pagination
router.get('/', (req, res) => {
  try {
    const {
      category,
      isVeg,
      spiceLevel,
      minPrice,
      maxPrice,
      search,
      sortBy = 'name',
      sortOrder = 'asc',
      page = 1,
      limit = 10
    } = req.query

    let filteredFoods = [...foods]

    // Apply filters
    if (category && category !== 'all') {
      filteredFoods = filteredFoods.filter(food => food.category === category)
    }

    if (isVeg !== undefined) {
      filteredFoods = filteredFoods.filter(food => food.isVeg === (isVeg === 'true'))
    }

    if (spiceLevel) {
      filteredFoods = filteredFoods.filter(food => food.spiceLevel === spiceLevel)
    }

    if (minPrice) {
      filteredFoods = filteredFoods.filter(food => food.price >= parseInt(minPrice))
    }

    if (maxPrice) {
      filteredFoods = filteredFoods.filter(food => food.price <= parseInt(maxPrice))
    }

    if (search) {
      const searchLower = search.toLowerCase()
      filteredFoods = filteredFoods.filter(food =>
        food.name.toLowerCase().includes(searchLower) ||
        food.description.toLowerCase().includes(searchLower) ||
        food.ingredients.some(ingredient => ingredient.toLowerCase().includes(searchLower))
      )
    }

    // Apply sorting
    filteredFoods.sort((a, b) => {
      let aValue = a[sortBy]
      let bValue = b[sortBy]

      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase()
        bValue = bValue.toLowerCase()
      }

      if (sortOrder === 'desc') {
        return bValue > aValue ? 1 : -1
      }
      return aValue > bValue ? 1 : -1
    })

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedFoods = filteredFoods.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        foods: paginatedFoods,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(filteredFoods.length / parseInt(limit)),
          totalItems: filteredFoods.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get foods error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch foods'
    })
  }
})

// Get single food item
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params
    const food = foods.find(f => f.id === parseInt(id))

    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      })
    }

    res.json({
      success: true,
      data: { food }
    })
  } catch (error) {
    console.error('Get food error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch food item'
    })
  }
})

// Get food categories
router.get('/categories/list', (req, res) => {
  try {
    const categories = [...new Set(foods.map(food => food.category))]
    
    res.json({
      success: true,
      data: { categories }
    })
  } catch (error) {
    console.error('Get categories error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories'
    })
  }
})

// Add food review (authenticated users only)
router.post('/:id/review', authenticateToken, [
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().trim().isLength({ max: 500 }).withMessage('Comment must be less than 500 characters')
], (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      })
    }

    const { id } = req.params
    const { rating, comment } = req.body
    const userId = req.user.id

    const foodIndex = foods.findIndex(f => f.id === parseInt(id))
    if (foodIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      })
    }

    // Initialize reviews array if it doesn't exist
    if (!foods[foodIndex].userReviews) {
      foods[foodIndex].userReviews = []
    }

    // Check if user already reviewed this item
    const existingReviewIndex = foods[foodIndex].userReviews.findIndex(r => r.userId === userId)
    
    const review = {
      userId,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      rating,
      comment: comment || '',
      createdAt: new Date().toISOString()
    }

    if (existingReviewIndex !== -1) {
      // Update existing review
      foods[foodIndex].userReviews[existingReviewIndex] = review
    } else {
      // Add new review
      foods[foodIndex].userReviews.push(review)
      foods[foodIndex].reviews += 1
    }

    // Recalculate average rating
    const totalRating = foods[foodIndex].userReviews.reduce((sum, r) => sum + r.rating, 0)
    foods[foodIndex].rating = Math.round((totalRating / foods[foodIndex].userReviews.length) * 10) / 10

    res.json({
      success: true,
      message: 'Review added successfully',
      data: {
        food: foods[foodIndex]
      }
    })
  } catch (error) {
    console.error('Add review error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to add review'
    })
  }
})

// Get food reviews
router.get('/:id/reviews', (req, res) => {
  try {
    const { id } = req.params
    const { page = 1, limit = 10 } = req.query

    const food = foods.find(f => f.id === parseInt(id))
    if (!food) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      })
    }

    const reviews = food.userReviews || []
    
    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedReviews = reviews.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        reviews: paginatedReviews,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(reviews.length / parseInt(limit)),
          totalItems: reviews.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get reviews error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews'
    })
  }
})

export default router
