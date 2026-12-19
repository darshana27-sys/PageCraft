import React from "react";
import { X } from "lucide-react";
import { getSettings } from "../../utils/portfolioStore";
import "../../styles/dashboard/Topbar.css";

function Topbar({
  searchQuery = "",
  onSearchChange,
  searchPlaceholder = "Search portfolios...",
  setPage,
}) {
  const settings = getSettings();
  const displayName = settings.name?.trim() || "User";
  const initial = displayName[0].toUpperCase();

  return (
    <header className="dashboard-topbar">
      {onSearchChange && (
        <div className="search-box">
          <span className="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
          </span>

          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label={searchPlaceholder}
          />

          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              title="Clear search"
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <div className="topbar-actions">
        <button
          type="button"
          className="dashboard-avatar"
          title={`${displayName} · Settings`}
          onClick={() => setPage?.("settings")}
        >
          {initial}
        </button>
      </div>
    </header>
  );
}

export default Topbar;
