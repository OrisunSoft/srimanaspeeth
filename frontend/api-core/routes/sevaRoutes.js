const express = require('express');
const router = express.Router();
const sevaController = require('../controllers/sevaController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public
router.get('/', sevaController.getRequirements);
router.post('/volunteer', sevaController.submitVolunteer);

// Admin Protected
router.post('/', requireAdmin, upload.single('image'), sevaController.createRequirement);
router.put('/:id', requireAdmin, upload.single('image'), sevaController.updateRequirement);
router.delete('/:id', requireAdmin, sevaController.deleteRequirement);

router.get('/volunteers/list', requireAdmin, sevaController.getVolunteers);
router.put('/volunteers/:id', requireAdmin, sevaController.updateVolunteerStatus);

module.exports = router;
