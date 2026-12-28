import { API_URL } from '../utils/apiUrl';

async function request(url, options = {}) {
  const response = await fetch(`${API_URL}${url}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Request failed');
  }

  return response.json().catch(() => ({}));
}

function buildQuery(params) {
  const search = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      search.append(key, String(value));
    }
  });

  return search.toString();
}

export async function getProducts(params = {}) {
  const query = buildQuery(params);
  return request(`/products${query ? `?${query}` : ''}`);
}

export async function getProductById(id) {
  return request(`/products/${id}`);
}

export async function updateProduct(id, product) {
  return request(`/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(product),
  });
}

export async function deleteProduct(id) {
  return request(`/products/${id}`, { method: 'DELETE' });
}

export async function searchProducts(query, params = {}) {
  const search = buildQuery({ q: query, ...params });
  return request(`/products/search?${search}`);
}

export async function getCategories() {
  return request('/products/categories');
}

export async function getProductsByCategory(category, params = {}) {
  const query = buildQuery(params);
  return request(`/products/category/${encodeURIComponent(category)}${query ? `?${query}` : ''}`);
}

export async function getCart(cartId = 1) {
  return request(`/carts/${cartId}`);
}

export async function addToCart(userId, products) {
  return request('/carts/add', {
    method: 'POST',
    body: JSON.stringify({ userId, products }),
  });
}

export default {
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  getCategories,
  getProductsByCategory,
  getCart,
  addToCart,
};
