import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { HiOutlineBookOpen, HiOutlineUsers } from 'react-icons/hi2';
import api from '../services/api';

function InstructorDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/stats/instructor')
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  if (!stats) return <p className="p-8 text-ink/60">Loading dashboard...</p>;

  return (
    <div className="bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="font-display text-3xl text-ink mb-2">Instructor Dashboard</h1>
        <p className="text-ink/60 mb-8">An overview of your courses and students.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="bg-sage p-3 rounded-xl">
              <HiOutlineBookOpen size={28} className="text-forest" />
            </div>
            <div>
              <p className="font-display text-3xl text-ink">{stats.totalCourses}</p>
              <p className="text-sm text-ink/50">Total Courses</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="bg-amber/15 p-3 rounded-xl">
              <HiOutlineUsers size={28} className="text-amber" />
            </div>
            <div>
              <p className="font-display text-3xl text-ink">{stats.totalStudents}</p>
              <p className="text-sm text-ink/50">Total Students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="font-display text-lg text-ink mb-4">Enrollments by Course</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stats.enrollmentsByCourse}>
              <XAxis dataKey="title" tick={{ fontSize: 12, fill: '#1C1C1C99' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#1C1C1C99' }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, border: '1px solid #E8EDE5', fontFamily: 'Inter' }}
              />
              <Bar dataKey="students" fill="#0F4C3A" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default InstructorDashboard;