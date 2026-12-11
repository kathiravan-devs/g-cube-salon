
import OverviewStats from "../../../components/admin/overview/OverviewStats";
import RecentBookings from "../../../components/admin/overview/RecentBookings";
import BookingPreference from "../../../components/admin/overview/BookingPreference";
import QuickActions from "../../../components/admin/overview/QuickActions";
import SalonInfo from "../../../components/admin/overview/SalonInfo";

import { salonApi } from "../../../services/salonApi";
import { useCallback, useEffect, useState } from "react";

import "./AdminDashboard.css";

const initialStats = {
  todaysBookings: null,
  activeServices: null,
  pendingBookings: null,
  confirmedBookings: null,
};

function getLocalDate() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


function mapSalonInfo(data) {
  return {
    name: data.name,
    address: [data.landmark, data.address]
      .filter(Boolean)
      .join(", "),
    openingHours:
      data.hoursNote ||
      (data.openingTime && data.closingTime
        ? `${data.openingTime} - ${data.closingTime}`
        : "Hours not available"),
    onlineBookingEnabled: data.onlineBookingEnabled,
    phone: data.phone,
    phoneHref: data.phoneHref,
    mapsUrl: data.mapsUrl,
    imageSrc: null,
  };
}


export function AdminDashboard() {
  const [stats, setStats] = useState(initialStats);
  const [salonInfo, setSalonInfo] = useState(null);

  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [bookingsError, setBookingsError] = useState(false);

  const [onlineBookingSaving, setOnlineBookingSaving] = useState(false);



  const handleOnlineBookingToggle = useCallback(
    async (enabled) => {
      if (onlineBookingSaving || !salonInfo) return;

      setOnlineBookingSaving(true);

      try {
        const response = await salonApi.updateOnlineBooking(enabled);

        setSalonInfo((previous) => ({
          ...previous,
          onlineBookingEnabled: response.data.onlineBookingEnabled,
        }));
      } catch (error) {
        console.error("Failed to update online booking:", error);
        alert("Unable to update online booking. Please try again.");
      } finally {
        setOnlineBookingSaving(false);
      }
    },
    [onlineBookingSaving, salonInfo]
  );


  // Load actionable bookings (pending + confirmed).
  // This function is also used by the Retry button.
  const loadActionableBookings = useCallback(async () => {
    setBookingsError(false);

    try {
      const response = await salonApi.getActionableBookings();
      setBookings(response.data);
    } catch (error) {
      console.error("Failed to load actionable bookings:", error);
      setBookingsError(true);
    } finally {
      setBookingsLoading(false);
    }
  }, []);

  // Initial bookings load.
  useEffect(() => {
    let active = true;

    Promise.resolve().then(() => {
      if (active) {
        loadActionableBookings();
      }
    });

    return () => {
      active = false;
    };
  }, [loadActionableBookings]);

  const handleRetryBookings = useCallback(() => {
    setBookingsLoading(true);
    loadActionableBookings();
  }, [loadActionableBookings]);

  // Load salon information.
  useEffect(() => {
    let active = true;

    async function loadSalonInfo() {
      try {
        const response = await salonApi.getSalonDetails();

        if (active) {
          setSalonInfo(mapSalonInfo(response.data));
        }
      } catch (error) {
        console.error("Failed to load salon information:", error);
      }
    }

    loadSalonInfo();

    return () => {
      active = false;
    };
  }, []);

  // Load dashboard statistics.
  useEffect(() => {
    let active = true;

    async function loadDashboardStats() {
      const today = getLocalDate();

      const [servicesResult, pendingResult, todayResult] =
        await Promise.allSettled([
          salonApi.getAdminServices(),
          salonApi.getPendingBookings(),
          salonApi.getBookingsByDate(today),
        ]);

      if (!active) return;

      const nextStats = { ...initialStats };

      if (servicesResult.status === "fulfilled") {
        nextStats.activeServices = servicesResult.value.data.filter(
          (service) => service.active
        ).length;
      } else {
        console.error(
          "Failed to load active services:",
          servicesResult.reason
        );
      }

      if (pendingResult.status === "fulfilled") {
        nextStats.pendingBookings = pendingResult.value.data.length;
      } else {
        console.error(
          "Failed to load pending bookings:",
          pendingResult.reason
        );
      }

      if (todayResult.status === "fulfilled") {
        const todaysBookings = todayResult.value.data;

        nextStats.todaysBookings = todaysBookings.length;

        nextStats.confirmedBookings = todaysBookings.filter(
          (booking) => booking.status === "CONFIRMED"
        ).length;
      } else {
        console.error(
          "Failed to load today's bookings:",
          todayResult.reason
        );
      }

      setStats(nextStats);
    }

    loadDashboardStats();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="admin-dashboard">
      <OverviewStats stats={stats} />

      <div className="admin-dashboard__grid">
        <RecentBookings
          bookings={bookings}
          loading={bookingsLoading}
          error={bookingsError}
          onRetry={handleRetryBookings}
        />

        <div className="admin-dashboard__side">

          {salonInfo && (
            <BookingPreference
              onlineBookingEnabled={salonInfo.onlineBookingEnabled}
              onToggle={handleOnlineBookingToggle}
              saving={onlineBookingSaving}
            />
          )}

          <QuickActions />

          {salonInfo && <SalonInfo info={salonInfo} />}
        </div>
      </div>
    </div>
  );
}
