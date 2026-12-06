import "./Panel.css";

// Shared card shell for the dashboard sections: icon + title (+ subtitle) on
// the left, an optional action (link/button) on the right, and whatever you
// pass as children underneath.
export default function Panel({
  icon: Icon,
  title,
  subtitle,
  action,
  className = "",
  children,
}) {
  return (
    <section className={`admin-panel ${className}`.trim()}>
      <header className="admin-panel__header">
        <div>
          <div className="admin-panel__title-row">
            {Icon && <Icon className="admin-panel__icon" aria-hidden="true" />}
            <h2 className="admin-panel__title">{title}</h2>
          </div>
          {subtitle && <p className="admin-panel__subtitle">{subtitle}</p>}
        </div>
        {action}
      </header>

      {children}
    </section>
  );
}
