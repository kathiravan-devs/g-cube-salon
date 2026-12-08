import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../context/useAdminAuth";

export default function AdminProtectedRoute() {
  const { admin, loading, authError, refreshAdmin } = useAdminAuth();
  const location = useLocation();

  // Wait until the existing session has been checked.
  if (loading) {
    return <p>Checking admin session...</p>;
  }

  // Handle network or server errors separately from unauthenticated users.
  if (authError) {
    return (
      <div role="alert">
        <p>Unable to verify your admin session.</p>
        <button onClick={() => refreshAdmin().catch(() => {})}>
          Retry
        </button>
      </div>
    );
  }

  // Redirect unauthenticated users to login.
  if (!admin) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  // Authenticated admin can access the nested routes.
  return <Outlet />;
}


