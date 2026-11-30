const express = require('express');
const router = express.Router();
const donationController = require('../controllers/donationController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', donationController.getDonationDetails);

// Admin Protected
router.put('/', requireAdmin, upload.single('qr_code'), donationController.updateDonationDetails);
router.get('/history', requireAdmin, donationController.getDonationHistory);

module.exports = router;
