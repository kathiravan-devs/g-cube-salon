import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, House, Lock, LogIn, Mail } from 'lucide-react';
import { MdAdminPanelSettings } from 'react-icons/md';

import { AuthError } from './authService';
import { useAdminAuth } from '../../../context/useAdminAuth';
import './AdminLogin.css';

const LOGO_SRC = '/logo/logo.png';
const DASHBOARD_PATH = '/admin/dashboard';
const FORGOT_PASSWORD_PATH = '/admin/forgot-password';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// The login form only checks that both fields are filled in and the email looks valid.
// Password rules (length etc.) are the server's job, not the login form's.
function validate({ email, password }) {
  const errors = {};

  if (!email.trim()) {
    errors.email = 'Enter your admin email.';
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Enter a valid email, like name@example.com.';
  }

  if (!password) {
    errors.password = 'Enter your password.';
  }

  return errors;
}

// One input with a left icon, an optional right-hand button and an error message.
function Field({ id, label, icon, trailing, error, ...inputProps }) {
  return (
    <div>
      <div className={`gc-field ${error ? 'is-invalid' : ''}`}>
        <span className="gc-field__icon" aria-hidden="true">
          {icon}
        </span>

        <input
          id={id}
          className="gc-field__input"
          placeholder={label}
          aria-label={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...inputProps}
        />

        {trailing}
      </div>

      {error && (
        <p id={`${id}-error`} className="gc-field__error">
          {error}
        </p>
      )}
    </div>
  );
}

export default function AdminLogin({salonData}) {

  const { login } = useAdminAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Works for both inputs because each one has a `name`.
  // Typing in a field clears that field's error.
  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: '' }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget; // read now: it is empty after the first await

    const found = validate(values);
    setErrors(found);
    setFormError('');

    // Errors are added in field order, so the first key is the first invalid field.
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    setLoading(true);

    try {
      await login({
        email: values.email.trim(),
        password: values.password,
        remember,
      });

      // Back to the page that sent the user here, otherwise the dashboard.
      navigate(location.state?.from?.pathname || DASHBOARD_PATH, { replace: true });
    } catch (error) {
      setFormError(
        error instanceof AuthError ? error.message : 'Could not sign in. Try again.'
      );

      // Wrong credentials: clear the password and put the cursor back in it.
      if (error?.status === 401 || error?.status === 403) {
        setValues((previous) => ({ ...previous, password: '' }));
        form.elements.password.focus();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="gc-login">
      <main className="gc-login__main">
        {/* Left: brand + salon photo */}
        <section className="gc-hero">
          <div className="gc-hero__content">
            {/* alt="" because the salon name is written out right below the logo */}
            <img className="gc-mark gc-hero__mark" src={LOGO_SRC} alt="" />

            <p className="gc-wordmark gc-wordmark--hero">{salonData?.name}</p>
            <p className="gc-tagline">Look Good • Feel Great</p>

            <h1 className="gc-hero__title">
              Salon <span>Admin Portal</span>
            </h1>
            <p className="gc-hero__text">Manage your salon with ease.</p>
          </div>
        </section>

        {/* Right: login card */}
        <section className="gc-panel" aria-labelledby="admin-login-title">
          <div className="gc-card">
            <header className="gc-card__brand">
              <img className="gc-mark gc-card__mark" src={LOGO_SRC} alt="" />
              <p className="gc-wordmark gc-wordmark--card">{salonData?.name}</p>
              <span className="gc-card__rule" aria-hidden="true" />
            </header>

            <h2 id="admin-login-title" className="gc-card__title">
              Admin Login
            </h2>
            <p className="gc-card__subtitle">
              Sign in to access your salon dashboard
            </p>

            <form className="gc-form" onSubmit={handleSubmit} noValidate>
              {formError && (
                <div className="gc-alert" role="alert">
                  {formError}
                </div>
              )}

              <Field
                id="admin-email"
                name="email"
                type="email"
                label="Admin Email"
                icon={<Mail />}
                autoComplete="username"
                maxLength={254}
                value={values.email}
                onChange={handleChange}
                readOnly={loading}
                error={errors.email}
              />

              <Field
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                label="Password"
                icon={<Lock />}
                autoComplete="current-password"
                maxLength={128}
                value={values.password}
                onChange={handleChange}
                readOnly={loading}
                error={errors.password}
                trailing={
                  <button
                    type="button"
                    className="gc-field__toggle"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <Eye /> : <EyeOff />}
                  </button>
                }
              />

              <div className="gc-form__row">
                <label className="gc-check">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                  />
                  <span>Remember me</span>
                </label>

                <Link className="gc-link" to={FORGOT_PASSWORD_PATH}>
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="gc-btn gc-btn--primary"
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className="gc-spinner" aria-hidden="true" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <LogIn />
                  </>
                )}
              </button>
            </form>

            <div className="gc-divider" aria-hidden="true">
              <span>or</span>
            </div>

            <Link className="gc-btn gc-btn--outline" to="/">
              <House />
              Back to Website
            </Link>
          </div>
        </section>
      </main>

      <footer className="gc-footer">
        <MdAdminPanelSettings className="gc-footer__icon" />
        <span className="gc-footer__brand">{salonData?.name}</span>
        <span aria-hidden="true">•</span>
        <span>Admin Panel</span>
      </footer>
    </div>
  );
}