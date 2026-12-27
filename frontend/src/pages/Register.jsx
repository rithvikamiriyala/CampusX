import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    branch: 'CSE',
    academicYear: '1st Year',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      addToast('Account created! Welcome to CampusX.');
      navigate('/dashboard');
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
          <h1 className="text-2xl font-semibold mt-4">Create student account</h1>
          <p className="text-sm text-[#858398] mt-1">
            Join your campus community in under a minute
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-sm text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="reg-name">
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Asha Sharma"
              className="cx-input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="reg-email">
              College Email
            </label>
            <input
              id="reg-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@campusx.edu"
              className="cx-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1.5" htmlFor="reg-branch">
                Branch
              </label>
              <select
                id="reg-branch"
                value={form.branch}
                onChange={(e) => setForm({ ...form, branch: e.target.value })}
                className="cx-input"
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="EEE">EEE</option>
                <option value="ME">ME</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" htmlFor="reg-year">
                Academic Year
              </label>
              <select
                id="reg-year"
                value={form.academicYear}
                onChange={(e) => setForm({ ...form, academicYear: e.target.value })}
                className="cx-input"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="reg-password">
              Password (min 6 characters)
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Create a strong password"
              className="cx-input"
            />
          </div>

          <button type="submit" disabled={loading} className="w-full cx-btn-primary">
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="text-sm text-[#858398] text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#8064E9] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
