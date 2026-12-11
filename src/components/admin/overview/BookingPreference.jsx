
import { Phone, Globe, LoaderCircle } from "lucide-react";

import Panel from "./Panel";
import "./BookingPreference.css";

export default function BookingPreference({
  onlineBookingEnabled = false,
  onToggle,
  saving = false,
}) {
  return (
    <Panel
      className="booking-preference"
      icon={Phone}
      title="Booking preference"
    >
      {/* Phone calls are always mandatory */}
      <div className="booking-preference__mandatory">
        <Phone aria-hidden="true" />
        <div>
          <strong>Phone calls mandatory</strong>
          <p>Customers can always contact the salon by phone.</p>
        </div>
        <span className="booking-preference__badge">Always ON</span>
      </div>

      {/* Online booking control */}
      <div className="booking-preference__online">
        <div className="booking-preference__online-info">
          <Globe aria-hidden="true" />

          <div>
            <strong>Online booking</strong>
            <p>
              {onlineBookingEnabled
                ? "Customers can submit booking requests online."
                : "Customers must contact the salon by phone."}
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={onlineBookingEnabled}
          aria-label="Enable online booking"
          className={`booking-preference__switch ${
            onlineBookingEnabled ? "is-enabled" : ""
          }`}
          disabled={saving}
          onClick={() => onToggle?.(!onlineBookingEnabled)}
        >
          <span className="booking-preference__switch-thumb" />
        </button>
      </div>

      <div className="booking-preference__confirmation">
        {saving ? (
          <>
            <LoaderCircle className="booking-preference__spinner" />
            Updating booking preference...
          </>
        ) : (
          "All booking requests require admin confirmation."
        )}
      </div>
    </Panel>
  );
}
