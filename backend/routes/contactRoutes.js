const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');
const { requireAdmin } = require('../middleware/auth');

// Public
router.post('/', contactController.submitContact);

// Admin Protected
router.get('/', requireAdmin, contactController.getMessages);
router.put('/:id/read', requireAdmin, contactController.markRead);
router.delete('/:id', requireAdmin, contactController.deleteMessage);

module.exports = router;
