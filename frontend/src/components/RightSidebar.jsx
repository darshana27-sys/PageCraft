import { useState } from "react";

function RightSidebar({
  theme,
  setTheme,
  font,
  setFont,
  accentColor,
  setAccentColor,
   layout,
  setLayout,
  spacing,
setSpacing,
background,
setBackground,
 socialLinks,
  setSocialLinks,

}) {
  const [activeTab, setActiveTab] = useState("Theme");

  return (
    <aside className="right-sidebar">

      {/* TABS */}
      <div className="settings-tabs">

        <button
          className={activeTab === "Theme" ? "active" : ""}
          onClick={() => setActiveTab("Theme")}
        >
          Theme
        </button>

        <button
          className={activeTab === "Fonts" ? "active" : ""}
          onClick={() => setActiveTab("Fonts")}
        >
          Fonts
        </button>

        <button
          className={activeTab === "Colors" ? "active" : ""}
          onClick={() => setActiveTab("Colors")}
        >
          Colors
        </button>

        <button
          className={activeTab === "Layout" ? "active" : ""}
          onClick={() => setActiveTab("Layout")}
        >
          Layout
        </button>

        <button
          className={activeTab === "BG" ? "active" : ""}
          onClick={() => setActiveTab("BG")}
        >
          BG
        </button>

        <button
          className={activeTab === "Spacing" ? "active" : ""}
          onClick={() => setActiveTab("Spacing")}
        >
          Spacing
        </button>

      </div>

      {/* CONTENT */}
      <div className="settings-content">

        {/* THEME */}
        {activeTab === "Theme" && (
          <>
            <h3>PRESET THEMES</h3>

            <div className="theme-grid">

              <button
                className="theme indigo"
                onClick={() => setTheme("indigo")}
              >
                Indigo
              </button>

              <button
                className="theme emerald"
                onClick={() => setTheme("emerald")}
              >
                Emerald
              </button>

              <button
                className="theme sunset"
                onClick={() => setTheme("sunset")}
              >
                Sunset
              </button>

              <button
                className="theme rose"
                onClick={() => setTheme("rose")}
              >
                Rose
              </button>

            </div>
          </>
        )}

        {/* FONTS */}
        {activeTab === "Fonts" && (
          <>
            <h3>FONT</h3>

            <div className="font-grid">

              <button
                className={
                  font === "inter"
                    ? "font-option selected-font"
                    : "font-option"
                }
                onClick={() => setFont("inter")}
              >
                Inter
              </button>

              <button
                className={
                  font === "poppins"
                    ? "font-option selected-font"
                    : "font-option"
                }
                onClick={() => setFont("poppins")}
              >
                Poppins
              </button>

              <button
                className={
                  font === "serif"
                    ? "font-option selected-font"
                    : "font-option"
                }
                onClick={() => setFont("serif")}
              >
                Serif
              </button>

              <button
                className={
                  font === "mono"
                    ? "font-option selected-font"
                    : "font-option"
                }
                onClick={() => setFont("mono")}
              >
                Mono
              </button>

            </div>
          </>
        )}

        {activeTab === "Colors" && (
  <>
    <h3>ACCENT COLOR</h3>

    <div className="color-options">

      <button
        className="color-option purple"
        onClick={() => setAccentColor("#5968f5")}
      />

      <button
        className="color-option blue"
        onClick={() => setAccentColor("#3b82f6")}
      />

      <button
        className="color-option green"
        onClick={() => setAccentColor("#22c55e")}
      />

      <button
        className="color-option orange"
        onClick={() => setAccentColor("#f97316")}
      />

      <button
        className="color-option pink"
        onClick={() => setAccentColor("#ec4899")}
      />

    </div>

    <h3 className="color-title">CUSTOM COLOR</h3>

    <input
      type="color"
      value={accentColor}
      onChange={(event) => setAccentColor(event.target.value)}
      className="color-picker"
    />

    <div className="color-preview">
      <span>Selected color</span>

      <div
        className="color-preview-box"
        style={{ background: accentColor }}
      />
    </div>
  </>
)}

      {activeTab === "Layout" && (
  <>
    <h3>LAYOUT</h3>

    <div className="layout-grid">

      <button
        className={
          layout === "standard"
            ? "layout-option selected-layout"
            : "layout-option"
        }
        onClick={() => setLayout("standard")}
      >
        <span>▤</span>
        <small>Standard</small>
      </button>

      <button
        className={
          layout === "wide"
            ? "layout-option selected-layout"
            : "layout-option"
        }
        onClick={() => setLayout("wide")}
      >
        <span>▥</span>
        <small>Wide</small>
      </button>

      <button
        className={
          layout === "compact"
            ? "layout-option selected-layout"
            : "layout-option"
        }
        onClick={() => setLayout("compact")}
      >
        <span>▦</span>
        <small>Compact</small>
      </button>

      <button
        className={
          layout === "centered"
            ? "layout-option selected-layout"
            : "layout-option"
        }
        onClick={() => setLayout("centered")}
      >
        <span>☷</span>
        <small>Centered</small>
      </button>

    </div>
  </>
)}
       
{/* BACKGROUND */}
{activeTab === "BG" && (
  <>
    <h3>BACKGROUND</h3>

    <div className="background-grid">

      {/* WHITE */}
      <button
        className={
          background === "#ffffff"
            ? "background-option selected-background"
            : "background-option"
        }
        onClick={() => setBackground("#ffffff")}
      >
        <span className="bg-preview bg-white"></span>
        <small>White</small>
      </button>

      {/* SOFT GRAY */}
      <button
        className={
          background === "#d9dce3"
            ? "background-option selected-background"
            : "background-option"
        }
        onClick={() => setBackground("#d9dce3")}
      >
        <span className="bg-preview bg-gray"></span>
        <small>Soft Gray</small>
      </button>

      {/* GRADIENT */}
      <button
        className={
          background ===
          "linear-gradient(135deg, #c7d2fe, #ddd6fe, #fbcfe8)"
            ? "background-option selected-background"
            : "background-option"
        }
        onClick={() =>
          setBackground(
            "linear-gradient(135deg, #c7d2fe, #ddd6fe, #fbcfe8)"
          )
        }
      >
        <span className="bg-preview bg-gradient"></span>
        <small>Gradient</small>
      </button>

      {/* WARM BEIGE */}
      <button
        className={
          background === "#eee8df"
            ? "background-option selected-background"
            : "background-option"
        }
        onClick={() => setBackground("#eee8df")}
      >
        <span className="bg-preview bg-beige"></span>
        <small>Warm Beige</small>
      </button>

    </div>

    {/* CUSTOM BACKGROUND */}
    <h3 className="background-custom-title">
      CUSTOM BACKGROUND
    </h3>

    <input
      type="color"
      value={
        background.startsWith("#")
          ? background
          : "#ffffff"
      }
      onChange={(event) =>
        setBackground(event.target.value)
      }
      className="background-picker"
    />

    <div className="color-preview">
      <span>Selected background</span>

      <div
        className="color-preview-box"
        style={{
          background: background
        }}
      />
    </div>
  </>
)}

        {activeTab === "Spacing" && (
  <>
    <h3>SPACING</h3>

    <div className="spacing-options">

      <button
        className={
          spacing === "compact"
            ? "spacing-option selected-spacing"
            : "spacing-option"
        }
        onClick={() => setSpacing("compact")}
      >
        <span>−</span>
        <small>Compact</small>
      </button>

      <button
        className={
          spacing === "normal"
            ? "spacing-option selected-spacing"
            : "spacing-option"
        }
        onClick={() => setSpacing("normal")}
      >
        <span>☷</span>
        <small>Normal</small>
      </button>

      <button
        className={
          spacing === "spacious"
            ? "spacing-option selected-spacing"
            : "spacing-option"
        }
        onClick={() => setSpacing("spacious")}
      >
        <span>+</span>
        <small>Spacious</small>
      </button>

    </div>
  </>
)}

{/* SOCIAL LINKS */}
<div className="social-links-settings">

  <div className="social-links-header">
    <h3>SOCIAL LINKS</h3>
    <p>Add links that will appear on your portfolio.</p>
  </div>

  {/* GITHUB */}
  <div className="social-link-item">

    <div className="social-link-icon github-icon">
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.72.5.1.68-.22.68-.48
      0-.24-.01-1.04-.01-1.9-2.78.62-3.37-1.22-3.37-1.22-.46-1.19-1.11-1.51-1.11-1.51
      -.91-.64.07-.63.07-.63 1.01.07 1.54 1.07 1.54 1.07.9 1.58 2.35 1.12 2.92.86
      .09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75
      -.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7.03c.85 0 1.71.12 2.51.36
      1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75
      0 3.93-2.35 4.8-4.58 5.05.36.32.68.95.68 1.92 0 1.38-.01 2.49-.01 2.83
      0 .27.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
    />
  </svg>
</div>

    <div className="social-link-field">
      <label>GitHub</label>

      <input
        type="url"
        placeholder="https://github.com/username"
        value={socialLinks.github}
        onChange={(event) =>
          setSocialLinks({
            ...socialLinks,
            github: event.target.value,
          })
        }
      />
    </div>

  </div>

  {/* LINKEDIN */}
  <div className="social-link-item">

    <div className="social-link-icon linkedin-icon">
      <span>in</span>
    </div>

    <div className="social-link-field">
      <label>LinkedIn</label>

      <input
        type="url"
        placeholder="https://linkedin.com/in/username"
        value={socialLinks.linkedin}
        onChange={(event) =>
          setSocialLinks({
            ...socialLinks,
            linkedin: event.target.value,
          })
        }
      />
    </div>

  </div>

  {/* WEBSITE */}
  <div className="social-link-item">

    <div className="social-link-icon website-icon">
      <span>⌁</span>
    </div>

    <div className="social-link-field">
      <label>Website</label>

      <input
        type="url"
        placeholder="https://yourwebsite.com"
        value={socialLinks.website}
        onChange={(event) =>
          setSocialLinks({
            ...socialLinks,
            website: event.target.value,
          })
        }
      />
    </div>

  </div>

  {/* EMAIL */}
  <div className="social-link-item">

    <div className="social-link-icon email-icon">
      <span>✉</span>
    </div>

    <div className="social-link-field">
      <label>Email</label>

      <input
        type="email"
        placeholder="you@example.com"
        value={socialLinks.email}
        onChange={(event) =>
          setSocialLinks({
            ...socialLinks,
            email: event.target.value,
          })
        }
      />
    </div>

  </div>

</div>
      </div>

    </aside>
  );
}



export default RightSidebar;