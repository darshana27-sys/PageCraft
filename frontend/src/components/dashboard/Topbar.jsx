import React from "react";
import "../../styles/dashboard/Topbar.css";

function Topbar() {
  return (
    <header className="dashboard-topbar">

      <div className="search-box">
        <span className="search-icon">
          ⌕
        </span>

        <input
          type="text"
          placeholder="Search portfolios..."
        />
      </div>

      <div className="topbar-actions">

        <button className="notification-button">
          ♧
          <span className="notification-dot"></span>
        </button>

        <div className="dashboard-avatar">
          M
        </div>

      </div>

    </header>
  );
}

export default Topbar;