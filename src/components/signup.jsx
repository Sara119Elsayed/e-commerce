import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../Context/ShopContext';

export default function Signup() {
	const { register } = useShop();
	const navigate = useNavigate();
	const [form, setForm] = useState({ username: '', email: '', password: '', firstName: '', lastName: '' });
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError('');

		if (!form.username.trim() || !form.password.trim()) {
			setError('Username and password are required.');
			return;
		}

		setLoading(true);
		try {
			await register(form);
			navigate('/');
		} catch (err) {
			setError(err.message || 'Unable to create account.');
		} finally {
			setLoading(false);
		}
	};

	return (
	<section className="mx-auto w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
		<div className="mb-6">
			<p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Join Shelfly</p>
			<h1 className="text-2xl font-bold text-slate-900">Create an account</h1>
		</div>
		<form onSubmit={handleSubmit} className="space-y-4">
			<label className="block space-y-2 text-sm font-semibold text-slate-700">
					Username
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} placeholder="Choose a username" />
				</label>
			<label className="block space-y-2 text-sm font-semibold text-slate-700">
					Email
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
				</label>
			<label className="block space-y-2 text-sm font-semibold text-slate-700">
					First name
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First name" />
				</label>
			<label className="block space-y-2 text-sm font-semibold text-slate-700">
					Last name
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last name" />
				</label>
			<label className="block space-y-2 text-sm font-semibold text-slate-700">
					Password
				<input className="w-full rounded-lg border border-slate-300 px-3 py-2.5 font-normal outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Create a password" />
				</label>

			{error && <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700" role="alert">{error}</div>}

			<button className="w-full rounded-lg bg-emerald-700 px-4 py-3 font-bold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</button>
			<p className="text-center text-sm text-slate-600">
				Already have an account? <Link className="font-semibold text-emerald-800 hover:underline" to="/login">Sign in</Link>
				</p>
			</form>
	</section>
	);
}
