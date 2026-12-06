
import {
  Users,
  Scissors,
  MessageSquare,
  CalendarClock,
} from "lucide-react";

import StatCard from "./StatCard";
import "./OverviewStats.css";

const statConfig = [
  {
    key: "totalCustomers",
    label: "Total Customers",
    description: "Registered customers",
    value:"127",
    icon: Users,
  },
  {
    key: "activeServices",
    label: "Active Services",
    description: "Currently available",
    value: "59",
    icon: Scissors,
  },
  {
    key: "newEnquiries",
    label: "New Enquiries",
    description: "Awaiting response",
    icon: MessageSquare,
  },
  {
    key: "followUpsDue",
    label: "Follow-ups Due",
    description: "Need attention",
    icon: CalendarClock,
  },
];

// export default function OverviewStats({ stats = {} }) {
export default function OverviewStats() {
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
            value={item.value}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
