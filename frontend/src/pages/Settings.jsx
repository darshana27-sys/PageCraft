import React, { useEffect, useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import {
  DEFAULT_SETTINGS,
  getSettings,
  saveSettings,
} from "../utils/portfolioStore";

import {
  fetchPortfolios,
  deleteAllPortfoliosApi,
} from "../services/portfolioApi";

import "../styles/dashboard/Settings.css";

function Settings({ setPage, onPortfoliosChange }) {
  const [form, setForm] = useState(() => getSettings());
  const [savedNotice, setSavedNotice] = useState("");
  const [portfolioCount, setPortfolioCount] = useState(0);

    useEffect(() => {
    const loadPortfolios = async () => {
      try {
        const portfolios = await fetchPortfolios();
        setPortfolioCount(portfolios.length);
      } catch (error) {
        console.error("Failed to load portfolios:", error);
      }
    };

    loadPortfolios();
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (savedNotice) setSavedNotice("");
  };

  const handleSave = (e) => {
    e.preventDefault();
    saveSettings(form);
    setSavedNotice("Settings saved.");
  };

  const handleResetDefaults = () => {
    const reset = saveSettings({ ...DEFAULT_SETTINGS });
    setForm(reset);
    setSavedNotice("Reset to default preferences.");
  };

  const handleExportJson = async() => {
    try{
    const portfolios = await fetchPortfolios();
    if (portfolios.length === 0) {
      alert("No portfolios available to export.");
      return;
    }
    const blob = new Blob([JSON.stringify(portfolios, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "pagecraft-portfolios.json";
    link.click();
    URL.revokeObjectURL(url);
  }
  catch (error) {
    console.error("Export failed:", error);
    alert("Failed to export portfolios.");
  }
  };

  const handleClearPortfolios = async () => {
    if (portfolioCount === 0) return;
    if (
      !window.confirm(
        `Delete all ${portfolioCount} saved portfolio(s) from this browser? This cannot be undone.`
      )
    ) {
      return;
    }
    try{
       await deleteAllPortfoliosApi();

    setPortfolioCount(0);
    onPortfoliosChange?.([]);

    setSavedNotice("All portfolios deleted successfully.");
    }catch(error){
          console.error("Failed to delete portfolios:", error);
    setSavedNotice("Failed to delete portfolios. Please try again.");
    }
  };

  return (
    <div className="dashboard">
      <Sidebar setPage={setPage} currentPage="settings" />

      <div className="dashboard-main">
        <Topbar
  setPage={setPage}
  onCreateNew={() => {
    window.location.href = "/editor";
  }}
/>

        <main className="settings-page">
          <div className="settings-header">
            <div>
              <h1>Settings</h1>
              <p>
                Manage your profile details, default editor preferences, and
                local data.
              </p>
            </div>
          </div>

          <form onSubmit={handleSave}>
            {/* Profile Info */}
            <section className="settings-card">
              <div className="settings-card-header">
                <h2>Profile Defaults</h2>
                <p>
                  Used to pre-fill your name, title, and contact info when
                  creating a blank portfolio.
                </p>
              </div>

              <div className="settings-form">
                <div className="form-group">
                  <label htmlFor="settings-name">Full Name</label>
                  <input
                    id="settings-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="e.g. Alex Rivera"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="settings-email">Email</label>
                  <input
                    id="settings-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="e.g. alex@example.com"
                  />
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="settings-role">Default Headline / Role</label>
                  <input
                    id="settings-role"
                    type="text"
                    value={form.role}
                    onChange={(e) => updateField("role", e.target.value)}
                    placeholder="e.g. CS Student · Full-Stack Developer"
                  />
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="settings-bio">Default About Bio</label>
                  <textarea
                    id="settings-bio"
                    rows={3}
                    value={form.bio}
                    onChange={(e) => updateField("bio", e.target.value)}
                    placeholder="Short intro used when starting a new blank portfolio..."
                  />
                </div>
              </div>
            </section>

            {/* Editor Defaults */}
            <section className="settings-card">
              <div className="settings-card-header">
                <h2>Editor Defaults</h2>
                <p>
                  Choose the starting style applied whenever you click Create
                  Blank Portfolio.
                </p>
              </div>

              <div className="settings-form">
                <div className="form-group">
                  <label htmlFor="settings-theme">Default Theme</label>
                  <select
                    id="settings-theme"
                    value={form.defaultTheme}
                    onChange={(e) =>
                      updateField("defaultTheme", e.target.value)
                    }
                  >
                    <option value="albaster">Albaster</option>
                    <option value="sage">Sage & linen</option>
                    <option value="terracotta">Warm Sand</option>
                    <option value="rose">Blush Rose</option>
                    <option value="oceanic">Sky Breeze</option>
                    <option value="slate">Minimal Slate</option>
                    <option value="obsidian">Cyber Grid</option>
                    <option value="midnight">Aurora Velvet</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="settings-font">Default Font</label>
                  <select
                    id="settings-font"
                    value={form.defaultFont}
                    onChange={(e) => updateField("defaultFont", e.target.value)}
                  >
                    <option value="inter">Inter</option>
                    <option value="jakarta">Plus Jakarta</option>
                    <option value="grotesk">Space Grotesk</option>
                    <option value="playfair">Playfair</option>
                    <option value="dmsans">DM Sans</option>
                    <option value="jetbrains">JetBrains Mono</option> 
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="settings-layout">Default Layout</label>
                  <select
                    id="settings-layout"
                    value={form.defaultLayout}
                    onChange={(e) =>
                      updateField("defaultLayout", e.target.value)
                    }
                  >
                    <option value="standard">Standard</option>
                    <option value="sidebar">Split Sidebar</option>
                    <option value="bento">Bento Grid</option>
                    <option value="editorial">Editorial</option>
                    <option value="centered">Centered</option>
                    <option value="compact">Compact</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Local Data & Backup */}
            <section className="settings-card">
              <div className="settings-card-header">
                <h2>Local Data & Backup</h2>
                <p>
                  Your portfolios are stored in this browser (
                  {portfolioCount} saved). Export a backup or clear local
                  storage.
                </p>
              </div>

              <div className="settings-data-actions">
                <button
                  type="button"
                  className="secondary-settings-button"
                  onClick={handleExportJson}
                  disabled={portfolioCount === 0}
                >
                  Export Portfolios (.json)
                </button>

                <button
                  type="button"
                  className="danger-settings-button"
                  onClick={handleClearPortfolios}
                  disabled={portfolioCount === 0}
                >
                  Clear All Portfolios
                </button>
              </div>
            </section>

            {/* Save Bar */}
            <div className="settings-save">
              <div className="settings-save-status">
                {savedNotice && (
                  <span className="settings-saved-pill">{savedNotice}</span>
                )}
              </div>

              <div className="settings-save-buttons">
                <button
                  type="button"
                  className="secondary-settings-button"
                  onClick={handleResetDefaults}
                >
                  Reset Defaults
                </button>
                <button type="submit" className="save-settings-button">
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default Settings;
