import api from "./api";

/**
 * Service for sales points related operations
 */
const salesPointsService = {
  /**
   * Get all sales points with optional filters
   * @param {Object} filters Filters for query
   * @returns {Promise<Array>} List of sales points
   */
  getAllSalesPoints: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/sales-points${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get sales point by ID
   * @param {string|number} id Sales point ID
   * @returns {Promise<Object>} Sales point data
   */
  getSalesPointById: async (id) => {
    try {
      return await api.get(`/sales-points/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new sales point
   * @param {Object} salesPointData Sales point data
   * @returns {Promise<Object>} Created sales point
   */
  createSalesPoint: async (salesPointData) => {
    try {
      return await api.post("/sales-points", salesPointData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update an existing sales point
   * @param {string|number} id Sales point ID
   * @param {Object} salesPointData Updated sales point data
   * @returns {Promise<Object>} Updated sales point
   */
  updateSalesPoint: async (id, salesPointData) => {
    try {
      return await api.put(`/sales-points/${id}`, salesPointData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete a sales point
   * @param {string|number} id Sales point ID
   * @returns {Promise<Object>} Deletion response
   */
  deleteSalesPoint: async (id) => {
    try {
      return await api.delete(`/sales-points/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get visits for a sales point
   * @param {string|number} id Sales point ID
   * @param {Object} params Query parameters
   * @returns {Promise<Array>} Sales point visits
   */
  getSalesPointVisits: async (id, params = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/sales-points/${id}/visits${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get sales points by zone ID
   * @param {string|number} zoneId Zone ID
   * @returns {Promise<Array>} List of sales points in zone
   */
  getSalesPointsByZone: async (zoneId) => {
    try {
      return await api.get(`/sales-points/zone/${zoneId}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Import sales points from CSV file
   * @param {FormData} formData Form data with CSV file
   * @returns {Promise<Object>} Import results
   */
  importSalesPoints: async (formData) => {
    try {
      return await api.upload("/sales-points/import", formData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Export sales points to CSV
   * @param {Object} filters Filters for export
   * @returns {Promise<Blob>} CSV file as blob
   */
  exportSalesPoints: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.download(`/sales-points/export${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get sales point performance metrics
   * @param {string|number} id Sales point ID
   * @param {Object} params Query parameters
   * @returns {Promise<Object>} Performance metrics
   */
  getSalesPointPerformance: async (id, params = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/sales-points/${id}/performance${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get nearby sales points based on location
   * @param {number} latitude Latitude
   * @param {number} longitude Longitude
   * @param {number} radius Radius in kilometers
   * @returns {Promise<Array>} List of nearby sales points
   */
  getNearbySalesPoints: async (latitude, longitude, radius = 5) => {
    try {
      return await api.get(
        `/sales-points/nearby?latitude=${latitude}&longitude=${longitude}&radius=${radius}`
      );
    } catch (error) {
      throw error;
    }
  },
};

export default salesPointsService;
