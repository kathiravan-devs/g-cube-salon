import { api } from './salonApi';

export async function getGalleryImages() {
    const response = api.get("/api/v1/gallery");
    return (await response).data;
}

