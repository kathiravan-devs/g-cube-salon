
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


export async function getBusinessHours() {
  const response = await api.get("/api/v1/business-hours");
  return response.data;
}

export async function createCustomerBooking(data) {
  const response = await api.post(
    "/api/v1/customer/bookings",
    data
  );

  return response.data;
}