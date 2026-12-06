import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";

export function AdminLayout() {
  return (
    <div className="admin-layout">
      <Sidebar />
      <main className="admin-layout__content">
        <Outlet />
      </main>
    </div>
  );
}
