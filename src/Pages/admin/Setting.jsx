import React, { useState } from "react";
import "../../assets/css/admin.css"; // ensure this pulls in admin.css

export default function AdminSetting() {
  const [general, setGeneral] = useState({
    adminName: "SpotSaver Admin",
    supportEmail: "support@spotsaver.com",
    timezone: "Asia/Kolkata",
  });

  const [platform, setPlatform] = useState({
    defaultCity: "Pune",
    defaultLanguage: "en",
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: 30, // minutes
  });

  const handleGeneralSubmit = (e) => {
    e.preventDefault();
    // TODO: call API to save admin general settings
    alert("Admin general settings saved.");
  };

  const handlePlatformSubmit = (e) => {
    e.preventDefault();
    // TODO: call API to save platform settings
    alert("Platform settings saved.");
  };

  const handleSecuritySubmit = (e) => {
    e.preventDefault();
    // TODO: call API to save security settings
    alert("Security settings saved.");
  };

  return (
    <>
      {/* Page header */}
      <div className="admin-page-header">
        <h2 className="admin-page-title">Admin Settings</h2>
        <p className="admin-page-subtitle">
          Update SpotSaver admin profile, platform defaults and security.
        </p>
      </div>

      {/* Admin Profile / General */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">Admin Profile</h3>
        </div>

        <form onSubmit={handleGeneralSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
            }}
          >
            <div>
              <label style={{ fontSize: "0.8rem", color: "#4b5563" }}>
                Admin Display Name
              </label>
              <input
                type="text"
                value={general.adminName}
                onChange={(e) =>
                  setGeneral({ ...general, adminName: e.target.value })
                }
                className="admin-search-input"
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.8rem", color: "#4b5563" }}>
                Support Email
              </label>
              <input
                type="email"
                value={general.supportEmail}
                onChange={(e) =>
                  setGeneral({ ...general, supportEmail: e.target.value })
                }
                className="admin-search-input"
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.8rem", color: "#4b5563" }}>
                Timezone
              </label>
              <select
                value={general.timezone}
                onChange={(e) =>
                  setGeneral({ ...general, timezone: e.target.value })
                }
                className="admin-select"
                style={{ width: "100%" }}
              >
                <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                <option value="UTC">UTC</option>
              </select>
            </div>
          </div>

          <div
            className="admin-controls-row"
            style={{ marginTop: 16, justifyContent: "flex-end" }}
          >
            <button
              type="submit"
              className="admin-btn admin-btn-primary admin-btn-small"
            >
              Save Profile
            </button>
          </div>
        </form>
      </section>

      {/* Platform defaults */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">Platform Defaults</h3>
        </div>

        <form onSubmit={handlePlatformSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "12px",
            }}
          >
            <div>
              <label style={{ fontSize: "0.8rem", color: "#4b5563" }}>
                Default City
              </label>
              <input
                type="text"
                value={platform.defaultCity}
                onChange={(e) =>
                  setPlatform({ ...platform, defaultCity: e.target.value })
                }
                className="admin-search-input"
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.8rem", color: "#4b5563" }}>
                Default Language (code)
              </label>
              <select
                value={platform.defaultLanguage}
                onChange={(e) =>
                  setPlatform({
                    ...platform,
                    defaultLanguage: e.target.value,
                  })
                }
                className="admin-select"
                style={{ width: "100%" }}
              >
                <option value="en">English (en)</option>
                {/* agar Hindi ya aur languages add karni ho to yahan options add karo */}
              </select>
            </div>
          </div>

          <p
            className="admin-cell-sub"
            style={{ marginTop: 8, maxWidth: 480 }}
          >
            Ye defaults SpotSaver app me new bookings / slots ke liye
            pre‑selected city / language ke liye use ho sakte hain.
          </p>

          <div
            className="admin-controls-row"
            style={{ marginTop: 16, justifyContent: "flex-end" }}
          >
            <button
              type="submit"
              className="admin-btn admin-btn-primary admin-btn-small"
            >
              Save Platform
            </button>
          </div>
        </form>
      </section>

      {/* Security */}
      <section className="admin-section">
        <div className="admin-section-header">
          <h3 className="admin-section-title">Security</h3>
        </div>

        <form onSubmit={handleSecuritySubmit}>
          <div className="admin-card">
            <p>
              <strong>Session Timeout (minutes)</strong>
            </p>
            <input
              type="number"
              min={5}
              value={security.sessionTimeout}
              onChange={(e) =>
                setSecurity({
                  ...security,
                  sessionTimeout: Number(e.target.value) || 0,
                })
              }
              className="admin-search-input"
              style={{ width: "120px", marginTop: 4 }}
            />

            <p style={{ marginTop: 16 }}>
              <strong>Two-Factor Auth (2FA)</strong>
            </p>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: "0.875rem",
              }}
            >
              <input
                type="checkbox"
                checked={security.twoFactor}
                onChange={(e) =>
                  setSecurity({
                    ...security,
                    twoFactor: e.target.checked,
                  })
                }
              />
              Enable 2FA for admin login (UI only – integrate with backend
              auth).
            </label>
          </div>

          <div
            className="admin-controls-row"
            style={{ marginTop: 16, justifyContent: "flex-end" }}
          >
            <button
              type="submit"
              className="admin-btn admin-btn-primary admin-btn-small"
            >
              Save Security
            </button>
          </div>
        </form>
      </section>
    </>
  );
}
