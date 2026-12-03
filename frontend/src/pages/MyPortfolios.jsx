import React from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

import "../styles/dashboard/MyPortfolios.css";


const portfolios = [
  {
    id: 1,
    title: "My Developer Portfolio",
    role: "Full Stack Developer",
    initial: "E",
    status: "Published",
    views: 420,
    lastEdited: "2 hours ago",
    previewStyle: "purple-preview",
  },

  {
    id: 2,
    title: "Creative Portfolio",
    role: "UI/UX Designer",
    initial: "A",
    status: "Draft",
    views: 0,
    lastEdited: "Yesterday",
    previewStyle: "blue-preview",
  },

  {
    id: 3,
    title: "Minimal Portfolio",
    role: "Software Engineer",
    initial: "M",
    status: "Published",
    views: 828,
    lastEdited: "3 days ago",
    previewStyle: "green-preview",
  },

  {
    id: 4,
    title: "Frontend Portfolio",
    role: "Frontend Developer",
    initial: "R",
    status: "Draft",
    views: 0,
    lastEdited: "5 days ago",
    previewStyle: "orange-preview",
  },
];


function MyPortfolios({ setPage }) {

  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <Sidebar
        setPage={setPage}
        currentPage="portfolios"
      />


      {/* MAIN */}

      <div className="dashboard-main">

        {/* TOPBAR
            This contains the ONLY search bar */}

        <Topbar />


        <main className="dashboard-content">


          {/* HEADER */}

          <div className="my-portfolios-header">

            <div>

              <h1>
                My Portfolios
              </h1>

              <p>
                Manage all your portfolios in one place.
              </p>

            </div>


            <button
              className="create-portfolio-button"
              onClick={() => setPage("editor")}
            >
              + Create Portfolio
            </button>

          </div>



          {/* PORTFOLIO COUNT */}

          <div className="portfolio-toolbar">

            <div className="portfolio-count">

              <strong>
                {portfolios.length}
              </strong>

              <span>
                portfolios
              </span>

            </div>

          </div>



          {/* PORTFOLIOS */}

          <div className="all-portfolios-grid">

            {portfolios.map((portfolio) => (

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
                    className={`status ${portfolio.status.toLowerCase()}`}
                  >
                    {portfolio.status}
                  </span>

                </div>



                {/* DETAILS */}

                <div className="portfolio-card-details">

                  <span>
                    👁 {portfolio.views} views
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

        </main>

      </div>

    </div>
  );
}


export default MyPortfolios;