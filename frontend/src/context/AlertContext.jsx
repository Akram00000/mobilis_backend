import { createContext, useState, useContext } from 'react';

const AlertContext = createContext();

export const useAlert = () => useContext(AlertContext);

export const AlertProvider = ({ children }) => {
  const [alerts, setAlerts] = useState([]);

  // Add a new alert
  const addAlert = (message, type = 'info', timeout = 5000) => {
    const id = Date.now();
    const newAlert = {
      id,
      message,
      type, // 'info', 'success', 'warning', 'error'
      timestamp: new Date(),
    };
    
    setAlerts(prevAlerts => [...prevAlerts, newAlert]);
    
    // Auto-dismiss alert after timeout
    if (timeout > 0) {
      setTimeout(() => {
        removeAlert(id);
      }, timeout);
    }
    
    return id;
  };
  
  // Remove an alert by ID
  const removeAlert = (id) => {
    setAlerts(prevAlerts => prevAlerts.filter(alert => alert.id !== id));
  };
  
  // Clear all alerts
  const clearAlerts = () => {
    setAlerts([]);
  };
  
  // Convenience methods for different alert types
  const success = (message, timeout = 5000) => addAlert(message, 'success', timeout);
  const error = (message, timeout = 5000) => addAlert(message, 'error', timeout);
  const warning = (message, timeout = 5000) => addAlert(message, 'warning', timeout);
  const info = (message, timeout = 5000) => addAlert(message, 'info', timeout);
  
  const value = {
    alerts,
    addAlert,
    removeAlert,
    clearAlerts,
    success,
    error,
    warning,
    info
  };
  
  return <AlertContext.Provider value={value}>{children}</AlertContext.Provider>;
};

export default AlertContext;