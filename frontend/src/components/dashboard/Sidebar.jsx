import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import "../../styles/dashboard/Sidebar.css";

function Sidebar({ setPage, currentPage = "dashboard" }) {

  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

const displayName =
  user.name ||
  user.firstName ||
  user.username ||
  user.email?.split("@")[0] ||
  "User";

  const initial = displayName.charAt(0).toUpperCase();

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
        <div className="sidebar-account">
        <button
          type="button"
          className="sidebar-user"
          onClick={() => setShowAccountMenu(!showAccountMenu)}
          title="Open profile & workspace settings"
        >
          <div className="sidebar-user-avatar">{initial}</div>
          <div className="sidebar-user-info">
            <strong>{displayName}</strong>
            <span>Workspace · Settings</span>
          </div>
          <span className="sidebar-user-more">
            <ChevronDown size={14} aria-hidden="true" />
          </span>
        </button>
        {showAccountMenu && (
  <div className="sidebar-account-menu">
    <button
      onClick={() => {
        setShowAccountMenu(false);
        setPage("settings");
      }}
    >
      Profile & Settings
    </button>

    <button
      onClick={() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }}
    >
      Logout
    </button>
  </div>
)}
</div>
      </div>
    </aside>
  );
}

export default Sidebar;
