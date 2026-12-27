import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const { resetPassword } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await resetPassword(email, newPassword);
      addToast('Password updated. You can now sign in.');
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#F8F7FC] dark:bg-[#13121D]">
      <div className="w-full max-w-md cx-card p-8">
        <Link to="/" className="text-xl font-bold tracking-tight">
          Campus<span className="text-[#8064E9]">X</span>
        </Link>
        <h1 className="text-2xl font-semibold mt-4">Reset password</h1>
        <p className="text-sm text-[#858398] mt-1 mb-6">
          Enter your registered email and choose a new password.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-sm text-rose-700 dark:text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="fp-email">
              College Email
            </label>
            <input
              id="fp-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="cx-input"
              placeholder="asha.sharma@campusx.edu"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5" htmlFor="fp-pass">
              New Password
            </label>
            <input
              id="fp-pass"
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="cx-input"
              placeholder="Minimum 6 characters"
            />
          </div>
          <button type="submit" className="w-full cx-btn-primary">
            Update password
          </button>
        </form>

        <p className="text-sm text-[#858398] text-center mt-6">
          <Link to="/login" className="text-[#8064E9] font-medium hover:underline">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
