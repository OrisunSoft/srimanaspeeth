const express = require('express');
const router = express.Router();
const notificationsController = require('../controllers/notificationsController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', notificationsController.getNotifications);

// Admin Protected
router.post('/', requireAdmin, upload.single('attachment'), notificationsController.createNotification);
router.put('/:id', requireAdmin, upload.single('attachment'), notificationsController.updateNotification);
router.delete('/:id', requireAdmin, notificationsController.deleteNotification);

module.exports = router;
