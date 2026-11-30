import api from './api';

/**
 * Service for report related operations
 */
const reportsService = {
  /**
   * Get performance report data
   * @param {Object} params Report parameters (dateFrom, dateTo, etc.)
   * @returns {Promise<Object>} Performance report data
   */
  getPerformanceReport: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/reports/performance${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get visit report data
   * @param {Object} params Report parameters
   * @returns {Promise<Object>} Visit report data
   */
  getVisitReport: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/reports/visits${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get prospection report data
   * @param {Object} params Report parameters
   * @returns {Promise<Object>} Prospection report data
   */
  getProspectionReport: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/reports/prospection${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get zone coverage report data
   * @param {Object} params Report parameters
   * @returns {Promise<Object>} Zone coverage report data
   */
  getZoneCoverageReport: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/reports/zone-coverage${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get user activity report data
   * @param {string|number} userId User ID
   * @param {Object} params Report parameters
   * @returns {Promise<Object>} User activity report data
   */
  getUserActivityReport: async (userId, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/reports/user-activity/${userId}${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get sales point activity report data
   * @param {string|number} salesPointId Sales point ID
   * @param {Object} params Report parameters
   * @returns {Promise<Object>} Sales point activity report data
   */
  getSalesPointActivityReport: async (salesPointId, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.get(`/reports/sales-point-activity/${salesPointId}${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Export report data to Excel
   * @param {string} reportType Type of report
   * @param {Object} params Report parameters
   * @returns {Promise<Blob>} Excel file as blob
   */
  exportReportToExcel: async (reportType, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.download(`/reports/${reportType}/export/excel${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Export report data to PDF
   * @param {string} reportType Type of report
   * @param {Object} params Report parameters
   * @returns {Promise<Blob>} PDF file as blob
   */
  exportReportToPDF: async (reportType, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      // Add params to query
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          queryParams.append(key, value);
        }
      });
      
      const query = queryParams.toString() ? `?${queryParams.toString()}` : '';
      return await api.download(`/reports/${reportType}/export/pdf${query}`);
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get dashboard summary data
   * @returns {Promise<Object>} Dashboard summary data
   */
  getDashboardSummary: async () => {
    try {
      return await api.get('/reports/dashboard-summary');
    } catch (error) {
      throw error;
    }
  }
};

export default reportsService;