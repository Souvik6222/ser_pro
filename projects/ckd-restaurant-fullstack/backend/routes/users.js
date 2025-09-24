import express from 'express'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from './auth.js'

const router = express.Router()

// Mock user favorites and addresses
let userFavorites = {}
let userAddresses = {}

// Get user favorites
router.get('/favorites', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id
    const favorites = userFavorites[userId] || []

    res.json({
      success: true,
      data: { favorites }
    })
  } catch (error) {
    console.error('Get favorites error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch favorites'
    })
  }
})

// Add/Remove favorite food item
router.post('/favorites/:foodId', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id
    const foodId = parseInt(req.params.foodId)

    if (!userFavorites[userId]) {
      userFavorites[userId] = []
    }

    const favoriteIndex = userFavorites[userId].indexOf(foodId)
    
    if (favoriteIndex === -1) {
      // Add to favorites
      userFavorites[userId].push(foodId)
      res.json({
        success: true,
        message: 'Added to favorites',
        data: { isFavorite: true }
      })
    } else {
      // Remove from favorites
      userFavorites[userId].splice(favoriteIndex, 1)
      res.json({
        success: true,
        message: 'Removed from favorites',
        data: { isFavorite: false }
      })
    }
  } catch (error) {
    console.error('Toggle favorite error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update favorites'
    })
  }
})

// Get user addresses
router.get('/addresses', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id
    const addresses = userAddresses[userId] || []

    res.json({
      success: true,
      data: { addresses }
    })
  } catch (error) {
    console.error('Get addresses error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch addresses'
    })
  }
})

// Add new address
router.post('/addresses', authenticateToken, [
  body('type').isIn(['home', 'work', 'other']).withMessage('Invalid address type'),
  body('name').trim().notEmpty().withMessage('Address name is required'),
  body('street').trim().notEmpty().withMessage('Street address is required'),
  body('city').trim().notEmpty().withMessage('City is required'),
  body('state').trim().notEmpty().withMessage('State is required'),
  body('pincode').isLength({ min: 6, max: 6 }).withMessage('Pincode must be 6 digits'),
  body('phone').isMobilePhone().withMessage('Valid phone number is required')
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

    const userId = req.user.id
    const { type, name, street, city, state, pincode, phone, landmark } = req.body

    if (!userAddresses[userId]) {
      userAddresses[userId] = []
    }

    const newAddress = {
      id: Date.now(),
      type,
      name,
      street,
      city,
      state,
      pincode,
      phone,
      landmark: landmark || '',
      isDefault: userAddresses[userId].length === 0, // First address is default
      createdAt: new Date().toISOString()
    }

    userAddresses[userId].push(newAddress)

    res.status(201).json({
      success: true,
      message: 'Address added successfully',
      data: { address: newAddress }
    })
  } catch (error) {
    console.error('Add address error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to add address'
    })
  }
})

// Update address
router.put('/addresses/:id', authenticateToken, [
  body('type').optional().isIn(['home', 'work', 'other']).withMessage('Invalid address type'),
  body('name').optional().trim().notEmpty().withMessage('Address name cannot be empty'),
  body('street').optional().trim().notEmpty().withMessage('Street address cannot be empty'),
  body('city').optional().trim().notEmpty().withMessage('City cannot be empty'),
  body('state').optional().trim().notEmpty().withMessage('State cannot be empty'),
  body('pincode').optional().isLength({ min: 6, max: 6 }).withMessage('Pincode must be 6 digits'),
  body('phone').optional().isMobilePhone().withMessage('Valid phone number is required')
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

    const userId = req.user.id
    const addressId = parseInt(req.params.id)
    const updates = req.body

    if (!userAddresses[userId]) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      })
    }

    const addressIndex = userAddresses[userId].findIndex(addr => addr.id === addressId)
    if (addressIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      })
    }

    // Update address
    userAddresses[userId][addressIndex] = {
      ...userAddresses[userId][addressIndex],
      ...updates,
      updatedAt: new Date().toISOString()
    }

    res.json({
      success: true,
      message: 'Address updated successfully',
      data: { address: userAddresses[userId][addressIndex] }
    })
  } catch (error) {
    console.error('Update address error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update address'
    })
  }
})

// Delete address
router.delete('/addresses/:id', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id
    const addressId = parseInt(req.params.id)

    if (!userAddresses[userId]) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      })
    }

    const addressIndex = userAddresses[userId].findIndex(addr => addr.id === addressId)
    if (addressIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      })
    }

    // Remove address
    userAddresses[userId].splice(addressIndex, 1)

    // If deleted address was default and there are other addresses, make first one default
    if (userAddresses[userId].length > 0) {
      const hasDefault = userAddresses[userId].some(addr => addr.isDefault)
      if (!hasDefault) {
        userAddresses[userId][0].isDefault = true
      }
    }

    res.json({
      success: true,
      message: 'Address deleted successfully'
    })
  } catch (error) {
    console.error('Delete address error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete address'
    })
  }
})

// Set default address
router.put('/addresses/:id/default', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id
    const addressId = parseInt(req.params.id)

    if (!userAddresses[userId]) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      })
    }

    const addressIndex = userAddresses[userId].findIndex(addr => addr.id === addressId)
    if (addressIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Address not found'
      })
    }

    // Remove default from all addresses
    userAddresses[userId].forEach(addr => {
      addr.isDefault = false
    })

    // Set new default
    userAddresses[userId][addressIndex].isDefault = true

    res.json({
      success: true,
      message: 'Default address updated successfully',
      data: { address: userAddresses[userId][addressIndex] }
    })
  } catch (error) {
    console.error('Set default address error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to set default address'
    })
  }
})

// Get user statistics
router.get('/stats', authenticateToken, (req, res) => {
  try {
    const userId = req.user.id
    
    // Mock statistics (in real app, calculate from database)
    const stats = {
      totalOrders: 15,
      totalSpent: 4250,
      favoriteItems: userFavorites[userId]?.length || 0,
      savedAddresses: userAddresses[userId]?.length || 0,
      averageOrderValue: 283,
      memberSince: req.user.createdAt,
      loyaltyPoints: 425
    }

    res.json({
      success: true,
      data: { stats }
    })
  } catch (error) {
    console.error('Get user stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user statistics'
    })
  }
})

// Get user notifications
router.get('/notifications', authenticateToken, (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query
    
    // Mock notifications
    const notifications = [
      {
        id: 1,
        type: 'order_update',
        title: 'Order Delivered!',
        message: 'Your order #1234 has been delivered successfully.',
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() // 2 hours ago
      },
      {
        id: 2,
        type: 'promotion',
        title: 'Special Offer!',
        message: 'Get 20% off on your next order. Use code SAVE20',
        isRead: true,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() // 1 day ago
      },
      {
        id: 3,
        type: 'order_update',
        title: 'Order Confirmed',
        message: 'Your order #1233 has been confirmed and is being prepared.',
        isRead: true,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
      }
    ]

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedNotifications = notifications.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        notifications: paginatedNotifications,
        unreadCount: notifications.filter(n => !n.isRead).length,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(notifications.length / parseInt(limit)),
          totalItems: notifications.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get notifications error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch notifications'
    })
  }
})

// Mark notification as read
router.put('/notifications/:id/read', authenticateToken, (req, res) => {
  try {
    const notificationId = parseInt(req.params.id)
    
    // In a real app, update notification in database
    res.json({
      success: true,
      message: 'Notification marked as read'
    })
  } catch (error) {
    console.error('Mark notification read error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to mark notification as read'
    })
  }
})

export default router
