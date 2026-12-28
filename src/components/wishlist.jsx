import React from 'react';
import { useShop } from '../Context/ShopContext';
import { Link } from 'react-router-dom';

export default function Wishlist() {
	const { wishlist, removeFromWishlist } = useShop();

	if (!wishlist || wishlist.length === 0) {
		return (
			<section className="mx-auto flex min-h-[40vh] max-w-xl flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
				<span className="mb-4 text-5xl" aria-hidden="true">♡</span>
				<h1 className="text-2xl font-bold text-slate-900">Your wishlist is empty</h1>
				<p className="mt-2 text-slate-600">Browse products and save your favorites for later.</p>
				<Link className="mt-6 rounded-lg bg-emerald-700 px-5 py-3 font-bold text-white transition-colors hover:bg-emerald-800" to="/products">Browse products</Link>
			</section>
		);
	}

	return (
		<section className="space-y-6">
			<div>
				<p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Saved for later</p>
				<h1 className="text-3xl font-bold text-slate-900">Your wishlist</h1>
			</div>
			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{wishlist.map((p) => (
					<article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
						<div className="aspect-[4/3] overflow-hidden bg-stone-100">
							<Link to={`/product/${p.id}`}>
								<img src={p.thumbnail} alt={p.title} className="h-full w-full object-cover transition duration-300 hover:scale-105" />
							</Link>
						</div>
						<div className="flex flex-1 flex-col p-4">
							<span className="mb-2 text-xs font-semibold capitalize text-emerald-800">{p.category}</span>
							<h2 className="font-bold text-slate-900">{p.title}</h2>
							<p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{p.description}</p>
							<div className="mt-auto flex items-center justify-between gap-3 pt-5">
								<strong className="text-lg font-extrabold text-slate-900">${p.price}</strong>
								<button className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100" onClick={() => removeFromWishlist(p.id)}>Remove</button>
							</div>
						</div>
					</article>
				))}
			</div>
		</section>
	);
}
