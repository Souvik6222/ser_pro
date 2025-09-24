import express from 'express'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from './auth.js'

const router = express.Router()

// Middleware to check admin role
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    })
  }
  next()
}

// Get dashboard statistics
router.get('/dashboard', authenticateToken, requireAdmin, (req, res) => {
  try {
    // Mock dashboard data (in real app, calculate from database)
    const stats = {
      totalOrders: 1247,
      totalRevenue: 156780,
      totalCustomers: 892,
      totalMenuItems: 45,
      todayOrders: 67,
      todayRevenue: 8950,
      pendingOrders: 12,
      completedOrders: 1235,
      averageOrderValue: 285,
      topSellingItems: [
        { id: 1, name: 'Tandoori Chicken', orders: 156, revenue: 49920 },
        { id: 3, name: 'Paneer Masala', orders: 134, revenue: 26800 },
        { id: 5, name: 'Butter Chicken', orders: 98, revenue: 37240 }
      ],
      recentOrders: [
        {
          id: 1001,
          customerName: 'John Doe',
          items: 3,
          total: 650,
          status: 'preparing',
          createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString()
        },
        {
          id: 1002,
          customerName: 'Jane Smith',
          items: 2,
          total: 420,
          status: 'confirmed',
          createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString()
        }
      ],
      monthlyRevenue: [
        { month: 'Jan', revenue: 45000 },
        { month: 'Feb', revenue: 52000 },
        { month: 'Mar', revenue: 48000 },
        { month: 'Apr', revenue: 61000 },
        { month: 'May', revenue: 58000 },
        { month: 'Jun', revenue: 67000 }
      ]
    }

    res.json({
      success: true,
      data: { stats }
    })
  } catch (error) {
    console.error('Get dashboard stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    })
  }
})

// Get all orders for admin
router.get('/orders', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { status, date, page = 1, limit = 20 } = req.query
    
    // Mock orders data
    let orders = [
      {
        id: 1001,
        userId: 2,
        customerName: 'John Doe',
        customerPhone: '+91 9876543210',
        items: [
          { id: 1, name: 'Tandoori Chicken', quantity: 2, price: 320 },
          { id: 3, name: 'Paneer Masala', quantity: 1, price: 200 }
        ],
        subtotal: 840,
        deliveryFee: 0,
        tax: 151,
        total: 991,
        status: 'preparing',
        paymentMethod: 'card',
        paymentStatus: 'completed',
        deliveryAddress: '123 Main St, Bhopal, MP 462016',
        createdAt: new Date(Date.now() - 15 * 60 * 1000).toISOString()
      },
      {
        id: 1002,
        userId: 3,
        customerName: 'Jane Smith',
        customerPhone: '+91 9876543211',
        items: [
          { id: 2, name: 'Chicken Lollipop', quantity: 1, price: 330 },
          { id: 4, name: 'Pav Bhaji', quantity: 1, price: 100 }
        ],
        subtotal: 430,
        deliveryFee: 50,
        tax: 77,
        total: 557,
        status: 'confirmed',
        paymentMethod: 'upi',
        paymentStatus: 'completed',
        deliveryAddress: '456 Park Ave, Bhopal, MP 462017',
        createdAt: new Date(Date.now() - 25 * 60 * 1000).toISOString()
      }
    ]

    // Apply filters
    if (status) {
      orders = orders.filter(order => order.status === status)
    }

    if (date) {
      const filterDate = new Date(date).toDateString()
      orders = orders.filter(order => new Date(order.createdAt).toDateString() === filterDate)
    }

    // Sort by creation date (newest first)
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedOrders = orders.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        orders: paginatedOrders,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(orders.length / parseInt(limit)),
          totalItems: orders.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get admin orders error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    })
  }
})

// Get all customers
router.get('/customers', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { page = 1, limit = 20, search } = req.query
    
    // Mock customers data
    let customers = [
      {
        id: 2,
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 9876543210',
        totalOrders: 15,
        totalSpent: 4250,
        lastOrderDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        joinedDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      },
      {
        id: 3,
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '+91 9876543211',
        totalOrders: 8,
        totalSpent: 2100,
        lastOrderDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        joinedDate: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active'
      }
    ]

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase()
      customers = customers.filter(customer =>
        customer.name.toLowerCase().includes(searchLower) ||
        customer.email.toLowerCase().includes(searchLower) ||
        customer.phone.includes(search)
      )
    }

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedCustomers = customers.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        customers: paginatedCustomers,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(customers.length / parseInt(limit)),
          totalItems: customers.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get customers error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch customers'
    })
  }
})

