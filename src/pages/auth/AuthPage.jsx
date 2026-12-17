import { useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Eye,
  EyeOff,
  House,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  UserRound,
  UserPlus,
  Phone,
} from "lucide-react";

import { AuthError } from "../admin/login/authService";
import { useAdminAuth } from "../../context/useAdminAuth";
import { registerCustomer } from "../../services/customerAuthService";

import { useCustomerAuth } from "../../context/useCustomerAuth";

import "../admin/login/AdminLogin.css";
import "./AuthPage.css";

const DASHBOARD_PATH = "/admin/dashboard";
const FORGOT_PASSWORD_PATH = "/admin/forgot-password";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_PATTERN = /^[A-Za-z0-9_]{4,50}$/;
const PHONE_PATTERN = /^\+[1-9]\d{9,14}$/;

function Field({ id, label, icon, trailing, error, ...inputProps }) {
  return (
    <div className="auth-field-wrap">
      <div className={`gc-field ${error ? "is-invalid" : ""}`}>
        <span className="gc-field__icon" aria-hidden="true">{icon}</span>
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
      {error && <p id={`${id}-error`} className="gc-field__error">{error}</p>}
    </div>
  );
}

function getApiError(error, fallback) {
  return error?.response?.data?.message || error?.response?.data?.detail || fallback;
}

