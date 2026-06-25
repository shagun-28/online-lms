import { Link } from 'react-router-dom';

const LEVEL_COLORS = {
  Beginner: 'bg-sage text-forest',
  Intermediate: 'bg-amber/20 text-amber',
  Advanced: 'bg-forest/10 text-forest',
};

function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course._id}`}
      className="group bg-white rounded-2xl p-5 border border-ink/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 block"
    >
      <div className="flex justify-between items-start mb-3">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${LEVEL_COLORS[course.level] || 'bg-sage text-forest'}`}>
          {course.level || 'All Levels'}
        </span>
        <span className="font-display text-amber font-semibold">
          {course.price === 0 ? 'Free' : `$${course.price}`}
        </span>
      </div>

      <h3 className="font-display text-lg text-ink mb-2 group-hover:text-forest transition-colors">
        {course.title}
      </h3>
      <p className="text-sm text-ink/60 mb-4 line-clamp-2">{course.description}</p>

      <div className="flex justify-between items-center text-xs text-ink/50 pt-3 border-t border-ink/5">
        <span>{course.category}</span>
        <span className="flex items-center gap-1 text-forest font-medium group-hover:gap-2 transition-all">
          View course →
        </span>
      </div>
    </Link>
  );
}

export default CourseCard;