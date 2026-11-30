import api from "./api";

/**
 * Service for CVI (Commerciaux Itinérants) related operations
 */
const cviService = {
  /**
   * Get all CVIs with optional filters
   * @param {Object} filters Filters for query
   * @returns {Promise<Array>} List of CVI agents
   */
  getAllCVIs: async (filters = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add filters to query params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/cvi${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get CVI by ID
   * @param {string|number} id CVI ID
   * @returns {Promise<Object>} CVI data
   */
  getCVIById: async (id) => {
    try {
      return await api.get(`/cvi/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new CVI
   * @param {Object} cviData CVI data
   * @returns {Promise<Object>} Created CVI
   */
  createCVI: async (cviData) => {
    try {
      return await api.post("/cvi", cviData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update an existing CVI
   * @param {string|number} id CVI ID
   * @param {Object} cviData Updated CVI data
   * @returns {Promise<Object>} Updated CVI
   */
  updateCVI: async (id, cviData) => {
    try {
      return await api.put(`/cvi/${id}`, cviData);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete a CVI
   * @param {string|number} id CVI ID
   * @returns {Promise<Object>} Deletion response
   */
  deleteCVI: async (id) => {
    try {
      return await api.delete(`/cvi/${id}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get CVI performance metrics
   * @param {string|number} id CVI ID
   * @param {Object} params Query parameters (dateFrom, dateTo, etc.)
   * @returns {Promise<Object>} Performance metrics
   */
  getCVIPerformance: async (id, params = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/cvi/${id}/performance${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get CVI activities (visits, alerts, etc.)
   * @param {string|number} id CVI ID
   * @param {Object} params Query parameters
   * @returns {Promise<Array>} CVI activities
   */
  getCVIActivities: async (id, params = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/cvi/${id}/activities${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get current location of a CVI
   * @param {string|number} id CVI ID
   * @returns {Promise<Object>} Location data
   */
  getCVILocation: async (id) => {
    try {
      return await api.get(`/cvi/${id}/location`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get all CVI locations
   * @returns {Promise<Array>} List of CVI locations
   */
  getAllCVILocations: async () => {
    try {
      return await api.get("/cvi/locations");
    } catch (error) {
      throw error;
    }
  },

  /**
   * Assign CVI to a zone
   * @param {string|number} cviId CVI ID
   * @param {string|number} zoneId Zone ID
   * @returns {Promise<Object>} Assignment response
   */
  assignCVIToZone: async (cviId, zoneId) => {
    try {
      return await api.post(`/cvi/${cviId}/assign-zone`, { zoneId });
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get CVI visits
   * @param {string|number} id CVI ID
   * @param {Object} params Query parameters
   * @returns {Promise<Array>} CVI visits
   */
  getCVIVisits: async (id, params = {}) => {
    try {
      const queryParams = new URLSearchParams();

      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value);
        }
      });

      const query = queryParams.toString() ? `?${queryParams.toString()}` : "";
      return await api.get(`/cvi/${id}/visits${query}`);
    } catch (error) {
      throw error;
    }
  },
};

export default cviService;
