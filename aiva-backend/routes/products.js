const express = require('express');
const verifyToken = require('../middleware/auth');
const Product = require('../models/Product');

const router = express.Router();

// Protect all product routes with JWT cookie auth
router.use(verifyToken);

function computeStatus(stock, threshold = 4) {
  if (stock <= 0) return 'OUT_OF_STOCK';
  if (stock <= threshold) return 'LOW_STOCK';
  return 'IN_STOCK';
}

// Convert MongoDB Product doc into the shape expected by ProductCatalogPage
function formatProduct(doc) {
  const threshold = doc.lowStockThreshold ?? 4;
  return {
    id: doc._id.toString(),
    name: doc.name,
    category: doc.category || 'Ceramics',
    description: doc.description || '',
    price: doc.price,
    wholesalePrice: doc.wholesalePrice || 0,
    stock: doc.stockCount,
    lowStockThreshold: threshold,
    imageUrl: doc.images?.[0] || '/images/speckled-mug.jpg',
    images: doc.images?.length ? doc.images : ['/images/speckled-mug.jpg'],
    tags: doc.tags || [],
    craftMeta: doc.craftSpecs || 'Handcrafted in Artisan Studio',
    status: computeStatus(doc.stockCount, threshold),
    soldCount: doc.soldCount || 0,
    createdAt: doc.createdAt,
    batchId: doc.batchId || 'current',
    batchName: doc.batchName || 'Current Collection',
    batchStatus: doc.batchStatus || 'ACTIVE',
    launchedAt: doc.launchedAt || doc.createdAt,
    archivedAt: doc.archivedAt || null,
    favorite: Boolean(doc.isStarred),
  };
}

// GET /api/products — List seller's products with optional search, category, batchStatus, sort
router.get('/', async (req, res) => {
  try {
    const { search = '', category = 'all', sort = 'newest', batchStatus = 'ACTIVE' } = req.query;
    const filter = { sellerId: req.user.userId };

    if (batchStatus) {
      filter.batchStatus = batchStatus;
    }

    if (category && category !== 'all') {
      filter.category = new RegExp(`^${category}$`, 'i');
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), 'i');
      filter.$or = [
        { name: regex },
        { category: regex },
        { description: regex },
        { craftSpecs: regex },
        { tags: regex },
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price-asc') sortOption = { price: 1 };
    else if (sort === 'price-desc') sortOption = { price: -1 };
    else if (sort === 'low-stock') sortOption = { stockCount: 1 };

    const docs = await Product.find(filter).sort(sortOption);
    res.json(docs.map(formatProduct));
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ message: 'Failed to load products.' });
  }
});

// GET /api/products/:id — Fetch single product
router.get('/:id', async (req, res) => {
  try {
    const doc = await Product.findOne({ _id: req.params.id, sellerId: req.user.userId });
    if (!doc) return res.status(404).json({ message: 'Product not found.' });
    res.json(formatProduct(doc));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product.' });
  }
});

// POST /api/products — Create new product
router.post('/', async (req, res) => {
  try {
    const {
      name,
      category,
      description,
      price,
      wholesalePrice,
      stock,
      lowStockThreshold,
      imageUrl,
      images,
      tags,
      craftMeta,
    } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({ message: 'Product name and price are required.' });
    }

    const parsedImages = Array.isArray(images) && images.length
      ? images
      : [imageUrl || '/images/speckled-mug.jpg'];

    const parsedTags = Array.isArray(tags)
      ? tags
      : (tags || '').split(',').map((t) => t.trim()).filter(Boolean);

    const doc = await Product.create({
      sellerId: req.user.userId,
      name: name.trim(),
      category: category || 'Ceramics',
      description: (description || '').trim(),
      price: Number(price) || 0,
      wholesalePrice: Number(wholesalePrice) || 0,
      stockCount: Math.max(0, Number(stock) || 0),
      lowStockThreshold: Number(lowStockThreshold) || 4,
      images: parsedImages,
      tags: parsedTags,
      craftSpecs: craftMeta || 'Handcrafted in Artisan Studio',
    });

    res.status(201).json(formatProduct(doc));
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ message: 'Failed to create product.' });
  }
});

// PATCH /api/products/:id/stock — Inline stock update
router.patch('/:id/stock', async (req, res) => {
  try {
    const safeStock = Math.max(0, Number(req.body.stock) || 0);
    const doc = await Product.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.userId },
      { stockCount: safeStock },
      { new: true }
    );
    if (!doc) return res.status(404).json({ message: 'Product not found.' });
    res.json(formatProduct(doc));
  } catch (err) {
    res.status(500).json({ message: 'Failed to update stock.' });
  }
});

// PATCH /api/products/:id/favorite — Toggle starred/favorite
router.patch('/:id/favorite', async (req, res) => {
  try {
    const doc = await Product.findOne({ _id: req.params.id, sellerId: req.user.userId });
    if (!doc) return res.status(404).json({ message: 'Product not found.' });
    doc.isStarred = !doc.isStarred;
    await doc.save();
    res.json(formatProduct(doc));
  } catch (err) {
    res.status(500).json({ message: 'Failed to toggle favorite.' });
  }
});

// PATCH /api/products/:id — Update product details
router.patch('/:id', async (req, res) => {
  try {
    const updates = {};
    const {
      name,
      category,
      description,
      price,
      wholesalePrice,
      stock,
      lowStockThreshold,
      imageUrl,
      tags,
      craftMeta,
      batchStatus,
    } = req.body;

    if (name !== undefined) updates.name = name.trim();
    if (category !== undefined) updates.category = category;
    if (description !== undefined) updates.description = description.trim();
    if (price !== undefined) updates.price = Number(price);
    if (wholesalePrice !== undefined) updates.wholesalePrice = Number(wholesalePrice);
    if (stock !== undefined) updates.stockCount = Math.max(0, Number(stock));
    if (lowStockThreshold !== undefined) updates.lowStockThreshold = Number(lowStockThreshold);
    if (imageUrl !== undefined) updates.images = [imageUrl];
    if (tags !== undefined) {
      updates.tags = Array.isArray(tags)
        ? tags
        : String(tags).split(',').map((t) => t.trim()).filter(Boolean);
    }
    if (craftMeta !== undefined) updates.craftSpecs = craftMeta;
    if (batchStatus !== undefined) updates.batchStatus = batchStatus;

    const doc = await Product.findOneAndUpdate(
      { _id: req.params.id, sellerId: req.user.userId },
      updates,
      { new: true }
    );
    if (!doc) return res.status(404).json({ message: 'Product not found.' });
    res.json(formatProduct(doc));
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product.' });
  }
});

// DELETE /api/products/:id — Delete product
router.delete('/:id', async (req, res) => {
  try {
    const doc = await Product.findOneAndDelete({ _id: req.params.id, sellerId: req.user.userId });
    if (!doc) return res.status(404).json({ message: 'Product not found.' });
    res.json({ success: true, id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product.' });
  }
});

module.exports = router;

