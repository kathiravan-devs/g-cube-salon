import OverviewStats from "../../../components/admin/overview/OverviewStats";
import RecentEnquiries from "../../../components/admin/overview/RecentEnquiries";
import BookingPreference from "../../../components/admin/overview/BookingPreference";
import QuickActions from "../../../components/admin/overview/QuickActions";
import SalonInfo from "../../../components/admin/overview/SalonInfo";
import { recentEnquiries, salonInfo } from "../../../data/mockData";
import "./AdminDashboard.css";

// AdminLayout already renders the page's <main>, so this root is a <div>.
export function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <OverviewStats />

      <div className="admin-dashboard__grid">
        <RecentEnquiries enquiries={recentEnquiries} />

        <div className="admin-dashboard__side">
          <BookingPreference />
          <QuickActions />
          <SalonInfo info={salonInfo} />
        </div>
      </div>
    </div>
  );
}
