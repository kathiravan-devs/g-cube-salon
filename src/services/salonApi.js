
import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://gcube-salon-backend.onrender.com"
).replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
});

// CSRF configuration
const CSRF_HEADER_NAME = "X-XSRF-TOKEN";
const CSRF_URL = "/api/v1/auth/csrf";

const STATE_CHANGING_METHODS = new Set([
  "post",
  "put",
  "patch",
  "delete",
]);

let csrfRequest = null;
let csrfToken = null;

// Fetch CSRF token from backend response
async function getCsrfToken() {
  if (csrfToken) {
    return csrfToken;
  }

  if (!csrfRequest) {
    csrfRequest = api
      .get(CSRF_URL)
      .then((response) => {
        const token = response.data?.token;

        console.log(token)

        if (!token) {
          throw new Error(
            "CSRF token missing from server response."
          );
        }

        csrfToken = token;
        return csrfToken;
      })
      .finally(() => {
        csrfRequest = null;
      });
  }

  return csrfRequest;
}

// Attach CSRF token to state-changing requests
api.interceptors.request.use(async (config) => {
  const method = (config.method || "get").toLowerCase();

  if (STATE_CHANGING_METHODS.has(method)) {
    const token = await getCsrfToken();

    config.headers = config.headers || {};
    config.headers[CSRF_HEADER_NAME] = token;
  }

  return config;
});

// Salon API methods
export const salonApi = {
  getCategories: () =>
    api.get("/api/v1/categories"),

  getServices: () =>
    api.get("/api/v1/services"),

  getSalonDetails: () =>
    api.get("/api/v1/salon"),

  updateSalonDetails: (data) =>
    api.put("/api/v1/admin/salon", data),

  updateOnlineBooking: (enabled) =>
    api.patch("/api/v1/admin/salon/online-booking", {
      enabled,
    }),

  getAdminServices: () =>
    api.get("/api/v1/admin/services"),

  getPendingBookings: () =>
    api.get("/api/v1/admin/bookings/pending"),

  getBookingsByDate: (date) =>
    api.get("/api/v1/admin/bookings/date", {
      params: { date },
    }),

  getActionableBookings: () =>
    api.get("/api/v1/admin/bookings/actionable"),
};
