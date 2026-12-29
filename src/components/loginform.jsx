import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../Context/ShopContext';

export default function LoginForm({ onClose }) {
  const { login } = useShop();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter your username and password.');
      return;
    }

    setLoading(true);
    try {
      await login({ username: form.username, password: form.password });
      onClose?.();
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6">
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Welcome back</p>
        <h1 className="text-2xl font-bold text-slate-900">Sign in</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <label className="block space-y-2 text-sm font-semibold text-slate-700">
          Username
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={form.username} onChange={handleChange('username')} placeholder="Enter your username" />
        </label>
        <label className="block space-y-2 text-sm font-semibold text-slate-700">
          Password
          <input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" type="password" value={form.password} onChange={handleChange('password')} placeholder="Enter your password" />
        </label>

        {error && <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700" role="alert">{error}</div>}

        <button className="w-full rounded-lg bg-emerald-700 px-4 py-3 font-bold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={loading}>
          {loading ? 'Signing you in...' : 'Sign in'}
        </button>

        <p className="text-center text-sm text-slate-600">
          Need an account? <Link className="font-semibold text-emerald-800 hover:underline" to="/signup">Create one</Link>
        </p>
      </form>
    </section>
  );
}
