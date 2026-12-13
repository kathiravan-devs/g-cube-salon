
import { api } from "./salonApi";

export async function getAdminGallery() {
    const response = await api.get("/api/v1/admin/gallery");
    return response.data;
}

export async function uploadGalleryImage(formData) {
    const response = await api.post(
        "/api/v1/admin/gallery",
        formData
    );
    return response.data;
}

export async function updateGalleryImage(id, data) {
    const response = await api.put(
        `/api/v1/admin/gallery/${id}`,
        data
    );
    return response.data;
}

export async function replaceGalleryImage(id, formData) {
    const response = await api.put(
        `/api/v1/admin/gallery/${id}/image`,
        formData
    );
    return response.data;
}

export async function deleteGalleryImage(id) {
    await api.delete(`/api/v1/admin/gallery/${id}`);
}
