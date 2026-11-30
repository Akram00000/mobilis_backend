import api from './api';

/**
 * Service for zones related operations
 */
const zonesService = {
  /**
   * Get all zones with optional filters
   * @param {Object} filters Filters for query
   * @returns {Promise<Array>} List of zones
   */
  getAllZones: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/zones${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get zone by ID
   * @param {string|number} id Zone ID
   * @returns {Promise<Object>} Zone data
   */
  getZoneById: async (id) => {
    try {
      return await api.get(`/zones/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new zone
   * @param {Object} zoneData Zone data
   * @returns {Promise<Object>} Created zone
   */
  createZone: async (zoneData) => {
    try {
      return await api.post('/zones', zoneData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update an existing zone
   * @param {string|number} id Zone ID
   * @param {Object} zoneData Updated zone data
   * @returns {Promise<Object>} Updated zone
   */
  updateZone: async (id, zoneData) => {
    try {
      return await api.put(`/zones/${id}`, zoneData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete a zone
   * @param {string|number} id Zone ID
   * @returns {Promise<Object>} Deletion response
   */
  deleteZone: async (id) => {
    try {
      return await api.delete(`/zones/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get users assigned to a zone
   * @param {string|number} id Zone ID
   * @returns {Promise<Array>} List of assigned users
   */
  getZoneUsers: async (id) => {
    try {
      return await api.get(`/zones/${id}/users`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Assign a user to a zone
   * @param {string|number} zoneId Zone ID
   * @param {string|number} userId User ID
   * @returns {Promise<Object>} Assignment response
   */
  assignUserToZone: async (zoneId, userId) => {
    try {
      return await api.post(`/zones/${zoneId}/users`, { userId });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Remove a user from a zone
   * @param {string|number} zoneId Zone ID
   * @param {string|number} userId User ID
   * @returns {Promise<Object>} Removal response
   */
  removeUserFromZone: async (zoneId, userId) => {
    try {
      return await api.delete(`/zones/${zoneId}/users/${userId}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get sales points in a zone
   * @param {string|number} id Zone ID
   * @returns {Promise<Array>} List of sales points
   */
  getZoneSalesPoints: async (id) => {
    try {
      return await api.get(`/zones/${id}/sales-points`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Add a sales point to a zone
   * @param {string|number} zoneId Zone ID
   * @param {string|number} salesPointId Sales point ID
   * @returns {Promise<Object>} Addition response
   */
  addSalesPointToZone: async (zoneId, salesPointId) => {
    try {
      return await api.post(`/zones/${zoneId}/sales-points`, { salesPointId });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Remove a sales point from a zone
   * @param {string|number} zoneId Zone ID
   * @param {string|number} salesPointId Sales point ID
   * @returns {Promise<Object>} Removal response
   */
  removeSalesPointFromZone: async (zoneId, salesPointId) => {
    try {
      return await api.delete(`/zones/${zoneId}/sales-points/${salesPointId}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Generate optimal zones for a region
   * @param {Object} params Parameters for zone generation
   * @returns {Promise<Array>} Generated zones
   */
  generateOptimalZones: async (params) => {
    try {
      return await api.post('/zones/generate', params);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get zone performance metrics
   * @param {string|number} id Zone ID
   * @param {Object} params Query parameters
   * @returns {Promise<Object>} Performance metrics
   */
  getZonePerformance: async (id, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/zones/${id}/performance${query}`);
    } catch (error) {
      throw error;
    }
  }
};

export default zonesService;