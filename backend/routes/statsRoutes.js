const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');
const { requireAdmin } = require('../middleware/auth');

router.get('/dashboard', requireAdmin, statsController.getDashboardStats);
router.get('/activity-logs', requireAdmin, statsController.getActivityLogs);

module.exports = router;
