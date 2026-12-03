import React from "react";

function RecentActivity() {

  const activities = [
    {
      title: "My Dev Portfolio",
      action: "Published",
      time: "2 hours ago",
    },
    {
      title: "Travel Portfolio",
      action: "Edited",
      time: "1 day ago",
    },
    {
      title: "Design Portfolio",
      action: "Exported as PDF",
      time: "3 days ago",
    },
    {
      title: "Personal Portfolio",
      action: "Published",
      time: "1 week ago",
    },
  ];

  return (
    <section className="dashboard-side-card activity-card">

      <div className="activity-header">
        <h2>Recent Activity</h2>
      </div>

      <div className="activity-list">

        {activities.map((activity, index) => (
          <div className="activity-item" key={index}>

            <div className="activity-dot"></div>

            <div className="activity-content">

              <strong>
                {activity.title}
              </strong>

              <span>
                {activity.action}
              </span>

            </div>

            <time>
              {activity.time}
            </time>

          </div>
        ))}

      </div>

      <button className="activity-view-button">
        View all activity →
      </button>

    </section>
  );
}

export default RecentActivity;