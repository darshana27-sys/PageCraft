import React from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

import "../styles/dashboard/Dashboard.css";

// ========================================
// TEMPORARY MOCK DATA
// Later this will come from the backend API
// ========================================

const dashboardStats = {
  totalPortfolios: 4,
  published: 2,
  totalViews: 1248,
  drafts: 2,
};


const recentPortfolios = [
  {
    id: 1,
    title: "My Developer Portfolio",
    role: "Full Stack Developer",
    initial: "E",
    status: "Published",
    lastEdited: "2 hours ago",
    views: 420,
    previewStyle: "purple-preview",
  },

  {
    id: 2,
    title: "Creative Portfolio",
    role: "UI/UX Designer",
    initial: "A",
    status: "Draft",
    lastEdited: "yesterday",
    views: 0,
    previewStyle: "blue-preview",
  },

  {
    id: 3,
    title: "Minimal Portfolio",
    role: "Software Engineer",
    initial: "M",
    status: "Published",
    lastEdited: "3 days ago",
    views: 828,
    previewStyle: "green-preview",
  },
];


function Dashboard({ setPage }) {

  return (
    <div className="dashboard">

      {/* ================================
          SIDEBAR
      ================================= */}

      <Sidebar
  setPage={setPage}
  currentPage="dashboard"
/>


      {/* ================================
          MAIN
      ================================= */}

      <div className="dashboard-main">

        <Topbar />


        {/* ================================
            CONTENT
        ================================= */}

        <main className="dashboard-content">


          {/* ================================
              HEADER
          ================================= */}

          <div className="dashboard-header">

            <div>

              <h1>
                Dashboard
              </h1>

              <p>
                Manage your portfolios and track your work.
              </p>

            </div>


            <button
              className="create-portfolio-button"
              onClick={() => setPage("editor")}
            >
              + Create Portfolio
            </button>

          </div>



          {/* ================================
              STATS
          ================================= */}

          <div className="stats-grid">


            {/* TOTAL PORTFOLIOS */}

            <div className="stat-card">

              <div className="stat-icon purple">
                ▣
              </div>

              <div>

                <p>
                  Total Portfolios
                </p>

                <h2>
                  {dashboardStats.totalPortfolios}
                </h2>

              </div>

            </div>


            {/* PUBLISHED */}

            <div className="stat-card">

              <div className="stat-icon blue">
                ◉
              </div>

              <div>

                <p>
                  Published
                </p>

                <h2>
                  {dashboardStats.published}
                </h2>

              </div>

            </div>


            {/* TOTAL VIEWS */}

            <div className="stat-card">

              <div className="stat-icon green">
                ↗
              </div>

              <div>

                <p>
                  Total Views
                </p>

                <h2>
                  {dashboardStats.totalViews.toLocaleString()}
                </h2>

              </div>

            </div>


            {/* DRAFTS */}

            <div className="stat-card">

              <div className="stat-icon orange">
                ✎
              </div>

              <div>

                <p>
                  Drafts
                </p>

                <h2>
                  {dashboardStats.drafts}
                </h2>

              </div>

            </div>

          </div>



          {/* ================================
              RECENT PORTFOLIOS
          ================================= */}

          <section className="portfolio-section-dashboard">


            <div className="section-heading">

              <div>

                <h2>
                  Recent Portfolios
                </h2>

                <p>
                  Your recently created and edited portfolios.
                </p>

              </div>


              <button
  className="view-all-button"
  onClick={() => setPage("portfolios")}
>
  View All
</button>

            </div>



            {/* PORTFOLIO GRID */}

            <div className="portfolio-grid">

              {recentPortfolios.map((portfolio) => (

                <div
                  className="portfolio-card"
                  key={portfolio.id}
                >


                  {/* PREVIEW */}

                  <div
                    className={`portfolio-card-preview ${portfolio.previewStyle}`}
                  >

                    <div className="preview-content">

                      <div className="preview-avatar">
                        {portfolio.initial}
                      </div>


                      <div>

                        <strong>
                          {portfolio.title}
                        </strong>

                        <span>
                          {portfolio.role}
                        </span>

                      </div>

                    </div>

                  </div>



                  {/* BODY */}

                  <div className="portfolio-card-body">

                    <div>

                      <h3>
                        {portfolio.title}
                      </h3>

                      <p>
                        Last edited {portfolio.lastEdited}
                      </p>

                    </div>


                    <span
                      className={`status ${
                        portfolio.status.toLowerCase()
                      }`}
                    >
                      {portfolio.status}
                    </span>

                  </div>



                  {/* ACTIONS */}

                  <div className="portfolio-card-actions">

                    <button
                      className="edit-button"
                      onClick={() => setPage("editor")}
                    >
                      Edit
                    </button>


                    <button className="more-button">
                      ⋮
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </section>



          {/* ================================
              QUICK ACTIONS
          ================================= */}

          <section className="quick-actions-section">


            <div className="section-heading">

              <div>

                <h2>
                  Quick Actions
                </h2>

                <p>
                  Get started with your portfolio.
                </p>

              </div>

            </div>



            <div className="quick-actions-grid">


              {/* CREATE PORTFOLIO */}

              <button
                className="quick-action-card"
                onClick={() => setPage("editor")}
              >

                <div className="quick-action-icon">
                  +
                </div>

                <div>

                  <h3>
                    Create Portfolio
                  </h3>

                  <p>
                    Start a new portfolio from scratch.
                  </p>

                </div>

                <span>
                  →
                </span>

              </button>



              {/* TEMPLATE */}

              <button className="quick-action-card">

                <div className="quick-action-icon">
                  ◇
                </div>

                <div>

                  <h3>
                    Choose Template
                  </h3>

                  <p>
                    Pick a professional portfolio template.
                  </p>

                </div>

                <span>
                  →
                </span>

              </button>



              {/* HELP */}

              <button className="quick-action-card">

                <div className="quick-action-icon">
                  ?
                </div>

                <div>

                  <h3>
                    Need Help?
                  </h3>

                  <p>
                    Learn how to create your portfolio.
                  </p>

                </div>

                <span>
                  →
                </span>

              </button>

            </div>

          </section>


        </main>

      </div>

    </div>
  );
}


export default Dashboard;