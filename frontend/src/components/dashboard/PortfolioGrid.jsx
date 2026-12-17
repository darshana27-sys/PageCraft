import React from "react";
import PortfolioCard from "./PortfolioCard";

function PortfolioGrid({ portfolios = [] }) {
  return (
    <section className="portfolio-section-dashboard">

      <div className="portfolio-section-header">

        <h2>Your Portfolios</h2>

        <div className="portfolio-controls">

          <span>
            Sort by:
            <strong> Updated⌄</strong>
          </span>

          <button className="view-button active">
            ▦
          </button>

          <button className="view-button">
            ☷
          </button>

        </div>

      </div>

      <div className="portfolio-grid">

        {portfolios.map((portfolio, index) => (
          <PortfolioCard
            key={index}
            {...portfolio}
          />
        ))}

      </div>

      <button className="view-all-button">
        View all portfolios →
      </button>

    </section>
  );
}

export default PortfolioGrid;