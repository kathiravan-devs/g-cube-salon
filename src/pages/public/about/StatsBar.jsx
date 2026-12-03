
import { Star } from 'lucide-react';
import './stats-bar.css';

const STATS = [
  { id: 'experience', value: '15+', label: 'Years of\nExperience' },
  { id: 'clients', value: '100+', label: 'Happy\nClients' },
  { id: 'rating', value: '5.0', label: 'Google Rating', star: true },
];

export default function StatsBar({ stats = STATS }) {
  return (
    <section className="stats-bar" aria-label="G Cube Salon highlights">
      <ul className="stats-bar__list">
        {stats.map(({ id, value, label, star }) => (
          <li className="stats-bar__item" key={id}>
            <span className="stats-bar__value">
              {value}

              {star && (
                <Star
                  className="stats-bar__star"
                  size={22}
                  strokeWidth={1.8}
                  fill="currentColor"
                  aria-label="Star"
                />
              )}
            </span>

            <span className="stats-bar__label">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
