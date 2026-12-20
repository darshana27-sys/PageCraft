﻿import { useEffect, useState } from "react";
import { ArrowLeft, Plus, FolderOpen } from "lucide-react";
import { fetchPortfolios } from "../services/portfolioApi";

function MyPortfolios() {
const [portfolios, setPortfolios] = useState([]);
const [statusFilter, setStatusFilter] = useState("All");
const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetchPortfolios()
    .then((data) => {
      setPortfolios(data);
    })
    .catch((error) => {
      console.error("Failed to load portfolios:", error);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);

const filteredPortfolios = portfolios.filter((portfolio) => {
  if (statusFilter === "All") return true;
  return portfolio.status === statusFilter;
});

  return (
    <div className="my-portfolios-page">

      <div className="my-portfolios-header">
  <button
    className="back-dashboard-button"
    onClick={() => {
      window.location.href = "/dashboard";
    }}
  >
    ← Back to Dashboard
  </button>

  <h1>My Portfolios</h1>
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

      <div className="portfolio-grid">

        {loading ? (
  <p>Loading portfolios...</p>
) : filteredPortfolios.length > 0 ? (
  filteredPortfolios.map((portfolio) => (
    <div className="portfolio-card" key={portfolio.id}>

      <div className="portfolio-preview-image">
        {portfolio.preview ? (
          <img
            src={portfolio.preview}
            alt={portfolio.title || "Portfolio"}
          />
        ) : (
          <div className="portfolio-preview-empty">
            {portfolio.title || portfolio.portfolioName || "My Dev Portfolio"}
          </div>
        )}
      </div>

      <div className="portfolio-card-info">
        <h3>
          {portfolio.title || portfolio.portfolioName || "My Dev Portfolio"}
        </h3>
        <p>{portfolio.status}</p>
      </div>

      <div className="portfolio-card-actions">
        <button
          onClick={() => {
            window.location.href =
              `/editor?edit=true&portfolioId=${portfolio.id}`;
          }}
        >
          Edit
        </button>

        {portfolio.published && (
          <button
            onClick={() => {
              window.location.href = `/p/${portfolio.slug}`;
            }}
          >
            View
          </button>
        )}
      </div>

    </div>
  ))
) : (
  <p>No portfolios found.</p>
)}

        <div className="create-portfolio-card">

          <button
            onClick={() => {
              window.location.href = "/editor";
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