// Add new menu item
router.post('/menu', authenticateToken, requireAdmin, [
  body('name').trim().notEmpty().withMessage('Food name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').notEmpty().withMessage('Category is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('ingredients').isArray({ min: 1 }).withMessage('At least one ingredient is required'),
  body('preparationTime').isInt({ min: 1 }).withMessage('Preparation time must be a positive integer'),
  body('isVeg').isBoolean().withMessage('Vegetarian status is required'),
  body('spiceLevel').isIn(['mild', 'medium', 'hot']).withMessage('Invalid spice level')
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

    const {
      name,
      price,
      originalPrice,
      image,
      category,
      description,
      ingredients,
      preparationTime,
      isVeg,
      spiceLevel,
      calories,
      discount
    } = req.body

    const newMenuItem = {
      id: Date.now(), // In real app, use proper ID generation
      name,
      price,
      originalPrice: originalPrice || price,
      image: image || 'https://via.placeholder.com/400x400?text=Food+Image',
      category,
      description,
      ingredients,
      preparationTime,
      rating: 0,
      reviews: 0,
      isVeg,
      spiceLevel,
      calories: calories || 0,
      discount: discount || 0,
      isAvailable: true,
      createdAt: new Date().toISOString()
    }

    // In real app, save to database
    res.status(201).json({
      success: true,
      message: 'Menu item added successfully',
      data: { menuItem: newMenuItem }
    })
  } catch (error) {
    console.error('Add menu item error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to add menu item'
    })
  }
})

// Update menu item
router.put('/menu/:id', authenticateToken, requireAdmin, [
  body('name').optional().trim().notEmpty().withMessage('Food name cannot be empty'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('category').optional().notEmpty().withMessage('Category cannot be empty'),
  body('description').optional().trim().notEmpty().withMessage('Description cannot be empty'),
  body('ingredients').optional().isArray({ min: 1 }).withMessage('At least one ingredient is required'),
  body('preparationTime').optional().isInt({ min: 1 }).withMessage('Preparation time must be a positive integer'),
  body('isVeg').optional().isBoolean().withMessage('Vegetarian status must be boolean'),
  body('spiceLevel').optional().isIn(['mild', 'medium', 'hot']).withMessage('Invalid spice level')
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
    const updates = req.body

    // In real app, update in database
    const updatedMenuItem = {
      id: parseInt(id),
      ...updates,
      updatedAt: new Date().toISOString()
    }

    res.json({
      success: true,
      message: 'Menu item updated successfully',
      data: { menuItem: updatedMenuItem }
    })
  } catch (error) {
    console.error('Update menu item error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update menu item'
    })
  }
})

// Delete menu item
router.delete('/menu/:id', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { id } = req.params

    // In real app, delete from database
    res.json({
      success: true,
      message: 'Menu item deleted successfully'
    })
  } catch (error) {
    console.error('Delete menu item error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete menu item'
    })
  }
})

// Toggle menu item availability
router.put('/menu/:id/availability', authenticateToken, requireAdmin, [
  body('isAvailable').isBoolean().withMessage('Availability status must be boolean')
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
    const { isAvailable } = req.body

    // In real app, update in database
    res.json({
      success: true,
      message: `Menu item ${isAvailable ? 'enabled' : 'disabled'} successfully`,
      data: { isAvailable }
    })
  } catch (error) {
    console.error('Toggle availability error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update availability'
    })
  }
})

// Get sales analytics
router.get('/analytics', authenticateToken, requireAdmin, (req, res) => {
  try {
    const { period = 'week' } = req.query

    // Mock analytics data
    const analytics = {
      salesOverview: {
        totalRevenue: 156780,
        totalOrders: 1247,
        averageOrderValue: 285,
        growthRate: 12.5
      },
      topSellingItems: [
        { name: 'Tandoori Chicken', sales: 156, revenue: 49920 },
        { name: 'Paneer Masala', sales: 134, revenue: 26800 },
        { name: 'Butter Chicken', sales: 98, revenue: 37240 },
        { name: 'Biryani', sales: 87, revenue: 21750 },
        { name: 'Chicken Lollipop', sales: 76, revenue: 25080 }
      ],
      categoryWiseSales: [
        { category: 'chicken', sales: 45, revenue: 67890 },
        { category: 'vegetarian', sales: 30, revenue: 34560 },
        { category: 'rice', sales: 15, revenue: 23450 },
        { category: 'street-food', sales: 10, revenue: 12340 }
      ],
      hourlyOrders: [
        { hour: '09:00', orders: 5 },
        { hour: '10:00', orders: 8 },
        { hour: '11:00', orders: 12 },
        { hour: '12:00', orders: 25 },
        { hour: '13:00', orders: 30 },
        { hour: '14:00', orders: 22 },
        { hour: '15:00', orders: 15 },
        { hour: '16:00', orders: 10 },
        { hour: '17:00', orders: 8 },
        { hour: '18:00', orders: 18 },
        { hour: '19:00', orders: 28 },
        { hour: '20:00', orders: 35 },
        { hour: '21:00', orders: 25 },
        { hour: '22:00', orders: 12 }
      ]
    }

    res.json({
      success: true,
      data: { analytics }
    })
  } catch (error) {
    console.error('Get analytics error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch analytics'
    })
  }
})

export default router
