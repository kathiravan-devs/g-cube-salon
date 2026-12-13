
import { useEffect, useState } from "react";
import {
    Clock,
    RefreshCw,
    Save,
    CheckCircle2,
    XCircle,
} from "lucide-react";

import {
    getBusinessHours,
    updateBusinessHours,
} from "../../../services/adminBusinessHoursService";

import "./AdminBusinessHours.css";

const DAYS = [
    { value: "MONDAY", label: "Monday" },
    { value: "TUESDAY", label: "Tuesday" },
    { value: "WEDNESDAY", label: "Wednesday" },
    { value: "THURSDAY", label: "Thursday" },
    { value: "FRIDAY", label: "Friday" },
    { value: "SATURDAY", label: "Saturday" },
    { value: "SUNDAY", label: "Sunday" },
];

const createDefaultSchedule = () =>
    DAYS.map((day) => ({
        dayOfWeek: day.value,
        openTime: "09:00",
        closeTime: "21:00",
        isClosed: false,
    }));

const normalizeTime = (time) => time?.slice(0, 5) || "";

export default function AdminBusinessHours() {
    const [schedule, setSchedule] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadSchedule = async (isRefresh = false) => {
        try {
            if (isRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");
            setSuccess("");

            const data = await getBusinessHours();

            const scheduleMap = new Map(
                data.map((item) => [item.dayOfWeek, item])
            );

            const normalizedSchedule = DAYS.map((day) => {
                const existing = scheduleMap.get(day.value);

                if (!existing) {
                    return {
                        dayOfWeek: day.value,
                        openTime: "",
                        closeTime: "",
                        isClosed: false,
                    };
                }

                return {
                    dayOfWeek: day.value,
                    openTime: normalizeTime(existing.openTime),
                    closeTime: normalizeTime(existing.closeTime),
                    isClosed: existing.isClosed,
                };
            });

            setSchedule(normalizedSchedule);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load business hours."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        let ignore = false;

        async function load() {
            try {
                const data = await getBusinessHours();

                if (ignore) return;

                const scheduleMap = new Map(
                    data.map((item) => [item.dayOfWeek, item])
                );

                setSchedule(
                    DAYS.map((day) => {
                        const existing = scheduleMap.get(day.value);

                        return {
                            dayOfWeek: day.value,
                            openTime: normalizeTime(existing?.openTime),
                            closeTime: normalizeTime(existing?.closeTime),
                            isClosed: existing
                                ? existing.isClosed
                                : false,
                        };
                    })
                );
            } catch (err) {
                if (!ignore) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load business hours."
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

    const handleTimeChange = (day, field, value) => {
        setSchedule((previous) =>
            previous.map((item) =>
                item.dayOfWeek === day
                    ? { ...item, [field]: value }
                    : item
            )
        );

        setSuccess("");
        setError("");
    };

    const handleClosedChange = (day, isClosed) => {
        setSchedule((previous) =>
            previous.map((item) =>
                item.dayOfWeek === day
                    ? {
                        ...item,
                        isClosed,
                        openTime: isClosed ? "" : "09:00",
                        closeTime: isClosed ? "" : "21:00",
                    }
                    : item
            )
        );

        setSuccess("");
        setError("");
    };

    const validateSchedule = () => {
        if (schedule.length !== 7) {
            return "All seven days must be configured.";
        }

        for (const day of schedule) {
            if (!day.isClosed) {
                if (!day.openTime || !day.closeTime) {
                    return `Please enter opening and closing times for ${day.dayOfWeek}.`;
                }

                if (day.closeTime <= day.openTime) {
                    return `Closing time must be after opening time for ${day.dayOfWeek}.`;
                }
            }
        }

        return "";
    };

    const handleSave = async () => {
        const validationError = validateSchedule();

        if (validationError) {
            setError(validationError);
            setSuccess("");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const payload = schedule.map((day) => ({
                dayOfWeek: day.dayOfWeek,
                openTime: day.isClosed
                    ? null
                    : `${day.openTime}:00`,
                closeTime: day.isClosed
                    ? null
                    : `${day.closeTime}:00`,
                isClosed: day.isClosed,
            }));

            const updated = await updateBusinessHours(payload);

            const updatedMap = new Map(
                updated.map((item) => [item.dayOfWeek, item])
            );

            setSchedule(
                DAYS.map((day) => {
                    const item = updatedMap.get(day.value);

                    return {
                        dayOfWeek: day.value,
                        openTime: normalizeTime(item?.openTime),
                        closeTime: normalizeTime(item?.closeTime),
                        isClosed: item?.isClosed ?? false,
                    };
                })
            );

            setSuccess("Business hours updated successfully.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update business hours."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-hours-loading">
                Loading business hours...
            </div>
        );
    }

    return (
        <section className="admin-business-hours">
            <header className="admin-hours-header">
                <div>
                    <span className="admin-hours-eyebrow">
                        SALON CONFIGURATION
                    </span>

                    <h1>Business Hours</h1>

                    <p>
                        Manage your salon's weekly opening schedule.
                    </p>
                </div>

                <button
                    type="button"
                    className="admin-hours-refresh"
                    onClick={() => loadSchedule(true)}
                    disabled={refreshing || saving}
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "spinning" : ""}
                    />
                    Refresh
                </button>
            </header>

            {error && (
                <div className="admin-hours-message error" role="alert">
                    <XCircle size={17} />
                    {error}
                </div>
            )}

            {success && (
                <div className="admin-hours-message success" role="status">
                    <CheckCircle2 size={17} />
                    {success}
                </div>
            )}

            <div className="admin-hours-panel">
                <div className="admin-hours-panel-heading">
                    <div>
                        <Clock size={20} />
                        <h2>Weekly Schedule</h2>
                    </div>

                    <span>7 Days</span>
                </div>

                <div className="admin-hours-list">
                    {schedule.map((day) => (
                        <div
                            className={`admin-hours-row ${day.isClosed ? "is-closed" : ""
                                }`}
                            key={day.dayOfWeek}
                        >
                            <div className="admin-hours-day">
                                <strong>
                                    {DAYS.find(
                                        (item) =>
                                            item.value === day.dayOfWeek
                                    )?.label}
                                </strong>
                            </div>

                            <div className="admin-hours-times">
                                {day.isClosed ? (
                                    <span className="admin-hours-closed-label">
                                        Closed
                                    </span>
                                ) : (
                                    <>
                                        <label>
                                            <span>Opens</span>
                                            <input
                                                type="time"
                                                value={day.openTime}
                                                onChange={(event) =>
                                                    handleTimeChange(
                                                        day.dayOfWeek,
                                                        "openTime",
                                                        event.target.value
                                                    )
                                                }
                                                disabled={saving}
                                            />
                                        </label>

                                        <span className="admin-hours-separator">
                                            to
                                        </span>

                                        <label>
                                            <span>Closes</span>
                                            <input
                                                type="time"
                                                value={day.closeTime}
                                                onChange={(event) =>
                                                    handleTimeChange(
                                                        day.dayOfWeek,
                                                        "closeTime",
                                                        event.target.value
                                                    )
                                                }
                                                disabled={saving}
                                            />
                                        </label>
                                    </>
                                )}
                            </div>

                            <label className="admin-hours-toggle">
                                <input
                                    type="checkbox"
                                    checked={day.isClosed}
                                    onChange={(event) =>
                                        handleClosedChange(
                                            day.dayOfWeek,
                                            event.target.checked
                                        )
                                    }
                                    disabled={saving}
                                />

                                <span>
                                    {day.isClosed ? "Closed" : "Open"}
                                </span>
                            </label>
                        </div>
                    ))}
                </div>

                <div className="admin-hours-footer">
                    <p>
                        Changes are applied to the salon's public schedule
                        and booking validation after saving.
                    </p>

                    <button
                        type="button"
                        className="admin-hours-save"
                        onClick={handleSave}
                        disabled={saving || schedule.length !== 7}
                    >
                        <Save size={17} />
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </div>
            </div>
        </section>
    );
}
