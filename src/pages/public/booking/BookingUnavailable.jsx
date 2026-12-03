import { CalendarDays, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "../../../components/Header";
import { Footer } from "../../../components/Footer";
import "./booking-unavailable.css";

export function BookingUnavailable({categories, salonData}) {
    return (
        <>
            <Header salonData={salonData} />
            <main className="booking-unavailable">
                <div className="booking-unavailable__content">
                    <span className="booking-unavailable__icon"><CalendarDays aria-hidden="true" /></span>
                    <p className="booking-unavailable__eyebrow">G Cube Salon</p>
                    <h1>Online appointments are currently unavailable</h1>
                    <p>Our salon is currently managed directly by the owner. Please call to discuss your preferred service and arrange your visit personally.</p>
                    <a className="btn btn-primary" href={salonData?.phoneHref}>
                        <Phone aria-hidden="true" /> Call to Book
                    </a>
                    <p className="booking-unavailable__phone">{salonData?.phone}</p>
                    <Link className="booking-unavailable__back" to="/">Back to Home</Link>
                    <Link className="booking-unavailable__back" to="/services">Visit Services</Link>
                </div>
            </main>
            <Footer  categories = {categories}  salonData={salonData}/>
        </>
    );
}
