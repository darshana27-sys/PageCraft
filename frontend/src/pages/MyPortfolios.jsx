<<<<<<< Updated upstream
import { useEffect, useState } from "react";

function MyPortfolios() {
  const [previewImage, setPreviewImage] =
    useState("");

  const [hasPortfolio, setHasPortfolio] =
    useState(false);

  const [portfolioTitle, setPortfolioTitle] =
    useState("My Dev Portfolio");

  useEffect(() => {
    const savedImage =
      localStorage.getItem(
        "portfolioPreview"
      );

    const savedPortfolio =
      localStorage.getItem(
        "portfolioData"
      );

    setPreviewImage(
      savedImage || ""
    );

    setHasPortfolio(
      !!savedPortfolio
    );

    if (savedPortfolio) {
      try {
        const parsed = JSON.parse(savedPortfolio);
        setPortfolioTitle(
          parsed.portfolioName ||
            parsed.profileName ||
            "My Dev Portfolio"
        );
      } catch {
        /* noop */
      }
    }
  }, []);

  return (
    <div className="my-portfolios-page">

      <h1>My Portfolios</h1>

      <div className="portfolio-grid">

        {hasPortfolio && (
          <div className="portfolio-card">

            <div className="portfolio-preview-image">

              {previewImage ? (
                <img
                  src={previewImage}
                  alt={portfolioTitle}
                />
              ) : (
                <div className="portfolio-preview-empty">
                  {portfolioTitle}
                </div>
              )}

            </div>

            <div className="portfolio-card-info">

              <h3>
                {portfolioTitle}
              </h3>

              <p>
                Saved portfolio
              </p>

            </div>

            <div className="portfolio-card-actions">

              <button
                onClick={() => {
                  window.location.href =
                    "/?edit=true";
                }}
              >
                Edit
              </button>

              <button
                onClick={() => {
                  window.location.href =
                    "/p/my-dev-portfolio";
                }}
              >
                View
              </button>

=======
import React, { useMemo, useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import {
  deletePortfolio,
  duplicatePortfolio,
  formatRelativeTime,
  getThemePreviewClass,
  togglePortfolioStatus,
} from "../utils/portfolioStore";
import "../styles/dashboard/Dashboard.css";
import "../styles/dashboard/MyPortfolios.css";

function MyPortfolios({
  setPage,
  portfolios = [],
  onPortfoliosChange,
  onCreateNew,
  onEditPortfolio,
  onViewPortfolio,
  onCopyShareUrl,
  onNotify,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenuId, setOpenMenuId] = useState(null);

  const filteredPortfolios = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return portfolios.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        (p.title || "").toLowerCase().includes(q) ||
        (p.role || "").toLowerCase().includes(q) ||
        (p.status || "").toLowerCase().includes(q) ||
        (p.theme || "").toLowerCase().includes(q) ||
        (p.content?.profileName || "").toLowerCase().includes(q)
      );
    });
  }, [portfolios, searchQuery, statusFilter]);

  const handleToggleStatus = (id) => {
    const updated = togglePortfolioStatus(id);
    onPortfoliosChange(updated);
    setOpenMenuId(null);
    const target = updated.find((p) => p.id === id);
    if (target?.status === "Published") {
      onNotify?.(`Published "${target.title}".`, {
        label: "Copy Link",
        onClick: () => onCopyShareUrl?.(target.id),
      });
    } else if (target) {
      onNotify?.(`Moved "${target.title}" to Drafts.`);
    }
  };

  const handleDuplicate = (id) => {
    onPortfoliosChange(duplicatePortfolio(id));
    setOpenMenuId(null);
    onNotify?.("Portfolio duplicated.");
  };

  const handleDelete = (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    onPortfoliosChange(deletePortfolio(id));
    setOpenMenuId(null);
    onNotify?.(`Deleted "${title}".`);
  };

  return (
    <div
      className="dashboard"
      onClick={() => {
        if (openMenuId !== null) setOpenMenuId(null);
      }}
    >
      <Sidebar setPage={setPage} currentPage="portfolios" />

      <div className="dashboard-main">
        <Topbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          setPage={setPage}
        />

        <main className="dashboard-content">
          <div className="my-portfolios-header">
            <div>
              <h1>My Portfolios</h1>
              <p>Manage, publish, and track views across all your portfolios.</p>
            </div>

            <button
              className="create-portfolio-button"
              onClick={onCreateNew}
            >
              + Create Portfolio
            </button>
          </div>

          <div className="portfolio-toolbar">
            <div className="portfolio-count">
              <strong>{filteredPortfolios.length}</strong>
              <span>
                portfolio{filteredPortfolios.length === 1 ? "" : "s"}
              </span>
>>>>>>> Stashed changes
            </div>

            <div className="filter-pills">
              {["All", "Published", "Draft"].map((tab) => (
                <button
                  key={tab}
                  className={`filter-pill ${
                    statusFilter === tab ? "active" : ""
                  }`}
                  onClick={() => setStatusFilter(tab)}
                >
                  {tab === "Draft" ? "Drafts" : tab}
                </button>
              ))}
            </div>
          </div>
        )}

