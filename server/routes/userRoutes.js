const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { getMyEnrollments, getMyCourses, updateProfile } = require('../controllers/userController');

router.get('/my-enrollments', protect, authorize('student'), getMyEnrollments);
router.get('/my-courses', protect, authorize('instructor'), getMyCourses);
router.put('/profile', protect, updateProfile);

module.exports = router;