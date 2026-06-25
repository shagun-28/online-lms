import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import SubmitAssignment from '../components/SubmitAssignment';

function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const [course, setCourse] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [message, setMessage] = useState('');
  const [showSubmitFor, setShowSubmitFor] = useState(null);
  const [assignments, setAssignments] = useState([]);
  useEffect(() => {
    api.get(`/courses/${id}`).then((res) => setCourse(res.data));

    if (user) {
      api.get(`/quizzes/course/${id}`)
        .then((res) => setQuizzes(res.data))
        .catch(() => setQuizzes([]));

      api.get(`/assignments/course/${id}`)
      .then((res) => setAssignments(res.data))
      .catch(() => setAssignments([]));
    }
  }, [id, user]);

  const handleEnroll = async () => {
    try {
      const res = await api.post(`/courses/${id}/enroll`);
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Enrollment failed');
    }
  };

  if (!course) return <p className="p-8">Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
      <p className="text-gray-600 mb-4">{course.description}</p>
      <p className="mb-4">
        <span className="font-semibold">Instructor:</span> {course.instructor?.name}
      </p>

      {user?.role === 'student' && (
        <button
          onClick={handleEnroll}
          className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 mb-2"
        >
          Enroll Now
        </button>
      )}
      {message && <p className="mb-4 text-sm">{message}</p>}

      {user?.role === 'student' && quizzes.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-3">Quizzes</h2>
          <div className="flex flex-col gap-2">
            {quizzes.map((quiz) => (
              <button
                key={quiz._id}
                onClick={() => navigate(`/quiz/${quiz._id}`)}
                className="text-left border rounded px-4 py-2 hover:bg-gray-50"
              >
                {quiz.title} — {quiz.timeLimit} min
              </button>
            ))}
          </div>
        </div>
      )}

      {user?.role === 'student' && assignments.length > 0 && (
  <div className="mt-8">
    <h2 className="text-lg font-semibold mb-3">Assignments</h2>
    <div className="flex flex-col gap-3">
      {assignments.map((a) => (
        <div key={a._id} className="border rounded px-4 py-3">
          <p className="font-medium">{a.title}</p>
          <p className="text-sm text-ink/60 mb-2">{a.description}</p>
          <button
            onClick={() => setShowSubmitFor(a._id)}
            className="text-sm text-forest underline"
          >
            Submit your work
          </button>
          {showSubmitFor === a._id && (
            <div className="mt-3">
              <SubmitAssignment assignmentId={a._id} />
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
)}
    </div>
  );
}

export default CourseDetail;