
import { api } from "./salonApi";

export async function getCustomerProfile() {
  const response = await api.get("/api/v1/customer/profile");
  return response.data;
}

export async function updateCustomerProfile(data) {
  const response = await api.put("/api/v1/customer/profile", data);
  return response.data;
}
