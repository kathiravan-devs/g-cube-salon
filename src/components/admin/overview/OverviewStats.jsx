
import {
  Scissors,
  MessageSquare,
  CalendarClock,
  CalendarCheck,
} from "lucide-react";

import StatCard from "./StatCard";
import "./OverviewStats.css";

const statConfig = [
  {
    key: "todaysBookings",
    label: "Today's Bookings",
    description: "Appointments scheduled for today",
    icon: CalendarClock,
  },
  {
    key: "activeServices",
    label: "Active Services",
    description: "Currently available services",
    icon: Scissors,
  },
  {
    key: "pendingBookings",
    label: "Pending Bookings",
    description: "Awaiting admin confirmation",
    icon: MessageSquare,
  },
  {
    key: "confirmedBookings",
    label: "Confirmed Bookings",
    description: "Confirmed appointments for today",
    icon: CalendarCheck,
  },
];

export default function OverviewStats({ stats = {} }) {
  return (
    <section className="overview-stats">
      <header className="overview-stats__header">
        <div>
          <h1>Overview</h1>
          <p>A clear view of your salon operations.</p>
        </div>
      </header>

      <div className="overview-stats__grid">
        {statConfig.map((item) => (
          <StatCard
            key={item.key}
            icon={item.icon}
            label={item.label}
            value={stats[item.key]}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
