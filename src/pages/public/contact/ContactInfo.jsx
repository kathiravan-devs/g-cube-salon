import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";

import { formatTime } from "../../../data/utils/formatTime";

import "./contact-info.css";

// The shop-front photo is optional: the tile appears only while this file exists.
// Swap in a real photo with the same name (.png, .jpg or .webp) and nothing else changes.
const shopPhotos = import.meta.glob("../../assets/g-cube-store.{png,jpg,jpeg,webp}", {
    eager: true,
    query: "?url",
    import: "default",
});
const shopPhoto = Object.values(shopPhotos)[0];



export function ContactInfo({salonData}) {

    const openingTime = formatTime(salonData?.openingTime);
    const closingTime = formatTime(salonData?.closingTime);


    // Each fact: { id, label, value, note?, href?, Icon } (Icon is a component)
const facts = [
    { id: "phone", label: "Phone", value: salonData?.phone, note: "Tap to call", href: salonData?.phoneHref, Icon: Phone },
    {
        id: "address",
        label: "Address",
        value: salonData?.address,
        note: salonData?.landmark ? `Near ${salonData?.landmark}` : undefined,
        href: salonData?.mapsUrl,
        Icon: MapPin,
    },
    { id: "hours", label: "Hours", value: `${openingTime} - ${closingTime}`, note: salonData?.hoursNote || undefined, Icon: Clock },
    ];

    return (
        <>
            <section className="contact-facts" aria-labelledby="contact-facts-title">
                <h2 id="contact-facts-title" className="section-eyebrow">
                    Contact details
                </h2>

                <ul className="contact-facts-list" role="list">
                    {facts.map(({ id, label, value, note, href, Icon }) => {
                        const content = (
                            <>
                                <span className={`contact-fact-icon contact-fact-icon--${id}`} aria-hidden="true">
                                    <Icon />
                                </span>
                                <span className="contact-fact-text">
                                    <span className="contact-fact-label">{label}</span>
                                    <span className="contact-fact-value">{value}</span>
                                    {note && <span className="contact-fact-note">{note}</span>}
                                </span>
                            </>
                        );

                        return (
                            <li key={id} className="contact-facts-item">
                                {href ? (
                                    <a
                                        className="contact-fact"
                                        href={href}
                                        {...(href.startsWith("http")
                                            ? { target: "_blank", rel: "noopener noreferrer" }
                                            : {})}
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <div className="contact-fact">{content}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </section>

            <section className="contact-place" aria-labelledby="contact-place-title">
                <h2 id="contact-place-title" className="contact-sr-only">
                    Location
                </h2>

                <div className={`contact-place-grid${shopPhoto ? " contact-place-grid--photo" : ""}`}>
                    <div className="contact-place-map">
                        <div className="contact-place-frame">
                            {salonData?.mapEmbedUrl ? (
                                <iframe
                                    src={salonData?.mapEmbedUrl}
                                    title={`Map showing ${salonData?.name}`}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            ) : (
                                <div className="contact-place-empty">
                                    <MapPin aria-hidden="true" />
                                    <p>{salonData?.address}</p>
                                </div>
                            )}
                        </div>

                        {/* Under the map, not on top of it: the embed draws its own controls
                            and Google logo in the corners */}
                        <div className="contact-place-bar">
                            <p className="contact-place-caption">
                                {salonData?.name}, {salonData?.locality}
                            </p>
                            <a
                                className="btn btn-primary-outline"
                                href={salonData?.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Open in Maps
                                <ExternalLink aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    {shopPhoto && (
                        <figure className="contact-place-photo">
                            <img
                                src={shopPhoto}
                                alt={`Front of ${salonData?.name}`}
                                loading="lazy"
                                decoding="async"
                            />
                        </figure>
                    )}
                </div>
            </section>
        </>
    );
}