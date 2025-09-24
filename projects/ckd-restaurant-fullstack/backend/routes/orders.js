import express from 'express'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from './auth.js'

const router = express.Router()

// Mock orders database
let orders = []
let orderIdCounter = 1

// Order status enum
const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  READY: 'ready',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
}

// Create new order
router.post('/', authenticateToken, [
  body('items').isArray({ min: 1 }).withMessage('Order must contain at least one item'),
  body('items.*.id').isInt().withMessage('Item ID must be a number'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('deliveryAddress').notEmpty().withMessage('Delivery address is required'),
  body('paymentMethod').isIn(['cash', 'card', 'upi']).withMessage('Invalid payment method')
], async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      })
    }

    const { items, deliveryAddress, paymentMethod, specialInstructions } = req.body
    const userId = req.user.id

    // Calculate total amount (in a real app, fetch prices from database)
    const foodPrices = {
      1: 320, // Tandoori Chicken
      2: 330, // Chicken Lollipop
      3: 200, // Paneer Masala
      4: 100, // Pav Bhaji
      5: 380, // Butter Chicken
      6: 250  // Biryani
    }

    let subtotal = 0
    const orderItems = items.map(item => {
      const price = foodPrices[item.id] || 0
      const itemTotal = price * item.quantity
      subtotal += itemTotal
      
      return {
        ...item,
        price,
        total: itemTotal
      }
    })

    const deliveryFee = subtotal > 500 ? 0 : 50
    const tax = Math.round(subtotal * 0.18) // 18% GST
    const total = subtotal + deliveryFee + tax

    const newOrder = {
      id: orderIdCounter++,
      userId,
      items: orderItems,
      subtotal,
      deliveryFee,
      tax,
      total,
      status: ORDER_STATUS.PENDING,
      paymentMethod,
      paymentStatus: paymentMethod === 'cash' ? 'pending' : 'completed',
      deliveryAddress,
      specialInstructions: specialInstructions || '',
      estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000), // 45 minutes from now
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    orders.push(newOrder)

    // Emit real-time update to user
    const io = req.app.get('io')
    io.to(`user_${userId}`).emit('order_created', newOrder)

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: { order: newOrder }
    })
  } catch (error) {
    console.error('Create order error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create order'
    })
  }
})

// Get user orders
router.get('/', authenticateToken, (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query
    const userId = req.user.id

    let userOrders = orders.filter(order => order.userId === userId)

    // Filter by status if provided
    if (status) {
      userOrders = userOrders.filter(order => order.status === status)
    }

    // Sort by creation date (newest first)
    userOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedOrders = userOrders.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        orders: paginatedOrders,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(userOrders.length / parseInt(limit)),
          totalItems: userOrders.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get orders error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    })
  }
})

// Get single order
router.get('/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id

    const order = orders.find(o => o.id === parseInt(id))
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    // Check if user owns this order or is admin
    if (order.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      })
    }

    res.json({
      success: true,
      data: { order }
    })
  } catch (error) {
    console.error('Get order error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch order'
    })
  }
})

// Update order status (admin only)
router.put('/:id/status', authenticateToken, [
  body('status').isIn(Object.values(ORDER_STATUS)).withMessage('Invalid order status')
], (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      })
    }

    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      })
    }

    const { id } = req.params
    const { status } = req.body

    const orderIndex = orders.findIndex(o => o.id === parseInt(id))
    
    if (orderIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    // Update order status
    orders[orderIndex].status = status
    orders[orderIndex].updatedAt = new Date().toISOString()

    // Update estimated delivery time based on status
    if (status === ORDER_STATUS.PREPARING) {
      orders[orderIndex].estimatedDeliveryTime = new Date(Date.now() + 30 * 60 * 1000)
    } else if (status === ORDER_STATUS.OUT_FOR_DELIVERY) {
      orders[orderIndex].estimatedDeliveryTime = new Date(Date.now() + 15 * 60 * 1000)
    }

    // Emit real-time update to user
    const io = req.app.get('io')
    io.to(`user_${orders[orderIndex].userId}`).emit('order_status_update', {
      orderId: orders[orderIndex].id,
      status: status,
      estimatedDeliveryTime: orders[orderIndex].estimatedDeliveryTime
    })

    res.json({
      success: true,
      message: 'Order status updated successfully',
      data: { order: orders[orderIndex] }
    })
  } catch (error) {
    console.error('Update order status error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to update order status'
    })
  }
})

