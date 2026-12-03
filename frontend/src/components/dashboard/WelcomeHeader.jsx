import React from "react";

function WelcomeHeader() {
  return (
    <section className="welcome-header">

      <div>
        <h1>
          Welcome back, Esha! 👋
        </h1>

        <p>
          Manage your portfolios, view stats and create something amazing.
        </p>
      </div>

      <button className="new-portfolio-button">
        <span>+</span>
        New Portfolio
      </button>

    </section>
  );
}

export default WelcomeHeader;