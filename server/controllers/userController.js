const User = require('../models/User');
const Course = require('../models/Course');
// Student dashboard – Profile Management feature too
const getMyEnrollments = async (req, res) => {
  const user = await User.findById(req.user._id).populate('enrolledCourses');
  res.json(user.enrolledCourses);
};

// Instructor dashboard
const getMyCourses = async (req, res) => {
  const courses = await Course.find({ instructor: req.user._id });
  res.json(courses);
};

// Profile Management (Functionality 11)
const updateProfile = async (req, res) => {
  const updates = { name: req.body.name, bio: req.body.bio };
  if (req.file) updates.avatar = `/uploads/${req.file.filename}`; // see File Upload below

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
  res.json(user);
};

module.exports = { getMyEnrollments, getMyCourses, updateProfile };