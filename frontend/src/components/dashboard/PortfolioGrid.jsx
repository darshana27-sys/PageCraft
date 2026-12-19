import React from "react";
import { ArrowRight, ChevronDown, LayoutGrid, List } from "lucide-react";
import PortfolioCard from "./PortfolioCard";

function PortfolioGrid({ portfolios = [] }) {
  return (
    <section className="portfolio-section-dashboard">

      <div className="portfolio-section-header">

        <h2>Your Portfolios</h2>

        <div className="portfolio-controls">

          <span>
            Sort by:
            <strong style={{ display: "inline-flex", alignItems: "center", gap: "4px", marginLeft: "4px" }}>
              Updated <ChevronDown size={14} aria-hidden="true" />
            </strong>
          </span>

          <button className="view-button active" aria-label="Grid view">
            <LayoutGrid size={16} aria-hidden="true" />
          </button>

          <button className="view-button" aria-label="List view">
            <List size={16} aria-hidden="true" />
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

      <button className="view-all-button" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
        View all portfolios <ArrowRight size={15} aria-hidden="true" />
      </button>

    </section>
  );
}

export default PortfolioGrid;