import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      addToast(`Welcome back, ${user.fullName}`);
      navigate(user.role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8F7FC] dark:bg-[#13121D]">
      <div className="w-full max-w-md cx-card p-8">
        <div className="mb-6">
          <Link to="/" className="text-xl font-bold tracking-tight">
            Campus<span className="text-[#8064E9]">X</span>
          </Link>
          <h1 className="text-2xl font-semibold mt-4">Sign in to CampusX</h1>
          <p className="text-sm text-[#858398] mt-1">
            Access your dashboard, events, and study resources
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-sm text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="login-email">
              College Email
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@campusx.edu"
              className="cx-input"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium" htmlFor="login-password">
                Password
              </label>
              <Link to="/forgot-password" className="text-xs text-[#8064E9] hover:underline">
                Forgot password?
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="cx-input"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full cx-btn-primary">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="text-sm text-[#858398] text-center mt-6">
          New to CampusX?{' '}
          <Link to="/register" className="text-[#8064E9] font-medium hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
