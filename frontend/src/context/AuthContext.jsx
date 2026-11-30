import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      try {
        // Check if token is expired
        const decodedToken = jwtDecode(token);
        const currentTime = Date.now() / 1000;
        if (decodedToken.exp < currentTime) {
          // Token expired, log user out
          logout();
        } else {
          // Token valid, set user
          setCurrentUser({
            id: decodedToken.user_id,
            name: decodedToken.name,
            email: decodedToken.email,
            role: decodedToken.role,
            wilaya: decodedToken.wilaya,
            permissions: decodedToken.permissions || [],
          });
        }
      } catch (err) {
        console.error("Invalid token:", err);
        logout();
      }
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "/api"}/login/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Authentication failed");
      }

      // Store access and refresh tokens
      localStorage.setItem("accessToken", data.tokens.access);
      localStorage.setItem("refreshToken", data.tokens.refresh);

      // Decode access token to get user info
      const decodedToken = jwtDecode(data.tokens.access);

      setCurrentUser({
        id: decodedToken.user_id,
        name: decodedToken.name,
        email: email,
        role: decodedToken.role,
        wilaya: decodedToken.wilaya,
        permissions: decodedToken.permissions || [],
      });

      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };
  
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setCurrentUser(null);
  };

  const hasPermission = (permission) => {
    if (!currentUser || !currentUser.permissions) return false;
    return currentUser.permissions.includes(permission);
  };

  const isAdmin = () => {
    return currentUser?.role === "admin";
  };

  const isManager = () => {
    return currentUser?.role === "manager";
  };

  const value = {
    currentUser,
    loading,
    error,
    login,
    logout,
    hasPermission,
    isAdmin,
    isManager
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
