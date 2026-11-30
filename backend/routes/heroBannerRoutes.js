const express = require('express');
const router = express.Router();
const heroBannerController = require('../controllers/heroBannerController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', heroBannerController.getBanners);

// Admin Protected
router.post('/', requireAdmin, upload.single('image'), heroBannerController.createBanner);
router.put('/:id', requireAdmin, upload.single('image'), heroBannerController.updateBanner);
router.delete('/:id', requireAdmin, heroBannerController.deleteBanner);

module.exports = router;
