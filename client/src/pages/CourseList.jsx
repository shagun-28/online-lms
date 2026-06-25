import { useState, useEffect } from 'react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';

function CourseList() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ courses: [], pages: 1 });

  useEffect(() => {
    const timeout = setTimeout(() => {
      api.get('/courses', { params: { search, category, page, limit: 9 } })
        .then(res => setData(res.data))
        .catch(err => console.error(err));
    }, 400); // debounce — waits 400ms after typing stops before calling the API

    return () => clearTimeout(timeout);
  }, [search, category, page]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Browse Courses</h1>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="Search courses..."
          className="border rounded px-3 py-2 flex-1"
        />
        <select
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
          className="border rounded px-3 py-2"
        >
          <option value="">All Categories</option>
          <option value="Web Development">Web Development</option>
          <option value="Data Science">Data Science</option>
          <option value="Design">Design</option>
          <option value="Backend Development">Backend Development</option>
        </select>
      </div>

     <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
  {data.courses.map((course, i) => (
    <div
      key={course._id}
      className="animate-fadeUp"
      style={{ animationDelay: `${i * 0.05}s` }}
    >
      <CourseCard course={course} />
    </div>
  ))}
</div>

      {data.courses.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No courses found.</p>
      )}

      <div className="flex gap-2 mt-6 justify-center">
        {Array.from({ length: data.pages }, (_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 border rounded ${page === i + 1 ? 'bg-green-700 text-white' : ''}`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default CourseList;