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

      </div>
    </div>
  );
}

export default MyPortfolios;
