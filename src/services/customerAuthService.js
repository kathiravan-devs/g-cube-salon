
import { api } from "./salonApi";

export async function registerCustomer(data) {
  const response = await api.post(
    "/api/v1/auth/customer/register",
    data
  );

  return response.data;
}

export async function loginCustomer(credentials) {
  const response = await api.post(
    "/api/v1/auth/customer/login",
    credentials
  );

  return response.data;
}

export async function getCurrentCustomer() {
  try {
    const response = await api.get(
      "/api/v1/auth/customer/me"
    );

    return response.data;
  } catch (error) {
    if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      return null;
    }

    throw error;
  }
}

export async function logoutCustomer() {
  await api.post("/api/v1/auth/logout");
}
