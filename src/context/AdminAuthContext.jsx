
import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  loginAdmin,
  logoutAdmin,
  getCurrentAdmin,
} from "../pages/admin/login/authService";

import { AdminAuthContext } from "./adminAuth";


export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Verify the existing server session when the app loads.
  const refreshAdmin = useCallback(async () => {
    setLoading(true);
    setAuthError(null);

    try {
      const currentAdmin = await getCurrentAdmin();
      setAdmin(currentAdmin);
      return currentAdmin;
    } catch (error) {
      setAdmin(null);
      setAuthError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      try {
        const currentAdmin = await getCurrentAdmin();

        if (active) {
          setAdmin(currentAdmin);
        }
      } catch (error) {
        if (active) {
          setAuthError(error);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    initializeAuth();

    return () => {
      active = false;
    };
  }, []);

  // Login and update the shared admin state.
  const login = useCallback(async (credentials) => {
    setLoading(true);
    setAuthError(null);

    try {
      const loggedInAdmin = await loginAdmin(credentials);
      setAdmin(loggedInAdmin);
      return loggedInAdmin;
    } finally {
      setLoading(false);
    }
  }, []);

  // Logout and clear the shared admin state.
  const logout = useCallback(async () => {
    setLoading(true);
    setAuthError(null);

    try {
      await logoutAdmin();
      setAdmin(null);
    } catch (error) {
      setAuthError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    admin,
    loading,
    authError,
    login,
    logout,
    refreshAdmin,
  };

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

