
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

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function getLocalDate() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function normalizeTime(time) {
  return time ? time.slice(0, 5) : "";
}

function formatTime(time) {
  const normalizedTime = normalizeTime(time);

  if (!normalizedTime) return "";

  const [hours, minutes] = normalizedTime.split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatPrice(price, priceType) {
  const formattedPrice = Number(price).toLocaleString("en-IN");

  return priceType === "FROM"
    ? `From ₹${formattedPrice}`
    : `₹${formattedPrice}`;
}

// --------------------------------------------------
// Booking Page
// --------------------------------------------------

export default function BookingPage({
  services = [],
  loading: salonLoading = false,
  error: salonError = null,
}) {
  const navigate = useNavigate();

  const { customer, loading: authLoading } = useCustomerAuth();

  // Business hours
  const [businessHours, setBusinessHours] = useState([]);
  const [hoursLoading, setHoursLoading] = useState(true);
  const [hoursError, setHoursError] = useState("");

  // Booking selections
  const [audienceFilter, setAudienceFilter] = useState("ALL");
  const [serviceId, setServiceId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [customerNote, setCustomerNote] = useState("");

  // Booking state
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);

  // ------------------------------------------------
  // Load business hours
  // ------------------------------------------------

  useEffect(() => {
    let active = true;

    async function loadBusinessHours() {
      try {
        const data = await getBusinessHours();

        if (active) {
          setBusinessHours(Array.isArray(data) ? data : []);
        }
      } catch {
        if (active) {
          setHoursError("Unable to load salon business hours. Please try again later.");
        }
      } finally {
        if (active) {
          setHoursLoading(false);
        }
      }
    }

    loadBusinessHours();

    return () => {
      active = false;
    };
  }, []);

  // ------------------------------------------------
  // Services and audience filters
  // ------------------------------------------------

  const activeServices = useMemo(
    () => services.filter((service) => service.active === true),
    [services]
  );

  const filteredServices = useMemo(() => {
    if (audienceFilter === "ALL") {
      return activeServices;
    }

    return activeServices.filter(
      (service) =>
        service.audience === audienceFilter ||
        service.audience === "ALL"
    );
  }, [activeServices, audienceFilter]);

  const selectedService = activeServices.find(
    (service) => String(service.id) === String(serviceId)
  );

  function handleAudienceChange(filter) {
    setAudienceFilter(filter);
    setServiceId("");
    setError("");
  }

  function handleServiceSelect(id) {
    setServiceId(String(id));
    setError("");
  }

  // ------------------------------------------------
  // Appointment date and business hours
  // ------------------------------------------------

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

  const openingTime = normalizeTime(
    selectedBusinessHours?.openTime
  );

  const closingTime = normalizeTime(
    selectedBusinessHours?.closeTime
  );

  const isTimeValid = Boolean(
    selectedBusinessHours &&
      !isSelectedDayClosed &&
      preferredTime &&
      openingTime &&
      closingTime &&
      preferredTime >= openingTime &&
      preferredTime < closingTime
  );

  const canContinue = Boolean(
    selectedService &&
      appointmentDate &&
      selectedBusinessHours &&
      !isSelectedDayClosed &&
      isTimeValid
  );

  // ------------------------------------------------
  // Validate appointment date and time
  // ------------------------------------------------

  function validateAppointmentDateTime() {
    if (!appointmentDate || !preferredTime) {
      setError("Please select an appointment date and time.");
      return false;
    }

    const selectedDateTime = new Date(
      `${appointmentDate}T${preferredTime}:00`
    );

    if (
      Number.isNaN(selectedDateTime.getTime()) ||
      selectedDateTime.getTime() <= new Date().getTime()
    ) {
      setError("Please select a future appointment time.");
      return false;
    }

    return true;
  }

  function handleDateChange(value) {
    setAppointmentDate(value);
    setPreferredTime("");
    setError("");
  }

  // ------------------------------------------------
  // Submit booking request
  // ------------------------------------------------

  async function handleSubmit() {
    if (!canContinue || submitting) return;

    setError("");

    if (!validateAppointmentDateTime()) return;

    setSubmitting(true);

    try {
      const result = await createCustomerBooking({
        serviceId: Number(serviceId),
        appointmentDate,
        preferredTime: `${preferredTime}:00`,
        customerNote: customerNote.trim() || null,
      });

      setBooking(result);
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

  // ------------------------------------------------
  // Loading states
  // ------------------------------------------------

  if (authLoading || salonLoading || hoursLoading) {
    return (
      <div className="booking-page-state">
        <span className="booking-loader" aria-hidden="true" />
        <p>Loading booking details...</p>
      </div>
    );
  }

  if (salonError) {
    return (
      <div className="booking-page-state" role="alert">
        <p>{salonError}</p>
      </div>
    );
  }

  if (hoursError) {
    return (
      <div className="booking-page-state" role="alert">
        <p>{hoursError}</p>
      </div>
    );
  }

  // ------------------------------------------------
  // Authentication fallback
  // ------------------------------------------------

  if (!customer) {
    return (
      <div className="booking-page-state">
        <h2>Customer Login Required</h2>

        <p>
          Please sign in with your customer account to book
          an appointment.
        </p>

        <button
          type="button"
          className="booking-primary-button"
          onClick={() => navigate("/login?role=customer")}
        >
          Customer Login
          <ArrowRight size={18} />
        </button>
      </div>
    );
  }

  // ------------------------------------------------
  // Booking success
  // ------------------------------------------------

  if (booking) {
    return (
      <main className="booking-page">
        <section className="booking-success">
          <div className="booking-success-icon">
            <CheckCircle2 size={48} />
          </div>

          <p className="booking-eyebrow">REQUEST SUBMITTED</p>

          <h1>Thank you for choosing us.</h1>

          <p className="booking-success-description">
            Your appointment request has been submitted.
            The salon will review and confirm your appointment.
          </p>

          <div className="booking-success-details">
            <div>
              <span>Booking ID</span>
              <strong>#{booking.id}</strong>
            </div>

            <div>
              <span>Service</span>
              <strong>{booking.serviceName}</strong>
            </div>

            <div>
              <span>Date</span>
              <strong>{booking.appointmentDate}</strong>
            </div>

            <div>
              <span>Preferred time</span>
              <strong>{formatTime(booking.preferredTime)}</strong>
            </div>

            <div>
              <span>Status</span>
              <strong className="booking-status-pending">
                Pending confirmation
              </strong>
            </div>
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

  // ------------------------------------------------
  // Main booking page
  // ------------------------------------------------

  return (
    <main className="booking-page">
      <header className="booking-page-header">
        <p className="booking-eyebrow">G CUBE SALON</p>

        <h1>Book Your Appointment</h1>

        <p>
          Choose your service and preferred appointment time.
        </p>
      </header>

      <div className="booking-steps" aria-label="Booking progress">
        <div className={step >= 1 ? "active" : ""}>
          <span>01</span>
          Service & Time
        </div>

        <div className={step >= 2 ? "active" : ""}>
          <span>02</span>
          Review
        </div>
      </div>

      {error && (
        <div className="booking-error" role="alert">
          {error}
        </div>
      )}

      {/* ------------------------------------------
          STEP 1: SERVICE AND TIME
      ------------------------------------------ */}

      {step === 1 && (
        <section className="booking-card">
          {/* Service selection */}

          <div className="booking-section-heading">
            <Scissors size={22} />

            <div>
              <h2>Select Your Service</h2>
              <p>Choose one service for your appointment.</p>
            </div>
          </div>

          {/* Audience filters */}

          <div
            className="booking-audience-filters"
            aria-label="Filter services by audience"
          >
            {[
              { value: "ALL", label: "All" },
              { value: "MEN", label: "Men" },
              { value: "WOMEN", label: "Women" },
            ].map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={`booking-filter-button ${
                  audienceFilter === filter.value ? "active" : ""
                }`}
                onClick={() => handleAudienceChange(filter.value)}
                aria-pressed={audienceFilter === filter.value}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Scrollable service list */}

          <div className="booking-service-list">
            {filteredServices.map((service) => {
              const isSelected =
                String(serviceId) === String(service.id);

              return (
                <button
                  type="button"
                  key={service.id}
                  className={`booking-service-option ${
                    isSelected ? "selected" : ""
                  }`}
                  onClick={() => handleServiceSelect(service.id)}
                  aria-pressed={isSelected}
                >
                  <span className="booking-service-info">
                    <strong>{service.name}</strong>

                    <small>
                      {service.audience} ·{" "}
                      {(service.categorySlug || "")
                        .replaceAll("-", " ")}
                    </small>

                    {service.note && (
                      <small>{service.note}</small>
                    )}
                  </span>

                  <span className="booking-service-price">
                    {formatPrice(service.price, service.priceType)}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <p className="booking-empty-services">
              No services available in this category.
            </p>
          )}

          {/* Selected service information */}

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

          {/* Date selection */}

          <div className="booking-section-heading">
            <CalendarDays size={22} />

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
              onChange={(event) =>
                handleDateChange(event.target.value)
              }
            />
          </label>

          {/* Business hours information */}

          {selectedDate && (
            <div className="booking-hours-info">
              {!selectedBusinessHours ? (
                <p>
                  Business hours are not configured for this day.
                </p>
              ) : isSelectedDayClosed ? (
                <p>
                  The salon is closed on this day.
                  Please choose another date.
                </p>
              ) : (
                <p>
                  Salon hours: {formatTime(openingTime)}
                  {" – "}
                  {formatTime(closingTime)}
                </p>
              )}
            </div>
          )}

          {/* Preferred time */}

          <div className="booking-section-heading">
            <Clock3 size={22} />

            <div>
              <h2>Preferred Time</h2>
              <p>
                This is a request, not a confirmed time slot.
              </p>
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
              min={openingTime || undefined}
              max={closingTime || undefined}
              onChange={(event) => {
                setPreferredTime(event.target.value);
                setError("");
              }}
            />
          </label>

          {/* Customer note */}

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

            <small className="booking-character-count">
              {customerNote.length}/1000
            </small>
          </label>

          {/* Continue */}

          <button
            type="button"
            className="booking-primary-button booking-continue-button"
            disabled={!canContinue}
            onClick={() => {
              setError("");

              if (!validateAppointmentDateTime()) return;

              setStep(2);
            }}
          >
            Review Booking
            <ArrowRight size={18} />
          </button>
        </section>
      )}

      {/* ------------------------------------------
          STEP 2: REVIEW BOOKING
      ------------------------------------------ */}

      {step === 2 && (
        <section className="booking-card booking-review-card">
          <div className="booking-section-heading">
            <CheckCircle2 size={22} />

            <div>
              <h2>Review Your Appointment</h2>
              <p>Check your details before submitting.</p>
            </div>
          </div>

          <div className="booking-review-details">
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
              <strong>{customer.name || "Customer"}</strong>
            </div>

            {customerNote.trim() && (
              <div className="booking-review-row booking-review-note">
                <span>Your note</span>
                <strong>{customerNote.trim()}</strong>
              </div>
            )}
          </div>

          <div className="booking-pending-notice">
            Your request will remain pending until the salon
            confirms the appointment. The final appointment
            time may be adjusted by the salon.
          </div>

          <div className="booking-review-actions">
            <button
              type="button"
              className="booking-secondary-button"
              onClick={() => {
                setError("");
                setStep(1);
              }}
              disabled={submitting}
            >
              <ArrowLeft size={18} />
              Edit
            </button>

            <button
              type="button"
              className="booking-primary-button"
              onClick={handleSubmit}
              disabled={submitting || !canContinue}
            >
              {submitting ? "Submitting..." : "Confirm Appointment"}

              {!submitting && <CheckCircle2 size={18} />}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
