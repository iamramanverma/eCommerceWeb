export const API_BASE_URL = 'https://fakestoreapi.com';

export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  CATEGORIES: '/products/categories',
  PRODUCT_BY_ID: (id) => `/products/${id}`,
  PRODUCTS_BY_CATEGORY: (category) => `/products/category/${category}`,
  USERS: '/users',
  CARTS: '/carts',
  ORDERS: '/orders'
};

export const ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  PRODUCT: '/product',
  CART: '/cart',
  LOGIN: '/login',
  SIGNUP: '/signup',
  PROFILE: '/profile'
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  CART_ITEMS: 'cart_items',
  USER_PREFERENCES: 'user_preferences'
};

export const TOAST_MESSAGES = {
  LOGIN_SUCCESS: 'Welcome back!',
  LOGIN_ERROR: 'Invalid credentials',
  SIGNUP_SUCCESS: 'Account created successfully!',
  SIGNUP_ERROR: 'Failed to create account',
  ADD_TO_CART: 'Item added to cart',
  REMOVE_FROM_CART: 'Item removed from cart',
  CART_UPDATE: 'Cart updated',
  CHECKOUT_SUCCESS: 'Order placed successfully!',
  NETWORK_ERROR: 'Network error. Please try again.'
};

export const ANIMATION_DURATION = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500
};

export const BREAKPOINTS = {
  MOBILE: 640,
  TABLET: 768,
  DESKTOP: 1024,
  LARGE: 1280
};