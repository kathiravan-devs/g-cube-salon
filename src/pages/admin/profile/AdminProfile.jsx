import { useCallback, useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Pencil,
  Save,
  X,
  RefreshCw,
} from "lucide-react";

import {
  getAdminProfile,
  updateAdminProfile,
} from "../../../services/adminProfileService";

import "./AdminProfile.css";

export default function AdminProfile() {
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getAdminProfile();
      setProfile(data);
      setName(data.name || "");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load admin profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleEdit = () => {
    setName(profile.name || "");
    setEditing(true);
    setError("");
    setSuccess("");
  };

  const handleCancel = () => {
    setName(profile.name || "");
    setEditing(false);
    setError("");
  };

  const handleSave = async (event) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setError("Name must be between 2 and 100 characters.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updatedProfile = await updateAdminProfile({ name: trimmedName });

      setProfile(updatedProfile);
      setName(updatedProfile.name);
      setEditing(false);
      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-profile-loading">
        <RefreshCw className="spinning" size={22} />
        <p>Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="admin-profile-error" role="alert">
        <p>{error || "Profile information unavailable."}</p>
        <button type="button" onClick={loadProfile} disabled={loading}>
          <RefreshCw size={15} />
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="admin-profile-page">
      <div className="admin-profile-header">
        <div>
          <span className="admin-profile-eyebrow">ACCOUNT SETTINGS</span>
          <h1>My Profile</h1>
          <p>View and manage your administrator information.</p>
        </div>

        {!editing && (
          <button
            type="button"
            className="admin-profile-edit-btn"
            onClick={handleEdit}
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        )}
      </div>

      {error && (
        <div className="admin-profile-alert error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="admin-profile-alert success" role="status">
          {success}
        </div>
      )}

      <div className="admin-profile-card">
        <div className="admin-profile-banner">
          <div className="admin-profile-avatar">
            <UserRound size={38} />
          </div>
          <div>
            <h2>{profile.name}</h2>
            <span>Administrator</span>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="admin-profile-details">
            <div className="admin-profile-field">
              <label htmlFor="admin-name">
                <UserRound size={16} />
                Full Name
              </label>

              {editing ? (
                <input
                  id="admin-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  minLength={2}
                  maxLength={100}
                  required
                  autoComplete="name"
                />
              ) : (
                <p>{profile.name}</p>
              )}
            </div>

            <div className="admin-profile-field">
              <label htmlFor="admin-email">
                <Mail size={16} />
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                value={profile.email}
                readOnly
                disabled
              />
              <small>
                Email is used for administrator login and cannot be changed here.
              </small>
            </div>
          </div>

          {editing && (
            <div className="admin-profile-actions">
              <button
                type="button"
                className="admin-profile-cancel-btn"
                onClick={handleCancel}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                className="admin-profile-save-btn"
                disabled={saving}
              >
                {saving ? (
                  <RefreshCw size={16} className="spinning" />
                ) : (
                  <Save size={16} />
                )}
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </form>

        <div className="admin-profile-footer">
          Administrator account information
        </div>
      </div>
    </section>
  );
}
