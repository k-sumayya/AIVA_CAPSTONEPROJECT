const express = require('express');
const multer = require('multer');
const { v2: cloudinary } = require('cloudinary');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// Store uploaded files in memory temporarily before streaming to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max per image
});

function isCloudinaryConfigured() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  return (
    CLOUDINARY_CLOUD_NAME &&
    CLOUDINARY_API_KEY &&
    CLOUDINARY_API_SECRET &&
    !CLOUDINARY_CLOUD_NAME.startsWith('your_')
  );
}

function uploadBufferToCloudinary(buffer, folder = 'aiva-studio') {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );
    stream.end(buffer);
  });
}

// POST /api/upload — Upload one or more product/profile photos to Cloudinary
router.post('/', verifyToken, upload.array('images', 10), async (req, res) => {
  try {
    if (!isCloudinaryConfigured()) {
      return res.status(503).json({
        message: 'Cloudinary keys are not configured in aiva-backend/.env yet.',
      });
    }

    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please select at least one image file.' });
    }

    const urls = await Promise.all(
      req.files.map((file) => uploadBufferToCloudinary(file.buffer))
    );

    res.status(201).json({ urls, url: urls[0] });
  } catch (err) {
    console.error('Cloudinary upload error:', err);
    res.status(500).json({ message: 'Failed to upload image to Cloudinary.' });
  }
});

module.exports = router;

