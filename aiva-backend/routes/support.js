const express = require('express');
const verifyToken = require('../middleware/auth');
const User = require('../models/User');
const SupportTicket = require('../models/SupportTicket');

const router = express.Router();

// Protect all support routes with JWT cookie auth
router.use(verifyToken);

// GET /api/support — Fetch support tickets submitted by the logged-in seller
router.get('/', async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ sellerId: req.user.userId }).sort({
      createdAt: -1,
    });
    res.json({ tickets });
  } catch (err) {
    console.error('Fetch support tickets error:', err);
    res.status(500).json({ message: 'Failed to load support tickets.' });
  }
});

// POST /api/support — Submit a new technical support ticket
router.post('/', async (req, res) => {
  try {
    const { category, subject, description } = req.body;

    if (!subject || !subject.trim() || !description || !description.trim()) {
      return res
        .status(400)
        .json({ message: 'Please provide both a subject and description.' });
    }

    const user = await User.findById(req.user.userId).select('fullName email');

    const ticket = await SupportTicket.create({
      sellerId: req.user.userId,
      sellerName: user?.fullName || 'Seller',
      sellerEmail: user?.email || '',
      category: category || 'Other',
      subject: subject.trim(),
      description: description.trim(),
      status: 'Open',
    });

    res.status(201).json({ ticket });
  } catch (err) {
    console.error('Create support ticket error:', err);
    res.status(500).json({ message: 'Failed to submit support ticket.' });
  }
});

module.exports = router;

