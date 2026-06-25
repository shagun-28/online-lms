import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import QuizTimer from '../components/QuizTimer';

function QuizPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [startedAt, setStartedAt] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    api.get(`/quizzes/${id}/start`).then((res) => {
      setQuiz(res.data.quiz);
      setStartedAt(res.data.startedAt);
      setAnswers(new Array(res.data.quiz.questions.length).fill(null));
    });
  }, [id]);

  const handleSubmit = async () => {
    try {
      const res = await api.post(`/quizzes/${id}/submit`, { answers, startedAt });
      setResult(res.data);
    } catch (err) {
      setResult({ error: err.response?.data?.message || 'Submission failed' });
    }
  };

  if (!quiz) return <p className="p-8">Loading quiz...</p>;
  if (result) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8 text-center">
        {result.error ? (
          <p className="text-red-600">{result.error}</p>
        ) : (
          <p className="text-xl">Score: {result.score} / {result.total}</p>
        )}
        <button onClick={() => navigate('/courses')} className="mt-4 text-green-700 underline">
          Back to Courses
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">{quiz.title}</h1>
        <QuizTimer minutes={quiz.timeLimit} onTimeUp={handleSubmit} />
      </div>

      {quiz.questions.map((q, i) => (
        <div key={i} className="mb-5">
          <p className="font-medium mb-2">{i + 1}. {q.questionText}</p>
          {q.options.map((opt, optIdx) => (
            <label key={optIdx} className="flex items-center gap-2 mb-1">
              <input
                type="radio"
                name={`q-${i}`}
                checked={answers[i] === optIdx}
                onChange={() => {
                  const updated = [...answers];
                  updated[i] = optIdx;
                  setAnswers(updated);
                }}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
      >
        Submit Quiz
      </button>
    </div>
  );
}

export default QuizPage;