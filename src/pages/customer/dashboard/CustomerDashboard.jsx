
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import { useCustomerAuth } from "../../../context/useCustomerAuth";

import CustomerProfile from "./CustomerProfile";
import CustomerBookings from "./CustomerBookings";
import CustomerPassword from "./CustomerPassword";

import "./CustomerDashboard.css";

export default function CustomerDashboard() {
  const { logout } = useCustomerAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setError("");
    setLoggingOut(true);

    try {
      await logout();
      navigate("/", { replace: true });
    } catch (err) {
      setError("Unable to log out. Please try again." + err);
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <main className="customer-dashboard">
      <header className="customer-dashboard-header">
        <h1>My Account</h1>
        <p>Manage your profile and salon appointments.</p>
      </header>

      {error && (
        <p className="customer-dashboard-error" role="alert">
          {error}
        </p>
      )}

      <CustomerProfile />

      <CustomerBookings />

      <CustomerPassword />

      <div className="customer-dashboard-footer">
        <button
          type="button"
          className="customer-logout-btn"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          <LogOut size={18} aria-hidden="true" />
          <span>{loggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </main>
  );
}
