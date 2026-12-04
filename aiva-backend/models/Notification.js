const mongoose = require('mongoose');

/**
 * Seller notification.
 * Built from this seller's products, orders, inbox, and verification.
 * Read state stays on the row so a refresh does not mark it unread again.
 */
const notificationSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ['low_stock', 'new_order', 'inbox', 'verification'],
      required: true,
    },
    sourceId: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    body: {
      type: String,
      required: true,
      trim: true,
    },
    unread: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

notificationSchema.index({ sellerId: 1, type: 1, sourceId: 1 }, { unique: true });

module.exports = mongoose.model('Notification', notificationSchema);
