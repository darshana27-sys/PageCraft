import React from "react";
import "../../styles/dashboard/Sidebar.css";

function Sidebar({ setPage, currentPage = "dashboard" }) {

  return (
    <aside className="dashboard-sidebar">

      <div className="sidebar-logo">

        <div className="logo-icon">
          P
        </div>

        <span>
          Pagecraft
        </span>

      </div>

      <nav className="sidebar-navigation">

        <button
  className={`sidebar-item ${
    currentPage === "dashboard" ? "active" : ""
  }`}
  onClick={() => setPage("dashboard")}
>
          <span className="sidebar-icon">
            ⌂
          </span>

          <span>
            Dashboard
          </span>
        </button>

        <button
  className={`sidebar-item ${
    currentPage === "portfolios" ? "active" : ""
  }`}
  onClick={() => setPage("portfolios")}
>
  <span className="sidebar-icon">
    ◇
  </span>

  <span>
    MyPortfolios
  </span>
</button>
          

        <button
  className={`sidebar-item ${
    currentPage === "templates" ? "active" : ""
  }`}
  onClick={() => setPage("templates")}
>
  <span className="sidebar-icon">
    ◇
  </span>

  <span>
    Templates
  </span>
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
    ⚙
  </span>

  <span>
    Settings
  </span>
</button>


        <div className="sidebar-user">

          <div className="sidebar-user-avatar">
            M
          </div>

          <div className="sidebar-user-info">
            <strong>
              User
            </strong>

            <span>
              Free Plan
            </span>
          </div>

          <span className="sidebar-user-more">
            ⋮
          </span>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;