// src/services/coordinates.js
import api from "./api";

const coordinatesService = {
  /**
   * Get all user coordinates
   * @returns {Promise<Array>} List of user coordinates
   */
  getAllCoordinates: async () => {
    try {
      // Try the real API first
      return await api.get("/GetCoordinates/");
    } catch (error) {
      console.warn("Using mock coordinates data due to API error:", error);
      // Fallback to mock data for development
      throw error;
    }
  },

  /**
   * Update current user's coordinates
   * @param {number} latitude Current latitude
   * @param {number} longitude Current longitude
   * @returns {Promise<Object>} Update response
   */
  updateCoordinates: async (latitude, longitude) => {
    return await api.post("/UpdateCoordinates/", { latitude, longitude });
  },

  startTracking: (interval = 60000, onUpdate = null) => {
    let isTracking = true;
    let watchId = null;

    const sendUpdate = async (position) => {
      if (!isTracking) return;

      try {
        const { latitude, longitude } = position.coords;
        const result = await coordinatesService.updateCoordinates(
          latitude,
          longitude
        );

        if (onUpdate && typeof onUpdate === "function") {
          onUpdate({ latitude, longitude, timestamp: new Date(), result });
        }
      } catch (error) {
        console.error("Tracking update error:", error);
      }
    };

    // Use navigator.geolocation if available
    if (navigator.geolocation) {
      watchId = navigator.geolocation.watchPosition(
        sendUpdate,
        (error) => console.error("Geolocation error:", error),
        { enableHighAccuracy: true }
      );
    } else {
      console.warn("Geolocation not supported by this browser");
    }

    return {
      stop: () => {
        isTracking = false;
        if (watchId !== null && navigator.geolocation) {
          navigator.geolocation.clearWatch(watchId);
        }
      },
    };
  },
};

export default coordinatesService;