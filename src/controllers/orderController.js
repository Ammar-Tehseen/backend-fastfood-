/**
 * Order Controller
 * Handles all order-related operations
 */

const Order = require('../models/Order');
const Product = require('../models/Product');
const { AppError } = require('../utils/errorHandler');

/**
 * @route   POST /api/orders
 * @desc    Create new order
 * @access  User only
 * 
 * @example Request:
 * POST /api/orders
 * Authorization: Bearer <USER_TOKEN>
 * {
 *   "items": [
 *     {
 *       "product": "product_id_1",
 *       "quantity": 2
 *     },
 *     {
 *       "product": "product_id_2",
 *       "quantity": 1
 *     }
 *   ]
 * }
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "data": {
 *     "_id": "...",
 *     "user": "...",
 *     "items": [...],
 *     "totalPrice": 29.97,
 *     "status": "pending"
 *   }
 * }
 */
const createOrder = async (req, res, next) => {
  try {
    const { items } = req.body;

    // Validate items array
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Order must contain at least one product',
      });
    }

    // Calculate total price by fetching product prices from database
    let totalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${item.product} not found`,
        });
      }

      if (!product.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `Product ${product.name} is not available`,
        });
      }

      if (item.quantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Quantity must be at least 1',
        });
      }

      // Calculate item total and add to order total
      const itemTotal = product.price * item.quantity;
      totalPrice += itemTotal;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
      });
    }

    // Create order
    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      status: 'pending',
    });

    // Populate product details for response
    await order.populate({
      path: 'items.product',
      select: 'name description price category',
    });

    res.status(201).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/orders/my
 * @desc    Get current user's orders
 * @access  User only
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "count": 2,
 *   "data": [
 *     {
 *       "_id": "...",
 *       "user": "...",
 *       "items": [...],
 *       "totalPrice": 29.97,
 *       "status": "pending"
 *     }
 *   ]
 * }
 */
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate({
        path: 'items.product',
        select: 'name description price category',
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/orders
 * @desc    Get all orders (Admin only)
 * @access  Admin only
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "count": 5,
 *   "data": [
 *     {
 *       "_id": "...",
 *       "user": {
 *         "_id": "...",
 *         "name": "John Doe",
 *         "email": "john@example.com"
 *       },
 *       "items": [...],
 *       "totalPrice": 29.97,
 *       "status": "pending"
 *     }
 *   ]
 * }
 */
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate({
        path: 'user',
        select: 'name email',
      })
      .populate({
        path: 'items.product',
        select: 'name description price category',
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/orders/:id/status
 * @desc    Update order status
 * @access  Admin only
 * 
 * @example Request:
 * PUT /api/orders/:id/status
 * Authorization: Bearer <ADMIN_TOKEN>
 * {
 *   "status": "preparing"
 * }
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "data": {
 *     "_id": "...",
 *     "status": "preparing",
 *     ...
 *   }
 * }
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    // Validate status
    const validStatuses = ['pending', 'preparing', 'delivered'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${validStatuses.join(', ')}`,
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    // Update order status
    order.status = status;
    await order.save();

    // Populate for response
    await order.populate({
      path: 'user',
      select: 'name email',
    });
    await order.populate({
      path: 'items.product',
      select: 'name description price category',
    });

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
