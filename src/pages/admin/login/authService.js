// -----------------------------------------------------------------
// The only file that talks to the backend login API.
// If your API is different, change LOGIN_URL and the response names
// inside loginAdmin(). The login page itself does not need changes.
// -----------------------------------------------------------------
const LOGIN_URL = 'http://localhost:8080/login'; // POST { email, password, remember } -> { token }
const TOKEN_KEY = 'gcube_admin_token';
const EMAIL_KEY = 'gcube_admin_email';

export class AuthError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
  }
}

// Each message says what went wrong and what to do.
// 401 and 403 use the same text, so nobody can find out which emails exist.
function messageFor(status) {
  if (status === 400 || status === 422) return 'Email or password is not valid. Check both and try again.';
  if (status === 401 || status === 403) return 'Email or password is incorrect. Check both and try again.';
  if (status === 429) return 'Too many attempts. Wait a few minutes, then try again.';
  if (status >= 500) return 'The server has a problem. Try again in a moment.';
  return 'Could not sign in. Try again.';
}


export async function loginAdmin({ email, password, remember }) {
  let response;

  const userName = "Bravo";

  try {
    response = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/plain, application/json'
      },
      body: JSON.stringify({ userName, password })
    });
  } catch {
    throw new AuthError(
      'Cannot reach the server. Check your connection and try again.'
    );
  }

  const token = await response.text();

  if (!response.ok) {
    throw new AuthError(messageFor(response.status), response.status);
  }

  if (!token || !token.trim()) {
    throw new AuthError('Login succeeded, but the server did not return a token.');
  }

  console.log(token)

  saveSession(token.trim(), email, remember);

  return { token: token.trim() };
}


// Remember me ON  -> token stays after the browser closes (localStorage) and the email is saved.
// Remember me OFF -> token is removed when the tab closes (sessionStorage).
// The password is never saved anywhere.
function saveSession(token, email, remember) {
  try {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    if (token) (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);

    if (remember) localStorage.setItem(EMAIL_KEY, email);
    else localStorage.removeItem(EMAIL_KEY);
  } catch {
    // Storage can be blocked (for example in private mode). The login worked, so ignore it.
  }
}

export function getRememberedEmail() {
  try {
    return localStorage.getItem(EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

// Use this on your dashboard pages and API calls.
export function getToken() {
  try {
    return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}
