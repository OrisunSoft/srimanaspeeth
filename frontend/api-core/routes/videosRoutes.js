const express = require('express');
const router = express.Router();
const videosController = require('../controllers/videosController');
const { requireAdmin } = require('../middleware/auth');

// Public
router.get('/', videosController.getVideos);

// Admin Protected
router.post('/', requireAdmin, videosController.createVideo);
router.put('/:id', requireAdmin, videosController.updateVideo);
router.delete('/:id', requireAdmin, videosController.deleteVideo);

module.exports = router;
