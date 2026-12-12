
import { useEffect, useState } from "react";
import { CalendarDays, Clock3, XCircle } from "lucide-react";

import {
    getCustomerBookings,
    cancelCustomerBooking,
} from "../../../services/customerBookingService";

import "./CustomerBookings.css";

const statusLabels = {
    PENDING: "Pending",
    CONFIRMED: "Confirmed",
    REJECTED: "Rejected",
    CANCELLED: "Cancelled",
    COMPLETED: "Completed",
};

function formatDate(date) {
    if (!date) return "Date unavailable";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function CustomerBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [cancellingId, setCancellingId] = useState(null);

    useEffect(() => {
        let active = true;

        async function fetchBookings() {
            try {
                const data = await getCustomerBookings();

                if (active) {
                    setBookings(data);
                }
            } catch {
                if (active) {
                    setError("Unable to load your bookings.");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        fetchBookings();

        return () => {
            active = false;
        };
    }, []);

    async function handleCancel(bookingId) {
        const confirmed = window.confirm(   // One thing to remember: the current cancellation confirmation uses window.confirm(). Later, we can replace it with a polished confirmation modal matching your UI.
            "Are you sure you want to cancel this booking request?"
        );

        if (!confirmed) return;

        setCancellingId(bookingId);
        setActionError("");

        try {
            const updatedBooking = await cancelCustomerBooking(bookingId);

            setBookings((current) =>
                current.map((booking) =>
                    booking.id === bookingId ? updatedBooking : booking
                )
            );
        } catch (err) {
            setActionError(
                err.response?.data?.message ||
                "Unable to cancel this booking. Please try again."
            );
        } finally {
            setCancellingId(null);
        }
    }

    if (loading) return <p>Loading your bookings...</p>;

    return (
        <section className="customer-bookings">
            <div className="customer-bookings-header">
                <div>
                    <CalendarDays size={22} />
                    <h2>My Bookings</h2>
                </div>

                <span>{bookings.length} bookings</span>
            </div>

            {error && <p role="alert">{error}</p>}
            {actionError && <p role="alert">{actionError}</p>}

            {!error && bookings.length === 0 && (
                <p>You haven't made any bookings yet.</p>
            )}

            <div className="customer-bookings-list">
                {bookings.map((booking) => (
                    <article className="customer-booking-card" key={booking.id}>
                        <div className="customer-booking-top">
                            <h3>{booking.serviceName}</h3>

                            <span
                                className={`booking-status booking-status-${booking.status?.toLowerCase()}`}
                            >
                                {statusLabels[booking.status] || booking.status}
                            </span>
                        </div>

                        <div className="customer-booking-details">
                            <p>
                                <CalendarDays size={16} />
                                {formatDate(booking.appointmentDate)}
                            </p>

                            <p>
                                <Clock3 size={16} />

                                {booking.confirmedStartTime
                                    ? `${booking.confirmedStartTime.slice(0, 5)}${booking.confirmedEndTime
                                        ? ` - ${booking.confirmedEndTime.slice(0, 5)}`
                                        : ""
                                    } (Confirmed)`
                                    : `${booking.preferredTime?.slice(0, 5)} (Requested)`}
                            </p>
                        </div>

                        {booking.priceAtBooking != null && (
                            <p>Price: ₹{booking.priceAtBooking}</p>
                        )}

                        {booking.adminNote && (
                            <p className="booking-admin-note">
                                Salon note: {booking.adminNote}
                            </p>
                        )}

                        {booking.status === "PENDING" && (
                            <button
                                type="button"
                                onClick={() => handleCancel(booking.id)}
                                disabled={cancellingId === booking.id}
                            >
                                <XCircle size={16} />
                                {cancellingId === booking.id
                                    ? "Cancelling..."
                                    : "Cancel Request"}
                            </button>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
