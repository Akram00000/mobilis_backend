// src/services/auth.js
import api from './api';

const authService = {
  /**
   * Login a user with email and password
   * @param {string} email User's email
   * @param {string} password User's password
   * @returns {Promise<object>} Login response with token
   */
  login: async (email, password) => {
    try {
      const response = await api.post('/login/', { email, password });
      if (response.access) {
        localStorage.setItem("token", response.access);
        return { success: true, token: response.access };
      }
      throw new Error('No token received');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  /**
   * Register a new user
   * @param {object} userData User data (email, phone, password, role, wilaya, manager)
   * @returns {Promise<object>} Registration response
   */
  register: async (userData) => {
    try {
      return await api.post('/signup/', userData);
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  /**
   * Get all users (admin only)
   * @returns {Promise<Array>} List of users
   */
  getUsers: async () => {
    try {
      return await api.get('/get_users/');
    } catch (error) {
      console.error('Get users error:', error);
      throw error;
    }
  },

  /**
   * Logout the current user
   */
  logout: () => {
    localStorage.removeItem("token");
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} Authentication status
   */
  isAuthenticated: () => {
    const token = localStorage.getItem("token");
    if (!token) return false;

    try {
      // Check token expiration
      const decoded = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return decoded.exp > currentTime;
    } catch (e) {
      console.error('Token validation error:', e);
      return false;
    }
  },

  /**
   * Get current user info from token
   * @returns {object|null} User info or null if not authenticated
   */
  getCurrentUser: () => {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
      // Decode token
      const decoded = JSON.parse(atob(token.split('.')[1]));
      return {
        id: decoded.user_id,
        role: decoded.role
      };
    } catch (e) {
      console.error('Token decoding error:', e);
      return null;
    }
  }
};

export default authService;