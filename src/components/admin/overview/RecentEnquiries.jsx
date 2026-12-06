import { Link } from "react-router-dom";
import { ArrowRight, List } from "lucide-react";

import Panel from "./Panel";
import "./RecentEnquiries.css";

// The API sends the status as a Java enum name (NEW, FOLLOW_UP, ...).
// This map turns it into the badge label and a CSS modifier class.
const STATUS_BADGES = {
  NEW: { label: "New", variant: "new" },
  FOLLOW_UP: { label: "Follow up", variant: "follow-up" },
  CONTACTED: { label: "Contacted", variant: "contacted" },
  COMPLETED: { label: "Completed", variant: "completed" },
};

// Dates arrive as "2025-04-27" (no time, no timezone). timeZone: "UTC" stops
// the browser from shifting the day when it formats them.
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatDate(isoDate) {
  const date = new Date(isoDate);
  return Number.isNaN(date.getTime()) ? "—" : dateFormatter.format(date);
}

function getInitial(name) {
  return name?.trim().charAt(0).toUpperCase() || "?";
}

export default function RecentEnquiries({ enquiries = [] }) {
  return (
    <Panel
      className="recent-enquiries"
      icon={List}
      title="Recent enquiries"
      subtitle="Calls and website messages recorded by the owner"
      action={
        <Link to="/admin/enquiries" className="recent-enquiries__view-all">
          View all
          <ArrowRight aria-hidden="true" />
        </Link>
      }
    >
      {enquiries.length === 0 ? (
        <p className="recent-enquiries__empty">
          No enquiries yet. Record a call and it will appear here.
        </p>
      ) : (
        <div className="recent-enquiries__scroll">
          <table className="recent-enquiries__table">
            <thead>
              <tr>
                <th scope="col">Customer</th>
                <th scope="col">Requested service</th>
                <th scope="col">Status</th>
                <th scope="col">Date</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((enquiry) => {
                const badge = STATUS_BADGES[enquiry.status] ?? {
                  label: enquiry.status,
                  variant: "neutral",
                };

                return (
                  <tr key={enquiry.id}>
                    <td className="recent-enquiries__customer">
                      <div className="recent-enquiries__person">
                        <span className="recent-enquiries__avatar" aria-hidden="true">
                          {getInitial(enquiry.customerName)}
                        </span>
                        <span className="recent-enquiries__name">{enquiry.customerName}</span>
                      </div>
                    </td>
                    <td className="recent-enquiries__service">{enquiry.service}</td>
                    <td className="recent-enquiries__status">
                      <span className={`enquiry-status enquiry-status--${badge.variant}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="recent-enquiries__date">
                      <time dateTime={enquiry.date}>{formatDate(enquiry.date)}</time>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
