import React, { useState } from 'react';
import ProductCard from './home';
import { useProducts } from '../hooks/useProducts';
import { deleteProduct, updateProduct } from '../services/ProductService';

export default function Allproducts() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [order, setOrder] = useState('asc');
  const [limit, setLimit] = useState(12);
  const [skip, setSkip] = useState(0);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const { products, setProducts, total, categories, loading, error } = useProducts({
    query: search,
    category,
    sortBy,
    order,
    limit,
    skip,
  });

  const currentPage = Math.floor(skip / limit) + 1;
  const pageCount = Math.ceil(total / limit);



  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <input
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            placeholder="Search products..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setSkip(0); }}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select className="min-w-36 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={category} onChange={(e) => { setCategory(e.target.value); setSkip(0); }}>
            <option value="">All categories</option>
            {categories.map((c) => {
              const categoryName = typeof c === 'string' ? c : c?.name || c?.slug || '';
              const categoryValue = typeof c === 'string' ? c : c?.slug || c?.name || '';
              return (
                <option key={categoryValue} value={categoryValue}>
                  {categoryName}
                </option>
              );
            })}
          </select>

          <select className="min-w-32 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={sortBy} onChange={(e) => { setSortBy(e.target.value); setSkip(0); }}>
            <option value="">Default</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
            <option value="title">Title</option>
          </select>

          <select className="min-w-28 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={order} onChange={(e) => { setOrder(e.target.value); setSkip(0); }}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>

          <select className="min-w-32 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" value={limit} onChange={(e) => { setLimit(Number(e.target.value)); setSkip(0); }}>
            <option value={6}>6 per page</option>
            <option value={12}>12 per page</option>
            <option value={24}>24 per page</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <span>Showing {products.length} of {total} products</span>
        {category && <span className="capitalize">Category: {category}</span>}
        {search && <span>Search: {search}</span>}
      </div>

      {loading && <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">Loading products...</div>}
      {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700" role="alert">{error}</div>}
      {!loading && !error && products.length === 0 && <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">No products found.</div>}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p}  />
        ))}
      </div>


      {!loading && products.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
          <button
            className="rounded-lg bg-emerald-50 px-4 py-2.5 font-bold text-emerald-900 transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => setSkip(Math.max(0, skip - limit))}
            disabled={skip === 0 || loading}
          >
            ← Previous
          </button>

          <span className="text-sm font-medium text-slate-600">Page {currentPage} of {pageCount}</span>

          <button
            className="rounded-lg bg-emerald-50 px-4 py-2.5 font-bold text-emerald-900 transition-colors hover:bg-emerald-100 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => setSkip(skip + limit)}
            disabled={skip + products.length >= total || loading}
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}
