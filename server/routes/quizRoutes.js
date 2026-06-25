const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { startQuiz, submitQuiz, getQuizzesByCourse } = require('../controllers/quizController');

router.get('/:id/start', protect, authorize('student'), startQuiz);
router.post('/:id/submit', protect, authorize('student'), submitQuiz);
router.get('/course/:courseId', protect, getQuizzesByCourse);

module.exports = router;