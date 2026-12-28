import { useEffect, useState } from 'react';
import { getProducts, searchProducts, getProductsByCategory, getCategories } from '../services/ProductService';

export function useProducts({ query = '', category = '', sortBy = '', order = 'asc', limit = 12, skip = 0 } = {}) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const categoryData = await getCategories();
        setCategories(Array.isArray(categoryData) ? categoryData : []);
      } catch (err) {
        console.error(err);
      }
    };

    loadCategories();
  }, []);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      setLoading(true);
      setError('');

      try {
        let result;

        if (query) {
          result = await searchProducts(query, { limit, skip });
        } else if (category) {
          result = await getProductsByCategory(category, { limit, skip });
        } else {
          result = await getProducts({ limit, skip, sortBy, order });
        }

        if (!active) return;

        const nextProducts = Array.isArray(result.products) ? result.products : Array.isArray(result) ? result : [];
        setProducts(nextProducts);
        setTotal(Number.isFinite(result.total) ? result.total : nextProducts.length);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Unable to load products');
        setProducts([]);
        setTotal(0);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, [query, category, sortBy, order, limit, skip]);

  return { products, setProducts, total, categories, loading, error };
}

export default useProducts;
