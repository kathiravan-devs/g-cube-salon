import { Phone } from "lucide-react";
import "./booking-unavailable.css";

export function BookingUnavailable({ salonData }) {
  return (
    <div className="booking-container">
      <section
        className="booking-section"
        aria-labelledby="booking-heading"
      >
        <div className="booking-content">
          <h2 id="booking-heading" className="booking-heading">
            Ready for a new look?
          </h2>

          <p className="booking-description">
            Online booking is currently unavailable.
            Please call us to discuss your service and find a suitable time.
          </p>
        </div>

        <div className="booking-actions">
          <a
            href={salonData?.phoneHref}
            className="booking-phone btn btn-primary-outline"
            aria-label={`Call G Cube Salon at ${salonData?.phone}`}
          >
            <Phone size={18} aria-hidden="true" />
            <span>Call to Book</span>
          </a>
        </div>
      </section>
    </div>
  );
}