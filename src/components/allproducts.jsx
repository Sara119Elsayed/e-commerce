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
  const [editingProduct, setEditingProduct] = useState(null);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const { products, setProducts, categories, loading, error } = useProducts({
    query: search,
    category,
    sortBy,
    order,
    limit,
    skip,
  });

  const currentPage = Math.floor(skip / limit) + 1;

  const openEditor = (product) => {
    setEditingProduct({ ...product });
    setFormError('');
  };

  const saveProduct = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFormError('');

    const { id, ...changes } = editingProduct;
    try {
      await updateProduct(id, changes);
      setProducts((current) => current.map((product) =>
        product.id === id ? { ...product, ...changes } : product,
      ));
      setEditingProduct(null);
    } catch (err) {
      setFormError(err.message || 'Unable to update product');
    } finally {
      setSaving(false);
    }
  };

  const removeProduct = async (product) => {
    if (!window.confirm(`Delete "${product.title}"?`)) return;

    try {
      await deleteProduct(product.id);
      setProducts((current) => current.filter((item) => item.id !== product.id));
    } catch (err) {
      setFormError(err.message || 'Unable to delete product');
    }
  };

  return (
    <section className="products-page">
      <div className="toolbar">
        <div className="search-panel">
          <input
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="toolbar-group">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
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

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="">Default</option>
            <option value="price">Price</option>
            <option value="rating">Rating</option>
            <option value="title">Title</option>
          </select>

          <select value={order} onChange={(e) => setOrder(e.target.value)}>
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>

          <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
            <option value={6}>6 per page</option>
            <option value={12}>12 per page</option>
            <option value={24}>24 per page</option>
          </select>
        </div>
      </div>

      <div className="results-bar">
        <span>{products.length} products</span>
        {category && <span>Category: {category}</span>}
        {search && <span>Search: {search}</span>}
      </div>

      {loading && <div className="panel-state">Loading products...</div>}
      {error && <div className="panel-state error">{error}</div>}

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onEdit={openEditor} onDelete={removeProduct} />
        ))}
      </div>

      {editingProduct && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setEditingProduct(null);
        }}>
          <section className="login-card modal-card product-editor" role="dialog" aria-modal="true" aria-labelledby="product-editor-title">
            <div className="login-header">
              <h2 id="product-editor-title">Edit product</h2>
              <button className="close-button" type="button" onClick={() => setEditingProduct(null)} aria-label="Close">&times;</button>
            </div>
            <form className="login-form" onSubmit={saveProduct}>
              <label>
                Title
                <input required value={editingProduct.title || ''} onChange={(event) => setEditingProduct({ ...editingProduct, title: event.target.value })} />
              </label>
              <label>
                Description
                <textarea required rows="3" value={editingProduct.description || ''} onChange={(event) => setEditingProduct({ ...editingProduct, description: event.target.value })} />
              </label>
              <label>
                Price
                <input type="number" min="0" step="0.01" required value={editingProduct.price ?? ''} onChange={(event) => setEditingProduct({ ...editingProduct, price: Number(event.target.value) })} />
              </label>
              <label>
                Category
                <input required value={editingProduct.category || ''} onChange={(event) => setEditingProduct({ ...editingProduct, category: event.target.value })} />
              </label>
              <label>
                Stock
                <input type="number" min="0" step="1" required value={editingProduct.stock ?? ''} onChange={(event) => setEditingProduct({ ...editingProduct, stock: Number(event.target.value) })} />
              </label>
              <label>
                Image URL
                <input type="url" value={editingProduct.thumbnail || ''} onChange={(event) => setEditingProduct({ ...editingProduct, thumbnail: event.target.value })} />
              </label>
              {formError && <p className="error-text" role="alert">{formError}</p>}
              <div className="editor-actions">
                <button className="ui-button" type="button" onClick={() => setEditingProduct(null)} disabled={saving}>Cancel</button>
                <button className="ui-button primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save changes'}</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="pagination-bar">
          <button
            className="ui-button"
            onClick={() => setSkip(Math.max(0, skip - limit))}
            disabled={skip === 0}
          >
            ← Previous
          </button>

          <span>Page {currentPage}</span>

          <button
            className="ui-button"
            onClick={() => setSkip(skip + limit)}
          >
            Next →
          </button>
        </div>
      )}
    </section>
  );
}
