/**
 * Order Model
 * Defines the schema for order documents in MongoDB
 */

const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User is required'],
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, 'Quantity must be at least 1'],
        },
      },
    ],
    totalPrice: {
      type: Number,
      required: true,
      min: [0, 'Total price must be greater than or equal to 0'],
    },
    status: {
      type: String,
      enum: ['pending', 'preparing', 'delivered'],
      default: 'pending',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Validate that order contains at least one item
 */
orderSchema.pre('validate', function (next) {
  if (this.items.length === 0) {
    this.invalidate('items', 'Order must contain at least one product');
  }
  next();
});

module.exports = mongoose.model('Order', orderSchema);
