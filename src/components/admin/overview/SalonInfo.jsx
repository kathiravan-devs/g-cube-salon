
import { Link } from "react-router-dom";

import {
  Clock,
  MapPin,
  Store,
  Phone,
  ExternalLink,
  Pencil,
} from "lucide-react";

import Panel from "./Panel";
import "./SalonInfo.css";

export default function SalonInfo({ info }) {
  const {
    name,
    address,
    openingHours,
    phone,
    phoneHref,
    mapsUrl,
    imageSrc,
  } = info;

  return (
    <Panel
      className="salon-info"
      icon={Store}
      title="Salon information"
    >
      <div className="salon-info__body">
        <div className="salon-info__details">
          <div className="salon-info__row">
            <Clock className="salon-info__icon" aria-hidden="true" />
            <div>
              <p className="salon-info__label">Opening hours</p>
              <p className="salon-info__value">
                {openingHours || "Not available"}
              </p>
            </div>
          </div>

          <div className="salon-info__row">
            <MapPin className="salon-info__icon" aria-hidden="true" />
            <address className="salon-info__address">
              <strong>{name || "G Cube Salon"}</strong>
              <span>{address || "Address not available"}</span>

              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="salon-info__link"
                >
                  View location <ExternalLink aria-hidden="true" />
                </a>
              )}
            </address>
          </div>

          <div className="salon-info__row">
            <Phone className="salon-info__icon" aria-hidden="true" />
            <div>
              <p className="salon-info__label">Contact number</p>
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="salon-info__value salon-info__phone"
                >
                  {phone || "Not available"}
                </a>
              ) : (
                <p className="salon-info__value">
                  {phone || "Not available"}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="salon-info__photo">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={`Inside ${name || "the salon"}`}
              loading="lazy"
            />
          ) : (
            <div
              className="salon-info__placeholder"
              aria-hidden="true"
            >
              <Store />
            </div>
          )}
        </div>
      </div>

      <Link
        to="/admin/salon"
        className="salon-info__edit"
      >
        <Pencil aria-hidden="true" />
        Edit salon details
      </Link>
    </Panel>
  );
}
