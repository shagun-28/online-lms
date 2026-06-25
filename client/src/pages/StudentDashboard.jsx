import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineBookOpen, HiOutlineDocumentText, HiOutlineAcademicCap, HiOutlineUserCircle } from 'react-icons/hi2';
import api from '../services/api';

function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users/my-enrollments')
      .then((res) => setCourses(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-cream min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="font-display text-3xl text-ink mb-2">My Learning</h1>
        <p className="text-ink/60 mb-8">Pick up where you left off, or explore something new.</p>

        {/* Quick-access tiles */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <Link
            to="/courses"
            className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-2"
          >
            <HiOutlineBookOpen size={28} className="text-forest" />
            <span className="text-sm font-medium text-ink">Browse Courses</span>
          </Link>
          <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center text-center gap-2">
            <HiOutlineDocumentText size={28} className="text-amber" />
            <span className="text-sm font-medium text-ink">{courses.length} Enrolled</span>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center text-center gap-2">
            <HiOutlineAcademicCap size={28} className="text-forest" />
            <span className="text-sm font-medium text-ink">My Certificates</span>
          </div>
          <Link
            to="/profile"
            className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-2"
          >
            <HiOutlineUserCircle size={28} className="text-amber" />
            <span className="text-sm font-medium text-ink">My Profile</span>
          </Link>
        </div>

        {/* Enrolled courses with quick links to quizzes/assignments/certificate */}
        <h2 className="font-display text-xl text-ink mb-4">My Courses</h2>

        {loading ? (
          <p className="text-ink/50">Loading your courses...</p>
        ) : courses.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center">
            <p className="text-ink/60 mb-3">You haven't enrolled in any courses yet.</p>
            <Link to="/courses" className="text-forest underline font-medium">Browse Courses</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {courses.map((course) => (
              <div key={course._id} className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-display text-lg text-ink mb-1">{course.title}</h3>
                <p className="text-sm text-ink/50 mb-4">{course.category} · {course.level}</p>
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/courses/${course._id}`}
                    className="text-xs font-medium bg-sage text-forest px-3 py-1.5 rounded-full hover:bg-sage/70"
                  >
                    View Course
                  </Link>
                  <CertificateButton courseId={course._id} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CertificateButton({ courseId }) {
  const [status, setStatus] = useState('idle'); // idle | loading | done | error

  const handleGenerate = async () => {
    setStatus('loading');
    try {
      const res = await api.post(`/certificates/${courseId}/generate`);
      setStatus('done');
      window.open(`http://localhost:5000${res.data.fileUrl}`, '_blank');
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <button
      onClick={handleGenerate}
      disabled={status === 'loading'}
      className="text-xs font-medium bg-amber/20 text-amber px-3 py-1.5 rounded-full hover:bg-amber/30"
    >
      {status === 'loading' ? 'Generating...' : status === 'error' ? 'Try again' : 'Get Certificate'}
    </button>
  );
}

export default StudentDashboard;