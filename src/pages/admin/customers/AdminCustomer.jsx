
import { useCallback, useEffect, useMemo, useState } from "react";
import {
    Users,
    RefreshCw,
    Search,
    UserRound,
    CalendarDays,
    X,
} from "lucide-react";

import { getAdminCustomers } from "../../../services/adminCustomerService";
import "./AdminCustomers.css";

export default function AdminCustomers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    const fetchCustomers = useCallback(async (isRefresh = false) => {
        try {
            setError("");

            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            const data = await getAdminCustomers();
            setCustomers(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load customers. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        let ignore = false;

        const loadCustomers = async () => {
            try {
                setError("");

                const data = await getAdminCustomers();

                if (!ignore) {
                    setCustomers(Array.isArray(data) ? data : []);
                }
            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load customers. Please try again."
                    );
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        loadCustomers();

        return () => {
            ignore = true;
        };
    }, []);

    const filteredCustomers = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        if (!query) return customers;

        return customers.filter((customer) =>
            [
                customer.name,
                customer.username,
                customer.phone,
            ].some((value) =>
                value?.toLowerCase().includes(query)
            )
        );
    }, [customers, searchTerm]);

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <section className="admin-customers">

            <header className="admin-customers-header">
                <div>
                    <span className="admin-eyebrow">CUSTOMER MANAGEMENT</span>
                    <h1>Customers</h1>
                    <p>View and manage your registered salon customers.</p>
                </div>

                <button
                    type="button"
                    className="admin-refresh-btn"
                    onClick={() => fetchCustomers(true)}
                    disabled={loading || refreshing}
                >
                    <RefreshCw
                        size={15}
                        className={refreshing ? "is-spinning" : ""}
                    />
                    Refresh
                </button>
            </header>

            <div className="admin-customers-summary">
                <div className="admin-customer-stat">
                    <span className="admin-customer-stat-icon">
                        <Users size={19} />
                    </span>
                    <div>
                        <span>Total Customers</span>
                        <strong>{customers.length}</strong>
                    </div>
                </div>
            </div>

            <div className="admin-customers-toolbar">
                <div className="admin-customers-search">
                    <Search size={17} />
                    <input
                        type="search"
                        placeholder="Search name, username or phone..."
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        aria-label="Search customers"
                    />

                    {searchTerm && (
                        <button
                            type="button"
                            onClick={() => setSearchTerm("")}
                            aria-label="Clear search"
                        >
                            <X size={15} />
                        </button>
                    )}
                </div>

                <span className="admin-customers-count">
                    Showing {filteredCustomers.length} of {customers.length}
                </span>
            </div>

            {error && (
                <div className="admin-customers-error" role="alert">
                    <span>{error}</span>
                    <button type="button" onClick={() => fetchCustomers()}>
                        Retry
                    </button>
                </div>
            )}

            {loading ? (
                <div className="admin-customers-loading">
                    <RefreshCw size={20} className="is-spinning" />
                    <span>Loading customers...</span>
                </div>
            ) : filteredCustomers.length === 0 ? (
                <div className="admin-customers-empty">
                    <Users size={32} />
                    <h3>
                        {customers.length === 0
                            ? "No customers registered yet"
                            : "No matching customers"}
                    </h3>
                    <p>
                        {customers.length === 0
                            ? "Registered customers will appear here."
                            : "Try another name, username or phone number."}
                    </p>
                </div>
            ) : (
                <div className="admin-customers-table-wrapper">
                    <table className="admin-customers-table">
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Username</th>
                                <th>Phone</th>
                                <th>Registered</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCustomers.map((customer) => (
                                <tr key={customer.id}>
                                    <td>
                                        <div className="admin-customer-name">
                                            <span className="admin-customer-avatar">
                                                <UserRound size={17} />
                                            </span>
                                            <strong>{customer.name}</strong>
                                        </div>
                                    </td>

                                    <td>{customer.username}</td>

                                    <td>{customer.phone}</td>

                                    <td>
                                        <span className="admin-customer-date">
                                            <CalendarDays size={14} />
                                            {formatDate(customer.createdAt)}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            className="admin-customer-view-btn"
                                            onClick={() =>
                                                setSelectedCustomer(customer)
                                            }
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedCustomer && (
                <div
                    className="admin-customer-modal-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedCustomer(null);
                        }
                    }}
                >
                    <section
                        className="admin-customer-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="customer-modal-title"
                    >
                        <header>
                            <div>
                                <span className="admin-eyebrow">
                                    CUSTOMER DETAILS
                                </span>
                                <h2 id="customer-modal-title">
                                    {selectedCustomer.name}
                                </h2>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedCustomer(null)}
                                aria-label="Close customer details"
                            >
                                <X size={19} />
                            </button>
                        </header>

                        <div className="admin-customer-modal-details">
                            <div>
                                <span>Customer ID</span>
                                <strong>#{selectedCustomer.id}</strong>
                            </div>

                            <div>
                                <span>Username</span>
                                <strong>{selectedCustomer.username}</strong>
                            </div>

                            <div>
                                <span>Phone Number</span>
                                <strong>{selectedCustomer.phone}</strong>
                            </div>

                            <div>
                                <span>Registration Date</span>
                                <strong>
                                    {formatDate(selectedCustomer.createdAt)}
                                </strong>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </section>
    );
}
