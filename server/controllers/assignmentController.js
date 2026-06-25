const Notification = require('../models/Notification');
const Assignment = require('../models/Assignment');
const Course = require('../models/Course');

const createAssignment = async (req, res) => {
  const assignment = await Assignment.create(req.body); // { course, title, description, dueDate }
  res.status(201).json(assignment);
};

const submitAssignment = async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) return res.status(404).json({ message: 'Not found' });

  const fileUrl = `/uploads/${req.file.filename}`; // multer middleware populates req.file

  assignment.submissions.push({ student: req.user._id, fileUrl });
  await assignment.save();
  
  // --- Socket.io notification ---
  const course = await Course.findById(assignment.course);
  const notification = await Notification.create({
    recipient: course.instructor,
    message: `${req.user.name} submitted "${assignment.title}"`,
    type: 'assignment',
  });

  const instructorSocketId = req.userSockets.get(course.instructor.toString());
  if (instructorSocketId) {
    req.io.to(instructorSocketId).emit('notification', notification);
  }
  // --- end notification ---
  // Bonus: notify instructor in real time – see Phase 8
  res.json({ message: 'Assignment submitted' });
};

const gradeSubmission = async (req, res) => {
  const { assignmentId, studentId } = req.params;
  const { grade, feedback } = req.body;
  const assignment = await Assignment.findById(assignmentId);
  const sub = assignment.submissions.find(s => s.student.toString() === studentId);
  if (!sub) return res.status(404).json({ message: 'Submission not found' });
  sub.grade = grade;
  sub.feedback = feedback;
  await assignment.save();
  res.json({ message: 'Graded' });
};
const getAssignmentsByCourse = async (req, res) => {
  const assignments = await Assignment.find({ course: req.params.courseId });
  res.json(assignments);
};
module.exports = { createAssignment, submitAssignment, gradeSubmission, getAssignmentsByCourse };