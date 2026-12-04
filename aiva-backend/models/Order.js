const mongoose = require('mongoose');

/**
 * Order Schema
 * Tracks customer orders for a seller: packing, shipping labels, courier tracking, and delivery.
 */
const orderSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    orderNumber: {
      type: String,
      required: true,
      trim: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    itemSummary: {
      type: String,
      required: true,
      trim: true,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['Awaiting Pack', 'Courier Dispatched', 'Delivered'],
      default: 'Awaiting Pack',
    },
    trackingNumber: {
      type: String,
      default: '',
      trim: true,
    },
    isLabelPrinted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);

