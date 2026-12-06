import "./AdminFooter.css";

export default function AdminFooter() {
  return (
    <footer className="admin-footer">
      <p className="admin-footer__brand">
        <span className="admin-footer__name">G Cube Salon</span>
        <span className="admin-footer__dot" aria-hidden="true">•</span>
        Salon Management Dashboard
      </p>
      <p className="admin-footer__credit">Powered by G Cube Salon</p>
    </footer>
  );
}
