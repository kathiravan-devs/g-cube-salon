
import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  loginCustomer,
  logoutCustomer,
  getCurrentCustomer,
} from "../services/customerAuthService";

import { CustomerAuthContext } from "./customerAuth";

export function CustomerAuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Verify the existing customer session.
  const refreshCustomer = useCallback(async () => {
    setLoading(true);
    setAuthError(null);

    try {
      const currentCustomer = await getCurrentCustomer();
      setCustomer(currentCustomer);
      return currentCustomer;
    } catch (error) {
      setCustomer(null);
      setAuthError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  // Check the session when the application loads.
  useEffect(() => {
    let active = true;

    async function initializeAuth() {
      try {
        const currentCustomer = await getCurrentCustomer();

        if (active) {
          setCustomer(currentCustomer);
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

  // Customer login.
  const login = useCallback(async (credentials) => {
    setLoading(true);
    setAuthError(null);

    try {
      const loggedInCustomer = await loginCustomer(credentials);
      setCustomer(loggedInCustomer);
      return loggedInCustomer;
    } finally {
      setLoading(false);
    }
  }, []);

  // Customer logout.
  const logout = useCallback(async () => {
    setLoading(true);
    setAuthError(null);

    try {
      await logoutCustomer();
      setCustomer(null);
    } catch (error) {
      setAuthError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    customer,
    loading,
    authError,
    login,
    logout,
    refreshCustomer,
  };

  return (
    <CustomerAuthContext.Provider value={value}>
      {children}
    </CustomerAuthContext.Provider>
  );
}
