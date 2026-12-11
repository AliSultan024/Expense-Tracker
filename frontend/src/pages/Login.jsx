import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post('/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ id: data.id, email: data.email }));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-espresso">
          Welcome back
        </h1>
        <p className="text-sm text-stone mt-1">
          Sign in to access your private ledger
        </p>
      </div>

      {error && (
        <div className="mb-5 p-3.5 rounded-lg bg-expense/8 border border-expense/25 text-expense text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 bg-alabaster border border-taupe rounded-lg text-sm text-espresso placeholder:text-stone/60 focus:outline-none focus:bg-cream focus:border-emerald-imperial transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-stone mb-1.5">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3.5 py-2.5 bg-alabaster border border-taupe rounded-lg text-sm text-espresso placeholder:text-stone/60 focus:outline-none focus:bg-cream focus:border-emerald-imperial transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-2 py-2.5 px-4 bg-emerald-imperial hover:bg-emerald-hover text-cream text-sm font-medium rounded-lg transition-colors disabled:opacity-60 cursor-pointer"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-stone">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          className="font-medium text-emerald-imperial hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
