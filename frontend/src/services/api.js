/**
 * Base API service for making HTTP requests
 */
const api = {
  /**
   * Base URL for API requests
   */
  baseUrl: "/api", // Use the proxy prefix

  /**
   * Get auth token from local storage
   * @returns {string} Auth token
   * @throws {Error} If no token is found
   */
  getToken() {
    const storedToken = localStorage.getItem("accessToken");
    if (!storedToken) {
      throw new Error("Authentication required - no access token found");
    }
    return storedToken;
  },

  /**
   * Generate headers for API requests
   * @param {Object} customHeaders Custom headers to include
   * @returns {Object} Headers object
   */
  headers(customHeaders = {}) {
    let token = this.getToken();
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...customHeaders,
    };
  },

  /**
   * Make a GET request
   * @param {string} endpoint API endpoint
   * @param {Object} options Fetch options
   * @returns {Promise<any>} Response data
   */
  async get(endpoint, options = {}) {
    try {
      const url = `${this.baseUrl}${endpoint}`;

      const response = await fetch(url, {
        method: "GET",
        headers: this.headers(options.headers),
        ...options,
      });

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.text(); // Get the response as text first
          console.log(`Error response: ${errorData}`); // Log the error response
          // Try to parse as JSON if possible
          try {
            errorData = JSON.parse(errorData);
          } catch (e) {
            // If not JSON, keep as text
          }
        } catch (e) {
          throw new Error(response.statusText);
        }

        if (response.status === 401) {
          console.warn("Authentication error - token might be invalid");
          localStorage.removeItem("accessToken");
        }

        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`
        );
      }

      if (response.status === 204) {
        return null;
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        return await response.json();
      } else {
        const textData = await response.text();
        return textData;
      }
    } catch (error) {
      console.error(`GET request failed: ${endpoint}`, error);
      throw error;
    }
  },

  /**
   * Make a POST request
   * @param {string} endpoint API endpoint
   * @param {Object} data Request body data
   * @param {Object} options Fetch options
   * @returns {Promise<any>} Response data
   */
  async post(endpoint, data, options = {}) {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      console.log(`POST request to: ${url}`, this.headers(options.headers)); // Log the URL
      const response = await fetch(url, {
        method: "POST",
        headers: this.headers(options.headers),
        body: JSON.stringify(data),
        ...options,
      });

      console.log(`Response status: ${response.status}`); // Log the response status
      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.text(); // Get the response as text first
          console.log(`Error response: ${errorData}`); // Log the error response
          // Try to parse as JSON if possible
          try {
            errorData = JSON.parse(errorData);
          } catch (e) {
            // If not JSON, keep as text
          }
        } catch (e) {
          throw new Error(response.statusText);
        }

        if (response.status === 401) {
          console.warn("Authentication error - token might be invalid");
          localStorage.removeItem("accessToken");
        }

        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`
        );
      }

      if (response.status === 204) {
        return null;
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        const jsonData = await response.json();
        console.log(`Response data:`, jsonData); // Log the JSON data
        return jsonData;
      } else {
        const textData = await response.text();
        console.log(`Response text:`, textData); // Log the text data
        return textData;
      }
    } catch (error) {
      console.error(`POST request failed: ${endpoint}`, error);
      throw error;
    }
  },

  /**
   * Make a POST request with FormData
   * @param {string} endpoint API endpoint
   * @param {FormData} formData FormData object
   * @param {Object} options Fetch options
   * @returns {Promise<any>} Response data
   */
  async postFormData(endpoint, formData, options = {}) {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const token = this.getToken();

      const headers = {
        Authorization: `Bearer ${token}`,
        ...options.headers,
      };

      const response = await fetch(url, {
        method: "POST",
        headers,
        body: formData,
        ...options,
      });

      console.log(`Response status: ${response.status}`); // Log the response status

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.text(); // Get the response as text first
          console.log(`Error response: ${errorData}`); // Log the error response
          // Try to parse as JSON if possible
          try {
            errorData = JSON.parse(errorData);
          } catch (e) {
            // If not JSON, keep as text
          }
        } catch (e) {
          throw new Error(response.statusText);
        }

        if (response.status === 401) {
          console.warn("Authentication error - token might be invalid");
          localStorage.removeItem("accessToken");
        }

        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`
        );
      }

      if (response.status === 204) {
        return null;
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        const jsonData = await response.json();
        console.log(`Response data:`, jsonData); // Log the JSON data
        return jsonData;
      } else {
        const textData = await response.text();
        console.log(`Response text:`, textData); // Log the text data
        return textData;
      }
    } catch (error) {
      console.error(`FormData POST request failed: ${endpoint}`, error);
      throw error;
    }
  },

  /**
   * Make a PUT request
   * @param {string} endpoint API endpoint
   * @param {Object} data Request body data
   * @param {Object} options Fetch options
   * @returns {Promise<any>} Response data
   */
  async put(endpoint, data, options = {}) {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        method: "PUT",
        headers: this.headers(options.headers),
        body: JSON.stringify(data),
        ...options,
      });

      console.log(`Response status: ${response.status}`); // Log the response status

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.text(); // Get the response as text first
          console.log(`Error response: ${errorData}`); // Log the error response
          // Try to parse as JSON if possible
          try {
            errorData = JSON.parse(errorData);
          } catch (e) {
            // If not JSON, keep as text
          }
        } catch (e) {
          throw new Error(response.statusText);
        }

        if (response.status === 401) {
          console.warn("Authentication error - token might be invalid");
          localStorage.removeItem("accessToken");
        }

        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`
        );
      }

      if (response.status === 204) {
        return null;
      }

      const contentType = response.headers.get("content-type");


      if (contentType && contentType.includes("application/json")) {
        const jsonData = await response.json();
        console.log(`Response data:`, jsonData); // Log the JSON data
        return jsonData;
      } else {
        const textData = await response.text();
        console.log(`Response text:`, textData); // Log the text data
        return textData;
      }
    } catch (error) {
      console.error(`PUT request failed: ${endpoint}`, error);
      throw error;
    }
  },

  /**
   * Make a DELETE request
   * @param {string} endpoint API endpoint
   * @param {Object} options Fetch options
   * @returns {Promise<any>} Response data
   */
  async delete(endpoint, options = {}) {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        method: "DELETE",
        headers: this.headers(options.headers),
        ...options,
      });

      console.log(`Response status: ${response.status}`); // Log the response status

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.text(); // Get the response as text first
          console.log(`Error response: ${errorData}`); // Log the error response
          // Try to parse as JSON if possible
          try {
            errorData = JSON.parse(errorData);
          } catch (e) {
            // If not JSON, keep as text
          }
        } catch (e) {
          throw new Error(response.statusText);
        }

        if (response.status === 401) {
          console.warn("Authentication error - token might be invalid");
          localStorage.removeItem("accessToken");
        }

        throw new Error(
          errorData.message ||
            `Erreur ${response.status}: ${response.statusText}`
        );
      }

      if (response.status === 204) {
        return null;
      }

      const contentType = response.headers.get("content-type");

      if (contentType && contentType.includes("application/json")) {
        const jsonData = await response.json();
        console.log(`Response data:`, jsonData); // Log the JSON data
        return jsonData;
      } else {
        const textData = await response.text();
        console.log(`Response text:`, textData); // Log the text data
        return textData;
      }
    } catch (error) {
      console.error(`DELETE request failed: ${endpoint}`, error);
      throw error;
    }
  },

  /**
   * Download a file
   * @param {string} endpoint API endpoint
   * @param {Object} options Fetch options
   * @returns {Promise<Blob>} File as blob
   */
  async download(endpoint, options = {}) {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const response = await fetch(url, {
        method: options.method || "GET",
        headers: this.headers(options.headers),
        ...options,
      });

      if (!response.ok) {
        throw new Error(
          `Download failed: ${response.status} ${response.statusText}`
        );
      }

      return await response.blob();
    } catch (error) {
      console.error(`Download request failed: ${endpoint}`, error);
      throw error;
    }
  },

  /**
   * Upload a file
   * @param {string} endpoint API endpoint
   * @param {FormData} formData FormData with file
   * @param {Object} options Fetch options
   * @returns {Promise<any>} Response data
   */
  async upload(endpoint, formData, options = {}) {
    return this.postFormData(endpoint, formData, options);
  },
};

export default api;
