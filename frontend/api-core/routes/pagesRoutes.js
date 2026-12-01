const express = require('express');
const router = express.Router();
const pagesController = require('../controllers/pagesController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', pagesController.getAllPages);
router.get('/:slug', pagesController.getPageBySlug);

// Admin Protected
router.put('/:slug', requireAdmin, upload.single('featured_image'), pagesController.updatePage);

module.exports = router;
