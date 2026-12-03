import React from "react";

function AnalyticsOverview() {
  return (
    <section className="dashboard-side-card analytics-card">

      <h2>Analytics Overview</h2>

      <div className="analytics-content">

        <span className="analytics-label">
          Top Portfolio
        </span>

        <strong>
          My Dev Portfolio
        </strong>

        <span className="analytics-label visitors-label">
          Visitors
        </span>

        <div className="visitor-row">

          <strong className="visitor-number">
            523
          </strong>

          <div className="analytics-chart">
            〰〰〰
          </div>

        </div>

      </div>

    </section>
  );
}

export default AnalyticsOverview;