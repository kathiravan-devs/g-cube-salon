
import { api } from "./salonApi";

export async function changeCustomerPassword(data) {
  const response = await api.put(
    "/api/v1/customer/password",
    data
  );

  return response.data;
}
