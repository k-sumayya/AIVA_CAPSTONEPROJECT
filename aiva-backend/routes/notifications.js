const express = require('express');
const verifyToken = require('../middleware/auth');
const Product = require('../models/Product');
const Order = require('../models/Order');
const CustomerInbox = require('../models/CustomerInbox');
const SellerVerification = require('../models/SellerVerification');
const Notification = require('../models/Notification');

const router = express.Router();

router.use(verifyToken);

async function upsertNotification(sellerId, type, sourceId, title, body) {
  await Notification.updateOne(
    { sellerId, type, sourceId: String(sourceId) },
    {
      $setOnInsert: { sellerId, type, sourceId: String(sourceId), unread: true },
      $set: { title, body },
    },
    { upsert: true }
  );
}

/**
 * Create missing alerts from the seller's own records.
 * Existing rows keep their unread flag.
 */
async function syncSellerNotifications(sellerId) {
  const [products, orders, inbox, verification] = await Promise.all([
    Product.find({ sellerId }),
    Order.find({ sellerId }).sort({ createdAt: -1 }).limit(20),
    CustomerInbox.find({
      sellerId,
      $or: [{ reply: '' }, { reply: { $exists: false } }],
    }),
    SellerVerification.findOne({ sellerId }),
  ]);

  const writes = [];

  products.forEach((product) => {
    const threshold = product.lowStockThreshold ?? 4;
    if (product.stockCount > threshold) return;
    const title = product.stockCount <= 0 ? 'Out of Stock' : 'Low Stock Alert';
    const body =
      product.stockCount <= 0
        ? `${product.name} is out of stock.`
        : `${product.name} has only ${product.stockCount} left in stock.`;
    writes.push(upsertNotification(sellerId, 'low_stock', product._id, title, body));
  });

  orders.forEach((order) => {
    writes.push(
      upsertNotification(
        sellerId,
        'new_order',
        order._id,
        `New Order #${order.orderNumber}`,
        `${order.customerName} ordered ${order.itemSummary}.`
      )
    );
  });

  inbox.forEach((item) => {
    const title = item.type === 'review' ? 'New Review' : 'New Customer Query';
    const body =
      item.type === 'review'
        ? `${item.customerName} reviewed ${item.productName}.`
        : `${item.customerName} asked about ${item.productName}.`;
    writes.push(upsertNotification(sellerId, 'inbox', item._id, title, body));
  });

  if (verification) {
    writes.push(
      upsertNotification(
        sellerId,
        'verification',
        verification._id,
        'Seller Verification',
        `Your verification status is ${verification.status}.`
      )
    );
  }

  await Promise.all(writes);
}

function formatNotification(doc) {
  return {
    id: doc._id.toString(),
    title: doc.title,
    desc: doc.body,
    unread: doc.unread,
    createdAt: doc.createdAt,
  };
}

// GET /api/notifications — Sync from seller records, then return the list
router.get('/', async (req, res) => {
  try {
    const sellerId = req.user.userId;
    await syncSellerNotifications(sellerId);
    const notifications = await Notification.find({ sellerId }).sort({ createdAt: -1 }).limit(30);
    res.json({ notifications: notifications.map(formatNotification) });
  } catch (err) {
    console.error('List notifications error:', err);
    res.status(500).json({ message: 'Failed to load notifications.' });
  }
});

// PATCH /api/notifications/read-all — Mark every alert read for this seller
router.patch('/read-all', async (req, res) => {
  try {
    await Notification.updateMany({ sellerId: req.user.userId, unread: true }, { unread: false });
    res.json({ message: 'All notifications marked read.' });
  } catch (err) {
    console.error('Mark all notifications read error:', err);
    res.status(500).json({ message: 'Failed to update notifications.' });
  }
});

// PATCH /api/notifications/:id/read — Mark one alert read
router.patch('/:id/read', async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.userId },
      { unread: false },
      { new: true }
    );
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found.' });
    }
    res.json({ notification: formatNotification(notification) });
  } catch (err) {
    console.error('Mark notification read error:', err);
    res.status(500).json({ message: 'Failed to update notification.' });
  }
});

module.exports = router;
