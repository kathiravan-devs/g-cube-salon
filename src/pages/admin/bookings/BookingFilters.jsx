
import { Search, ListFilter } from "lucide-react";

import "./BookingFilters.css";

export function BookingFilters({
    searchTerm,
    onSearchChange,
    statusFilter,
    onStatusChange,
}) {
    return (
        <div className="booking-filters">
            <div className="booking-filters__search">
                <Search size={18} />

                <input
                    type="search"
                    placeholder="Search customer name or phone..."
                    value={searchTerm}
                    onChange={(event) => onSearchChange(event.target.value)}
                />
            </div>

            <div className="booking-filters__status">
                <ListFilter size={18} />


                <select
                    value={statusFilter}
                    onChange={(event) => onStatusChange(event.target.value)}
                >
                    <option value="ALL">All Bookings</option>
                    <option value="PENDING">Pending</option>
                    <option value="CONFIRMED">Confirmed</option>
                    <option value="REJECTED">Rejected</option>
                    <option value="CANCELLED">Cancelled</option>
                    <option value="COMPLETED">Completed</option>
                </select>

            </div>
        </div>
    );
}
