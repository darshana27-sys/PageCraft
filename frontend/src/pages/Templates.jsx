import React, { useState } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

import "../styles/dashboard/Templates.css";


const templates = [
  {
    id: 1,
    name: "Developer Pro",
    category: "Developer",
    description: "Clean and professional portfolio for developers.",
    preview: "developer",
  },

  {
    id: 2,
    name: "Creative Studio",
    category: "Creative",
    description: "Modern portfolio designed for creative professionals.",
    preview: "creative",
  },

  {
    id: 3,
    name: "Minimal",
    category: "Minimal",
    description: "Simple and elegant portfolio with a minimal layout.",
    preview: "minimal",
  },

  {
    id: 4,
    name: "Designer",
    category: "Designer",
    description: "Visual portfolio made for UI/UX designers.",
    preview: "designer",
  },

  {
    id: 5,
    name: "Professional",
    category: "Professional",
    description: "Corporate-style portfolio for professionals.",
    preview: "professional",
  },

  {
    id: 6,
    name: "Dark Tech",
    category: "Developer",
    description: "Bold dark portfolio for modern tech profiles.",
    preview: "dark",
  },
];


function Templates({ setPage }) {

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Developer",
    "Designer",
    "Creative",
    "Minimal",
    "Professional",
  ];


  const filteredTemplates =
    activeCategory === "All"
      ? templates
      : templates.filter(
          (template) => template.category === activeCategory
        );


  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <Sidebar
        setPage={setPage}
        currentPage="templates"
      />


      {/* MAIN */}

      <div className="dashboard-main">

        {/* TOPBAR */}

        <Topbar />


        <main className="templates-page">


          {/* HEADER */}

          <div className="templates-header">

            <div>

              <h1>
                Templates
              </h1>

              <p>
                Choose a template and start building your portfolio.
              </p>

            </div>


            <button
              className="create-portfolio-button"
              onClick={() => setPage("editor")}
            >
              + Create Portfolio
            </button>

          </div>



          {/* CATEGORY FILTER */}

          <div className="template-categories">

            {categories.map((category) => (

              <button
                key={category}
                className={
                  activeCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>

            ))}

          </div>



          {/* TEMPLATE COUNT */}

          <div className="templates-result">

            <h2>
              Explore Templates
            </h2>

            <span>
              {filteredTemplates.length} templates
            </span>

          </div>



          {/* TEMPLATE GRID */}

          <div className="templates-grid">

            {filteredTemplates.map((template) => (

              <div
                className="template-card"
                key={template.id}
              >


                {/* TEMPLATE PREVIEW */}

                <div
                  className={`template-preview ${template.preview}`}
                >

                  {/* Browser top */}

                  <div className="template-browser-bar">

                    <span></span>
                    <span></span>
                    <span></span>

                  </div>


                  {/* Fake portfolio */}

                  <div className="template-preview-content">

                    <div className="template-nav">

                      <strong>
                        Portfolio
                      </strong>

                      <div>
                        About &nbsp; Work &nbsp; Contact
                      </div>

                    </div>


                    <div className="template-hero">

                      <div className="template-avatar">
                        M
                      </div>

                      <div>

                        <h3>
                          Hello, I'm Manasvi
                        </h3>

                        <p>
                          Creative Developer
                        </p>

                      </div>

                    </div>


                    <div className="template-lines">

                      <span></span>
                      <span></span>
                      <span></span>

                    </div>


                    <div className="template-projects">

                      <div></div>
                      <div></div>
                      <div></div>

                    </div>

                  </div>

                </div>



                {/* TEMPLATE INFO */}

                <div className="template-info">

                  <div>

                    <h3>
                      {template.name}
                    </h3>

                    <span className="template-category">
                      {template.category}
                    </span>

                  </div>


                  <p>
                    {template.description}
                  </p>


                  {/* ACTIONS */}

                  <div className="template-actions">

                    <button
                      className="preview-template-button"
                      onClick={() => alert(
                        `Previewing ${template.name}`
                      )}
                    >
                      Preview
                    </button>


                    <button
                      className="use-template-button"
                      onClick={() => setPage("editor")}
                    >
                      Use Template
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>


        </main>

      </div>

    </div>
  );
}


export default Templates;