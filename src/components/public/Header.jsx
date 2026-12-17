
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Phone,
  LogIn,
  Menu,
  X,
  UserCog,
  UserRound,
} from "lucide-react";

import { useAdminAuth } from "../../context/useAdminAuth";
import { useCustomerAuth } from "../../context/useCustomerAuth";

import "../header.css";

export function Header({ salonData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        closeMenu();
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const {
    admin,
    loading: adminLoading,
  } = useAdminAuth();

  const {
    customer,
    loading: customerLoading,
  } = useCustomerAuth();

  const authLoading = adminLoading || customerLoading;

  const dashboardLink = admin
    ? "/admin/dashboard"
    : "/customer/dashboard";

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-brand">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <img
            src="/logo/logo.png"
            alt="G Cube Salon logo"
            className="brand-logo"
          />
          <span className="brand-name">{salonData?.name}</span>
        </Link>
      </div>

      <nav
        id="main-nav"
        className={`main-nav ${menuOpen ? "open" : ""}`}
      >
        <NavLink to="/" className="nav-link" onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/services" className="nav-link" onClick={closeMenu}>
          Services
        </NavLink>

        <NavLink to="/gallery" className="nav-link" onClick={closeMenu}>
          Gallery
        </NavLink>

        <NavLink to="/about" className="nav-link" onClick={closeMenu}>
          About
        </NavLink>

        <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
          Contact
        </NavLink>
      </nav>

      <div className="header-actions">
        <a
          href={salonData?.phoneHref}
          className="phone-button"
          aria-label={`Call G Cube Salon at ${salonData?.phone}`}
        >
          <Phone />
          <span>Call to Book</span>
        </a>

        {!authLoading && (
          admin || customer ? (
            <Link
              to={dashboardLink}
              className="admin-login-button"
              onClick={closeMenu}
            >
              <span>{admin ? "Admin Dashboard" : "My Account"}</span>
              {admin ? <UserCog /> : <UserRound />}
            </Link>
          ) : (
            <Link
              to="/login"
              className="admin-login-button"
              onClick={closeMenu}
            >
              <span>Sign In</span>
              <LogIn />
            </Link>
          )
        )}

        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
