import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/home';
import { useProducts } from '../hooks/useProducts';

export default function HomePage() {
  const [category, setCategory] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [skip, setSkip] = useState(0);
  const limit = 12;

  const { products, total, categories, loading, error } = useProducts({ category, limit, skip });
  const featuredProducts = products.slice(0, 5);
  const selectedSlide = featuredProducts.length ? activeSlide % featuredProducts.length : 0;
  const featuredProduct = featuredProducts[selectedSlide];
  const currentPage = Math.floor(skip / limit) + 1;
  const pageCount = Math.ceil(total / limit);

  const selectCategory = (nextCategory) => {
    setCategory(nextCategory);
    setSkip(0);
    setActiveSlide(0);
  };

  return (
    <div className="space-y-8">
      <section className="relative isolate min-h-[320px] overflow-hidden rounded-3xl bg-emerald-950 text-white shadow-sm md:min-h-[440px]" aria-label="Featured products">
        {featuredProduct ? (
          <>
            <img
              className="absolute inset-0 z-0 h-full w-full object-cover object-[center_45%]"
              src={featuredProduct.thumbnail}
              alt=""
            />
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-emerald-950/90 via-emerald-950/55 to-slate-900/10" />
            <div className="relative z-10 flex min-h-[320px] max-w-[760px] flex-col items-start justify-center px-6 py-12 md:min-h-[440px] md:px-14">
              <span className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-emerald-100">{featuredProduct.category} · Featured find</span>
              <h1 className="mb-6 text-4xl font-semibold leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)] md:text-6xl">{featuredProduct.title}</h1>
              <p className="mb-7 max-w-xl text-base leading-7 text-white/90 md:text-lg">Discover pieces picked to make everyday living feel a little more special.</p>
              <Link className="inline-flex min-h-12 items-center rounded-xl bg-white px-6 font-semibold text-emerald-900 transition hover:-translate-y-0.5 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300" to={`/product/${featuredProduct.id}`}>
                View Details
              </Link>
            </div>
            {featuredProducts.length > 1 && (
              <div className="absolute bottom-5 left-0 z-10 flex w-full justify-center gap-[9px]" aria-label="Choose a featured product">
                {featuredProducts.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    className={`h-[9px] rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 ${index === selectedSlide ? 'w-6 bg-white' : 'w-[9px] bg-white/60 hover:bg-white'}`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Show ${product.title}`}
                    aria-current={index === selectedSlide ? 'true' : undefined}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="grid min-h-[320px] place-items-center p-6 text-lg font-bold md:min-h-[440px]">
            {loading ? 'Loading featured products...' : 'Discover our products'}
          </div>
        )}
      </section>

      <section className="space-y-6">
        {categories.length > 0 && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              type="button"
              className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold capitalize transition-colors ${category === '' ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-800'}`}
              onClick={() => selectCategory('')}
            >
              All
            </button>
            {categories.map((c) => {
              const categoryName = typeof c === 'string' ? c : c?.name || c?.slug || '';
              const categoryValue = typeof c === 'string' ? c : c?.slug || c?.name || '';
              return (
                <button
                  type="button"
                  key={categoryValue}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold capitalize transition-colors ${category === categoryValue ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:text-emerald-800'}`}
                  onClick={() => selectCategory(categoryValue)}
                >
                  {categoryName}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Made for everyday</p>
            <h2 className="text-2xl font-bold capitalize text-slate-900">{category || 'Shop the collection'}</h2>
          </div>
          <span className="text-sm text-slate-500">{total} products</span>
        </div>

        {loading && <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">Loading products...</div>}
        {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700" role="alert">{error}</div>}
        {!loading && !error && products.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">No products found.</div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {!loading && !error && pageCount > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 rounded-xl border border-slate-200 bg-white p-4" aria-label="Product pages">
            <button
              type="button"
              className="rounded-lg bg-emerald-50 px-4 py-2.5 font-bold text-emerald-900 transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => setSkip(Math.max(0, skip - limit))}
              disabled={skip === 0}
            >
              ← Previous
            </button>
            <span className="text-sm font-medium text-slate-600">Page {currentPage} of {pageCount}</span>
            <button
              type="button"
              className="rounded-lg bg-emerald-50 px-4 py-2.5 font-bold text-emerald-900 transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => setSkip(skip + limit)}
              disabled={skip + products.length >= total}
            >
              Next →
            </button>
          </div>
        )}
      </section>
    </div>
  );
}