import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import AdminHeader from "../components/admin/AdminHeader";
import AdminFooter from "../components/admin/AdminFooter";

import './AdminLayout.css'

export function AdminLayout() {
  return (
    <div className="admin-layout">
      <AdminHeader />
      <Sidebar />
      <main className="admin-layout__content">
        <Outlet />
      </main>
      <AdminFooter />
    </div>
  );
}
