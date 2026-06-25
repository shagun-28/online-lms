const Course = require('../models/Course');
const User = require('../models/User');
const Notification = require('../models/Notification');
// Create - instructor only
const createCourse = async (req, res) => {
  const course = await Course.create({ ...req.body, instructor: req.user._id });
  res.status(201).json(course);
};

// Read all - supports Search, Filter, Pagination (functionalities 7, 8, 9)
const getCourses = async (req, res) => {
  const { search, category, level, page = 1, limit = 9 } = req.query;
  const query = {};

  if (search) query.title = { $regex: search, $options: 'i' }; // Search feature
  if (category) query.category = category;                     // Filter feature
  if (level) query.level = level;                              // Filter feature

  const total = await Course.countDocuments(query);
  const courses = await Course.find(query)
    .populate('instructor', 'name email')
    .skip((page - 1) * limit)                                  // Pagination feature
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.json({ courses, total, page: Number(page), pages: Math.ceil(total / limit) });
};

const getCourseById = async (req, res) => {
  const course = await Course.findById(req.params.id).populate('instructor', 'name email');
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json(course);
};

const updateCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (course.instructor.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not your course' });

  Object.assign(course, req.body);
  await course.save();
  res.json(course);
};

const deleteCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  if (course.instructor.toString() !== req.user._id.toString())
    return res.status(403).json({ message: 'Not your course' });

  await course.deleteOne();
  res.json({ message: 'Course deleted' });
};
const enrollInCourse = async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) return res.status(404).json({ message: 'Course not found' });

  if (course.studentsEnrolled.includes(req.user._id))
    return res.status(400).json({ message: 'Already enrolled' });

  course.studentsEnrolled.push(req.user._id);
  await course.save();

  await User.findByIdAndUpdate(req.user._id, { $push: { enrolledCourses: course._id } });
  
  // --- Socket.io notification ---
  const notification = await Notification.create({
    recipient: course.instructor,
    message: `${req.user.name} enrolled in "${course.title}"`,
    type: 'enrollment',
  });

  const instructorSocketId = req.userSockets.get(course.instructor.toString());
  if (instructorSocketId) {
    req.io.to(instructorSocketId).emit('notification', notification);
  }
  // --- end notification ---
  res.json({ message: 'Enrolled successfully' });
};

module.exports = { createCourse, getCourses, getCourseById, updateCourse, deleteCourse,enrollInCourse };