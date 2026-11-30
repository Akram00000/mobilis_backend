import api from './api';

const performanceService = {
  /**
   * Get visit performance data for a date range
   * @param {string} fromDate Start date (YYYY-MM-DD)
   * @param {string} toDate End date (YYYY-MM-DD)
   * @returns {Promise<Object>} Performance data
   */
  getVisitPerformance: async (fromDate, toDate) => {
    try {
      // Try to use the real API first
      const response = await api.get(`/dashboardstats/`);
      
      // Return the API response directly since it matches our expected format
      return response;
    } catch (error) {
      console.warn('Using mock performance data due to API error:', error);
      // Fallback to mock data for development
      throw error;
    }
  },

  /**
   * Format performance data for chart display
   * @param {Object} performanceData Raw performance data from API
   * @returns {Object} Formatted data ready for charts
   */
  formatPerformanceForChart: (performanceData) => {
    // Check if data exists
    if (!performanceData || !performanceData.visits_realized_vs_goal) {
      return []; // Return empty array for charts
    }

    // Format data for charts using visits_realized_vs_goal array
    return performanceData.visits_realized_vs_goal.map(item => {
      const monthName = new Date(item.year, item.month - 1).toLocaleString('default', { month: 'short' });
      return {
        month: monthName,
        visits: item.realized_visits,
        target: item.goal_visits
      };
    });
  },

  /**
   * Calculate performance statistics
   * @param {Object} performanceData Raw performance data
   * @returns {Object} Summary statistics
   */
  calculateStatistics: (performanceData) => {
    if (!performanceData) {
      return {
        totalVisits: 0,
        targetVisits: 0,
        completionRate: 0,
        averagePerformance: 0
      };
    }

    // Calculate total visits from visited_pdv data
    const totalVisits = performanceData.visited_pdv?.visited_pdv_current_month || 0;
    const lastMonthVisits = performanceData.visited_pdv?.visited_pdv_last_month || 0;
    
    // Calculate percentage change
    const percentageChange = lastMonthVisits > 0 
      ? ((totalVisits - lastMonthVisits) / lastMonthVisits) * 100 
      : 0;

    return {
      totalVisits,
      targetVisits: 0, // Not provided in the response
      completionRate: performanceData.visited_pdv?.percentage_visited_current_month || 0,
      averagePerformance: percentageChange,
      // Additional stats from the response
      activeAgents: performanceData.commerciaux_actifs?.actifs_current_month || 0,
      averageDuration: performanceData.average_visit_duration?.average_duration_current_month || 0
    };
  },

  /**
   * Get global performance data for PDV for a date range
   * @param {string} fromDate Start date (YYYY-MM-DD)
   * @param {string} toDate End date (YYYY-MM-DD)
   * @returns {Promise<Object>} Global performance data
   */
  getGlobalPerformancePDV: async (fromDate, toDate) => {
    try {
      const token = localStorage.getItem("accessToken");      
      const response = await fetch(
        `/api/getVisitPerformance/?from=${fromDate}&to=${toDate}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      if (!response.ok) {
        throw new Error('Failed to fetch visit data');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('Error fetching global performance data:', error);
      return {
        message: "error",
        percentage_visit: 0.0,
        users_performance: []
      };
    }
  }
};

export default performanceService;