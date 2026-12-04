const express = require('express');
const verifyToken = require('../middleware/auth');
const SellerVerification = require('../models/SellerVerification');
const User = require('../models/User');

const router = express.Router();

// Protect all verification routes with JWT cookie auth
router.use(verifyToken);

// GET /api/verification — Get current seller's verification application
router.get('/', async (req, res) => {
  try {
    const verification = await SellerVerification.findOne({ sellerId: req.user.userId });
    res.json({ verification: verification || null });
  } catch (err) {
    console.error('Get verification error:', err);
    res.status(500).json({ message: 'Failed to load verification status.' });
  }
});

// POST /api/verification — Submit or update seller verification application
router.post('/', async (req, res) => {
  try {
    const {
      fullLegalName,
      mobileNumber,
      mobileVerified,
      email,
      emailVerified,
      dateOfBirth,
      businessName,
      sellerType,
      businessAddress,
      panNumber,
      gstin,
      accountHolderName,
      accountNumber,
      ifscCode,
      bankVerified,
      productCategories,
      makerRole,
      applicableLicences,
      declarationAccepted,
    } = req.body;

    if (
      !fullLegalName ||
      !mobileNumber ||
      !email ||
      !businessName ||
      !sellerType ||
      !businessAddress ||
      !panNumber ||
      !accountHolderName ||
      !accountNumber ||
      !ifscCode ||
      !declarationAccepted
    ) {
      return res.status(400).json({
        message: 'Please complete all required verification fields and accept the declaration.',
      });
    }

    const isFullyVerified = Boolean(mobileVerified && emailVerified && bankVerified);
    const nextStatus = isFullyVerified ? 'Verified' : 'Under Review';

    const verification = await SellerVerification.findOneAndUpdate(
      { sellerId: req.user.userId },
      {
        sellerId: req.user.userId,
        fullLegalName,
        mobileNumber,
        mobileVerified: Boolean(mobileVerified),
        email,
        emailVerified: Boolean(emailVerified),
        dateOfBirth: dateOfBirth || '',
        businessName,
        sellerType,
        businessAddress,
        panNumber,
        gstin: gstin || '',
        accountHolderName,
        accountNumber,
        ifscCode,
        bankVerified: Boolean(bankVerified),
        productCategories: Array.isArray(productCategories) ? productCategories : [],
        makerRole: makerRole || 'Artisan',
        applicableLicences: applicableLicences || '',
        declarationAccepted: Boolean(declarationAccepted),
        status: nextStatus,
      },
      { upsert: true, new: true }
    );

    await User.findByIdAndUpdate(req.user.userId, { isVerified: isFullyVerified });

    res.status(201).json({ verification, isVerified: isFullyVerified });
  } catch (err) {
    console.error('Submit verification error:', err);
    res.status(500).json({ message: 'Failed to submit verification application.' });
  }
});

module.exports = router;

