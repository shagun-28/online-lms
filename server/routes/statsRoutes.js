const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getInstructorStats } = require('../controllers/statsController');

router.get('/instructor', protect, authorize('instructor'), getInstructorStats);

module.exports = router;