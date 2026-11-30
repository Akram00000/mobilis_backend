import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useAlert } from '../context/AlertContext';

/**
 * Hook for authentication operations and authorization checks
 */
const useAuth = () => {
  const auth = useContext(AuthContext);
  const { success, error: showError } = useAlert();
  const navigate = useNavigate();

  /**
   * Attempt to login the user
   */
  const login = async (email, password) => {
    try {
      const result = await auth.login(email, password);
      
      if (result.success) {
        success('Connexion réussie');
        navigate('/dashboard');
        return true;
      } else {
        showError(result.error || 'Échec de la connexion');
        return false;
      }
    } catch (err) {
      showError(err.message || 'Une erreur est survenue. Veuillez réessayer plus tard.');
      return false;
    }
  };

  /**
   * Logout the user and redirect to login page
   */
  const logout = () => {
    auth.logout();
    success('Vous avez été déconnecté');
    navigate('/auth/login');
  };

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = () => {
    return !!auth.currentUser;
  };

  /**
   * Check if user has a specific permission
   */
  const hasPermission = (permission) => {
    return auth.hasPermission(permission);
  };

  /**
   * Check if user has admin role
   */
  const isAdmin = () => {
    return auth.isAdmin();
  };

  /**
   * Check if user has manager role
   */
  const isManager = () => {
    return auth.isManager();
  };


  /**
   * Check if current route requires authentication
   * Redirect to login if not authenticated
   */
  const requireAuth = () => {
    if (!isAuthenticated()) {
      showError('Vous devez être connecté pour accéder à cette page');
      navigate('/auth/login');
      return false;
    }
    return true;
  };

  /**
   * Check if current route requires specific permission
   * Redirect to dashboard if not authorized
   */
  const requirePermission = (permission) => {
    if (!requireAuth()) {
      return false;
    }
    
    if (!hasPermission(permission)) {
      showError('Vous n\'avez pas les autorisations nécessaires');
      navigate('/dashboard');
      return false;
    }
    
    return true;
  };

  /**
   * Check if current route requires admin role
   * Redirect to dashboard if not admin
   */
  const requireAdmin = () => {
    if (!requireAuth()) {
      return false;
    }
    
    if (!isAdmin()) {
      showError('Accès réservé aux administrateurs');
      navigate('/dashboard');
      return false;
    }
    
    return true;
  };

  return {
    ...auth,
    login,
    logout,
    isAuthenticated,
    requireAuth,
    requirePermission,
    requireAdmin,
  };
};

export default useAuth;