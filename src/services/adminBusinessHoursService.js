
import { api } from "./salonApi";

export async function getBusinessHours() {
    const response = await api.get("/api/v1/business-hours");
    return response.data;
}

export async function updateBusinessHours(data) {
    const response = await api.put(
        "/api/v1/admin/business-hours",
        data
    );

    return response.data;
}
