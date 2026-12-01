const express = require('express');
const router = express.Router();
const galleryController = require('../controllers/galleryController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/categories', galleryController.getCategories);
router.get('/images', galleryController.getImages);

// Admin Protected
router.post('/categories', requireAdmin, galleryController.createCategory);
router.delete('/categories/:id', requireAdmin, galleryController.deleteCategory);
router.post('/images', requireAdmin, upload.array('photos', 20), galleryController.uploadImages);
router.put('/images/:id', requireAdmin, galleryController.updateImage);
router.delete('/images/:id', requireAdmin, galleryController.deleteImage);

module.exports = router;
