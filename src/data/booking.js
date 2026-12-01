const INDIA = "Asia/Kolkata";

export const TIME_SLOTS = [
    { value: "morning", label: "Morning" },
    { value: "afternoon", label: "Afternoon" },
    { value: "evening", label: "Evening" },
];

const AUDIENCE_LABEL = { men: "Men", women: "Women" };

/**
 * The next bookable days, starting with today in India (whatever time zone the
 * visitor's device is set to) and skipping closed weekdays (0 = Sunday ... 6 = Saturday).
 * Returns [{ value: "2026-11-10", label: "Today, 10 Nov" | "Tomorrow, 11 Nov" | "Thu, 12 Nov" }].
 */
export function getUpcomingDays(
    now,
    count = 7,
    closedWeekdays = [],
) {
    const todayParts = new Intl.DateTimeFormat("en-US", {
        timeZone: INDIA,
        year: "numeric",
        month: "numeric",
        day: "numeric",
    }).formatToParts(now);
    const part = (type) => Number(todayParts.find((p) => p.type === type)?.value);
    const [year, month, day] = [part("year"), part("month"), part("day")];

    // These dates are built at midnight UTC and read back in UTC, so the device's
    // own time zone can never shift them by a day.
    const dayMonth = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
    const weekdayDayMonth = new Intl.DateTimeFormat("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "UTC",
    });

    const days = [];
    for (let offset = 0; offset < 14 && days.length < count; offset++) {
        const date = new Date(Date.UTC(year, month - 1, day + offset));
        if (closedWeekdays.includes(date.getUTCDay())) continue;

        days.push({
            value: date.toISOString().slice(0, 10),
            label:
                offset === 0
                    ? `Today, ${dayMonth.format(date)}`
                    : offset === 1
                      ? `Tomorrow, ${dayMonth.format(date)}`
                      : weekdayDayMonth.format(date),
        });
    }
    return days;
}

// booking: { audience: "men" | "women", service, day, time } (service, day and time are display labels)
export function buildBookingMessage({ audience, service, day, time }) {
    return [
        "Hi, I'd like to book an appointment.",
        `For: ${AUDIENCE_LABEL[audience]}`,
        `Service: ${service}`,
        `Day: ${day}`,
        `Time: ${time}`,
    ].join("\n");
}