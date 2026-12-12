
import { api } from "./salonApi";

export const bookingApi = {

    getAllBookings: () =>
        api.get("/api/v1/admin/bookings"),

    getActionableBookings: () =>
        api.get("/api/v1/admin/bookings/actionable"),

    getPendingBookings: () =>
        api.get("/api/v1/admin/bookings/pending"),

    getBookingsByDate: (date) =>
        api.get("/api/v1/admin/bookings/date", {
            params: { date },
        }),

    confirmBooking: (bookingId, data) =>
        api.put(`/api/v1/admin/bookings/${bookingId}/confirm`, data),

    rejectBooking: (bookingId, data) =>
        api.put(`/api/v1/admin/bookings/${bookingId}/reject`, data),

    completeBooking: (bookingId) =>
        api.put(`/api/v1/admin/bookings/${bookingId}/complete`),
};
