import React from "react";
import PortfolioCard from "./PortfolioCard";

const portfolios = [
  {
    title: "My Dev Portfolio",
    updated: "Updated 2 hours ago",
    status: "Published",
    description: "Hi, I'm Esha",
    type: "pink",
  },
  {
    title: "Travel Portfolio",
    updated: "Updated yesterday",
    status: "Draft",
    description: "Explore.\nBuild.\nInspire.",
    type: "blue",
  },
  {
    title: "Design Portfolio",
    updated: "Updated 3 days ago",
    status: "Published",
    description: "I'm a\nProduct Designer",
    type: "beige",
  },
  {
    title: "Minimal Portfolio",
    updated: "Updated 5 days ago",
    status: "Draft",
    description: "Creative\nDeveloper\nFrom India",
    type: "black",
  },
  {
    title: "Personal Portfolio",
    updated: "Updated 1 week ago",
    status: "Published",
    description: "Hello, I'm Esha.",
    type: "white",
  },
  {
    title: "Architecture Portfolio",
    updated: "Updated 2 weeks ago",
    status: "Draft",
    description: "Architecture\nthat speaks\nsimplicity.",
    type: "green",
  },
];

function PortfolioGrid() {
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