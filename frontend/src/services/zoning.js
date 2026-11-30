// src/services/zoning.js
import api from './api';

const zoningService = {
  /**
   * Get GeoJSON data for zones
   * @returns {Promise<Object>} GeoJSON data
   */
  getGeoJSON: async (userRole, userWilaya) => {
  try {
    const response = await api.get('/GetGeojson/');
    
    // Check if the response is HTML (which would indicate an error)
    if (typeof response === 'string' && response.includes('<!doctype html>')) {
      throw new Error('Server returned HTML instead of GeoJSON');
    }

    // If user is manager, filter to only their wilaya
    if (userRole === 'manager' && userWilaya) {
      const filteredData = {};
      if (response.geojson && response.geojson[userWilaya]) {
        filteredData.geojson = { [userWilaya]: response.geojson[userWilaya] };
      } else {
        filteredData.geojson = { [userWilaya]: null };
      }
      return filteredData;
    }
    return response;
  } catch (error) {
    console.warn('Using mock GeoJSON data due to API error:', error);
    throw error;
  }
},



  /**
   * Import communes from CSV file
   * @param {File} file CSV file
   * @param {string} communeAttr Commune attribute name
   * @param {string} wilayaAttr Wilaya attribute name
   * @returns {Promise<Object>} Import response
   */
  importCommunes: async (file, communeAttr, wilayaAttr) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('commune_attr', communeAttr);
      formData.append('wilaya_attr', wilayaAttr);
      
      return await api.postFormData('/commune_to_supa/', formData);
    } catch (error) {
      console.error('Import communes error:', error);
      throw error;
    }
  },

 /**
   * Get list of all wilayas from GeoJSON data
   * @param {Object} geoJSON - GeoJSON data
   * @returns {Array} List of wilaya names
   */
 getWilayaList: (geoJSON) => {
  if (!geoJSON || !geoJSON.geojson) return [];
  return Object.keys(geoJSON.geojson).sort();
},

  /**
   * Format GeoJSON data for map display
   * @param {Object} geoJSON Raw GeoJSON data
   * @returns {Array} Formatted zone data for the map component
   */
  formatZonesForMap: (geoJSON) => {
    if (!geoJSON || !geoJSON.features) return [];

    // Generate colors based on index
    const generateColor = (index) => {
      const colors = [
        "#34D399", // green-400
        "#60A5FA", // blue-400
        "#F87171", // red-400
        "#FBBF24", // yellow-400
        "#A78BFA", // purple-400
        "#34D399", // green-400 (repeat for more than 5 zones)
      ];
      return colors[index % colors.length];
    };

    // Transform GeoJSON features to zone format
    return geoJSON.features.map((feature, index) => {
      // Extract coordinates as points
      const points = [];
      
      if (feature.geometry.type === 'Polygon') {
        // Get first ring of coordinates (outer ring)
        const coordinates = feature.geometry.coordinates[0];
        
        // Convert to latitude/longitude objects
        coordinates.forEach(coord => {
          points.push({
            latitude: coord[1],  // GeoJSON is [longitude, latitude]
            longitude: coord[0]
          });
        });
      }

      return {
        id: feature.id || index + 1,
        label: feature.properties?.name || `Zone ${index + 1}`,
        color: generateColor(index),
        manager: feature.properties?.manager || null,
        points
      };
    });
  },

  /**
   * Assign a manager to a zone
   * @param {string} zoneId Zone ID
   * @param {string} managerId Manager user ID
   * @returns {Promise<Object>} Assignment response
   */
  assignManagerToZone: async (zoneId, managerId) => {
    try {
      return await api.post('/assign_zone_manager/', { 
        zone_id: zoneId, 
        manager_id: managerId 
      });
    } catch (error) {
      console.error('Assign manager to zone error:', error);
      throw error;
    }
  },

  generateZones: async (formData) => {
    try {
      return await api.upload('/GenerateZones/', formData);
    } catch (error) {
      console.error('Zone generation error:', error);
      throw error;
    }
  },
};

export default zoningService;