
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Circle,
  Eye,
  FileText,
  Rocket,
  Trash2,
} from "lucide-react";
import BrandLogo from "../components/BrandLogo";
import {
  fetchPortfolios,
  updatePortfolio,
} from "../services/portfolioApi";

function PublishedPortfolios() {
  const [portfolios, setPortfolios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPortfolios = async () => {
    try {
      setError("");
      const data = await fetchPortfolios();

      const published = data
        .filter((p) => p.status === "Published" || p.published === true)
        .sort(
          (a, b) =>
            new Date(b.publishedAt || b.updatedAt || 0) -
            new Date(a.publishedAt || a.updatedAt || 0)
        );

      setPortfolios(published);
    } catch (err) {
      console.error("Failed to load published portfolios:", err);
      setError("Could not load published portfolios. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolios();
  }, []);

  const handleDelete = async (portfolio) => {
    if (!window.confirm(
      `Remove "${portfolio.title || portfolio.name}" from published portfolios?`
    )) return;

    try {
      await updatePortfolio(portfolio.id, { published: false });
      await loadPortfolios();
    } catch (err) {
      console.error("Failed to unpublish portfolio:", err);
      alert("Failed to remove portfolio. Please try again.");
    }
  };

  const handleView = (portfolio) => {
    if (!portfolio.slug) {
      alert("This portfolio does not have a public URL.");
      return;
    }

    window.location.href = `/p/${encodeURIComponent(portfolio.slug)}`;
  };

  const handleEdit = (portfolio) => {
    window.location.href =
      `/editor?edit=true&portfolioId=${encodeURIComponent(portfolio.id)}`;
  };

  return (
    <div className="published-portfolios-page">
      <div className="pub-header">
        <div className="pub-header-left">
          <button
            className="pub-back-button"
            style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
            onClick={() => (window.location.href = "/editor")}
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back to Editor
          </button>
          <div className="pub-brand">
            <BrandLogo size="sm" />
          </div>
        </div>

        <div className="pub-header-nav">
          <button
            className="pub-nav-link"
            onClick={() => (window.location.href = "/my-portfolios")}
          >
            My Portfolios
          </button>
          <span className="pub-nav-active">Published</span>
        </div>
      </div>

      <div className="pub-body">
        <div className="pub-title-row">
          <div>
            <h1 className="pub-title">Published Portfolios</h1>
            <p className="pub-subtitle">
              All portfolios you've published — browse, view, or edit them.
            </p>
          </div>

          <button
            className="pub-create-button"
            onClick={() => (window.location.href = "/editor")}
          >
            + Create New
          </button>
        </div>

        {loading ? (
          <div className="pub-empty">
            <h2>Loading published portfolios...</h2>
          </div>
        ) : error ? (
          <div className="pub-empty">
            <h2>{error}</h2>
            <button className="pub-create-button" onClick={loadPortfolios}>
              Retry
            </button>
          </div>
        ) : portfolios.length === 0 ? (
          <div className="pub-empty">
            <div className="pub-empty-icon">
              <Rocket size={36} aria-hidden="true" />
            </div>
            <h2>No published portfolios yet</h2>
            <p>
              Hit <strong>Publish</strong> in the editor to send your portfolio
              live — it'll show up here.
            </p>
            <button
              className="pub-create-button"
              onClick={() => (window.location.href = "/editor")}
            >
              Go to Editor
            </button>
          </div>
        ) : (
          <div className="pub-grid">
            {portfolios.map((p) => (
              <div key={p.id} className="pub-card">
                <div className="pub-card-thumb">
                  {p.preview ? (
                    <img src={p.preview} alt={p.title || p.name || "Portfolio"} />
                  ) : (
                    <div className="pub-card-thumb-empty">
                      <span><FileText size={28} aria-hidden="true" /></span>
                    </div>
                  )}

                  <div className="pub-card-overlay">
                    <button
                      className="pub-overlay-view"
                      style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
                      onClick={() => handleView(p)}
                    >
                      <Eye size={15} aria-hidden="true" /> View
                    </button>
                  </div>
                </div>

                <div className="pub-card-body">
                  <div className="pub-card-info">
                    <h3 className="pub-card-name">
                      {p.title || p.name || "Untitled Portfolio"}
                    </h3>
                    <p className="pub-card-date">
                      Published{" "}
                      {p.publishedAt
                        ? new Date(p.publishedAt).toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "Recently"}
                    </p>
                  </div>

                  <div className="pub-card-badges">
                    <span
                      className="pub-badge pub-badge-live"
                      style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}
                    >
                      <Circle size={8} fill="currentColor" aria-hidden="true" /> Live
                    </span>
                    {p.theme && (
                      <span className="pub-badge pub-badge-theme">
                        {p.theme}
                      </span>
                    )}
                  </div>

                  <div className="pub-card-actions">
                    <button
                      className="pub-btn pub-btn-view"
                      onClick={() => handleView(p)}
                    >
                      View
                    </button>
                    <button
                      className="pub-btn pub-btn-edit"
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="pub-btn pub-btn-delete"
                      onClick={() => handleDelete(p)}
                      title="Unpublish portfolio"
                      aria-label="Unpublish portfolio"
                    >
                      <Trash2 size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PublishedPortfolios;
