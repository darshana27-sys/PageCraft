
import { ArrowRight, Plus } from "lucide-react";
import "../styles/Landing.css";

function Landing() {
  return (
    <div className="landing-page">

      {/* NAVBAR */}
      <nav className="landing-navbar">
        <div className="landing-logo">
          <span className="landing-logo-icon">
  <svg
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 16 9 5 9-5" />
  </svg>
</span>
        <span>
  Page<span style={{ color: "#6849db" }}>craft</span>
</span>
        </div>

        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="/templates">Templates</a>
          <a href="#pricing">Pricing</a>
        </div>

        <div className="landing-nav-buttons">
          <a href="/login" className="signin-link">Sign in</a>
          <a href="/register" className="get-started-btn">Get started</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="landing-hero">
        <span className="hero-badge">No coding required</span>

        <h1>
          Build Your Portfolio
          <br />
          <span>Without Coding</span>
        </h1>

        <p>
          Create a professional portfolio in minutes.
          Choose sections, customize your content, and
          share your work with the world.
        </p>

        <div className="hero-buttons">
          <a href="/register" className="hero-primary-btn" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            Create My Portfolio <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href="#features" className="hero-secondary-btn">
            View Demo
          </a>
        </div>

        {/* EDITOR PREVIEW */}
        <div className="editor-preview" id="demo">
          <div className="preview-topbar">
            <div className="preview-dots">
              <span></span><span></span><span></span>
            </div>
            <span>pagecraft.io/editor</span>
          </div>

          <div className="preview-content">
            <aside className="preview-sidebar">
              <h4>Sections</h4>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><Plus size={13} aria-hidden="true" /> Header</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><Plus size={13} aria-hidden="true" /> About</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><Plus size={13} aria-hidden="true" /> Skills</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><Plus size={13} aria-hidden="true" /> Projects</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><Plus size={13} aria-hidden="true" /> Experience</div>
            </aside>

            <div className="preview-canvas">
              <div className="preview-profile">
                <h2>Alex Rivera</h2>
                <p>Creative Designer & Developer</p>
              </div>

              <h3>About Me</h3>
              <p>
                Passionate about creating beautiful digital
                experiences and building meaningful products.
              </p>

              <h3>My Skills</h3>
              <div className="preview-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>UI Design</span>
              </div>

              <h3>Projects</h3>
              <p>Creative projects and recent work.</p>
            </div>

            <aside className="preview-settings">
              <h4>Customize</h4>
              <p>Theme Colors</p>
              <div className="preview-colors">
                <span></span><span></span><span></span><span></span>
              </div>
              <p>Font</p>
              <div className="preview-option">Inter</div>
              <p>Spacing</p>
              <div className="preview-slider"></div>
            </aside>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="landing-features" id="features">
        <h2>Portfolio ready in 3 steps</h2>
        <p>Everything you need to create your online presence.</p>

        <div className="steps-container">
          <div className="step-card">
            <span>01</span>
            <h3>Choose Sections</h3>
            <p>Add the sections you need using ready-made blocks.</p>
          </div>

          <div className="step-card">
            <span>02</span>
            <h3>Customize Content</h3>
            <p>Edit your text, images, colors and portfolio style.</p>
          </div>

          <div className="step-card">
            <span>03</span>
            <h3>Publish Portfolio</h3>
            <p>Publish your portfolio and share it with everyone.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta" id="pricing">
        <h2>Ready to build yours?</h2>
        <p>Your professional portfolio starts here. It's free to get started.</p>
        <a href="/register" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          Create My Portfolio — It's Free <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="landing-footer">
        <div className="landing-logo">
          <span className="landing-logo-icon">
  <svg
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m12 3 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 16 9 5 9-5" />
  </svg>
</span>
          <span>
  Page<span style={{ color: "#6849db" }}>craft</span>
</span>
        </div>
        <p>© 2026 Pagecraft. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Landing;
