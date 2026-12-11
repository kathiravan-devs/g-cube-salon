
import { Eye } from "lucide-react";

import "./BookingsTable.css";

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(time) {
  if (!time) return "—";

  const [hours, minutes] = time.split(":");

  return new Date(2000, 0, 1, Number(hours), Number(minutes))
    .toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
}

function formatPrice(price, priceType) {
  if (price == null) return "—";

  const formatted = `₹${price.toLocaleString("en-IN")}`;

  return priceType === "FROM" ? `From ${formatted}` : formatted;
}

function formatStatus(status) {
  if (!status) return "Unknown";

  return status.charAt(0) + status.slice(1).toLowerCase();
}

export function BookingsTable({ bookings = [], onView }) {
  return (
    <div className="bookings-table-wrapper">
      <table className="bookings-table">
        <thead>
          <tr>
            <th>Booking</th>
            <th>Customer</th>
            <th>Service</th>
            <th>Appointment</th>
            <th>Confirmed Time</th>
            <th>Price</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.length === 0 ? (
            <tr>
              <td colSpan="8" className="bookings-table__empty">
                No bookings found.
              </td>
            </tr>
          ) : (
            bookings.map((booking) => (
              <tr key={booking.id}>
                <td>#{booking.id}</td>

                <td>
                  <div className="bookings-table__customer">
                    <strong>{booking.customerName}</strong>
                    <span>{booking.customerPhone}</span>
                  </div>
                </td>

                <td>{booking.serviceName}</td>

                <td>
                  <div className="bookings-table__appointment">
                    <strong>{formatDate(booking.appointmentDate)}</strong>
                    <span>{formatTime(booking.preferredTime)}</span>
                  </div>
                </td>

                <td>
                  {booking.confirmedStartTime
                    ? formatTime(booking.confirmedStartTime)
                    : "Not scheduled"}
                </td>

                <td>
                  {formatPrice(
                    booking.priceAtBooking,
                    booking.priceTypeAtBooking
                  )}
                </td>

                <td>
                  <span
                    className={`booking-status booking-status--${booking.status?.toLowerCase()}`}
                  >
                    {formatStatus(booking.status)}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    className="bookings-table__view"
                    onClick={() => onView?.(booking)}
                    aria-label={`View booking ${booking.id}`}
                  >
                    <Eye size={17} />
                    View
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
