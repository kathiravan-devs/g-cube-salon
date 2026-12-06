import { Phone } from "lucide-react";

import Panel from "./Panel";
import "./BookingPreference.css";

// A fixed business rule for G Cube Salon, so no props or API data yet.
export default function BookingPreference() {
  return (
    <Panel className="booking-preference" icon={Phone} title="Booking preference">
      <p className="booking-preference__mode">
        <Phone aria-hidden="true" />
        Phone calls only
      </p>
      <p className="booking-preference__text">
        Customers contact the salon directly. The owner confirms service details
        and availability by phone. No online appointment calendar.
      </p>
    </Panel>
  );
}