export default function AuthPage({ salonData }) {

  const { login } = useAdminAuth();
  const { login: loginCustomerUser } = useCustomerAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();


  const [role, setRole] = useState(
    searchParams.get("role") === "admin" || location.pathname === "/admin/login"
      ? "admin"
      : "customer"
  );
  const [customerMode, setCustomerMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [remember, setRemember] = useState(false);

  const [values, setValues] = useState({
    email: "",
    name: "",
    username: "",
    phone: "+91",
    password: "",
    confirmPassword: "",
  });

  const isRegistering = role === "customer" && customerMode === "register";

  function changeRole(nextRole) {
    setRole(nextRole);
    setFormError("");
    setSuccessMessage("");
    setErrors({});
    setShowPassword(false);
  }

  function changeMode(nextMode) {
    setCustomerMode(nextMode);
    setFormError("");
    setSuccessMessage("");
    setErrors({});
    setValues((current) => ({
      ...current,
      password: "",
      confirmPassword: "",
    }));
    setShowPassword(false);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFormError("");
    setSuccessMessage("");
  }

  function validateAdmin() {
    const next = {};
    if (!values.email.trim()) next.email = "Enter your admin email.";
    else if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!values.password) next.password = "Enter your password.";
    return next;
  }

  function validateCustomerLogin() {
    const next = {};
    if (!values.username.trim()) next.username = "Enter your username.";
    if (!values.password) next.password = "Enter your password.";
    return next;
  }

  function validateRegistration() {
    const next = {};
    if (!values.name.trim()) next.name = "Enter your full name.";
    else if (values.name.trim().length > 100) {
      next.name = "Name must be 100 characters or fewer.";
    }

    if (!values.username.trim()) next.username = "Choose a username.";
    else if (!USERNAME_PATTERN.test(values.username.trim())) {
      next.username = "Use 4–50 letters, numbers or underscores.";
    }

    if (!values.phone.trim()) next.phone = "Enter your phone number.";
    else if (!PHONE_PATTERN.test(values.phone.trim())) {
      next.phone = "Use international format, e.g. +919876543210.";
    }

    if (!values.password) next.password = "Create a password.";
    else if (values.password.length < 8 || values.password.length > 72) {
      next.password = "Password must be 8–72 characters.";
    }

    if (!values.confirmPassword) {
      next.confirmPassword = "Confirm your password.";
    } else if (values.password !== values.confirmPassword) {
      next.confirmPassword = "Passwords do not match.";
    }

    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");

    const nextErrors =
      role === "admin"
        ? validateAdmin()
        : isRegistering
          ? validateRegistration()
          : validateCustomerLogin();

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setLoading(true);
    try {
      if (role === "admin") {
        await login({
          email: values.email.trim(),
          password: values.password,
          remember,
        });
        navigate(location.state?.from?.pathname || DASHBOARD_PATH, {
          replace: true,
        });
        return;
      }

      if (isRegistering) {
        await registerCustomer({
          name: values.name.trim(),
          username: values.username.trim(),
          phone: values.phone.trim(),
          password: values.password,
        });

        setValues((current) => ({
          ...current,
          name: "",
          phone: "",
          password: "",
          confirmPassword: "",
        }));
        setSuccessMessage("Your account has been created. Sign in to continue.");
        setCustomerMode("login");
        setErrors({});
        return;
      }

      await loginCustomerUser({
        username: values.username.trim(),
        password: values.password,
      });

      const destination = location.state?.from;

      navigate(
        destination
          ? `${destination.pathname}${destination.search || ""}${destination.hash || ""}`
          : "/",
        { replace: true }
      );
      
    } catch (error) {
      if (role === "admin" && error instanceof AuthError) {
        setFormError(error.message);
      } else if (error?.response) {
        setFormError(
          getApiError(
            error,
            isRegistering
              ? "Could not create your account. Check your details and try again."
              : "Username or password is incorrect."
          )
        );
      } else {
        setFormError("Cannot reach the server. Check your connection and try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  const title = role === "admin"
    ? "Admin Login"
    : isRegistering
      ? "Create Your Account"
      : "Customer Login";

  const subtitle = role === "admin"
    ? "Sign in to access your salon dashboard"
    : isRegistering
      ? "Create an account to manage your salon visits"
      : "Sign in to continue to G Cube Salon";

  return (
    <div className="gc-login auth-page">
      <main className="gc-login__main">
        <section className="gc-hero auth-hero">
          <div className="gc-hero__content">
            <img className="gc-mark gc-hero__mark" src="/logo/logo.png" alt="" />
            <p className="gc-wordmark gc-wordmark--hero">{salonData?.name || "G Cube Salon"}</p>
            <p className="gc-tagline">Look Good • Feel Great</p>
            <h1 className="gc-hero__title">
              {role === "admin" ? <>Salon <span>Admin Portal</span></> : <>Your Style. <span>Your Time.</span></>}
            </h1>
            <p className="gc-hero__text">
              {role === "admin"
                ? "Manage your salon with ease."
                : "Sign in or create an account for a smoother salon experience."}
            </p>
          </div>
        </section>

        <section className="gc-panel auth-panel" aria-labelledby="auth-title">
          <div className="gc-card auth-card">
            <header className="gc-card__brand">
              <img className="gc-mark gc-card__mark" src="/logo/logo.png" alt="" />
              <p className="gc-wordmark gc-wordmark--card">{salonData?.name || "G Cube Salon"}</p>
              <span className="gc-card__rule" aria-hidden="true" />
            </header>

            <div className="auth-role-tabs" role="tablist" aria-label="Choose account type">
              <button
                type="button"
                role="tab"
                aria-selected={role === "customer"}
                className={role === "customer" ? "auth-role-tab is-active" : "auth-role-tab"}
                onClick={() => changeRole("customer")}
              >
                <UserRound aria-hidden="true" /> Customer
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={role === "admin"}
                className={role === "admin" ? "auth-role-tab is-active" : "auth-role-tab"}
                onClick={() => changeRole("admin")}
              >
                <ShieldCheck aria-hidden="true" /> Admin
              </button>
            </div>

            <h2 id="auth-title" className="gc-card__title">{title}</h2>
            <p className="gc-card__subtitle">{subtitle}</p>

            <form className="gc-form auth-form" onSubmit={handleSubmit} noValidate>
              {formError && <div className="gc-alert" role="alert">{formError}</div>}
              {successMessage && <div className="auth-success" role="status">{successMessage}</div>}

              {role === "admin" ? (
                <>
                  <Field
                    id="auth-admin-email"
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
                    id="auth-admin-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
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
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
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
                    <Link className="gc-link" to={FORGOT_PASSWORD_PATH}>Forgot password?</Link>
                  </div>
                </>
              ) : isRegistering ? (
                <>
                  <Field id="auth-name" name="name" label="Full Name" icon={<UserRound />}
                    autoComplete="name" maxLength={100} value={values.name}
                    onChange={handleChange} readOnly={loading} error={errors.name} />
                  <Field id="auth-username" name="username" label="Username" icon={<UserRound />}
                    autoComplete="username" minLength={4} maxLength={50} value={values.username}
                    onChange={handleChange} readOnly={loading} error={errors.username} />
                  <Field id="auth-phone" name="phone" type="tel" label="Phone (+919876543210)" icon={<Phone />}
                    autoComplete="tel" maxLength={16} value={values.phone}
                    onChange={handleChange} readOnly={loading} error={errors.phone} />
                  <Field id="auth-register-password" name="password"
                    type={showPassword ? "text" : "password"} label="Create Password" icon={<Lock />}
                    autoComplete="new-password" maxLength={72} value={values.password}
                    onChange={handleChange} readOnly={loading} error={errors.password}
                    trailing={
                      <button type="button" className="gc-field__toggle"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? "Hide password" : "Show password"}>
                        {showPassword ? <Eye /> : <EyeOff />}
                      </button>
                    } />
                  <Field id="auth-confirm-password" name="confirmPassword"
                    type={showPassword ? "text" : "password"} label="Confirm Password" icon={<Lock />}
                    autoComplete="new-password" maxLength={72} value={values.confirmPassword}
                    onChange={handleChange} readOnly={loading} error={errors.confirmPassword} />
                </>
              ) : (
                <>
                  <Field id="auth-customer-username" name="username" label="Username"
                    icon={<UserRound />} autoComplete="username" maxLength={50}
                    value={values.username} onChange={handleChange} readOnly={loading}
                    error={errors.username} />
                  <Field id="auth-customer-password" name="password"
                    type={showPassword ? "text" : "password"} label="Password" icon={<Lock />}
                    autoComplete="current-password" maxLength={72} value={values.password}
                    onChange={handleChange} readOnly={loading} error={errors.password}
                    trailing={
                      <button type="button" className="gc-field__toggle"
                        onClick={() => setShowPassword((visible) => !visible)}
                        aria-label={showPassword ? "Hide password" : "Show password"}>
                        {showPassword ? <Eye /> : <EyeOff />}
                      </button>
                    } />
                </>
              )}

              <button type="submit" className="gc-btn gc-btn--primary"
                disabled={loading} aria-busy={loading}>
                {loading ? (
                  <><span className="gc-spinner" aria-hidden="true" /> Please wait...</>
                ) : isRegistering ? (
                  <>Create Account <UserPlus /></>
                ) : (
                  <>Sign In <LogIn /></>
                )}
              </button>
            </form>

            {role === "customer" && (
              <div className="auth-mode-switch">
                {isRegistering ? (
                  <>
                    <span>Already have an account?</span>
                    <button type="button" className="gc-link" onClick={() => changeMode("login")}>
                      Sign in
                    </button>
                  </>
                ) : (
                  <>
                    <span>New to G Cube Salon?</span>
                    <button type="button" className="gc-link" onClick={() => changeMode("register")}>
                      Create an account
                    </button>
                  </>
                )}
              </div>
            )}

            <Link className="gc-btn gc-btn--outline auth-home-link" to="/">
              <House /> Back to Website
            </Link>
          </div>
        </section>
      </main>

      <footer className="gc-footer">
        <ShieldCheck className="gc-footer__icon" />
        <span className="gc-footer__brand">{salonData?.name || "G Cube Salon"}</span>
        <span aria-hidden="true">•</span>
        <span>{role === "admin" ? "Admin Portal" : "Customer Account"}</span>
      </footer>
    </div>
  );
}
