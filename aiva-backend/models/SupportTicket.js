const mongoose = require('mongoose');

/**
 * SupportTicket Schema
 * Stores technical issues reported by sellers from Settings -> Tech Support.
 */
const supportTicketSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    sellerName: {
      type: String,
      default: 'Seller',
      trim: true,
    },
    sellerEmail: {
      type: String,
      default: '',
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'Login / Account',
        'Products / Inventory',
        'Orders / Shipping',
        'Images / Upload',
        'Other',
      ],
      default: 'Other',
    },
    subject: {
      type: String,
      required: [true, 'Subject is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['Open', 'In Progress', 'Resolved'],
      default: 'Open',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SupportTicket', supportTicketSchema);

