
import { useEffect, useState } from 'react';

import { getProducts,searchProducts,getProductsByCategory,getCategories} from '../services/ProductService';

export function useProducts({query = '',category = '',sortBy = '',order = 'asc',limit = 12,skip = 0,} = {}) 
{
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [total, setTotal] = useState(0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCategories() {
      try {
        const result = await getCategories();

        setCategories(result);

      } catch (error) {
        console.log(error);
      }
    }

    loadCategories();
  }, []);

  useEffect(() => {

    async function loadProducts() {
      setLoading(true);
      setError('');

      try {
        let result;

        if (query) {
          result = await searchProducts(query, {
            limit,
            skip,
          });

        } else if (category) {
          result = await getProductsByCategory(category, {
            limit,
            skip,
          });

        } else {
          result = await getProducts({
            limit,
            skip,
            sortBy,
            order,
          });
        }

        setProducts(result.products || []);
        setTotal(result.total || 0);

      } catch (error) {
        setError(error.message);
        setProducts([]);
        setTotal(0);

      } finally {
        setLoading(false);
      }
    }

    loadProducts();

  }, [query, category, sortBy, order, limit, skip]);

  return {
    products,
    setProducts,
    categories,
    total,
    loading,
    error,
  };
}

export default useProducts;
