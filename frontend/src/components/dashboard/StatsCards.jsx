import React from "react";

const stats = [
  {
    icon: "▢",
    title: "Total Portfolios",
    value: "8",
    subtitle: "2 published",
  },
  {
    icon: "◉",
    title: "Total Visits",
    value: "1.2K",
    subtitle: "↑ 18% this week",
    positive: true,
  },
  {
    icon: "◎",
    title: "Published Portfolio",
    value: "5",
    subtitle: "3 public links",
  },
  {
    icon: "▤",
    title: "Exports",
    value: "12",
    subtitle: "↑ 8% this week",
    positive: true,
  },
];

function StatsCards() {
  return (
    <section className="stats-grid">

      {stats.map((stat, index) => (
        <div className="stat-card" key={index}>

          <div className="stat-icon">
            {stat.icon}
          </div>

          <div className="stat-info">

            <span className="stat-title">
              {stat.title}
            </span>

            <strong className="stat-value">
              {stat.value}
            </strong>

            <span
              className={
                stat.positive
                  ? "stat-subtitle positive"
                  : "stat-subtitle"
              }
            >
              {stat.subtitle}
            </span>

          </div>

          <div className="mini-chart">
            〰〰
          </div>

        </div>
      ))}

    </section>
  );
}

export default StatsCards;