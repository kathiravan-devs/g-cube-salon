
import { Outlet, useNavigate } from "react-router-dom";

import Sidebar from "../components/admin/Sidebar";
import AdminHeader from "../components/admin/AdminHeader";
import AdminFooter from "../components/admin/AdminFooter";

import { useAdminAuth } from "../context/useAdminAuth";

import "./AdminLayout.css";

export function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await logout();

      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <div className="admin-layout">
      <AdminHeader />

      <Sidebar
        adminName={admin?.name || "Admin Owner"}
        adminEmail={admin?.email || ""}
        onLogout={handleLogout}
      />

      <main className="admin-layout__content">
        <Outlet />
      </main>

      <AdminFooter />
    </div>
  );
}
