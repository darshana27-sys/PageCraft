import React from "react";

function PortfolioCard({
  title,
  updated,
  status,
  description,
  type
}) {

  return (
    <div className="portfolio-card">

      <div className={`portfolio-preview preview-${type}`}>
        <div className="preview-content">
          {description}
        </div>
      </div>

      <div className="portfolio-card-content">

        <div className="portfolio-card-title-row">

          <h3>
            {title}
          </h3>

          <button className="more-button">
            •••
          </button>

        </div>

        <div className="portfolio-card-bottom">

          <span>
            {updated}
          </span>

          <span
            className={
              status === "Published"
                ? "status published"
                : "status draft"
            }
          >
            {status}
          </span>

        </div>

      </div>

    </div>
  );
}

export default PortfolioCard;