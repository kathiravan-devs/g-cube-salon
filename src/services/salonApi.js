import axios from "axios";

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
).replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

const CSRF_COOKIE_NAME = "XSRF-TOKEN";
const CSRF_HEADER_NAME = "X-XSRF-TOKEN";
const CSRF_URL = "/api/v1/auth/csrf";
const STATE_CHANGING_METHODS = new Set(["post", "put", "patch", "delete"]);

let csrfRequest = null;

function readCookie(name) {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${name}=`));

  if (!cookie) return null;

  return decodeURIComponent(cookie.substring(name.length + 1));
}

async function getCsrfToken() {
  let token = readCookie(CSRF_COOKIE_NAME);

  if (token) return token;

  if (!csrfRequest) {
    csrfRequest = api
      .get(CSRF_URL)
      .finally(() => {
        csrfRequest = null;
      });
  }

  await csrfRequest;

  token = readCookie(CSRF_COOKIE_NAME);

  if (!token) {
    throw new Error("Unable to obtain the CSRF token from the server.");
  }

  return token;
}

api.interceptors.request.use(async (config) => {
  const method = (config.method || "get").toLowerCase();

  if (STATE_CHANGING_METHODS.has(method)) {
    const csrfToken = await getCsrfToken();

    config.headers = config.headers || {};
    config.headers[CSRF_HEADER_NAME] = csrfToken;
  }

  return config;
});

export const salonApi = {
  getCategories: () => api.get("/api/v1/categories"),

  getServices: () => api.get("/api/v1/services"),

  getSalonDetails: () => api.get("/api/v1/salon"),

  updateSalonDetails: (data) => api.put("/api/v1/admin/salon", data),

  updateOnlineBooking: (enabled) =>
    api.patch("/api/v1/admin/salon/online-booking", {
      enabled,
    }),

  getAdminServices: () => api.get("/api/v1/admin/services"),

  getPendingBookings: () => api.get("/api/v1/admin/bookings/pending"),

  getBookingsByDate: (date) =>
    api.get("/api/v1/admin/bookings/date", {
      params: { date },
    }),

  getActionableBookings: () => api.get("/api/v1/admin/bookings/actionable"),

};
