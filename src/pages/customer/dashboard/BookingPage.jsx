
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    CalendarDays,
    Clock3,
    Scissors,
    CheckCircle2,
    ArrowLeft,
    ArrowRight,
} from "lucide-react";

import { useCustomerAuth } from "../../../context/useCustomerAuth";
import {
    getBusinessHours,
    createCustomerBooking,
} from "../../../services/customerBookingService";

import "./BookingPage.css";

function getLocalDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatPrice(price, priceType) {
    const formatted = Number(price).toLocaleString("en-IN");

    return priceType === "FROM"
        ? `From ₹${formatted}`
        : `₹${formatted}`;
}

function formatTime(time) {
    if (!time) return "";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-IN", {
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function BookingPage({
    services = [],
    loading: salonLoading,
    error: salonError,
}) {
    const navigate = useNavigate();

    const { customer, loading: authLoading } = useCustomerAuth();

    const [businessHours, setBusinessHours] = useState([]);
    const [hoursLoading, setHoursLoading] = useState(true);

    const [serviceId, setServiceId] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");
    const [preferredTime, setPreferredTime] = useState("");
    const [customerNote, setCustomerNote] = useState("");

    const [step, setStep] = useState(1);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [booking, setBooking] = useState(null);

    // Load salon business hours.
    useEffect(() => {
        let active = true;

        async function loadHours() {
            try {
                const data = await getBusinessHours();

                if (active) {
                    setBusinessHours(data);
                }
            } catch {
                if (active) {
                    setError("Unable to load salon business hours.");
                }
            } finally {
                if (active) {
                    setHoursLoading(false);
                }
            }
        }

        loadHours();

        return () => {
            active = false;
        };
    }, []);

    // Active services only.
    const activeServices = useMemo(
        () => services.filter((service) => service.active === true),
        [services]
    );

    const selectedService = activeServices.find(
        (service) => String(service.id) === String(serviceId)
    );

    // Selected appointment date and weekday.
    const selectedDate = appointmentDate
        ? new Date(`${appointmentDate}T00:00:00`)
        : null;

    const selectedDay = selectedDate
        ? selectedDate
            .toLocaleDateString("en-US", { weekday: "long" })
            .toUpperCase()
        : "";

    const selectedBusinessHours = businessHours.find(
        (hours) => hours.dayOfWeek === selectedDay
    );

    const isSelectedDayClosed =
        selectedBusinessHours?.isClosed === true;

    // Validate preferred appointment time.
    const isTimeValid = Boolean(
        selectedBusinessHours &&
        preferredTime &&
        preferredTime >= selectedBusinessHours.openTime &&
        preferredTime < selectedBusinessHours.closeTime
    );


    const canContinue = Boolean(
        selectedService &&
        appointmentDate &&
        selectedBusinessHours &&
        !isSelectedDayClosed &&
        isTimeValid
    );

    function validateAppointmentDateTime() {
        const selectedDateTime = new Date(
            `${appointmentDate}T${preferredTime}:00`
        );

        if (selectedDateTime.getTime() <= new Date().getTime()) {
            setError("Please select a future appointment time.");
            return false;
        }

        return true;
    }

    // Submit booking request.
    async function handleSubmit() {
        if (!canContinue || submitting) return;

        setSubmitting(true);
        setError("");

        try {
            const result = await createCustomerBooking({
                serviceId: Number(serviceId),
                appointmentDate,
                preferredTime: `${preferredTime}:00`,
                customerNote: customerNote.trim() || null,
            });

            setBooking(result);
            setStep(3);
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                err?.response?.data?.detail ||
                "Unable to submit your booking. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    }

    // Loading and error states.
    if (!authLoading && !salonLoading && salonError) {
        return (
            <div className="booking-page-state" role="alert">
                {salonError}
            </div>
        );
    }

    if (authLoading || salonLoading || hoursLoading) {
        return (
            <div className="booking-page-state">
                Loading booking details...
            </div>
        );
    }

    // Customer authentication fallback.
    if (!customer) {
        return (
            <div className="booking-page-state">
                <p>Please sign in with your customer account to book.</p>

                <button
                    type="button"
                    className="booking-primary-button"
                    onClick={() => navigate("/login?role=customer")}
                >
                    Customer Login
                </button>
            </div>
        );
    }

    // Booking success.
    if (booking) {
        return (
            <main className="booking-page">
                <section className="booking-success">
                    <CheckCircle2 size={54} />

                    <p className="booking-eyebrow">REQUEST SUBMITTED</p>

                    <h1>Thank you for choosing us.</h1>

                    <p>
                        Your appointment request has been submitted.
                        The salon will review and confirm your appointment.
                    </p>

                    <div className="booking-success-details">
                        <p>
                            <strong>Booking ID:</strong> #{booking.id}
                        </p>

                        <p>
                            <strong>Service:</strong> {booking.serviceName}
                        </p>

                        <p>
                            <strong>Date:</strong> {booking.appointmentDate}
                        </p>

                        <p>
                            <strong>Preferred time:</strong>{" "}
                            {formatTime(booking.preferredTime)}
                        </p>

                        <p>
                            <strong>Status:</strong> Pending confirmation
                        </p>
                    </div>

                    <button
                        type="button"
                        className="booking-primary-button"
                        onClick={() => navigate("/customer/dashboard")}
                    >
                        View My Bookings
                        <ArrowRight size={18} />
                    </button>
                </section>
            </main>
        );
    }

    return (
        <main className="booking-page">
            <header className="booking-page-header">
                <p className="booking-eyebrow">G CUBE SALON</p>

                <h1>Book Your Appointment</h1>

                <p>
                    Choose your service and preferred appointment time.
                </p>
            </header>

            <div className="booking-steps">
                <span className={step >= 1 ? "active" : ""}>
                    01 Service & Time
                </span>

                <span className={step >= 2 ? "active" : ""}>
                    02 Review
                </span>
            </div>

            {error && (
                <div className="booking-error" role="alert">
                    {error}
                </div>
            )}

            {step === 1 && (
                <section className="booking-card">
                    <div className="booking-section-heading">
                        <Scissors />

                        <div>
                            <h2>Select Your Service</h2>
                            <p>Choose one service for your appointment.</p>
                        </div>
                    </div>

                    <div className="booking-service-list">
                        {activeServices.map((service) => (
                            <button
                                type="button"
                                key={service.id}
                                className={`booking-service-option ${String(serviceId) === String(service.id)
                                    ? "selected"
                                    : ""
                                    }`}
                                onClick={() => setServiceId(String(service.id))}
                                aria-pressed={
                                    String(serviceId) === String(service.id)
                                }
                            >
                                <span>
                                    <strong>{service.name}</strong>

                                    <small>
                                        {service.audience} ·{" "}
                                        {service.categorySlug.replaceAll("-", " ")}
                                    </small>

                                    {service.note && (
                                        <small>{service.note}</small>
                                    )}
                                </span>

                                <span className="booking-service-price">
                                    {formatPrice(service.price, service.priceType)}
                                </span>
                            </button>
                        ))}
                    </div>

                    {activeServices.length === 0 && (
                        <p>No services are currently available.</p>
                    )}

                    {selectedService && (
                        <div className="booking-selected-info">
                            <strong>{selectedService.name}</strong>

                            <p>
                                {selectedService.durationMinutes
                                    ? `${selectedService.durationMinutes} minutes`
                                    : "Duration will be confirmed by the salon."}
                            </p>
                        </div>
                    )}

                    <div className="booking-section-heading">
                        <CalendarDays />

                        <div>
                            <h2>Choose Date</h2>
                            <p>Select your preferred appointment date.</p>
                        </div>
                    </div>

                    <label className="booking-field">
                        Appointment date

                        <input
                            type="date"
                            value={appointmentDate}
                            min={getLocalDate()}
                            onChange={(event) => {
                                setAppointmentDate(event.target.value);
                                setPreferredTime("");
                            }}
                        />
                    </label>

                    {selectedDate && (
                        <div className="booking-hours-info">
                            {!selectedBusinessHours ? (
                                <p>
                                    Business hours are not configured for this day.
                                </p>
                            ) : isSelectedDayClosed ? (
                                <p>
                                    The salon is closed on this day. Choose another date.
                                </p>
                            ) : (
                                <p>
                                    Salon hours:{" "}
                                    {formatTime(selectedBusinessHours.openTime)}
                                    {" – "}
                                    {formatTime(selectedBusinessHours.closeTime)}
                                </p>
                            )}
                        </div>
                    )}

                    <div className="booking-section-heading">
                        <Clock3 />

                        <div>
                            <h2>Preferred Time</h2>
                            <p>This is a request, not a confirmed time slot.</p>
                        </div>
                    </div>

                    <label className="booking-field">
                        Preferred appointment time

                        <input
                            type="time"
                            value={preferredTime}
                            disabled={
                                !selectedBusinessHours ||
                                isSelectedDayClosed ||
                                !appointmentDate
                            }
                            min={selectedBusinessHours?.openTime || undefined}
                            max={selectedBusinessHours?.closeTime || undefined}
                            onChange={(event) =>
                                setPreferredTime(event.target.value)
                            }
                        />
                    </label>

                    <label className="booking-field">
                        Note (optional)

                        <textarea
                            rows={3}
                            maxLength={1000}
                            value={customerNote}
                            onChange={(event) =>
                                setCustomerNote(event.target.value)
                            }
                            placeholder="Any details you'd like the salon to know?"
                        />

                        <small>{customerNote.length}/1000</small>
                    </label>

                    <button
                        type="button"
                        className="booking-primary-button"
                        disabled={!canContinue}
                        onClick={() => {
                            setError("");

                            if (!validateAppointmentDateTime()) {
                                return;
                            }

                            setStep(2);
                        }}
                    >
                        Review Booking
                        <ArrowRight size={18} />
                    </button>
                </section>
            )}

            {step === 2 && (
                <section className="booking-card">
                    <h2>Review Your Appointment</h2>

                    <div className="booking-review-row">
                        <span>Service</span>
                        <strong>{selectedService?.name}</strong>
                    </div>

                    <div className="booking-review-row">
                        <span>Price</span>
                        <strong>
                            {formatPrice(
                                selectedService?.price,
                                selectedService?.priceType
                            )}
                        </strong>
                    </div>

                    <div className="booking-review-row">
                        <span>Duration</span>
                        <strong>
                            {selectedService?.durationMinutes
                                ? `${selectedService.durationMinutes} minutes`
                                : "To be confirmed by salon"}
                        </strong>
                    </div>

                    <div className="booking-review-row">
                        <span>Date</span>
                        <strong>{appointmentDate}</strong>
                    </div>

                    <div className="booking-review-row">
                        <span>Preferred time</span>
                        <strong>{formatTime(preferredTime)}</strong>
                    </div>

                    <div className="booking-review-row">
                        <span>Customer</span>
                        <strong>{customer.name}</strong>
                    </div>

                    {customerNote && (
                        <div className="booking-review-row">
                            <span>Your note</span>
                            <strong>{customerNote}</strong>
                        </div>
                    )}

                    <p className="booking-pending-notice">
                        Your request will remain pending until the salon confirms
                        the appointment. The final appointment time may be
                        adjusted by the salon.
                    </p>

                    <div className="booking-review-actions">
                        <button
                            type="button"
                            className="booking-secondary-button"
                            onClick={() => setStep(1)}
                            disabled={submitting}
                        >
                            <ArrowLeft size={18} />
                            Edit
                        </button>

                        <button
                            type="button"
                            className="booking-primary-button"
                            onClick={handleSubmit}
                            disabled={submitting}
                        >
                            {submitting
                                ? "Submitting..."
                                : "Confirm Appointment"}

                            {!submitting && <CheckCircle2 size={18} />}
                        </button>
                    </div>
                </section>
            )}
        </main>
    );
}
