
import { Gem, Scissors, ShieldCheck, ArrowRight } from 'lucide-react';
import './why-choose-us.css';

const FEATURES = [
  {
    id: 'brands',
    Icon: Gem,
    title: 'Premium',
    subtitle: 'Brands',
    note: '(L’Oréal, Schwarzkopf)',
  },
  {
    id: 'experience',
    Icon: Scissors,
    title: '15+ Years',
    subtitle: 'of Experience',
  },
  {
    id: 'hygiene',
    Icon: ShieldCheck,
    title: 'Clean & Safe',
    note: '(Sanitized Tools, Fresh Towels)',
  },
];

export default function WhyChooseUs({ ctaHref = '#services' }) {
  return (
    <section
      className="why-choose"
      id="why-choose-us"
      aria-labelledby="why-choose-title"
    >
      <div className="why-choose__inner">

        {/* Left: Content */}
        <div className="why-choose__content">
          <p className="why-choose__eyebrow">Why Choose Us</p>

          <h2 className="why-choose__title" id="why-choose-title">
            What Makes
            <br />
            G Cube Salon Special?
          </h2>

          <p className="why-choose__text">
            We focus on quality, comfort and personalized care, because you
            deserve nothing less.
          </p>

          <a className="why-choose__cta" href={ctaHref}>
            Explore Our Services
            <ArrowRight size={19} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        {/* Right: Features */}
        <ul className="why-choose__features">
          {FEATURES.map(({ id, Icon, title, subtitle, note }) => (
            <li className="why-choose__feature" key={id}>
              <span className="why-choose__icon">
                <Icon size={38} strokeWidth={1.4} aria-hidden="true" />
              </span>

              <div className="why-choose__feature-body">
                <h3 className="why-choose__feature-title">{title}</h3>

                {subtitle && (
                  <p className="why-choose__feature-sub">{subtitle}</p>
                )}

                {note && (
                  <p className="why-choose__feature-note">{note}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
