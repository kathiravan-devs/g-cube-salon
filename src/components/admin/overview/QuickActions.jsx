
import { Link } from "react-router-dom";

import {
  CalendarCheck,
  Scissors,
  Images,
  Users,
  Store,
  Clock,
  Zap,
} from "lucide-react";

import Panel from "./Panel";
import "./QuickActions.css";

const actions = [
  {
    label: "Manage Bookings",
    to: "/admin/bookings",
    icon: CalendarCheck,
  },
  {
    label: "Manage Services",
    to: "/admin/services",
    icon: Scissors,
  },
  {
    label: "Manage Gallery",
    to: "/admin/gallery",
    icon: Images,
  },
  {
    label: "Customer Records",
    to: "/admin/customers",
    icon: Users,
  },
  {
    label: "Salon Details",
    to: "/admin/salon",
    icon: Store,
  },
  {
    label: "Business Hours",
    to: "/admin/business-hours",
    icon: Clock,
  },
];

export default function QuickActions() {
  return (
    <Panel
      className="quick-actions"
      icon={Zap}
      title="Quick actions"
    >
      <ul className="quick-actions__list">
        {actions.map(({ label, to, icon: Icon }) => (
          <li key={to}>
            <Link to={to} className="quick-actions__link">
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
