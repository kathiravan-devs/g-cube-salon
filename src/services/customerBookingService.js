
import { api } from "./salonApi";

export async function getCustomerBookings() {
  const response = await api.get("/api/v1/customer/bookings");
  return response.data;
}

export async function cancelCustomerBooking(bookingId) {
  const response = await api.put(
    `/api/v1/customer/bookings/${bookingId}/cancel`
  );

  return response.data;
}
