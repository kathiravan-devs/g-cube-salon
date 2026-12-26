import { Phone, MapPin, Clock } from "lucide-react";

import { formatTime } from "../../../data/utils/formatTime";

import "./info-strip.css";

export function InfoStrip({ salonData }) {
    const openingTime = formatTime(salonData?.openingTime);
    const closingTime = formatTime(salonData?.closingTime);

    return (
        <section className="info-strip" aria-label="Salon information">
            <div className="info-strip-inner">

                {/* Phone */}
                <a
                    href={salonData?.phoneHref}
                    className="info-item"
                    aria-label={`Call G Cube Salon at ${salonData?.phone}`}
                >
                    <Phone aria-hidden="true" />

                    <div className="info-text">
                        <p className="info-title">
                            {salonData?.phone}
                        </p>

                        <p className="info-subtitle">
                            Tap to call
                        </p>
                    </div>
                </a>

                {/* Address */}
                <a
                    className="info-item"
                    href={salonData?.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <MapPin aria-hidden="true" />

                    <div className="info-text">
                        <p className="info-title">
                            {salonData?.address}
                        </p>

                        <p className="info-subtitle">
                            Tap to open
                        </p>
                    </div>
                </a>

                {/* Opening Hours */}
                <div className="info-item">
                    <Clock aria-hidden="true" />

                    <div className="info-text">
                        <p className="info-title">
                            Opening Hours
                        </p>

                        <p className="info-subtitle">
                            {openingTime} – {closingTime}
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}

