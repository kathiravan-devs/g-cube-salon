
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import { formatTime } from '../data/utils/formatTime';
import './visit-salon.css';

function VisitSalon( {salonData}) {

  const openingTime = formatTime(salonData?.openingTime);
  const closingTime = formatTime(salonData?.closingTime);

  return (
    <section className="visit-section" aria-labelledby="visit-title">
      <div className="visit-container">

        {/* Salon Information */}
        <div className="visit-info">
          <div className="visit-heading">
            <span id="visit-title">VISIT OUR SALON</span>
            <div />
          </div>

          <div className="visit-detail">
            <MapPin className="visit-icon" aria-hidden="true" />

            <div>
              <h3>Our Location</h3>
              <p>{salonData?.address}</p>
              {salonData?.landmark && (
                <p className="visit-note">Near {salonData?.landmark}</p>
              )}
            </div>
          </div>

          <div className="visit-detail">
            <Clock className="visit-icon" aria-hidden="true" />

            <div>
              <h3>Opening Hours</h3>
              <p>{openingTime + ' - ' +closingTime}</p>
              <p className="visit-note">({salonData?.hoursNote})</p>
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div className="visit-map">
          <iframe
            title={`${salonData?.name} location on Google Maps`}
            src={salonData?.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          <a
            href={salonData?.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="map-open-link"
          >
            Open in Google Maps
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        {/* Contact CTA */}
        <div className="visit-actions">
          <a href={salonData?.phoneHref} className="call-button">
            <Phone size={20} aria-hidden="true" />
            <span>Call Now</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default VisitSalon;
