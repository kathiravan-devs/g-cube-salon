import { Clock, MapPin, Store } from "lucide-react";

import Panel from "./Panel";
import "./SalonInfo.css";

export default function SalonInfo({ info }) {
  const { name, address, openingHours, imageSrc } = info;

  return (
    <Panel className="salon-info" icon={Store} title="Salon information">
      <div className="salon-info__body">
        <div className="salon-info__details">
          <div className="salon-info__row">
            <Clock className="salon-info__icon" aria-hidden="true" />
            <div>
              <p className="salon-info__label">Opening hours</p>
              <p className="salon-info__value">{openingHours}</p>
            </div>
          </div>

          <div className="salon-info__row">
            <MapPin className="salon-info__icon" aria-hidden="true" />
            <address className="salon-info__address">
              <strong>{name}</strong>
              <span>{address}</span>
            </address>
          </div>
        </div>

        <div className="salon-info__photo">
          {imageSrc ? (
            <img src={imageSrc} alt={`Inside ${name}`} loading="lazy" />
          ) : (
            <div className="salon-info__placeholder" aria-hidden="true">
              <Store />
            </div>
          )}
        </div>
      </div>
    </Panel>
  );
}
