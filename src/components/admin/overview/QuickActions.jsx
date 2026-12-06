import { Link } from "react-router-dom";
import { MessageSquare, Scissors, Users, Zap } from "lucide-react";

import Panel from "./Panel";
import "./QuickActions.css";

// Match these paths to your route config.
const actions = [
  { label: "Manage Services", to: "/admin/services", icon: Scissors },
  { label: "Customer Records", to: "/admin/customers", icon: Users },
  { label: "Enquiry Log", to: "/admin/enquiries", icon: MessageSquare },
];

export default function QuickActions() {
  return (
    <Panel className="quick-actions" icon={Zap} title="Quick actions">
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
