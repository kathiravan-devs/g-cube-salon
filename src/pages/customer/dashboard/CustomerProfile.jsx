
import { useEffect, useState } from "react";
import { UserRound, Pencil, Save, X } from "lucide-react";

import {
  getCustomerProfile,
  updateCustomerProfile,
} from "../../../services/customerProfileService";

import './CustomerProfile.css'

export default function CustomerProfile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        const data = await getCustomerProfile();

        if (active) {
          setProfile(data);
          setForm({ name: data.name, phone: data.phone });
        }
      } catch {
        if (active) setError("Unable to load your profile.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSave(event) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const updated = await updateCustomerProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
      });

      setProfile(updated);
      setForm({ name: updated.name, phone: updated.phone });
      setEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update your profile."
      );
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setForm({ name: profile.name, phone: profile.phone });
    setEditing(false);
    setError("");
    setSuccess("");
  }

  if (loading) return <p>Loading profile...</p>;

  if (!profile) {
    return <p role="alert">{error || "Profile unavailable."}</p>;
  }

  return (
    <section className="customer-profile">
      <div className="customer-profile-header">
        <div>
          <UserRound size={22} />
          <h2>Personal Details</h2>
        </div>

        {!editing && (
          <button type="button" onClick={() => setEditing(true)}>
            <Pencil size={16} />
            Edit
          </button>
        )}
      </div>

      <form onSubmit={handleSave}>
        <label>
          Full Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={!editing}
            minLength={2}
            maxLength={100}
            required
          />
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            disabled={!editing}
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            required
          />
        </label>

        <label>
          Username
          <input
            type="text"
            value={profile.username}
            disabled
          />
        </label>

        <label>
          Member Since
          <input
            type="text"
            value={new Date(profile.createdAt).toLocaleDateString()}
            disabled
          />
        </label>

        {editing && (
          <div className="customer-profile-actions">
            <button type="submit" disabled={saving}>
              <Save size={16} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button type="button" onClick={handleCancel} disabled={saving}>
              <X size={16} />
              Cancel
            </button>
          </div>
        )}
      </form>

      {error && <p role="alert">{error}</p>}
      {success && <p role="status">{success}</p>}
    </section>
  );
}
