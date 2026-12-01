const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', settingsController.getSettings);

// Admin Protected
router.put('/', requireAdmin, upload.single('logo'), settingsController.updateSettings);

module.exports = router;
