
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
