
import {
  CalendarDays,
  Clock,
  RefreshCw,
} from "lucide-react";

import Panel from "./Panel";
import "./RecentBookings.css";

const STATUS_BADGES = {
  PENDING: {
    label: "Pending",
    variant: "pending",
  },
  CONFIRMED: {
    label: "Confirmed",
    variant: "confirmed",
  },
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

function formatDate(isoDate) {
  if (!isoDate) return "—";

  const date = new Date(`${isoDate}T00:00:00Z`);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return dateFormatter.format(date);
}

function formatTime(time) {
  if (!time || !/^([01]\d|2[0-3]):[0-5]\d/.test(time)) {
    return "—";
  }

  const [hours, minutes] = time.split(":").map(Number);

  const date = new Date(2000, 0, 1, hours, minutes);

  return timeFormatter.format(date);
}

function getInitial(name) {
  return name?.trim().charAt(0).toUpperCase() || "?";
}

export default function RecentBookings({
  bookings = [],
  loading = false,
  error = false,
  onRetry,
}) {
  let content;

  if (loading) {
    content = (
      <div className="recent-bookings__state" role="status">
        <span className="recent-bookings__spinner" />
        <p>Loading appointments...</p>
      </div>
    );
  } else if (error) {
    content = (
      <div className="recent-bookings__state" role="alert">
        <p>Unable to load appointments.</p>

        <button
          type="button"
          className="recent-bookings__retry"
          onClick={onRetry}
        >
          <RefreshCw aria-hidden="true" />
          Try again
        </button>
      </div>
    );
  } else if (bookings.length === 0) {
    content = (
      <p className="recent-bookings__empty">
        No upcoming appointments.
      </p>
    );
  } else {
    content = (
      <div className="recent-bookings__scroll">
        <table className="recent-bookings__table">
          <thead>
            <tr>
              <th scope="col">Customer</th>
              <th scope="col">Service</th>
              <th scope="col">Status</th>
              <th scope="col">Appointment</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => {
              const badge = STATUS_BADGES[booking.status] ?? {
                label: booking.status || "Unknown",
                variant: "neutral",
              };

              return (
                <tr key={booking.id}>
                  <td className="recent-bookings__customer">
                    <div className="recent-bookings__person">
                      <span
                        className="recent-bookings__avatar"
                        aria-hidden="true"
                      >
                        {getInitial(booking.customerName)}
                      </span>

                      <span className="recent-bookings__name">
                        {booking.customerName || "Unknown customer"}
                      </span>
                    </div>
                  </td>

                  <td className="recent-bookings__service">
                    {booking.serviceName || "—"}
                  </td>

                  <td className="recent-bookings__status">
                    <span
                      className={`booking-status booking-status--${badge.variant}`}
                    >
                      {badge.label}
                    </span>
                  </td>

                  <td className="recent-bookings__date">
                    <span>
                      {formatDate(booking.appointmentDate)}
                    </span>

                    <span className="recent-bookings__time">
                      <Clock aria-hidden="true" />
                      {formatTime(booking.preferredTime)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <Panel
      className="recent-bookings"
      icon={CalendarDays}
      title="Upcoming Appointments"
      subtitle="Pending and confirmed customer bookings"
    >
      {content}
    </Panel>
  );
}
