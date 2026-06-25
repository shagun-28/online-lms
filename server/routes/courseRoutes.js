const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const ctrl = require('../controllers/courseController');

router.get('/', ctrl.getCourses);                                                // public – anyone can browse
router.get('/:id', ctrl.getCourseById);
router.post('/', protect, authorize('instructor'), ctrl.createCourse);
router.put('/:id', protect, authorize('instructor'), ctrl.updateCourse);
router.delete('/:id', protect, authorize('instructor'), ctrl.deleteCourse);
router.post('/:id/enroll', protect, authorize('student'), ctrl.enrollInCourse);

module.exports = router;