<<<<<<< Updated upstream
        <div className="create-portfolio-card">

          <button
            onClick={() => {
              window.location.href = "/";
            }}
          >
            +
          </button>

          <h3>
            Create New Portfolio
          </h3>

          <p>
            Start building your portfolio
          </p>

        </div>

=======
          <div className="all-portfolios-grid">
            {filteredPortfolios.length === 0 ? (
              <div className="no-portfolios">
                <h3>
                  {portfolios.length === 0
                    ? "No portfolios yet"
                    : "No matching portfolios"}
                </h3>
                <p>
                  {portfolios.length === 0
                    ? "Create a portfolio or choose a template to get started."
                    : "Try adjusting your search or filter."}
                </p>
                {portfolios.length === 0 && (
                  <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "14px" }}>
                    <button
                      className="create-portfolio-button"
                      onClick={onCreateNew}
                    >
                      + Create Portfolio
                    </button>
                    <button
                      className="secondary-header-button"
                      onClick={() => setPage("templates")}
                    >
                      Browse Templates
                    </button>
                  </div>
                )}
              </div>
            ) : (
              filteredPortfolios.map((portfolio) => (
                <div className="portfolio-card" key={portfolio.id}>
                  <div
                    className={`portfolio-card-preview ${getThemePreviewClass(
                      portfolio.theme
                    )}`}
                  >
                    <div className="preview-content">
                      <div className="preview-avatar">{portfolio.initial}</div>
                      <div>
                        <strong>{portfolio.title}</strong>
                        <span>{portfolio.role}</span>
                      </div>
                    </div>
                  </div>

                  <div className="portfolio-card-body">
                    <div>
                      <h3>{portfolio.title}</h3>
                      <p>
                        Edited {formatRelativeTime(portfolio.updatedAt)}
                      </p>
                    </div>

                    <span
                      className={`status ${(
                        portfolio.status || "Draft"
                      ).toLowerCase()}`}
                    >
                      {portfolio.status || "Draft"}
                    </span>
                  </div>

                  <div className="portfolio-card-details">
                    <span>
                      👁 {portfolio.views || 0} view
                      {portfolio.views === 1 ? "" : "s"}
                    </span>
                  </div>

                  <div className="portfolio-card-actions">
                    <div className="card-primary-actions">
                      <button
                        className="edit-button"
                        onClick={() => onEditPortfolio(portfolio)}
                      >
                        Edit
                      </button>

                      {portfolio.status === "Published" && (
                        <button
                          className="view-live-button"
                          onClick={() => onViewPortfolio(portfolio)}
                        >
                          View Live
                        </button>
                      )}
                    </div>

                    <div className="card-menu-wrapper">
                      <button
                        className="more-button"
                        aria-label="More portfolio actions"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(
                            openMenuId === portfolio.id ? null : portfolio.id
                          );
                        }}
                      >
                        ⋮
                      </button>

                      {openMenuId === portfolio.id && (
                        <div
                          className="card-dropdown-menu"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {portfolio.status === "Published" && (
                            <button
                              onClick={() => {
                                onCopyShareUrl?.(portfolio.id);
                                setOpenMenuId(null);
                              }}
                            >
                              Copy Share Link
                            </button>
                          )}
                          <button
                            onClick={() => handleToggleStatus(portfolio.id)}
                          >
                            {portfolio.status === "Published"
                              ? "Move to Draft"
                              : "Publish Portfolio"}
                          </button>
                          <button onClick={() => handleDuplicate(portfolio.id)}>
                            Duplicate
                          </button>
                          <button
                            className="danger"
                            onClick={() =>
                              handleDelete(portfolio.id, portfolio.title)
                            }
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
>>>>>>> Stashed changes
      </div>
    </div>
  );
}

<<<<<<< Updated upstream
export default MyPortfolios;
=======
export default MyPortfolios;
>>>>>>> Stashed changes
