
import { useState } from "react";
import { LockKeyhole, Eye, EyeOff, Save } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { changeCustomerPassword } from "../../../services/customerPasswordService";
import "./CustomerPassword.css";

export default function CustomerPassword() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [visible, setVisible] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  }

  function toggleVisibility(field) {
    setVisible((previous) => ({
      ...previous,
      [field]: !previous[field],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (form.newPassword.length < 8 || form.newPassword.length > 72) {
      setError("New password must contain 8 to 72 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    if (form.currentPassword === form.newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    try {
      setSaving(true);

      await changeCustomerPassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      navigate("/login?role=customer", { replace: true });
      
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to change password. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    { name: "currentPassword", label: "Current Password", key: "current" },
    { name: "newPassword", label: "New Password", key: "new" },
    { name: "confirmPassword", label: "Confirm New Password", key: "confirm" },
  ];

  return (
    <section className="customer-password">
      <header className="customer-password-header">
        <div>
          <LockKeyhole size={21} />
          <h2>Change Password</h2>
        </div>
      </header>

      <form onSubmit={handleSubmit}>
        {fields.map((field) => (
          <div className="password-field" key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>

            <div className="password-input-wrapper">
              <input
                id={field.name}
                name={field.name}
                type={visible[field.key] ? "text" : "password"}
                value={form[field.name]}
                onChange={handleChange}
                autoComplete="off"
                required
                maxLength={72}
              />

              <button
                type="button"
                className="password-visibility"
                onClick={() => toggleVisibility(field.key)}
                aria-label={
                  visible[field.key] ? "Hide password" : "Show password"
                }
              >
                {visible[field.key] ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        ))}

        <p className="password-hint">
          New password must contain at least 8 characters.
        </p>

        {error && <p className="password-error" role="alert">{error}</p>}
        {success && <p className="password-success" role="status">{success}</p>}

        <button
          type="submit"
          className="password-submit"
          disabled={saving}
        >
          <Save size={16} />
          {saving ? "Updating..." : "Update Password"}
        </button>
      </form>
    </section>
  );
}
