
import CustomerProfile from "./CustomerProfile";
import CustomerBookings from "./CustomerBookings";
import CustomerPassword from "./CustomerPassword";

import './CustomerDashboard.css'


export default function CustomerDashboard() {
  return (
    <main className="customer-dashboard">
      <header className="customer-dashboard-header">
        <h1>My Account</h1>
        <p>Manage your profile and salon appointments.</p>
      </header>

      <CustomerProfile />

      <CustomerBookings />

      <CustomerPassword />
    </main>
  );
}

