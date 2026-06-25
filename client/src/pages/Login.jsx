import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../features/auth/authSlice';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));

    if (result.meta.requestStatus === 'fulfilled') {
      const role = result.payload.role;
      navigate(role === 'instructor' ? '/instructor/dashboard' : '/student/dashboard');
    }
  };

  return (
    <div className="bg-cream min-h-[calc(100vh-73px)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl text-ink mb-2">Welcome back</h1>
          <p className="text-ink/60">Log in to continue your learning</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-8 space-y-4">
          <div>
            <label className="text-sm font-medium text-ink/70 block mb-1.5">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-ink/15 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-ink/70 block mb-1.5">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-ink/15 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-forest/30 focus:border-forest"
              required
            />
          </div>

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full bg-forest text-cream rounded-full py-3 font-medium hover:bg-forestDark transition-colors disabled:opacity-60"
          >
            {status === 'loading' ? 'Logging in...' : 'Log In'}
          </button>

          <p className="text-sm text-center">
            <Link to="/forgot-password" className="text-forest underline">Forgot your password?</Link>
          </p>
        </form>

        <p className="text-center text-sm text-ink/60 mt-6">
          New here?{' '}
          <Link to="/register" className="text-forest font-medium underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;