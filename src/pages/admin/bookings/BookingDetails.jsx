
import { useState } from "react";
import {
  X,
  CalendarDays,
  Clock3,
  UserRound,
  Scissors,
  CheckCircle2,
  XCircle,
  BadgeCheck,
} from "lucide-react";

import { bookingApi } from "../../../services/bookingApi";

import "./BookingDetails.css";

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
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

function DetailItem({ label, value }) {
  return (
    <div className="booking-detail-item">
      <span>{label}</span>
      <strong>{value || "—"}</strong>
    </div>
  );
}

export function BookingDetails({ booking, onClose, onUpdated }) {
  const [confirmedStartTime, setConfirmedStartTime] = useState("");
  const [confirmedEndTime, setConfirmedEndTime] = useState("");
  const [adminNote, setAdminNote] = useState("");

  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState("");

  if (!booking) return null;

  async function handleAction(action) {
    try {
      setActionLoading(true);
      setActionError("");

      if (action === "confirm") {
        if (!confirmedStartTime) {
          setActionError("Please select a confirmed start time.");
          return;
        }

        await bookingApi.confirmBooking(booking.id, {
          confirmedStartTime,
          confirmedEndTime: confirmedEndTime || null,
          adminNote: adminNote.trim() || null,
        });
      }

      if (action === "reject") {
        await bookingApi.rejectBooking(booking.id, {
          adminNote: adminNote.trim() || null,
        });
      }

      if (action === "complete") {
        await bookingApi.completeBooking(booking.id);
      }

      await onUpdated?.();
    } catch (error) {
      setActionError(
        error.response?.data?.message ||
          "Unable to update booking. Please try again."
      );
    } finally {
      setActionLoading(false);
    }
  }

  return (
    <div className="booking-details-overlay" onClick={onClose}>
      <section
        className="booking-details"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-details-title"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="booking-details__header">
          <div>
            <span>Booking #{booking.id}</span>
            <h2 id="booking-details-title">Booking Details</h2>
          </div>

          <button
            type="button"
            className="booking-details__close"
            onClick={onClose}
            aria-label="Close booking details"
            disabled={actionLoading}
          >
            <X size={20} />
          </button>
        </header>

        <div className="booking-details__content">
          <section className="booking-details__section">
            <h3>
              <UserRound size={17} />
              Customer information
            </h3>

            <DetailItem label="Customer name" value={booking.customerName} />
            <DetailItem label="Phone number" value={booking.customerPhone} />
          </section>

          <section className="booking-details__section">
            <h3>
              <Scissors size={17} />
              Service information
            </h3>

            <DetailItem label="Service" value={booking.serviceName} />
            <DetailItem
              label="Price"
              value={formatPrice(
                booking.priceAtBooking,
                booking.priceTypeAtBooking
              )}
            />
          </section>

          <section className="booking-details__section">
            <h3>
              <CalendarDays size={17} />
              Appointment information
            </h3>

            <DetailItem
              label="Appointment date"
              value={formatDate(booking.appointmentDate)}
            />
            <DetailItem
              label="Preferred time"
              value={formatTime(booking.preferredTime)}
            />
            <DetailItem
              label="Confirmed start"
              value={formatTime(booking.confirmedStartTime)}
            />
            <DetailItem
              label="Confirmed end"
              value={formatTime(booking.confirmedEndTime)}
            />
          </section>

          <section className="booking-details__section">
            <h3>
              <Clock3 size={17} />
              Booking information
            </h3>

            <DetailItem label="Status" value={booking.status} />
            <DetailItem label="Customer note" value={booking.customerNote} />
            <DetailItem label="Admin note" value={booking.adminNote} />
            <DetailItem
              label="Created"
              value={
                booking.createdAt
                  ? new Date(booking.createdAt).toLocaleString("en-IN")
                  : "—"
              }
            />
            <DetailItem
              label="Last updated"
              value={
                booking.updatedAt
                  ? new Date(booking.updatedAt).toLocaleString("en-IN")
                  : "—"
              }
            />
          </section>

          {booking.status === "PENDING" && (
            <section className="booking-details__section">
              <h3>Booking actions</h3>

              <div className="booking-details__field">
                <label htmlFor="confirmedStartTime">
                  Confirmed start time *
                </label>
                <input
                  id="confirmedStartTime"
                  type="time"
                  value={confirmedStartTime}
                  onChange={(event) =>
                    setConfirmedStartTime(event.target.value)
                  }
                  disabled={actionLoading}
                  required
                />
              </div>

              <div className="booking-details__field">
                <label htmlFor="confirmedEndTime">
                  Confirmed end time
                </label>
                <input
                  id="confirmedEndTime"
                  type="time"
                  value={confirmedEndTime}
                  onChange={(event) =>
                    setConfirmedEndTime(event.target.value)
                  }
                  disabled={actionLoading}
                />
                <small>
                  Required when the selected service has no duration.
                </small>
              </div>

              <div className="booking-details__field">
                <label htmlFor="adminNote">Admin note</label>
                <textarea
                  id="adminNote"
                  value={adminNote}
                  onChange={(event) => setAdminNote(event.target.value)}
                  maxLength={1000}
                  rows={3}
                  placeholder="Add an optional note..."
                  disabled={actionLoading}
                />
              </div>

              <div className="booking-details__actions">
                <button
                  type="button"
                  className="booking-details__action booking-details__action--confirm"
                  onClick={() => handleAction("confirm")}
                  disabled={actionLoading}
                >
                  <CheckCircle2 size={16} />
                  {actionLoading ? "Processing..." : "Confirm"}
                </button>

                <button
                  type="button"
                  className="booking-details__action booking-details__action--reject"
                  onClick={() => handleAction("reject")}
                  disabled={actionLoading}
                >
                  <XCircle size={16} />
                  Reject
                </button>
              </div>
            </section>
          )}

          {booking.status === "CONFIRMED" && (
            <section className="booking-details__section">
              <h3>Booking actions</h3>

              <p className="booking-details__help">
                Mark this appointment as completed after the service has
                finished.
              </p>

              <button
                type="button"
                className="booking-details__action booking-details__action--complete"
                onClick={() => handleAction("complete")}
                disabled={actionLoading}
              >
                <BadgeCheck size={16} />
                {actionLoading ? "Processing..." : "Mark as Completed"}
              </button>
            </section>
          )}

          {actionError && (
            <p className="booking-details__action-error" role="alert">
              {actionError}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
