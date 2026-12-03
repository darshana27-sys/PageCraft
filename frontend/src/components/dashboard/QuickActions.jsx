import React from "react";

function QuickActions() {

  const actions = [
    ["+", "Create New Portfolio"],
    ["▦", "Browse Templates"],
    ["♧", "Upload Media"],
    ["▤", "Export as PDF"],
  ];

  return (
    <section className="dashboard-side-card">

      <h2>Quick Actions</h2>

      <div className="quick-actions">

        {actions.map((action, index) => (
          <button className="quick-action" key={index}>

            <span className="quick-action-icon">
              {action[0]}
            </span>

            <span>
              {action[1]}
            </span>

          </button>
        ))}

      </div>

    </section>
  );
}

export default QuickActions;