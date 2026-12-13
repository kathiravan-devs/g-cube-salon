
import { useCallback, useEffect, useState } from "react";
import { Save, RefreshCw } from "lucide-react";
import { salonApi } from "../../../services/salonApi";
import "./AdminSalonSettings.css";

const initialForm = {
    name: "",
    locality: "",
    address: "",
    landmark: "",
    phone: "",
    phoneHref: "",
    mapsUrl: "",
    mapEmbedUrl: "",
    openingTime: "",
    closingTime: "",
    hoursNote: "",
    whatsapp: "",
    instagramUrl: "",
    rating: "5.0",
    onlineBookingEnabled: true,
};

export default function AdminSalonSettings() {
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const fetchSalonDetails = useCallback(async () => {
        try {
            setError("");
            setLoading(true);

            const response = await salonApi.getSalonDetails();
            const data = response.data;

            setForm({
                name: data.name ?? "",
                locality: data.locality ?? "",
                address: data.address ?? "",
                landmark: data.landmark ?? "",
                phone: data.phone ?? "",
                phoneHref: data.phoneHref ?? "",
                mapsUrl: data.mapsUrl ?? "",
                mapEmbedUrl: data.mapEmbedUrl ?? "",
                openingTime: data.openingTime?.slice(0, 5) ?? "",
                closingTime: data.closingTime?.slice(0, 5) ?? "",
                hoursNote: data.hoursNote ?? "",
                whatsapp: data.whatsapp ?? "",
                instagramUrl: data.instagramUrl ?? "",
                rating: String(data.rating ?? "5.0"),
                onlineBookingEnabled: data.onlineBookingEnabled ?? false,
            });
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load salon details."
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        let ignore = false;

        async function load() {
            try {
                const response = await salonApi.getSalonDetails();

                if (ignore) return;

                const data = response.data;

                setForm({
                    name: data.name ?? "",
                    locality: data.locality ?? "",
                    address: data.address ?? "",
                    landmark: data.landmark ?? "",
                    phone: data.phone ?? "",
                    phoneHref: data.phoneHref ?? "",
                    mapsUrl: data.mapsUrl ?? "",
                    mapEmbedUrl: data.mapEmbedUrl ?? "",
                    openingTime: data.openingTime?.slice(0, 5) ?? "",
                    closingTime: data.closingTime?.slice(0, 5) ?? "",
                    hoursNote: data.hoursNote ?? "",
                    whatsapp: data.whatsapp ?? "",
                    instagramUrl: data.instagramUrl ?? "",
                    rating: String(data.rating ?? "5.0"),
                    onlineBookingEnabled: data.onlineBookingEnabled ?? false,
                });
            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load salon details."
                    );
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        load();

        return () => {
            ignore = true;
        };
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

        setSuccess("");
    };

    const handleSave = async (event) => {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = {
                ...form,
                rating: Number(form.rating),
            };

            const response = await salonApi.updateSalonDetails(payload);

            const data = response.data;

            setForm((previous) => ({
                ...previous,
                ...data,
                openingTime: data.openingTime?.slice(0, 5) ?? "",
                closingTime: data.closingTime?.slice(0, 5) ?? "",
                rating: String(data.rating ?? previous.rating),
            }));

            setSuccess("Salon details updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update salon details."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="admin-salon-loading">Loading salon details...</div>;
    }

    return (
        <section className="admin-salon-settings">
            <header className="admin-salon-header">
                <div>
                    <span className="admin-salon-eyebrow">CONFIGURATION</span>
                    <h1>Salon Details</h1>
                    <p>Manage your salon's public information.</p>
                </div>

                <button
                    type="button"
                    onClick={fetchSalonDetails}
                    className="admin-salon-refresh"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </header>

            {error && <div className="admin-salon-message error">{error}</div>}
            {success && <div className="admin-salon-message success">{success}</div>}

            <form onSubmit={handleSave}>
                <div className="admin-salon-panel">
                    <h2>Basic Information</h2>

                    <div className="admin-salon-grid">
                        <label>
                            Salon Name *
                            <input name="name" value={form.name} onChange={handleChange} required maxLength={100} />
                        </label>

                        <label>
                            Locality
                            <input name="locality" value={form.locality} onChange={handleChange} />
                        </label>

                        <label className="full-width">
                            Address
                            <textarea name="address" value={form.address} onChange={handleChange} />
                        </label>

                        <label className="full-width">
                            Landmark
                            <input name="landmark" value={form.landmark} onChange={handleChange} />
                        </label>
                    </div>
                </div>

                <div className="admin-salon-panel">
                    <h2>Contact Information</h2>

                    <div className="admin-salon-grid">
                        <label>
                            Phone *
                            <input name="phone" value={form.phone} onChange={handleChange} required maxLength={20} />
                        </label>

                        <label>
                            Phone Link *
                            <input name="phoneHref" value={form.phoneHref} onChange={handleChange} required maxLength={20} />
                        </label>

                        <label>
                            WhatsApp
                            <input name="whatsapp" value={form.whatsapp} onChange={handleChange} />
                        </label>

                        <label>
                            Instagram URL
                            <input name="instagramUrl" type="url" value={form.instagramUrl} onChange={handleChange} />
                        </label>
                    </div>
                </div>

                <div className="admin-salon-panel">
                    <h2>Location & Maps</h2>

                    <div className="admin-salon-grid">
                        <label>
                            Google Maps URL
                            <input name="mapsUrl" type="url" value={form.mapsUrl} onChange={handleChange} />
                        </label>

                        <label>
                            Map Embed URL
                            <input name="mapEmbedUrl" value={form.mapEmbedUrl} onChange={handleChange} />
                        </label>
                    </div>
                </div>

                <div className="admin-salon-panel">
                    <h2>Business Hours</h2>

                    <div className="admin-salon-grid">
                        <label>
                            Opening Time *
                            <input type="time" name="openingTime" value={form.openingTime} onChange={handleChange} required />
                        </label>

                        <label>
                            Closing Time *
                            <input type="time" name="closingTime" value={form.closingTime} onChange={handleChange} required />
                        </label>

                        <label className="full-width">
                            Hours Note
                            <input name="hoursNote" value={form.hoursNote} onChange={handleChange} />
                        </label>
                    </div>
                </div>

                <div className="admin-salon-panel">
                    <h2>Salon Rating</h2>

                    <label>
                        Rating (1.0 – 5.0)
                        <input
                            type="number"
                            name="rating"
                            value={form.rating}
                            onChange={handleChange}
                            min="1"
                            max="5"
                            step="0.1"
                            required
                        />
                    </label>
                </div>

                <div className="admin-salon-save">
                    <button type="submit" disabled={saving}>
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </section>
    );
}
