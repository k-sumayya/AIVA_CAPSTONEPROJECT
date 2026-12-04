const mongoose = require('mongoose');

/**
 * Product Schema
 * Shared between Seller Dashboard and Products Catalog.
 */
const productSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    craftSpecs: {
      type: String,
      default: 'Handmade Craft',
      trim: true,
    },
    category: {
      type: String,
      default: 'Ceramics',
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    wholesalePrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    stockCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    lowStockThreshold: {
      type: Number,
      default: 4,
      min: 0,
    },
    soldCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
    isStarred: {
      type: Boolean,
      default: false,
    },
    batchId: {
      type: String,
      default: 'current',
    },
    batchName: {
      type: String,
      default: 'Current Collection',
    },
    batchStatus: {
      type: String,
      enum: ['ACTIVE', 'FINISHED'],
      default: 'ACTIVE',
    },
    launchedAt: {
      type: Date,
      default: Date.now,
    },
    archivedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
