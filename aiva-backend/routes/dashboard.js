const express = require('express');
const verifyToken = require('../middleware/auth');
const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const CustomerInbox = require('../models/CustomerInbox');

const router = express.Router();

// Protect every route in this file with JWT cookie verification
router.use(verifyToken);

/**
 * Helper: Seeds realistic starter studio data the very first time
 * a newly registered seller opens their Dashboard.
 */
async function seedStarterDataIfEmpty(sellerId) {
  const existingCount = await Product.countDocuments({ sellerId });
  if (existingCount > 0) return;

  await Product.insertMany([
    {
      sellerId,
      name: 'Speckled Terracotta Mug',
      craftSpecs: 'Oregon Red Clay • Kiln #2',
      category: 'Pottery',
      price: 44,
      stockCount: 2,
      soldCount: 14,
      images: ['/images/speckled-mug.jpg'],
      isStarred: true,
    },
    {
      sellerId,
      name: 'Handwoven Harvest Basket',
      craftSpecs: 'Natural Grass • Hand-braided',
      category: 'Weaving',
      price: 96,
      stockCount: 8,
      soldCount: 4,
      images: ['/images/harvest-basket.jpg'],
      isStarred: false,
    },
  ]);

  await Order.insertMany([
    {
      sellerId,
      orderNumber: '1084',
      customerName: 'Maya Lin',
      itemSummary: '1x Speckled Terracotta Mug (Raw Base)',
      totalAmount: 44,
      status: 'Awaiting Pack',
      isLabelPrinted: false,
    },
    {
      sellerId,
      orderNumber: '1083',
      customerName: 'Julian Vance',
      itemSummary: '2x Handwoven Seagrass Storage Baskets',
      totalAmount: 192,
      status: 'Courier Dispatched',
      trackingNumber: 'USPS Priority • 9400 1108 9234',
      isLabelPrinted: true,
    },
    {
      sellerId,
      orderNumber: '1082',
      customerName: 'Elena Ward',
      itemSummary: '1x Speckled Terracotta Mug',
      totalAmount: 44,
      status: 'Delivered',
      isLabelPrinted: true,
    },
  ]);

  await CustomerInbox.insertMany([
    {
      sellerId,
      type: 'review',
      customerName: 'Elena Ward',
      productName: 'Order #1082 • Speckled Terracotta Mug',
      rating: 5,
      message: 'The glaze on this piece is breathtaking in person.',
      reply: '',
    },
    {
      sellerId,
      type: 'review',
      customerName: 'Marcus Chen',
      productName: 'Order #1079 • Handwoven Harvest Basket',
      rating: 5,
      message: 'Super sturdy weaving and smells like natural grass. Looks great in my living room!',
      reply: 'Thank you Marcus! Glad it fits your space so well.',
    },
    {
      sellerId,
      type: 'query',
      customerName: 'Priya Nair',
      productName: 'Speckled Terracotta Mug',
      message: 'Hi! Can you make a set of 6 mugs with a matte olive glaze?',
      reply: '',
    },
    {
      sellerId,
      type: 'query',
      customerName: 'David Ross',
      productName: 'Handwoven Harvest Basket',
      message: 'Do you offer wholesale pricing if I order 12 baskets for a boutique?',
      reply: '',
    },
  ]);
}

// GET /api/dashboard/summary — Load all dashboard data for the logged-in seller
router.get('/summary', async (req, res) => {
  try {
    const sellerId = req.user.userId;
    await seedStarterDataIfEmpty(sellerId);

    const [products, orders, inbox] = await Promise.all([
      Product.find({ sellerId }).sort({ createdAt: -1 }),
      Order.find({ sellerId }).sort({ createdAt: -1 }),
      CustomerInbox.find({ sellerId }).sort({ createdAt: -1 }),
    ]);

    const weeklyRevenue = products.reduce(
      (sum, item) => sum + item.price * item.soldCount,
      0
    );

    res.json({
      stats: {
        weeklyRevenue,
        totalOrders: orders.length,
        catalogCount: products.length,
      },
      products,
      orders,
      reviews: inbox.filter((item) => item.type === 'review'),
      queries: inbox.filter((item) => item.type === 'query'),
    });
  } catch (err) {
    console.error('Dashboard summary error:', err);
    res.status(500).json({ message: 'Failed to load dashboard data.' });
  }
});

// POST /api/dashboard/products — Add a new craft product
router.post('/products', async (req, res) => {
  try {
    const { name, craftSpecs, category, price, stockCount, images } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Product name and price are required.' });
    }

    const product = await Product.create({
      sellerId: req.user.userId,
      name: name.trim(),
      craftSpecs: craftSpecs || 'Handmade Craft',
      category: category || 'Pottery',
      price: Number(price),
      stockCount: Number(stockCount) || 1,
      images: Array.isArray(images) ? images : [],
    });

    res.status(201).json({ product });
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ message: 'Failed to create product.' });
  }
});

// PATCH /api/dashboard/products/:id/star — Toggle starred status
router.patch('/products/:id/star', async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      sellerId: req.user.userId,
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    product.isStarred = !product.isStarred;
    await product.save();

    res.json({ product });
  } catch (err) {
    console.error('Toggle star error:', err);
    res.status(500).json({ message: 'Failed to update starred status.' });
  }
});

// PATCH /api/dashboard/products/:id/photos — Add photos to a product gallery
router.patch('/products/:id/photos', async (req, res) => {
  try {
    const { newImages } = req.body;
    if (!Array.isArray(newImages) || newImages.length === 0) {
      return res.status(400).json({ message: 'Please provide image URLs.' });
    }

    const product = await Product.findOne({
      _id: req.params.id,
      sellerId: req.user.userId,
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    product.images.push(...newImages);
    await product.save();

    res.json({ product });
  } catch (err) {
    console.error('Add photos error:', err);
    res.status(500).json({ message: 'Failed to add product photos.' });
  }
});

// PATCH /api/dashboard/orders/:id/print-label — Mark shipping label printed
router.patch('/orders/:id/print-label', async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.userId },
      { isLabelPrinted: true },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    res.json({ order });
  } catch (err) {
    console.error('Print label error:', err);
    res.status(500).json({ message: 'Failed to update order label.' });
  }
});

// POST /api/dashboard/inbox/:id/reply — Save seller reply to review or query
router.post('/inbox/:id/reply', async (req, res) => {
  try {
    const { reply } = req.body;
    if (!reply || !reply.trim()) {
      return res.status(400).json({ message: 'Reply text is required.' });
    }

    const item = await CustomerInbox.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.userId },
      { reply: reply.trim() },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: 'Inbox item not found.' });
    }

    res.json({ item });
  } catch (err) {
    console.error('Reply inbox error:', err);
    res.status(500).json({ message: 'Failed to save reply.' });
  }
});

// PATCH /api/dashboard/profile — Update studio name, artisan name, specialty, language
router.patch('/profile', async (req, res) => {
  try {
    const { fullName, studioName, craftSpecialty, language, profilePhoto } = req.body;
    const updates = {};

    if (fullName !== undefined) updates.fullName = fullName.trim();
    if (studioName !== undefined) updates.studioName = studioName.trim();
    if (craftSpecialty !== undefined) updates.craftSpecialty = craftSpecialty.trim();
    if (language !== undefined) updates.language = language;
    if (profilePhoto !== undefined) updates.profilePhoto = profilePhoto;

    const user = await User.findByIdAndUpdate(req.user.userId, updates, {
      new: true,
    }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.json({ user });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: 'Failed to update profile.' });
  }
});

module.exports = router;

