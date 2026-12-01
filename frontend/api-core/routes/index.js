const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const eventsRoutes = require('./eventsRoutes');
const notificationsRoutes = require('./notificationsRoutes');
const galleryRoutes = require('./galleryRoutes');
const videosRoutes = require('./videosRoutes');
const donationRoutes = require('./donationRoutes');
const sevaRoutes = require('./sevaRoutes');
const contactRoutes = require('./contactRoutes');
const pagesRoutes = require('./pagesRoutes');
const settingsRoutes = require('./settingsRoutes');
const heroBannerRoutes = require('./heroBannerRoutes');
const statsRoutes = require('./statsRoutes');
const translateRoutes = require('./translateRoutes');

router.use('/auth', authRoutes);
router.use('/events', eventsRoutes);
router.use('/notifications', notificationsRoutes);
router.use('/gallery', galleryRoutes);
router.use('/videos', videosRoutes);
router.use('/donation', donationRoutes);
router.use('/seva', sevaRoutes);
router.use('/contact', contactRoutes);
router.use('/pages', pagesRoutes);
router.use('/settings', settingsRoutes);
router.use('/hero-banners', heroBannerRoutes);
router.use('/stats', statsRoutes);
router.use('/translate', translateRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ status: 'ok', organization: 'Shri Manas Peeth', time: new Date().toISOString() });
});

module.exports = router;
