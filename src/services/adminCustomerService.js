
import { api } from "./salonApi";

export async function getAdminCustomers() {
    const response = await api.get("/api/v1/admin/customers");
    return response.data;
}
