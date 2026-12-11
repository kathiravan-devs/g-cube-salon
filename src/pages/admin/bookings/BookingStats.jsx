
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  BadgeCheck,
} from "lucide-react";

import "./BookingStats.css";

const statConfig = [
  {
    key: "total",
    label: "Total Bookings",
    icon: CalendarDays,
  },
  {
    key: "pending",
    label: "Pending",
    icon: Clock3,
  },
  {
    key: "confirmed",
    label: "Confirmed",
    icon: CheckCircle2,
  },
  {
    key: "completed",
    label: "Completed",
    icon: BadgeCheck,
  },
];

export function BookingStats({ stats }) {
  return (
    <div className="booking-stats">
      {statConfig.map(({ key, label, icon: Icon }) => (
        <article className="booking-stat-card" key={key}>
          <div className="booking-stat-card__top">
            <span>{label}</span>
            <Icon size={19} />
          </div>

          <strong>{stats?.[key] ?? 0}</strong>
        </article>
      ))}
    </div>
  );
}
