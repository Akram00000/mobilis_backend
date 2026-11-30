/**
 * WebSocket service for real-time communication
 */
class WebSocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 5000; // 5 seconds
    this.eventListeners = {
      // Default event categories
      message: [],
      open: [],
      close: [],
      error: [],
      // Custom event types
      cvi_locations: [],
      new_activity: [],
      alert: [],
      notification: [],
    };
    this.connectionToken = null;
  }

  /**
   * Initialize WebSocket connection
   * @param {string} token Authentication token
   * @returns {Promise<boolean>} Connection result
   */
  connect(token) {
    return new Promise((resolve, reject) => {
      try {
        this.connectionToken = token;
        const wsUrl = import.meta.env.VITE_WS_URL || "wss://api.example.com/ws";

        this.socket = new WebSocket(wsUrl);

        this.socket.onopen = () => {
          this.isConnected = true;
          this.reconnectAttempts = 0;
          console.log("WebSocket connected");

          // Send authentication message
          this.sendMessage({
            type: "auth",
            token: token,
          });

          // Trigger open event listeners
          this._triggerEvent("open", { timestamp: new Date() });
          resolve(true);
        };

        this.socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);

            // Trigger message event listeners
            this._triggerEvent("message", data);

            // Trigger specific event type listeners
            if (data && data.type && this.eventListeners[data.type]) {
              this._triggerEvent(data.type, data);
            }
          } catch (error) {
            console.error("Error parsing WebSocket message:", error);
          }
        };

        this.socket.onclose = (event) => {
          this.isConnected = false;
          console.log(`WebSocket closed: ${event.code} - ${event.reason}`);

          // Trigger close event listeners
          this._triggerEvent("close", {
            code: event.code,
            reason: event.reason,
            timestamp: new Date(),
          });

          // Attempt to reconnect if not closed intentionally
          if (event.code !== 1000) {
            this._attemptReconnect();
          }
        };

        this.socket.onerror = (error) => {
          console.error("WebSocket error:", error);

          // Trigger error event listeners
          this._triggerEvent("error", {
            error: error,
            timestamp: new Date(),
          });

          reject(error);
        };
      } catch (error) {
        console.error("Error initializing WebSocket:", error);
        reject(error);
      }
    });
  }

  /**
   * Close the WebSocket connection
   * @param {number} code Close code
   * @param {string} reason Close reason
   */
  disconnect(code = 1000, reason = "User disconnected") {
    if (this.socket) {
      this.socket.close(code, reason);
      this.socket = null;
      this.isConnected = false;
      this.connectionToken = null;
    }
  }

  /**
   * Send a message through the WebSocket
   * @param {Object} data Message data
   * @returns {boolean} Send result
   */
  sendMessage(data) {
    if (!this.isConnected || !this.socket) {
      console.error("Cannot send message - WebSocket not connected");
      return false;
    }

    try {
      const message = typeof data === "string" ? data : JSON.stringify(data);
      this.socket.send(message);
      return true;
    } catch (error) {
      console.error("Error sending WebSocket message:", error);
      return false;
    }
  }

  /**
   * Add event listener
   * @param {string} event Event type
   * @param {Function} callback Event callback
   * @returns {Function} Function to remove the listener
   */
  addEventListener(event, callback) {
    if (!this.eventListeners[event]) {
      this.eventListeners[event] = [];
    }

    this.eventListeners[event].push(callback);

    // Return function to remove this listener
    return () => this.removeEventListener(event, callback);
  }

  /**
   * Remove event listener
   * @param {string} event Event type
   * @param {Function} callback Event callback
   * @returns {boolean} Removal result
   */
  removeEventListener(event, callback) {
    if (!this.eventListeners[event]) {
      return false;
    }

    const index = this.eventListeners[event].indexOf(callback);
    if (index !== -1) {
      this.eventListeners[event].splice(index, 1);
      return true;
    }

    return false;
  }

  /**
   * Private method to trigger event listeners
   * @param {string} event Event type
   * @param {Object} data Event data
   * @private
   */
  _triggerEvent(event, data) {
    if (!this.eventListeners[event]) {
      return;
    }

    this.eventListeners[event].forEach((callback) => {
      try {
        callback(data);
      } catch (error) {
        console.error(`Error in ${event} event listener:`, error);
      }
    });
  }

  /**
   * Private method to attempt reconnection
   * @private
   */
  _attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;

      console.log(
        `Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`
      );

      setTimeout(() => {
        if (this.connectionToken) {
          this.connect(this.connectionToken).catch((error) => {
            console.error("Reconnection attempt failed:", error);
          });
        }
      }, this.reconnectDelay * this.reconnectAttempts);
    } else {
      console.error("Maximum reconnection attempts reached");

      // Trigger error event for max reconnect attempts
      this._triggerEvent("error", {
        type: "max_reconnect_attempts",
        message: "Maximum reconnection attempts reached",
        timestamp: new Date(),
      });
    }
  }
}

// Create a singleton instance
const websocketService = new WebSocketService();

export default websocketService;
