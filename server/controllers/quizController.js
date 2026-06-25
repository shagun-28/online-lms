const Quiz = require('../models/Quiz');

const startQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).select('-questions.correctAnswer');
  // strip correct answers before sending to client!
  res.json({ quiz, startedAt: Date.now() });
};

const submitQuiz = async (req, res) => {
  const { answers, startedAt } = req.body; // answers = [selectedOptionIndex, ...]
  const quiz = await Quiz.findById(req.params.id);

  // Server-side timer enforcement
  const elapsedMinutes = (Date.now() - startedAt) / 60000;
  if (elapsedMinutes > quiz.timeLimit + 0.5) { // small grace buffer
    return res.status(400).json({ message: 'Time limit exceeded' });
  }

  let score = 0;
  quiz.questions.forEach((q, i) => {
    if (answers[i] === q.correctAnswer) score++;
  });

  quiz.attempts.push({ student: req.user._id, score, submittedAt: new Date() });
  await quiz.save();

  res.json({ score, total: quiz.questions.length });
};

const getQuizzesByCourse = async (req, res) => {
  const quizzes = await Quiz.find({ course: req.params.courseId }).select('-questions.correctAnswer');
  res.json(quizzes);
};

module.exports = { startQuiz, submitQuiz, getQuizzesByCourse };