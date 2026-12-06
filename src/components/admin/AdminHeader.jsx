import { Search, Phone } from "lucide-react";
import "./AdminHeader.css";

function AdminHeader({
  searchValue = "",
  onSearchChange,
  onRecordCall,
}) {
  return (
    <header className="admin-header">
      <div className="admin-header-search">
        <Search size={21} />

        <input
          type="search"
          placeholder="Search..."
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          aria-label="Search dashboard"
        />
      </div>

      <button
        type="button"
        className="record-call-btn"
        onClick={onRecordCall}
      >
        <Phone size={19} fill="currentColor" />
        <span>+ Record a call</span>
      </button>
    </header>
  );
}

export default AdminHeader;