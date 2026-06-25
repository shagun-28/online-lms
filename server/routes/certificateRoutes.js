const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');
const { generateCertificate } = require('../controllers/certificateController');

router.post('/:courseId/generate', protect, authorize('student'), generateCertificate);

module.exports = router;