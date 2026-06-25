import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { HiMenu, HiX } from 'react-icons/hi';
import { HiOutlineUserCircle, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { toast } from 'react-toastify';
import { logout } from '../features/auth/authSlice';
import { useSocket } from '../hooks/useSocket';

function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useSocket((notification) => {
    toast.info(notification.message);
  });

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const dashboardLink = user?.role === 'instructor' ? '/instructor/dashboard' : '/student/dashboard';

  return (
    <nav className="bg-cream/95 backdrop-blur-sm border-b border-ink/10 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="font-display text-xl font-semibold text-forest">
          SkillRise<span className="text-amber">.</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/courses" className="text-ink/80 hover:text-forest transition-colors">Courses</Link>
          {user ? (
            <>
              <Link to={dashboardLink} className="text-ink/80 hover:text-forest transition-colors">Dashboard</Link>
              <Link
                to="/profile"
                title="Profile"
                className="text-ink/70 hover:text-forest transition-colors"
              >
                <HiOutlineUserCircle size={26} />
              </Link>
              <button
                onClick={handleLogout}
                title="Logout"
                className="text-ink/70 hover:text-amber transition-colors"
              >
                <HiOutlineArrowRightOnRectangle size={24} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-ink/80 hover:text-forest transition-colors">Login</Link>
              <Link
                to="/register"
                className="bg-forest text-cream px-4 py-2 rounded-full hover:bg-forestDark transition-colors"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden text-ink" onClick={() => setOpen(!open)}>
          {open ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-5 text-sm font-medium">
          <Link to="/courses" onClick={() => setOpen(false)}>Courses</Link>
          {user ? (
            <>
              <Link to={dashboardLink} onClick={() => setOpen(false)}>Dashboard</Link>
              <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-2">
                <HiOutlineUserCircle size={20} /> Profile
              </Link>
              <button onClick={handleLogout} className="flex items-center gap-2 text-left text-amber font-semibold">
                <HiOutlineArrowRightOnRectangle size={20} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="text-forest font-semibold">Get Started</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;