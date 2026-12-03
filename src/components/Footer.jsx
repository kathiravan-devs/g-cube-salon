
import { Link } from "react-router-dom";
import { Phone, MapPin, Clock } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

import{formatTime} from '../data/utils/formatTime'

import logo from "/logo/logo.png";
import "./footer.css";

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "Services", to: "/services" },
    { label: "Gallery", to: "/gallery" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
];



export function Footer({ categories = [], salonData }) {



    

    const openingTime = formatTime(salonData?.openingTime);
    const closingTime = formatTime(salonData?.closingTime);

    return (
        <footer className="site-footer">

            <div className="footer-main">

                {/* Brand */}
                <div className="footer-brand">

                    <Link to="/" className="footer-logo">
                        <img src={logo} alt="G Cube Salon" />
                        <span className="brand-name">
                            G CUBE SALON
                        </span>
                    </Link>

                    <p className="footer-tagline">
                        Hair, skin and grooming for men and women.
                    </p>

                    {/* Social Media */}
                    {salonData?.instagramUrl && (
                        <div className="footer-socials">
                            <a
                                href={salonData.instagramUrl}
                                aria-label="Instagram"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaInstagram aria-hidden="true" />
                            </a>
                        </div>
                    )}

                </div>

                {/* Quick Links */}
                <nav
                    className="footer-column"
                    aria-label="Footer navigation"
                >
                    <h2 className="footer-title">
                        Quick Links
                    </h2>

                    <ul className="footer-links">
                        {quickLinks.map(({ label, to }) => (
                            <li key={to}>
                                <Link to={to}>
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Services */}
                <div className="footer-column">

                    <h2 className="footer-title">
                        Our Services
                    </h2>

                    <ul className="footer-links">
                        {categories.map((category) => (
                            <li key={category.id}>
                                <Link
                                    to={`/services?category=${category.id}`}
                                >
                                    {category.title}
                                </Link>
                            </li>
                        ))}
                    </ul>

                </div>

                {/* Contact */}
                <div className="footer-column footer-contact">

                    <h2 className="footer-title">
                        Get in Touch
                    </h2>

                    {salonData ? (
                        <address className="footer-contact-list">

                            {/* Phone */}
                            {salonData.phoneHref && (
                                <a
                                    className="footer-contact-item"
                                    href={salonData.phoneHref}
                                >
                                    <Phone aria-hidden="true" />
                                    <span>{salonData.phone}</span>
                                </a>
                            )}

                            {/* Location */}
                            {salonData.mapsUrl && (
                                <a
                                    className="footer-contact-item"
                                    href={salonData.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <MapPin aria-hidden="true" />
                                    <span>
                                        {salonData.address || salonData.locality}
                                    </span>
                                </a>
                            )}

                            {/* Opening Hours */}
                            {(openingTime || closingTime) && (
                                <div className="footer-contact-item">
                                    <Clock aria-hidden="true" />

                                    <span>
                                        Hours: {openingTime} - {closingTime}
                                        {salonData.hoursNote && (
                                            <> ({salonData.hoursNote})</>
                                        )}
                                    </span>
                                </div>
                            )}

                        </address>
                    ) : (
                        <p>Salon contact information unavailable.</p>
                    )}

                </div>

            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <p>
                    &copy; {new Date().getFullYear()}{" "}
                    {salonData?.name || "G Cube Salon"}.
                    All rights reserved.
                </p>
            </div>

        </footer>
    );
}
