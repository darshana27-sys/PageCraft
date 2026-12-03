import React, { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import "../styles/dashboard/Settings.css";

function Settings({ setPage }) {
  const [name, setName] = useState("User");
  const [email, setEmail] = useState("user@example.com");

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <div className="dashboard">

      <Sidebar
        setPage={setPage}
        currentPage="settings"
      />

      <div className="dashboard-main">

        <Topbar />

        <main className="settings-page">

          {/* Header */}
          <div className="settings-header">
            <div>
              <h1>Settings</h1>
              <p>
                Manage your account and personal information.
              </p>
            </div>
          </div>


          {/* Profile */}
          <section className="settings-card">

            <div className="settings-card-header">
              <h2>Profile</h2>
              <p>
                Update your personal information.
              </p>
            </div>

            <div className="settings-form">

              <div className="form-group">
                <label>Name</label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </div>


              <div className="form-group">
                <label>Email</label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

            </div>

          </section>


          {/* Account */}
          <section className="settings-card">

            <div className="settings-card-header">
              <h2>Account</h2>
              <p>
                Manage your account security.
              </p>
            </div>

            <button className="secondary-settings-button">
              Change Password
            </button>

          </section>


          {/* Save */}
          <div className="settings-save">

            <button
              className="save-settings-button"
              onClick={handleSave}
            >
              Save Changes
            </button>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Settings;