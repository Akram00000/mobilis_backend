import api from './api';

/**
 * Service for routes related operations
 */
const routesService = {
  /**
   * Get all routes with optional filters
   * @param {Object} filters Filters for query
   * @returns {Promise<Array>} List of routes
   */
  getAllRoutes: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/routes${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get route by ID
   * @param {string|number} id Route ID
   * @returns {Promise<Object>} Route data
   */
  getRouteById: async (id) => {
    try {
      return await api.get(`/routes/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new route
   * @param {Object} routeData Route data
   * @returns {Promise<Object>} Created route
   */
  createRoute: async (routeData) => {
    try {
      return await api.post('/routes', routeData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update an existing route
   * @param {string|number} id Route ID
   * @param {Object} routeData Updated route data
   * @returns {Promise<Object>} Updated route
   */
  updateRoute: async (id, routeData) => {
    try {
      return await api.put(`/routes/${id}`, routeData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete a route
   * @param {string|number} id Route ID
   * @returns {Promise<Object>} Deletion response
   */
  deleteRoute: async (id) => {
    try {
      return await api.delete(`/routes/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get routes by user ID
   * @param {string|number} userId User ID
   * @returns {Promise<Array>} List of routes for user
   */
  getRoutesByUser: async (userId) => {
    try {
      return await api.get(`/routes/user/${userId}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Assign a route to a user
   * @param {string|number} routeId Route ID
   * @param {string|number} userId User ID
   * @returns {Promise<Object>} Assignment response
   */
  assignRouteToUser: async (routeId, userId) => {
    try {
      return await api.post(`/routes/${routeId}/assign`, { userId });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Generate optimal route for sales points
   * @param {Array} salesPointIds Array of sales point IDs
   * @param {Object} options Route generation options
   * @returns {Promise<Object>} Generated route
   */
  generateOptimalRoute: async (salesPointIds, options = {}) => {
    try {
      return await api.post('/routes/generate', {
        salesPointIds,
        ...options
      });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get route visits
   * @param {string|number} id Route ID
   * @returns {Promise<Array>} List of visits on the route
   */
  getRouteVisits: async (id) => {
    try {
      return await api.get(`/routes/${id}/visits`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get route completion status
   * @param {string|number} id Route ID
   * @returns {Promise<Object>} Completion status
   */
  getRouteCompletionStatus: async (id) => {
    try {
      return await api.get(`/routes/${id}/completion`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update the order of sales points in a route
   * @param {string|number} id Route ID
   * @param {Array} orderedSalesPointIds Ordered array of sales point IDs
   * @returns {Promise<Object>} Updated route
   */
  updateRouteOrder: async (id, orderedSalesPointIds) => {
    try {
      return await api.put(`/routes/${id}/order`, { salesPointIds: orderedSalesPointIds });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Start a route (mark as in progress)
   * @param {string|number} id Route ID
   * @returns {Promise<Object>} Route status
   */
  startRoute: async (id) => {
    try {
      return await api.post(`/routes/${id}/start`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Complete a route (mark as finished)
   * @param {string|number} id Route ID
   * @returns {Promise<Object>} Route status
   */
  completeRoute: async (id) => {
    try {
      return await api.post(`/routes/${id}/complete`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get weekly routes for a user
   * @param {string|number} userId User ID
   * @param {Date} date Reference date
   * @returns {Promise<Array>} Weekly routes
   */
  getWeeklyRoutes: async (userId, date = new Date()) => {
    try {
      const dateStr = date.toISOString().split('T')[0];
      return await api.get(`/routes/weekly/${userId}?date=${dateStr}`);
    } catch (error) {
      throw error;
    }
  }
};

export default routesService;