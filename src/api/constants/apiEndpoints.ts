// API Endpoints Constants
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
  },

  // User Profile
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    CHANGE_PASSWORD: '/user/change-password',
    UPLOAD_AVATAR: '/user/avatar',
    DELETE_ACCOUNT: '/user/delete-account',
  },

  // Products
  PRODUCTS: {
    LIST: '/products',
    DETAIL: (id: string) => `/products/${id}`,
    FEATURED: '/products/featured',
    CATEGORIES: '/products/categories',
    BY_CATEGORY: (category: string) => `/products/category/${category}`,
    SEARCH: '/products/search',
    REVIEWS: (id: string) => `/products/${id}/reviews`,
    ADD_REVIEW: (id: string) => `/products/${id}/reviews`,
  },

  // Cart
  CART: {
    GET: '/cart',
    ADD_ITEM: '/cart/items',
    UPDATE_ITEM: (itemId: string) => `/cart/items/${itemId}`,
    REMOVE_ITEM: (itemId: string) => `/cart/items/${itemId}`,
    CLEAR: '/cart/clear',
    APPLY_COUPON: '/cart/coupon',
    REMOVE_COUPON: '/cart/coupon',
  },

  // Wishlist
  WISHLIST: {
    GET: '/wishlist',
    ADD_ITEM: '/wishlist/items',
    REMOVE_ITEM: (itemId: string) => `/wishlist/items/${itemId}`,
    CLEAR: '/wishlist/clear',
  },

  // Orders
  ORDERS: {
    LIST: '/orders',
    DETAIL: (id: string) => `/orders/${id}`,
    CREATE: '/orders',
    CANCEL: (id: string) => `/orders/${id}/cancel`,
    TRACK: (id: string) => `/orders/${id}/track`,
  },

  // Payment
  PAYMENT: {
    METHODS: '/payment/methods',
    ADD_METHOD: '/payment/methods',
    UPDATE_METHOD: (id: string) => `/payment/methods/${id}`,
    DELETE_METHOD: (id: string) => `/payment/methods/${id}`,
    PROCESS: '/payment/process',
    VERIFY: '/payment/verify',
  },

  // Shipping
  SHIPPING: {
    ADDRESSES: '/shipping/addresses',
    ADD_ADDRESS: '/shipping/addresses',
    UPDATE_ADDRESS: (id: string) => `/shipping/addresses/${id}`,
    DELETE_ADDRESS: (id: string) => `/shipping/addresses/${id}`,
    SET_DEFAULT: (id: string) => `/shipping/addresses/${id}/default`,
    CALCULATE_SHIPPING: '/shipping/calculate',
  },

  // Coupons
  COUPONS: {
    VALIDATE: '/coupons/validate',
    USER_COUPONS: '/coupons/user',
  },

  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/read-all',
    DELETE: (id: string) => `/notifications/${id}`,
    SETTINGS: '/notifications/settings',
  },

  // Support
  SUPPORT: {
    TICKETS: '/support/tickets',
    CREATE_TICKET: '/support/tickets',
    TICKET_DETAIL: (id: string) => `/support/tickets/${id}`,
    ADD_MESSAGE: (id: string) => `/support/tickets/${id}/messages`,
    FAQ: '/support/faq',
  },

  // Analytics (for admin)
  ANALYTICS: {
    DASHBOARD: '/analytics/dashboard',
    SALES: '/analytics/sales',
    PRODUCTS: '/analytics/products',
    USERS: '/analytics/users',
  },
};

// Helper function to build query string
export const buildQueryString = (params: Record<string, any>): string => {
  const query = new URLSearchParams();
  
  Object.keys(params).forEach(key => {
    const value = params[key];
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(item => query.append(key, item.toString()));
      } else {
        query.append(key, value.toString());
      }
    }
  });
  
  const queryString = query.toString();
  return queryString ? `?${queryString}` : '';
};

// Helper function to build full URL with query params
export const buildUrl = (endpoint: string, params?: Record<string, any>): string => {
  if (!params) return endpoint;
  return endpoint + buildQueryString(params);
};