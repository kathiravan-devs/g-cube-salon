import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAdminAuth } from "../context/useAdminAuth";

export default function AdminProtectedRoute() {
  const { admin, loading, authError, refreshAdmin } = useAdminAuth();
  const location = useLocation();

  if (loading) {
    return <p>Checking admin session...</p>;
  }

  if (authError) {
    return (
      <div role="alert">
        <p>Unable to verify your admin session.</p>
        <button onClick={() => refreshAdmin().catch(() => { })}>
          Retry
        </button>
      </div>
    );
  }

  if (!admin) {
    return (
      <Navigate
        to="/login?role=admin"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}
