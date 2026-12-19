import React, { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import PortfolioCanvas from "../components/PortfolioCanvas";
import { PORTFOLIO_TEMPLATES } from "../data/templatesData";
import "../styles/dashboard/Templates.css";

function TemplateThumb({ template }) {
  const { config, preview } = template;
  const { content, accentColor, background, font, layout } = config;
  const sampleProjects = content.projects?.slice(0, 2) || [];
  const sampleSkills = content.skills?.slice(0, 3) || [];

  return (
    <div
      className={`template-thumb ${preview} layout-${layout} font-${font}`}
      style={{ background }}
    >
      <div
        className="thumb-header"
        style={{ borderBottomColor: accentColor }}
      >
        <div className="thumb-name">{content.profileName}</div>
        <div className="thumb-role">{content.profileTitle}</div>
      </div>

      <div className="thumb-content">
        <div className="thumb-sections">
          {sampleSkills.map((skill) => (
            <span
              key={skill}
              className="thumb-section-tag"
              style={{ borderColor: accentColor }}
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="thumb-projects">
          {sampleProjects.map((proj) => (
            <div className="thumb-project-card" key={proj.id}>
              <div className="thumb-project-title">
                <span
                  className="thumb-dot"
                  style={{ backgroundColor: accentColor }}
                />
                <span className="thumb-project-name">{proj.title}</span>
              </div>
              <span className="thumb-project-desc">{proj.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Templates({ setPage, onCreateNew, onUseTemplate }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const categories = [
    "All",
    "Developer",
    "Designer",
    "Creative",
    "Minimal",
    "Professional",
  ];

  const filteredTemplates = PORTFOLIO_TEMPLATES.filter((template) => {
    const matchesCategory =
      activeCategory === "All" || template.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      template.name.toLowerCase().includes(q) ||
      template.description.toLowerCase().includes(q) ||
      template.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="dashboard">
      <Sidebar setPage={setPage} currentPage="templates" />

      <div className="dashboard-main">
        <Topbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search templates..."
          setPage={setPage}
          onCreateNew={onCreateNew || (() => setPage("editor"))}
        />

        <main className="templates-page">
          <div className="templates-header">
            <div>
              <h1>Templates</h1>
              <p>Pick a starter template and customize it in the editor.</p>
            </div>

            <button
              className="create-portfolio-button"
              onClick={onCreateNew || (() => setPage("editor"))}
            >
              + Blank Portfolio
            </button>
          </div>

          <div className="templates-toolbar">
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

            <span className="templates-count">
              Showing {filteredTemplates.length} of {PORTFOLIO_TEMPLATES.length}
            </span>
          </div>

          {filteredTemplates.length === 0 ? (
            <div className="templates-empty">
              <p>No templates match your filter.</p>
              <button
                className="preview-template-button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearchQuery("");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="templates-grid">
              {filteredTemplates.map((template) => (
                <div className="template-card" key={template.id}>
                  <TemplateThumb template={template} />

                  <div className="template-info">
                    <div className="template-title-row">
                      <h3>{template.name}</h3>
                      <span className="template-category">
                        {template.category}
                      </span>
                    </div>

                    <div className="template-meta">
                      {template.config.font} · {template.config.layout} ·{" "}
                      {template.config.blocks.length} sections
                    </div>

                    <p>{template.description}</p>

                    <div className="template-actions">
                      <button
                        className="preview-template-button"
                        onClick={() => setPreviewTemplate(template)}
                      >
                        Preview
                      </button>

                      <button
                        className="use-template-button"
                        onClick={() =>
                          onUseTemplate
                            ? onUseTemplate(template)
                            : setPage("editor")
                        }
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {previewTemplate && (
        <div
          className="template-modal-backdrop"
          onClick={() => setPreviewTemplate(null)}
        >
          <div
            className="template-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="template-modal-header">
              <div>
                <h3>{previewTemplate.name}</h3>
                <span>
                  {previewTemplate.category} · {previewTemplate.tagline}
                </span>
              </div>

              <div className="template-modal-actions">
                <button
                  className="use-template-button"
                  onClick={() => {
                    const chosen = previewTemplate;
                    setPreviewTemplate(null);
                    onUseTemplate?.(chosen);
                  }}
                >
                  Use This Template
                </button>
                <button
                  className="modal-close-button"
                  onClick={() => setPreviewTemplate(null)}
                >
                  Close
                </button>
              </div>
            </div>

            <div className="template-modal-body">
              <PortfolioCanvas
                key={`tpl-preview-${previewTemplate.id}`}
                blocks={previewTemplate.config.blocks.map((type, idx) => ({
                  id: `${previewTemplate.id}-${idx}`,
                  type,
                }))}
                addBlock={() => {}}
                moveBlock={() => {}}
                deleteBlock={() => {}}
                selectedBlockId={null}
                setSelectedBlockId={() => {}}
                theme={previewTemplate.config.theme}
                font={previewTemplate.config.font}
                accentColor={previewTemplate.config.accentColor}
                layout={previewTemplate.config.layout}
                spacing={previewTemplate.config.spacing}
                background={previewTemplate.config.background}
                socialLinks={previewTemplate.config.socialLinks}
                initialContent={previewTemplate.config.content}
                previewMode={true}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Templates;
