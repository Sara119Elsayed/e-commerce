
import api from '../utils/apiUrl';

export function getProducts(params = {}) {
  return api.get('/products', {
    params: params,
  }).then(response => response.data);
}

export function getProductById(id) {
  return api.get(`/products/${id}`)
    .then(response => response.data);
}

export function updateProduct(id, product) {
  return api.put(`/products/${id}`, product)
    .then(response => response.data);
}

export function deleteProduct(id) {
  return api.delete(`/products/${id}`)
    .then(response => response.data);
}

export function searchProducts(query, params = {}) {
  return api.get('/products/search', {
    params: {
      q: query,
      ...params,
    },
  }).then(response => response.data);
}

export function getCategories() {
  return api.get('/products/categories')
    .then(response => response.data);
}

export function getProductsByCategory(category, params = {}) {
  return api.get(
    `/products/category/${encodeURIComponent(category)}`,
    { params: params }
  ).then(response => response.data);
}

export function getCart(cartId = 1) {
  return api.get(`/carts/${cartId}`)
    .then(response => response.data);
}

export function addToCart(userId, products) {
  return api.post('/carts/add', {
    userId: userId,
    products: products,
  }).then(response => response.data);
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
