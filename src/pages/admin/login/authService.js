
import { api } from "../../../services/salonApi";

const EMAIL_KEY = "gcube_admin_email";

export class AuthError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "AuthError";
    this.status = status;
  }
}

function messageFor(status) {
  if (status === 400 || status === 422) {
    return "Invalid login details. Check your email and password.";
  }

  if (status === 401 || status === 403) {
    return "Email or password is incorrect.";
  }

  if (status === 429) {
    return "Too many attempts. Try again later.";
  }

  if (status >= 500) {
    return "Server error. Try again later.";
  }

  return "Could not sign in. Try again.";
}

export async function loginAdmin({ email, password, remember }) {
  try {
    const response = await api.post("/api/v1/auth/login", {
      email,
      password,
    });

    // Backend returns AdminUserResponse:
    // { id, name, email }

    if (remember) {
      localStorage.setItem(EMAIL_KEY, email);
    } else {
      localStorage.removeItem(EMAIL_KEY);
    }

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new AuthError(
        messageFor(error.response.status),
        error.response.status
      );
    }


    throw new AuthError(
      "Cannot reach the server. Check your connection."
    );
  }
}

export async function getCurrentAdmin() {
  try {
    const response = await api.get("/api/v1/auth/me");
    return response.data;
  } catch (error) {
    if (error.response?.status === 401 ||
        error.response?.status === 403) {
      return null;
    }

    throw error;
  }
}

export async function logoutAdmin() {
  try {
    await api.post("/api/v1/auth/logout");
  } catch (error) {
    throw new AuthError(error + " Could not log out. Try again.");
  }
}

export function getRememberedEmail() {
  try {
    return localStorage.getItem(EMAIL_KEY) || "";
  } catch {
    return "";
  }
}
