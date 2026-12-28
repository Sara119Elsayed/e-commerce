import React from 'react';

export default function ProductDetail({ product }) {
	if (!product) return null;

	return (
		<article className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
			<div className="min-h-72 bg-stone-100 md:min-h-[480px]">
				<img src={product.thumbnail} alt={product.title} className="h-full w-full object-cover" />
			</div>
			<div className="flex flex-col justify-center p-6 sm:p-10">
				<span className="mb-3 w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold capitalize text-emerald-800">{product.category}</span>
				<h2 className="mb-4 text-3xl font-extrabold text-slate-900">{product.title}</h2>
				<p className="mb-6 leading-7 text-slate-600">{product.description}</p>
				<div className="mb-6 flex justify-between text-sm text-slate-500">
					<span>⭐ {product.rating}</span>
					<span>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
				</div>
				<div className="border-t border-slate-100 pt-5">
					<strong className="text-2xl font-extrabold text-slate-900">${product.price}</strong>
				</div>
			</div>
		</article>
	);
}
