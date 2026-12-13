
import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";

import './ServiceForm.css'

const initialForm = {
    name: "",
    categoryId: "",
    audience: "ALL",
    priceType: "FIXED",
    price: "",
    durationMinutes: "",
    note: "",
    active: true,
};

export default function ServiceForm({
    categories = [],
    service = null,
    saving = false,
    onSubmit,
    onClose,
}) {
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState("");

    const isEditing = Boolean(service);

    useEffect(() => {
        if (service) {
            const category = categories.find(
                (item) => item.slug === service.categorySlug
            );

            setForm({
                name: service.name || "",
                categoryId: category ? String(category.id) : "",
                audience: service.audience || "ALL",
                priceType: service.priceType || "FIXED",
                price: service.price ?? "",
                durationMinutes: service.durationMinutes ?? "",
                note: service.note || "",
                active: service.active ?? true,
            });
        } else {
            setForm(initialForm);
        }
        setError("");
    }, [service, categories]);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((current) => ({
            ...current,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!form.name.trim()) {
            setError("Service name is required.");
            return;
        }

        if (!form.categoryId) {
            setError("Please select a category.");
            return;
        }

        if (!form.price || Number(form.price) <= 0) {
            setError("Enter a valid price.");
            return;
        }

        if (
            form.durationMinutes !== "" &&
            Number(form.durationMinutes) <= 0
        ) {
            setError("Duration must be greater than zero.");
            return;
        }

        const payload = {
            name: form.name.trim(),
            categoryId: Number(form.categoryId),
            audience: form.audience,
            priceType: form.priceType,
            price: Number(form.price),
            durationMinutes:
                form.durationMinutes === ""
                    ? null
                    : Number(form.durationMinutes),
            note: form.note.trim() || null,
            active: form.active,
        };

        try {
            await onSubmit(payload);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save service. Please try again."
            );
        }
    };

    return (
        <div className="service-form-backdrop">
            <section
                className="service-form-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="service-form-title"
            >
                <div className="service-form-header">
                    <div>
                        <p> SERVICE MANAGEMENT </p>
                        <h2 id="service-form-title">
                            {isEditing ? "Edit Service" : "Add Service"}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close form"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <p className="service-form-error" role="alert">
                            {error}
                        </p>
                    )}

                    <label>
                        Service Name
                        <input
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            maxLength={100}
                            required
                        />
                    </label>

                    <label>
                        Category
                        <select
                            name="categoryId"
                            value={form.categoryId}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select category</option>
                            {categories
                                .filter((category) => category.active)
                                .map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.title}
                                    </option>
                                ))}
                        </select>
                    </label>

                    <div className="service-form-row">
                        <label>
                            Audience
                            <select
                                name="audience"
                                value={form.audience}
                                onChange={handleChange}
                            >
                                <option value="MEN">Men</option>
                                <option value="WOMEN">Women</option>
                                <option value="ALL">All</option>
                            </select>
                        </label>

                        <label>
                            Price Type
                            <select
                                name="priceType"
                                value={form.priceType}
                                onChange={handleChange}
                            >
                                <option value="FIXED">Fixed</option>
                                <option value="FROM">From</option>
                            </select>
                        </label>
                    </div>

                    <div className="service-form-row">
                        <label>
                            Price (₹)
                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                min="1"
                                step="1"
                                required
                            />
                        </label>

                        <label>
                            Duration (minutes)
                            <input
                                type="number"
                                name="durationMinutes"
                                value={form.durationMinutes}
                                onChange={handleChange}
                                min="1"
                                step="1"
                                placeholder="Optional"
                            />
                        </label>
                    </div>

                    <label>
                        Note (optional)
                        <textarea
                            name="note"
                            value={form.note}
                            onChange={handleChange}
                            maxLength={500}
                            rows={3}
                        />
                    </label>

                    <label className="service-form-checkbox">
                        <input
                            type="checkbox"
                            name="active"
                            checked={form.active}
                            onChange={handleChange}
                        />
                        Active service
                    </label>

                    <div className="service-form-actions">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button type="submit" disabled={saving}>
                            <Save size={16} />
                            {saving
                                ? "Saving..."
                                : isEditing
                                    ? "Update Service"
                                    : "Create Service"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}
