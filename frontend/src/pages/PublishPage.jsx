function PublishPage({ slug = "my-dev-portfolio", onBackToEditor }) {
  const portfolioLink = `${window.location.origin}/p/${slug}`;

  const copyLink = () => {
    navigator.clipboard.writeText(portfolioLink);
    alert("Portfolio link copied!");
  };

  return (
    <div className="publish-page">
      <div className="publish-card">
        <div className="publish-icon">✓</div>

        <h1>Your portfolio is ready!</h1>

        <p>Your portfolio has been published successfully.</p>

        <div className="publish-link-box">
          <span>{portfolioLink}</span>
          <button onClick={copyLink}>Copy</button>
        </div>

        <div className="publish-actions">
          <a
            href={portfolioLink}
            target="_blank"
            rel="noopener noreferrer"
            className="open-portfolio-button"
          >
            Open Portfolio
          </a>

          <a
            href="/published-portfolios"
            className="open-portfolio-button"
            style={{ background: "#22c55e", borderColor: "#22c55e" }}
          >
            🌐 View All Published
          </a>

          <button
  className="back-editor-button"
  onClick={onBackToEditor}
>
  ← Back to Editor
</button>
        </div>
      </div>
    </div>
  );
}

export default PublishPage;