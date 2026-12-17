import React from "react";
import { getSettings } from "../../utils/portfolioStore";
import "../../styles/dashboard/Sidebar.css";

function Sidebar({ setPage, currentPage = "dashboard" }) {
  const settings = getSettings();
  const displayName = settings.name?.trim() || "User";
  const initial = displayName[0].toUpperCase();

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">P</div>
        <span>Pagecraft</span>
      </div>

      <nav className="sidebar-navigation">
        <button
          className={`sidebar-item ${
            currentPage === "dashboard" ? "active" : ""
          }`}
          onClick={() => setPage("dashboard")}
        >
          <span className="sidebar-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
          </span>
          <span>Dashboard</span>
        </button>

        <button
          className={`sidebar-item ${
            currentPage === "portfolios" ? "active" : ""
          }`}
          onClick={() => setPage("portfolios")}
        >
          <span className="sidebar-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="16" rx="2.5" />
              <path d="M3 9h18M9 9v11" />
            </svg>
          </span>
          <span>My Portfolios</span>
        </button>

        <button
          className={`sidebar-item ${
            currentPage === "templates" ? "active" : ""
          }`}
          onClick={() => setPage("templates")}
        >
          <span className="sidebar-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
              <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
            </svg>
          </span>
          <span>Templates</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <button
          className={`sidebar-item ${
            currentPage === "settings" ? "active" : ""
          }`}
          onClick={() => setPage("settings")}
        >
          <span className="sidebar-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.79 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </span>
          <span>Settings</span>
        </button>

        <button
          type="button"
          className={`sidebar-user ${
            currentPage === "settings" ? "active-user" : ""
          }`}
          onClick={() => setPage("settings")}
          title="Open profile & workspace settings"
        >
          <div className="sidebar-user-avatar">{initial}</div>
          <div className="sidebar-user-info">
            <strong>{displayName}</strong>
            <span>Workspace · Settings</span>
          </div>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
