const Course = require('../models/Course');

const getInstructorStats = async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user._id });
    const courseIds = courses.map(c => c._id);

    const enrollmentsByCourse = courses.map(c => ({
      title: c.title,
      students: c.studentsEnrolled.length,
    }));

    const totalStudents = new Set(courses.flatMap(c => c.studentsEnrolled.map(String))).size;

    res.json({ totalCourses: courses.length, totalStudents, enrollmentsByCourse });
  } catch (err) {
    console.log('STATS ERROR:', err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getInstructorStats };