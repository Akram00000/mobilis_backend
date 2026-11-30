import { useState, useCallback, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useAlert } from "../context/AlertContext";

/**
 * Hook for making API requests with auth token handling and error management
 */
const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { currentUser, logout } = useContext(AuthContext);
  const { error: showError } = useAlert();

  /**
   * Make an API request with authentication and error handling
   */
  const apiRequest = useCallback(
    async (endpoint, options = {}) => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem("accessToken");
        const baseUrl = import.meta.env.VITE_API_URL || "/api";
        const url = `${baseUrl}${endpoint}`;

        // Default headers with authentication
        const headers = {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...options.headers,
        };

        // Prepare the request
        const response = await fetch(url, {
          ...options,
          headers,
        });

        // Parse JSON response or get text if not JSON
        let data;
        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          data = await response.json();
        } else {
          data = await response.text();
        }

        // Handle response based on status
        if (!response.ok) {
          // Handle authentication errors
          if (response.status === 401) {
            // Token expired or invalid
            logout();
            throw new Error(
              "Votre session a expiré. Veuillez vous reconnecter."
            );
          }

          // Server error with message
          if (data && data.message) {
            throw new Error(data.message);
          }

          // Generic error based on status
          throw new Error(`Erreur ${response.status}: ${response.statusText}`);
        }

        return data;
      } catch (err) {
        setError(err.message || "Une erreur est survenue");

        // Show error message in UI
        if (err.message) {
          showError(err.message);
        }

        throw err;
      } finally {
        setLoading(false);
      }
    },
    [logout, showError]
  );

  /**
   * Convenience method for GET requests
   */
  const get = useCallback(
    (endpoint, options = {}) => {
      return apiRequest(endpoint, { ...options, method: "GET" });
    },
    [apiRequest]
  );

  /**
   * Convenience method for POST requests
   */
  const post = useCallback(
    (endpoint, data, options = {}) => {
      return apiRequest(endpoint, {
        ...options,
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    [apiRequest]
  );

  /**
   * Convenience method for PUT requests
   */
  const put = useCallback(
    (endpoint, data, options = {}) => {
      return apiRequest(endpoint, {
        ...options,
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    [apiRequest]
  );

  /**
   * Convenience method for DELETE requests
   */
  const del = useCallback(
    (endpoint, options = {}) => {
      return apiRequest(endpoint, { ...options, method: "DELETE" });
    },
    [apiRequest]
  );

  /**
   * Method for file uploads
   */
  const upload = useCallback(
    (endpoint, formData, options = {}) => {
      // Don't set Content-Type header for multipart/form-data
      // The browser will set it with the correct boundary
      const token = localStorage.getItem("accessToken");
      const headers = {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      };

      return apiRequest(endpoint, {
        ...options,
        method: "POST",
        headers,
        body: formData,
      });
    },
    [apiRequest]
  );

  return {
    loading,
    error,
    request: apiRequest,
    get,
    post,
    put,
    delete: del,
    upload,
  };
};

export default useApi;
