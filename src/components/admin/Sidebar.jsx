
import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

import {
  LayoutDashboard,
  CalendarCheck,
  Scissors,
  Users,
  Images,
  Clock,
  Store,
  LogOut,
  Menu,
  X,
  ArrowLeft
  // ChevronDown,
} from "lucide-react";

import "./Sidebar.css";

const LOGO_SRC = "/logo/logo.png";

const navigationGroups = [
  {
    label: "MAIN MENU",
    items: [
      {
        title: "Overview",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        title: "Bookings",
        path: "/admin/bookings",
        icon: CalendarCheck,
      },
      {
        title: "Services",
        path: "/admin/services",
        icon: Scissors,
      },
      {
        title: "Customers",
        path: "/admin/customers",
        icon: Users,
      },
      {
        title: "Gallery",
        path: "/admin/gallery",
        icon: Images,
      },
    ],
  },
  {
    label: "MANAGEMENT",
    items: [
      {
        title: "Business Hours",
        path: "/admin/business-hours",
        icon: Clock,
      },
      {
        title: "Salon Details",
        path: "/admin/salon",
        icon: Store,
      },
    ],
  },
];

function Sidebar({
  adminName = "Admin Owner",
  adminEmail = "admin@gcubesalon.com",
  onLogout,
}) {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when the mobile sidebar is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (isOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        className="sidebar-menu-toggle"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="admin-sidebar"
      >
        <Menu size={23} />
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={closeSidebar}
          aria-label="Close navigation menu"
        />
      )}

      {/* Sidebar */}
      <aside
        id="admin-sidebar"
        className={`admin-sidebar ${isOpen ? "sidebar-open" : ""}`}
      >
        {/* Brand */}
        <div className="sidebar-brand">
          <button
            type="button"
            className="sidebar-close"
            onClick={closeSidebar}
            aria-label="Close navigation menu"
          >
            <X size={22} />
          </button>

          <img
            src={LOGO_SRC}
            alt="G Cube Salon"
            className="sidebar-logo"
          />

          <h1 className="brand-name__sidebar">G CUBE</h1>
          <p className="brand-subtitle">SALON</p>
          <span className="brand-caption">MANAGEMENT</span>
        </div>

        {/* Navigation */}
        <nav
          className="sidebar-navigation"
          aria-label="Admin navigation"
        >
          {navigationGroups.map((group) => (
            <div className="sidebar-group" key={group.label}>
              <p className="sidebar-group-label">
                {group.label}
              </p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/admin/dashboard"}
                    onClick={closeSidebar}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? "active" : ""}`
                    }
                  >
                    <Icon size={21} strokeWidth={1.9} />
                    <span>{item.title}</span>
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="sidebar-bottom">
          {/* Admin profile */}
          <Link
            className="sidebar-profile"
            to="/admin/profile"
            onClick={closeSidebar}
          >
            <div className="profile-avatar">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <span className="profile-name">
                {adminName}
              </span>

              <span className="profile-email">
                {adminEmail}
              </span>
            </div>

            {/* <ChevronDown
              size={17}
              className="profile-chevron"
            /> */}
          </Link>

          <Link
            to="/"
            className="sidebar-home">
            <ArrowLeft />
            Home
          </Link>

          {/* Logout */}
          <button
            type="button"
            className="sidebar-logout"
            onClick={onLogout}
            disabled={!onLogout}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
