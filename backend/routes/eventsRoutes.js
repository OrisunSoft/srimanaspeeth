const express = require('express');
const router = express.Router();
const eventsController = require('../controllers/eventsController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', eventsController.getEvents);
router.get('/:slug', eventsController.getEventBySlug);

// Admin Protected
router.post('/', requireAdmin, upload.single('poster'), eventsController.createEvent);
router.put('/:id', requireAdmin, upload.single('poster'), eventsController.updateEvent);
router.delete('/:id', requireAdmin, eventsController.deleteEvent);
router.post('/:id/images', requireAdmin, upload.array('images', 12), eventsController.addEventImages);
router.delete('/images/:imageId', requireAdmin, eventsController.deleteEventImage);

module.exports = router;
