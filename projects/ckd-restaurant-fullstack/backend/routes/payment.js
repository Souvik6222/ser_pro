import express from 'express'
import { body, validationResult } from 'express-validator'
import { authenticateToken } from './auth.js'

const router = express.Router()

// Mock payment processing (in production, integrate with Stripe, Razorpay, etc.)
let payments = []
let paymentIdCounter = 1

// Create payment intent
router.post('/create-intent', authenticateToken, [
  body('amount').isFloat({ min: 1 }).withMessage('Amount must be greater than 0'),
  body('currency').optional().isIn(['INR', 'USD']).withMessage('Invalid currency'),
  body('orderId').isInt().withMessage('Valid order ID is required')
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

    const { amount, currency = 'INR', orderId } = req.body
    const userId = req.user.id

    // Create payment intent (mock)
    const paymentIntent = {
      id: `pi_${Date.now()}`,
      amount: Math.round(amount * 100), // Convert to smallest currency unit (paise for INR)
      currency,
      orderId,
      userId,
      status: 'requires_payment_method',
      clientSecret: `pi_${Date.now()}_secret_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    }

    res.json({
      success: true,
      message: 'Payment intent created successfully',
      data: {
        clientSecret: paymentIntent.clientSecret,
        paymentIntentId: paymentIntent.id
      }
    })
  } catch (error) {
    console.error('Create payment intent error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to create payment intent'
    })
  }
})

// Confirm payment
router.post('/confirm', authenticateToken, [
  body('paymentIntentId').notEmpty().withMessage('Payment intent ID is required'),
  body('paymentMethodId').notEmpty().withMessage('Payment method ID is required')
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

    const { paymentIntentId, paymentMethodId } = req.body
    const userId = req.user.id

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock payment success (90% success rate)
    const isSuccess = Math.random() > 0.1

    if (isSuccess) {
      const payment = {
        id: paymentIdCounter++,
        paymentIntentId,
        paymentMethodId,
        userId,
        amount: 99900, // Mock amount in paise
        currency: 'INR',
        status: 'succeeded',
        receiptUrl: `https://pay.ckd.com/receipts/${paymentIntentId}`,
        transactionId: `txn_${Date.now()}`,
        createdAt: new Date().toISOString()
      }

      payments.push(payment)

      res.json({
        success: true,
        message: 'Payment confirmed successfully',
        data: { payment }
      })
    } else {
      res.status(400).json({
        success: false,
        message: 'Payment failed. Please try again.',
        error: 'card_declined'
      })
    }
  } catch (error) {
    console.error('Confirm payment error:', error)
    res.status(500).json({
      success: false,
      message: 'Payment processing failed'
    })
  }
})

// Get payment methods
router.get('/methods', authenticateToken, (req, res) => {
  try {
    // Mock saved payment methods
    const paymentMethods = [
      {
        id: 'pm_1',
        type: 'card',
        card: {
          brand: 'visa',
          last4: '4242',
          expMonth: 12,
          expYear: 2025
        },
        isDefault: true
      },
      {
        id: 'pm_2',
        type: 'upi',
        upi: {
          vpa: 'user@paytm'
        },
        isDefault: false
      }
    ]

    res.json({
      success: true,
      data: { paymentMethods }
    })
  } catch (error) {
    console.error('Get payment methods error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment methods'
    })
  }
})

// Add payment method
router.post('/methods', authenticateToken, [
  body('type').isIn(['card', 'upi', 'netbanking']).withMessage('Invalid payment method type'),
  body('token').notEmpty().withMessage('Payment method token is required')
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

    const { type, token, makeDefault = false } = req.body
    const userId = req.user.id

    // Mock payment method creation
    const paymentMethod = {
      id: `pm_${Date.now()}`,
      type,
      userId,
      isDefault: makeDefault,
      createdAt: new Date().toISOString()
    }

    // Add type-specific details
    if (type === 'card') {
      paymentMethod.card = {
        brand: 'visa',
        last4: '4242',
        expMonth: 12,
        expYear: 2025
      }
    } else if (type === 'upi') {
      paymentMethod.upi = {
        vpa: 'user@paytm'
      }
    }

    res.status(201).json({
      success: true,
      message: 'Payment method added successfully',
      data: { paymentMethod }
    })
  } catch (error) {
    console.error('Add payment method error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to add payment method'
    })
  }
})

