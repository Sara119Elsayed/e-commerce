import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/ProductService';
import ProductDetail from '../components/product';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProductById(id)
      .then((p) => { if (active) setProduct(p); })
      .catch((e) => { if (active) setError(e.message || 'Failed'); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false };
  }, [id]);

  if (loading) return <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">Loading product...</div>;
  if (error) return <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-700" role="alert">{error}</div>;

  return <ProductDetail product={product} />;
}
