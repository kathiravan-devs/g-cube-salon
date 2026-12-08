
import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import {
  LayoutDashboard,
  Users,
  MessageSquare,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';

import { FaScissors } from 'react-icons/fa6';

import './Sidebar.css';

const LOGO_SRC = '/logo/logo.png';

const navigationItems = [
  {
    title: 'Overview',
    path: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Services',
    path: '/admin/services',
    icon: FaScissors,
  },
  {
    title: 'Customers',
    path: '/admin/customers',
    icon: Users,
  },
  {
    title: 'Enquiries',
    path: '/admin/enquiries',
    icon: MessageSquare,
  },
  {
    title: 'Staff',
    path: '/admin/staff',
    icon: UserRound,
  },
  {
    title: 'Salon Settings',
    path: '/admin/settings',
    icon: Settings,
  },
];

function Sidebar({
  adminName = 'Admin Owner',
  adminEmail = 'admin@gcubesalon.com',
  onLogout,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const previousPath = useRef(location.pathname);

  // Close mobile sidebar after navigation.
  useEffect(() => {
    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      setIsOpen(false);
    }
  }, [location.pathname]);

  // Prevent background scrolling while mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="sidebar-menu-toggle"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
      >
        <Menu size={24} />
      </button>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${isOpen ? 'sidebar-open' : ''}`}>

        {/* Brand */}
        <div className="sidebar-brand">

          <button
            className="sidebar-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={23} />
          </button>

          <img
            src={LOGO_SRC}
            alt="G Cube Salon Logo"
            className="sidebar-logo"
          />

          <h1 className="brand-name__sidebar">G CUBE</h1>
          <p className="brand-subtitle">SALON</p>
          <span className="brand-caption">MANAGEMENT</span>

        </div>

        {/* Navigation */}
        <nav className="sidebar-navigation">

          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/admin/dashboard'}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={23} strokeWidth={2} />

                <span>{item.title}</span>
              </NavLink>
            );
          })}

        </nav>

        {/* Bottom section */}
        <div className="sidebar-bottom">

          {/* Admin profile */}
          <button className="sidebar-profile">

            <div className="profile-avatar">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <div className="profile-details">
              <span className="profile-name">{adminName}</span>
              <span className="profile-email">{adminEmail}</span>
            </div>

            <ChevronDown size={17} className="profile-chevron" />

          </button>

          {/* Logout */}
          <button
            className="sidebar-logout"
            onClick={onLogout}
          >
            <LogOut size={21} />
            <span>Logout</span>
          </button>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;
