/**
 * Order Routes
 * Handles order creation and management
 */

const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController');
const authenticate = require('../middleware/auth');
const authorize = require('../middleware/authorize');

// User routes
router.post('/', authenticate, authorize('user', 'admin'), createOrder);
router.get('/my', authenticate, authorize('user', 'admin'), getMyOrders);

// Admin routes
router.get('/', authenticate, authorize('admin'), getAllOrders);
router.put('/:id/status', authenticate, authorize('admin'), updateOrderStatus);

module.exports = router;
