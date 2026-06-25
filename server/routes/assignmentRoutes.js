const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');
const { createAssignment, submitAssignment, gradeSubmission, getAssignmentsByCourse  } = require('../controllers/assignmentController');

router.post('/', protect, authorize('instructor'), createAssignment);
router.post('/:id/submit', protect, authorize('student'), upload.single('file'), submitAssignment);
router.put('/:assignmentId/grade/:studentId', protect, authorize('instructor'), gradeSubmission);
router.get('/course/:courseId', protect, getAssignmentsByCourse);
module.exports = router;