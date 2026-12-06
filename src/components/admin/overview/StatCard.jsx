
export default function StatCard({
  icon: Icon,
  label,
  value,
  description,
}) {
  const formattedValue =
    value == null
      ? "—"
      : Number(value).toLocaleString("en-IN");

  return (
    <article className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__icon">
          <Icon size={22} strokeWidth={1.7} />
        </span>
      </div>

      <div className="stat-card__content">
        <p className="stat-card__label">{label}</p>
        <h2 className="stat-card__value">{formattedValue}</h2>
        {description && (
          <p className="stat-card__description">
            {description}
          </p>
        )}
      </div>
    </article>
  );
}