// Cancel order
router.put('/:id/cancel', authenticateToken, (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id

    const orderIndex = orders.findIndex(o => o.id === parseInt(id))
    
    if (orderIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    // Check if user owns this order
    if (orders[orderIndex].userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      })
    }

    // Check if order can be cancelled
    const nonCancellableStatuses = [ORDER_STATUS.OUT_FOR_DELIVERY, ORDER_STATUS.DELIVERED, ORDER_STATUS.CANCELLED]
    if (nonCancellableStatuses.includes(orders[orderIndex].status)) {
      return res.status(400).json({
        success: false,
        message: 'Order cannot be cancelled at this stage'
      })
    }

    // Cancel the order
    orders[orderIndex].status = ORDER_STATUS.CANCELLED
    orders[orderIndex].updatedAt = new Date().toISOString()

    // Emit real-time update
    const io = req.app.get('io')
    io.to(`user_${userId}`).emit('order_status_update', {
      orderId: orders[orderIndex].id,
      status: ORDER_STATUS.CANCELLED
    })

    res.json({
      success: true,
      message: 'Order cancelled successfully',
      data: { order: orders[orderIndex] }
    })
  } catch (error) {
    console.error('Cancel order error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to cancel order'
    })
  }
})

// Rate order
router.post('/:id/rate', authenticateToken, [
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

    const orderIndex = orders.findIndex(o => o.id === parseInt(id))
    
    if (orderIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    // Check if user owns this order
    if (orders[orderIndex].userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      })
    }

    // Check if order is delivered
    if (orders[orderIndex].status !== ORDER_STATUS.DELIVERED) {
      return res.status(400).json({
        success: false,
        message: 'Can only rate delivered orders'
      })
    }

    // Add rating to order
    orders[orderIndex].rating = {
      rating,
      comment: comment || '',
      ratedAt: new Date().toISOString()
    }
    orders[orderIndex].updatedAt = new Date().toISOString()

    res.json({
      success: true,
      message: 'Order rated successfully',
      data: { order: orders[orderIndex] }
    })
  } catch (error) {
    console.error('Rate order error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to rate order'
    })
  }
})

// Get order tracking info
router.get('/:id/track', authenticateToken, (req, res) => {
  try {
    const { id } = req.params
    const userId = req.user.id

    const order = orders.find(o => o.id === parseInt(id))
    
    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    // Check if user owns this order
    if (order.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      })
    }

    // Create tracking timeline
    const timeline = [
      {
        status: ORDER_STATUS.PENDING,
        title: 'Order Placed',
        description: 'Your order has been placed successfully',
        timestamp: order.createdAt,
        completed: true
      },
      {
        status: ORDER_STATUS.CONFIRMED,
        title: 'Order Confirmed',
        description: 'Restaurant has confirmed your order',
        timestamp: order.status === ORDER_STATUS.CONFIRMED ? order.updatedAt : null,
        completed: [ORDER_STATUS.CONFIRMED, ORDER_STATUS.PREPARING, ORDER_STATUS.READY, ORDER_STATUS.OUT_FOR_DELIVERY, ORDER_STATUS.DELIVERED].includes(order.status)
      },
      {
        status: ORDER_STATUS.PREPARING,
        title: 'Preparing Food',
        description: 'Your delicious meal is being prepared',
        timestamp: order.status === ORDER_STATUS.PREPARING ? order.updatedAt : null,
        completed: [ORDER_STATUS.PREPARING, ORDER_STATUS.READY, ORDER_STATUS.OUT_FOR_DELIVERY, ORDER_STATUS.DELIVERED].includes(order.status)
      },
      {
        status: ORDER_STATUS.OUT_FOR_DELIVERY,
        title: 'Out for Delivery',
        description: 'Your order is on the way',
        timestamp: order.status === ORDER_STATUS.OUT_FOR_DELIVERY ? order.updatedAt : null,
        completed: [ORDER_STATUS.OUT_FOR_DELIVERY, ORDER_STATUS.DELIVERED].includes(order.status)
      },
      {
        status: ORDER_STATUS.DELIVERED,
        title: 'Delivered',
        description: 'Order delivered successfully. Enjoy your meal!',
        timestamp: order.status === ORDER_STATUS.DELIVERED ? order.updatedAt : null,
        completed: order.status === ORDER_STATUS.DELIVERED
      }
    ]

    res.json({
      success: true,
      data: {
        order: {
          id: order.id,
          status: order.status,
          estimatedDeliveryTime: order.estimatedDeliveryTime,
          total: order.total
        },
        timeline
      }
    })
  } catch (error) {
    console.error('Track order error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tracking info'
    })
  }
})

export default router
