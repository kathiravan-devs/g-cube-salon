
import { api } from "./salonApi";

export async function getAdminProfile() {
  const response = await api.get("/api/v1/auth/me");
  return response.data;
}

export async function updateAdminProfile(data) {
  const response = await api.put("/api/v1/auth/profile", data);
  return response.data;
}
