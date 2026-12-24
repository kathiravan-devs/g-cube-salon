
import { useCallback, useEffect, useMemo, useState } from "react";

import {
    RefreshCw,
    Plus,
    Pencil,
    Power,
    Search,
    X,
} from "lucide-react";

import ServiceForm from "./ServiceForm";

import {
    getAdminServices,
    getAdminCategories,
    createService,
    updateServiceStatus,
    updateService,
} from "../../../services/adminServiceService";

import './AdminServices.css'

const formatPrice = (price, priceType) => {
    const formattedPrice = `₹${Number(price).toLocaleString("en-IN")}`;

    return priceType === "FROM"
        ? `From ${formattedPrice}`
        : formattedPrice;
};

export default function AdminServices() {
    const [services, setServices] = useState([]);
    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);
    const [categoriesLoading, setCategoriesLoading] = useState(true);

    const [error, setError] = useState("");

    const [updatingId, setUpdatingId] = useState(null);
    const [saving, setSaving] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [editingService, setEditingService] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("ALL");
    const [audienceFilter, setAudienceFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    // ----------------------------------
    // FETCH SERVICES
    // ----------------------------------

    const fetchServices = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getAdminServices();
            setServices(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load services. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, []);



    useEffect(() => {
        let ignore = false;

        const loadInitialData = async () => {
            const [servicesResult, categoriesResult] = await Promise.allSettled([
                getAdminServices(),
                getAdminCategories(),
            ]);

            if (ignore) return;

            if (servicesResult.status === "fulfilled") {
                const data = servicesResult.value;
                setServices(Array.isArray(data) ? data : []);
            } else {
                setError(
                    servicesResult.reason?.response?.data?.message ||
                    "Unable to load services. Please try again."
                );
            }

            if (categoriesResult.status === "fulfilled") {
                const data = categoriesResult.value;

                setCategories(
                    Array.isArray(data)
                        ? data.filter((category) => category.active === true)
                        : []
                );
            } else {
                setError(
                    categoriesResult.reason?.response?.data?.message ||
                    "Unable to load service categories."
                );
            }

            setLoading(false);
            setCategoriesLoading(false);
        };

        loadInitialData();

        return () => {
            ignore = true;
        };
    }, []);

    const filteredServices = useMemo(() => {
        return services.filter((service) => {
            const active = service.active ?? service.isActive ?? false;

            const matchesSearch = service.name
                ?.toLowerCase()
                .includes(searchTerm.trim().toLowerCase());

            const matchesCategory =
                categoryFilter === "ALL" ||
                service.categorySlug === categoryFilter;

            const matchesAudience =
                audienceFilter === "ALL" ||
                service.audience === audienceFilter;

            const matchesStatus =
                statusFilter === "ALL" ||
                (statusFilter === "ACTIVE" && active) ||
                (statusFilter === "INACTIVE" && !active);

            return (
                matchesSearch &&
                matchesCategory &&
                matchesAudience &&
                matchesStatus
            );
        });
    }, [services, searchTerm, categoryFilter, audienceFilter, statusFilter]);

    // ----------------------------------
    // CREATE SERVICE
    // ----------------------------------

    const handleCreateService = async (payload) => {
        setSaving(true);
        setError("");

        try {
            await createService(payload);

            setShowForm(false);

            await fetchServices();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create service."
            );

            throw err;
        } finally {
            setSaving(false);
        }
    };

    // ----------------------------------
    // UPDATE SERVICE
    // ----------------------------------

    const handleUpdateService = async (payload) => {
        if (!editingService) return;

        setSaving(true);
        setError("");

        try {
            await updateService(editingService.id, payload);

            // The backend PUT endpoint does not update active status.
            // Use the separate PATCH endpoint when status has changed.
            const currentActive =
                editingService.active ??
                editingService.isActive ??
                false;

            if (payload.active !== currentActive) {
                await updateServiceStatus(
                    editingService.id,
                    payload.active
                );
            }

            setEditingService(null);

            await fetchServices();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update service."
            );

            throw err;
        } finally {
            setSaving(false);
        }
    };

    // ----------------------------------
    // ACTIVATE / DEACTIVATE SERVICE
    // ----------------------------------

    const handleStatusToggle = async (service) => {
        const active =
            service.active ??
            service.isActive ??
            false;

        const newStatus = !active;

        const confirmed = window.confirm(
            `Are you sure you want to ${newStatus ? "activate" : "deactivate"
            } "${service.name}"?`
        );

        if (!confirmed) return;

        setUpdatingId(service.id);
        setError("");

        try {
            await updateServiceStatus(service.id, newStatus);

            setServices((currentServices) =>
                currentServices.map((item) =>
                    item.id === service.id
                        ? { ...item, active: newStatus }
                        : item
                )
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update service status."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // ----------------------------------
    // OPEN ADD FORM
    // ----------------------------------

    const handleAddClick = () => {
        setEditingService(null);
        setShowForm(true);
        setError("");
    };

    // ----------------------------------
    // OPEN EDIT FORM
    // ----------------------------------

    const handleEditClick = (service) => {
        setShowForm(false);
        setEditingService(service);
        setError("");
    };

    // ----------------------------------
    // RENDER
    // ----------------------------------

    return (
        <section className="admin-services">

            <div className="admin-services-header">

                <div>
                    <span className="admin-eyebrow">
                        MANAGEMENT
                    </span>

                    <h1>Services</h1>

                    <p>
                        Manage salon services, pricing and availability.
                    </p>
                </div>

                <div className="admin-services-actions">

                    <button
                        type="button"
                        className="admin-refresh-btn"
                        onClick={fetchServices}
                        disabled={loading}
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>

                    <button
                        type="button"
                        className="admin-add-service-btn"
                        onClick={handleAddClick}
                        disabled={saving || categoriesLoading}
                    >
                        <Plus size={18} />
                        Add Service
                    </button>

                </div>
            </div>

            {error && (
                <div className="admin-services-error" role="alert">
                    {error}
                </div>
            )}

            {/* ADD SERVICE FORM */}

            {showForm && (
                <ServiceForm
                    categories={categories}
                    saving={saving}
                    onSubmit={handleCreateService}
                    onClose={() => {
                        if (!saving) setShowForm(false);
                    }}
                />
            )}

            {/* EDIT SERVICE FORM */}

            {editingService && (
                <ServiceForm
                    categories={categories}
                    service={editingService}
                    saving={saving}
                    onSubmit={handleUpdateService}
                    onClose={() => {
                        if (!saving) setEditingService(null);
                    }}
                />
            )}

            {/* SEARCH AND FILTERS */}

            <div className="admin-services-filters">

                <div className="admin-services-search">
                    <Search size={18} />

                    <input
                        type="search"
                        placeholder="Search services..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        aria-label="Search services"
                    />
                </div>

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    aria-label="Filter by category"
                >
                    <option value="ALL">All Categories</option>

                    {categories.map((category) => (
                        <option key={category.id} value={category.slug}>
                            {category.title}
                        </option>
                    ))}
                </select>

                <select
                    value={audienceFilter}
                    onChange={(e) => setAudienceFilter(e.target.value)}
                    aria-label="Filter by audience"
                >
                    <option value="ALL">All Audiences</option>
                    <option value="MEN">Men</option>
                    <option value="WOMEN">Women</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter by status"
                >
                    <option value="ALL">All Statuses</option>
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                </select>

                <button
                    type="button"
                    className="admin-services-clear-filters"
                    onClick={() => {
                        setSearchTerm("");
                        setCategoryFilter("ALL");
                        setAudienceFilter("ALL");
                        setStatusFilter("ALL");
                    }}
                    disabled={
                        !searchTerm &&
                        categoryFilter === "ALL" &&
                        audienceFilter === "ALL" &&
                        statusFilter === "ALL"
                    }
                >
                    <X size={15} />
                    Clear
                </button>

            </div>

            <p className="admin-services-result-count">
                Showing {filteredServices.length} of {services.length} services
            </p>

            {/* SERVICE LIST */}

            {loading ? (
                <div className="admin-services-loading">
                    <RefreshCw size={22} className="admin-spin" />
                    <p>Loading services...</p>
                </div>
            ) : filteredServices.length === 0 ? (
                <div className="admin-services-empty">
                    <h3>No matching services</h3>
                    <p>Try changing your search or filters.</p>
                </div>
            ) : (
                <div className="admin-services-grid">

                    {filteredServices.map((service) => {
                        const active =
                            service.active ??
                            service.isActive ??
                            false;

                        return (
                            <article
                                className={`admin-service-card ${active ? "" : "is-inactive"
                                    }`}
                                key={service.id}
                            >

                                <div className="admin-service-card-top">

                                    <div>
                                        <h3>{service.name}</h3>

                                        <span className="admin-service-category">
                                            {service.categorySlug || "Uncategorized"}
                                        </span>
                                    </div>

                                    <span
                                        className={`admin-service-status ${active ? "active" : "inactive"
                                            }`}
                                    >
                                        {active ? "Active" : "Inactive"}
                                    </span>

                                </div>

                                <div className="admin-service-details">

                                    <div>
                                        <span>Price</span>
                                        <strong>
                                            {formatPrice(
                                                service.price,
                                                service.priceType
                                            )}
                                        </strong>
                                    </div>

                                    <div>
                                        <span>Audience</span>
                                        <strong>{service.audience}</strong>
                                    </div>

                                    <div>
                                        <span>Duration</span>
                                        <strong>
                                            {service.durationMinutes != null
                                                ? `${service.durationMinutes} min`
                                                : "Not configured"}
                                        </strong>
                                    </div>

                                </div>

                                {service.note && (
                                    <p className="admin-service-note">
                                        {service.note}
                                    </p>
                                )}

                                <div className="admin-service-card-actions">

                                    <button
                                        type="button"
                                        className="admin-service-edit-btn"
                                        onClick={() => handleEditClick(service)}
                                        disabled={saving || updatingId !== null}
                                    >
                                        <Pencil size={15} />
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className={`admin-service-status-btn ${active ? "deactivate" : "activate"
                                            }`}
                                        onClick={() => handleStatusToggle(service)}
                                        disabled={
                                            updatingId !== null ||
                                            saving
                                        }
                                    >
                                        <Power size={15} />

                                        {updatingId === service.id
                                            ? "Updating..."
                                            : active
                                                ? "Deactivate"
                                                : "Activate"}
                                    </button>

                                </div>

                            </article>
                        );
                    })}

                </div>
            )}

        </section>
    );
}