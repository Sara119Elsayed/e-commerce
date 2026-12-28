import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../Context/ShopContext';

export default function ProductCard({ product, onEdit, onDelete }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const wishlisted = isWishlisted(product.id);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-stone-100">
        <Link to={`/product/${product.id}`}>
          <img src={product.thumbnail} alt={product.title} className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </Link>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="mb-2 inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold capitalize text-emerald-800">{product.category}</span>
        <h3 className="mb-2 text-base font-bold leading-snug text-slate-900">
          <Link to={`/product/${product.id}`} className="transition-colors hover:text-emerald-700">
            {product.title}
          </Link>
        </h3>
				<div className="mb-4 flex items-center justify-between text-xs text-slate-500">
					<span>⭐ {product.rating}</span>
					<span>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</span>
				</div>
				<div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
					<strong className="text-lg font-extrabold text-slate-900">${product.price}</strong>
          <div className="flex w-full justify-end gap-2 sm:flex-1">
            <button
              type="button"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-emerald-700 px-4 py-2.5 font-bold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 sm:flex-none"
              onClick={() => addToCart(product, 1)}
            >
              <svg className="h-[18px] w-[18px] fill-none stroke-current stroke-2" aria-hidden="true" viewBox="0 0 24 24">
                <path d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              Add to cart
            </button>
            <button
              type="button"
              className={`grid h-[42px] w-[42px] shrink-0 place-items-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${wishlisted ? 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100' : 'border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600'}`}
              onClick={() => toggleWishlist(product)}
              aria-pressed={wishlisted}
              aria-label={`${wishlisted ? 'Remove' : 'Add'} ${product.title} ${wishlisted ? 'from' : 'to'} wishlist`}
              title={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <svg
                className="h-5 w-5 stroke-current stroke-2"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill={wishlisted ? 'currentColor' : 'none'}
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>
            </button>
          </div>
				</div>
        {(onEdit || onDelete) && (
          <div className="mt-3 flex justify-end gap-2 border-t border-slate-100 pt-3">
            {onEdit && <button className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200" onClick={() => onEdit(product)}>Edit</button>}
            {onDelete && <button className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-100" onClick={() => onDelete(product)}>Delete</button>}
          </div>
        )}
			</div>
		</article>
	);
}
