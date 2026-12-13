import { api } from "./salonApi";

export async function getAdminServices() {
    const response = await api.get("/api/v1/admin/services");
    return response.data;
}

export async function getAdminCategories() {
    const response = await api.get("/api/v1/categories");
    return response.data;
}

export async function createService(data) {
    const response = await api.post("/api/v1/admin/services", data);
    return response.data;
}

export async function updateService(id, data) {
    const response = await api.put(`/api/v1/admin/services/${id}`, data);
    return response.data;
}

export async function updateServiceStatus(id, active) {
    await api.patch(`/api/v1/admin/services/${id}/status`, null, {
        params: { active },
    });
}