/**
 * Product Controller
 * Handles all product-related operations
 */

const Product = require('../models/Product');
const { AppError } = require('../utils/errorHandler');

/**
 * @route   GET /api/products
 * @desc    Get all products
 * @access  Public
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "count": 2,
 *   "data": [
 *     {
 *       "_id": "...",
 *       "name": "Burger",
 *       "description": "Delicious burger",
 *       "price": 9.99,
 *       "category": "Food",
 *       "isAvailable": true
 *     }
 *   ]
 * }
 */
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/products/:id
 * @desc    Get single product by ID
 * @access  Public
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "data": {
 *     "_id": "...",
 *     "name": "Burger",
 *     "description": "Delicious burger",
 *     "price": 9.99,
 *     "category": "Food",
 *     "isAvailable": true
 *   }
 * }
 */
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/products
 * @desc    Create new product
 * @access  Admin only
 * 
 * @example Request:
 * POST /api/products
 * Authorization: Bearer <ADMIN_TOKEN>
 * {
 *   "name": "Burger",
 *   "description": "Delicious burger",
 *   "price": 9.99,
 *   "category": "Food",
 *   "isAvailable": true
 * }
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "data": {
 *     "_id": "...",
 *     "name": "Burger",
 *     "description": "Delicious burger",
 *     "price": 9.99,
 *     "category": "Food",
 *     "isAvailable": true
 *   }
 * }
 */
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, isAvailable } = req.body;

    // Validate required fields
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, price, and category',
      });
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      isAvailable: isAvailable !== undefined ? isAvailable : true,
    });

    res.status(201).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/products/:id
 * @desc    Update product
 * @access  Admin only
 * 
 * @example Request:
 * PUT /api/products/:id
 * Authorization: Bearer <ADMIN_TOKEN>
 * {
 *   "name": "Updated Burger",
 *   "price": 10.99
 * }
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "data": {
 *     "_id": "...",
 *     "name": "Updated Burger",
 *     "price": 10.99,
 *     ...
 *   }
 * }
 */
const updateProduct = async (req, res, next) => {
  try {
    let product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Update product
    product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product
 * @access  Admin only
 * 
 * @example Response:
 * {
 *   "success": true,
 *   "message": "Product deleted successfully"
 * }
 */
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