// Delete payment method
router.delete('/methods/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params

    // Mock deletion
    res.json({
      success: true,
      message: 'Payment method deleted successfully'
    })
  } catch (error) {
    console.error('Delete payment method error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to delete payment method'
    })
  }
})

// Get payment history
router.get('/history', authenticateToken, (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query
    const userId = req.user.id

    // Mock payment history
    const userPayments = [
      {
        id: 1,
        orderId: 1001,
        amount: 99900,
        currency: 'INR',
        status: 'succeeded',
        paymentMethod: 'card',
        transactionId: 'txn_1234567890',
        receiptUrl: 'https://pay.ckd.com/receipts/pi_1234',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        orderId: 1000,
        amount: 55700,
        currency: 'INR',
        status: 'succeeded',
        paymentMethod: 'upi',
        transactionId: 'txn_0987654321',
        receiptUrl: 'https://pay.ckd.com/receipts/pi_5678',
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
      }
    ]

    // Apply pagination
    const startIndex = (parseInt(page) - 1) * parseInt(limit)
    const endIndex = startIndex + parseInt(limit)
    const paginatedPayments = userPayments.slice(startIndex, endIndex)

    res.json({
      success: true,
      data: {
        payments: paginatedPayments,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(userPayments.length / parseInt(limit)),
          totalItems: userPayments.length,
          itemsPerPage: parseInt(limit)
        }
      }
    })
  } catch (error) {
    console.error('Get payment history error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment history'
    })
  }
})

// Refund payment (admin only)
router.post('/:id/refund', authenticateToken, [
  body('amount').optional().isFloat({ min: 1 }).withMessage('Refund amount must be greater than 0'),
  body('reason').optional().trim().notEmpty().withMessage('Refund reason cannot be empty')
], async (req, res) => {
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
    const { amount, reason = 'Requested by admin' } = req.body

    // Mock refund processing
    await new Promise(resolve => setTimeout(resolve, 1500))

    const refund = {
      id: `re_${Date.now()}`,
      paymentId: parseInt(id),
      amount: amount || 99900, // Full refund if amount not specified
      currency: 'INR',
      reason,
      status: 'succeeded',
      createdAt: new Date().toISOString()
    }

    res.json({
      success: true,
      message: 'Refund processed successfully',
      data: { refund }
    })
  } catch (error) {
    console.error('Process refund error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to process refund'
    })
  }
})

// Webhook endpoint for payment status updates
router.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  try {
    // In production, verify webhook signature
    const event = JSON.parse(req.body)

    switch (event.type) {
      case 'payment_intent.succeeded':
        console.log('Payment succeeded:', event.data.object.id)
        // Update order status, send confirmation email, etc.
        break
      
      case 'payment_intent.payment_failed':
        console.log('Payment failed:', event.data.object.id)
        // Handle failed payment, notify user, etc.
        break
      
      default:
        console.log('Unhandled event type:', event.type)
    }

    res.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(400).json({
      success: false,
      message: 'Webhook processing failed'
    })
  }
})

// Get supported payment methods and currencies
router.get('/config', (req, res) => {
  try {
    const config = {
      supportedMethods: ['card', 'upi', 'netbanking', 'wallet'],
      supportedCurrencies: ['INR', 'USD'],
      minimumAmount: {
        INR: 100, // 1 INR
        USD: 50   // 0.50 USD
      },
      maximumAmount: {
        INR: 10000000, // 1,00,000 INR
        USD: 500000    // 5,000 USD
      },
      processingFees: {
        card: 2.9, // 2.9%
        upi: 0,    // Free
        netbanking: 1.9, // 1.9%
        wallet: 1.5 // 1.5%
      }
    }

    res.json({
      success: true,
      data: { config }
    })
  } catch (error) {
    console.error('Get payment config error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment configuration'
    })
  }
})

export default router
