// src/services/pdv.js
import api from './api';

const pdvService = {
  /**
   * Get all PDVs
   * @returns {Promise<Array>} List of PDVs
   */
  getAllPDVs: async () => {
    try {
      const response = await api.get('/GetPdv/');
      return response.pdvs || [];
    } catch (error) {
      console.warn('Using mock PDV data due to API error:', error);
      throw error;
    }
  },

  /**
   * Get PDVs with pagination
   * @param {number} page Page number
   * @param {number} pageSize Number of items per page
   * @returns {Promise<Object>} Paginated PDVs data
   */
  getPaginatedPDVs: async (page = 1, pageSize = 50) => {
    try {
      const response = await api.get('/GetPdv/');
      const pdvs = response.pdvs || [];
      
      // Client-side pagination
      const startIndex = (page - 1) * pageSize;
      const endIndex = startIndex + pageSize;
      const paginatedData = pdvs.slice(startIndex, endIndex);
      
      return {
        data: paginatedData,
        total: pdvs.length,
        page,
        pageSize,
        totalPages: Math.ceil(pdvs.length / pageSize)
      };
    } catch (error) {
      console.warn('Using mock paginated PDV data due to API error:', error);
      throw error;
    }
  },

  /**
   * Update PDV status
   * @param {string} pdvId PDV ID
   * @param {number} status New status (1: active, 2: inactive, 3: pending)
   * @returns {Promise<Object>} Update response
   */
  updatePDVStatus: async (pdvId, status) => {
    try {
      const formData = new FormData();
      formData.append('pdv', pdvId);
      formData.append('status', status);
      
      return await api.postFormData('/UpdateStatusPdv/', formData);
    } catch (error) {
      console.error('Update PDV status error:', error);
      throw error;
    }
  },

  /**
   * Record a visit to a PDV
   * @param {string} pdvId PDV ID
   * @returns {Promise<Object>} Visit response
   */
  visitPDV: async (pdvId) => {
    try {
      const formData = new FormData();
      formData.append('pdv', pdvId);
      
      return await api.postFormData('/VisitPdv/', formData);
    } catch (error) {
      console.error('Visit PDV error:', error);
      throw error;
    }
  },

  /**
   * Get all wilayas
   * @returns {Promise<Array>} List of wilayas
   */
  getAllWilayas: async () => {
    try {
      return await api.get('/GetWilayas/');
    } catch (error) {
      console.warn('Using mock wilayas data due to API error:', error);
      throw error;
    }
  },

  /**
   * Get all communes
   * @returns {Promise<Array>} List of communes
   */
  getAllCommunes: async () => {
    try {
      return await api.get('/GetCommunes/');
    } catch (error) {
      console.error('Get communes error:', error);
      throw error;
    }
  },

  /**
   * Import PDVs from CSV file
   * @param {File} file CSV file
   * @param {string} wilayaId Wilaya ID
   * @returns {Promise<Object>} Import response
   */
  importPDVs: async (file, wilayaId) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('wilaya', wilayaId);
      
      return await api.postFormData('/pdv_to_supa/', formData);
    } catch (error) {
      console.error('Import PDVs error:', error);
      throw error;
    }
  }
};

export default pdvService;