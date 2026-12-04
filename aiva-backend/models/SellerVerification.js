const mongoose = require('mongoose');

/**
 * SellerVerification Schema
 * Stores KYC, business, bank account, and compliance details for seller verification.
 */
const sellerVerificationSchema = new mongoose.Schema(
  {
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    // 1. Personal Information
    fullLegalName: { type: String, required: true, trim: true },
    mobileNumber: { type: String, required: true, trim: true },
    mobileVerified: { type: Boolean, default: false },
    email: { type: String, required: true, lowercase: true, trim: true },
    emailVerified: { type: Boolean, default: false },
    dateOfBirth: { type: String, default: '' },

    // 2. Business Information
    businessName: { type: String, required: true, trim: true },
    sellerType: { type: String, required: true, trim: true },
    businessAddress: { type: String, required: true, trim: true },
    panNumber: { type: String, required: true, uppercase: true, trim: true },
    gstin: { type: String, default: '', uppercase: true, trim: true },

    // 3. Bank Account Verification
    accountHolderName: { type: String, required: true, trim: true },
    accountNumber: { type: String, required: true, trim: true },
    ifscCode: { type: String, required: true, uppercase: true, trim: true },
    bankVerified: { type: Boolean, default: false },

    // 4. Product & Compliance Details
    productCategories: { type: [String], default: [] },
    makerRole: {
      type: String,
      enum: ['Artisan', 'Manufacturer', 'Reseller'],
      default: 'Artisan',
    },
    applicableLicences: { type: String, default: '', trim: true },
    declarationAccepted: { type: Boolean, required: true },

    status: {
      type: String,
      enum: ['Under Review', 'Verified', 'Rejected'],
      default: 'Under Review',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SellerVerification', sellerVerificationSchema);

