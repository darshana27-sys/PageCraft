import { useState } from "react";

const THEME_PRESETS = [
  {
    id: "alabaster",
    name: "Alabaster",
    subtitle: "Clean light minimal",
    swatch: "linear-gradient(135deg, #f8fafc, #e2e8f0)",
    accent: "#18181b",
    bg: "#ffffff",
  },
  {
    id: "sage",
    name: "Sage & Linen",
    subtitle: "Soft organic",
    swatch: "linear-gradient(135deg, #e3ece5, #cddfd3)",
    accent: "#2d6a4f",
    bg: "#faf8f4",
  },
  {
    id: "terracotta",
    name: "Warm Sand",
    subtitle: "Apricot & clay",
    swatch: "linear-gradient(135deg, #faebd7, #f4d6ba)",
    accent: "#c2410c",
    bg: "#fffaf4",
  },
  {
    id: "rose",
    name: "Blush Rose",
    subtitle: "Soft editorial",
    swatch: "linear-gradient(135deg, #fdf2f4, #f8dbe3)",
    accent: "#be185d",
    bg: "#fffafb",
  },
  {
    id: "oceanic",
    name: "Sky Breeze",
    subtitle: "Airy cool blue",
    swatch: "linear-gradient(135deg, #e0f2fe, #dbeafe)",
    accent: "#0284c7",
    bg: "#f8fafc",
  },
  {
    id: "slate",
    name: "Minimal Slate",
    subtitle: "Ink & white",
    swatch: "linear-gradient(135deg, #18181b, #3f3f46)",
    accent: "#2563eb",
    bg: "#ffffff",
  },
  {
    id: "obsidian",
    name: "Cyber Grid",
    subtitle: "Neon terminal",
    swatch:
      "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.35), transparent 60%), #09090b",
    accent: "#22d3ee",
    bg: "#09090b",
  },
  {
    id: "midnight",
    name: "Aurora Velvet",
    subtitle: "Violet glass",
    swatch:
      "linear-gradient(135deg, #0f0a24 0%, #312e81 55%, #701a75 100%)",
    accent: "#c084fc",
    bg: "linear-gradient(160deg, #0b091a 0%, #151030 55%, #0f172a 100%)",
  },
];

const FONT_OPTIONS = [
  { id: "inter", label: "Inter", sample: "Clean UI", className: "font-inter" },
  { id: "jakarta", label: "Plus Jakarta", sample: "Modern SaaS", className: "font-jakarta" },
  { id: "grotesk", label: "Space Grotesk", sample: "Tech & Bold", className: "font-grotesk" },
  { id: "playfair", label: "Playfair", sample: "Editorial", className: "font-playfair" },
  { id: "dmsans", label: "DM Sans", sample: "Minimal Studio", className: "font-dmsans" },
  { id: "jetbrains", label: "JetBrains Mono", sample: "Developer", className: "font-jetbrains" },
];

const ACCENT_COLORS = [
  { label: "Indigo", value: "#4f46e5" },
  { label: "Sky", value: "#0284c7" },
  { label: "Teal", value: "#0d9488" },
  { label: "Emerald", value: "#10b981" },
  { label: "Rose", value: "#e11d48" },
  { label: "Terracotta", value: "#ea580c" },
  { label: "Amber", value: "#d97706" },
  { label: "Charcoal", value: "#18181b" },
];

const LAYOUT_OPTIONS = [
  { id: "standard", label: "Classic", desc: "Single column", icon: "▤" },
  { id: "sidebar", label: "Split Sidebar", desc: "Sticky profile", icon: "◫" },
  { id: "bento", label: "Bento Grid", desc: "Modular cards", icon: "⊞" },
  { id: "editorial", label: "Editorial", desc: "Two-col rows", icon: "▥" },
  { id: "centered", label: "Centered", desc: "Hero focus", icon: "☷" },
  { id: "compact", label: "Resume", desc: "Dense CV", icon: "▦" },
];

const BACKGROUND_OPTIONS = [
  { label: "Crisp White", value: "#ffffff", previewClass: "bg-white" },
  { label: "Warm Beige", value: "#f3eadc", previewClass: "bg-beige" },
  { label: "Soft Cream", value: "#faf7f2", previewClass: "bg-ivory" },
  { label: "Cool Slate", value: "#f1f5f9", previewClass: "bg-slate" },
  {
    label: "Soft Mesh",
    value: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #fdf4ff 100%)",
    previewClass: "bg-mesh",
  },
  { label: "Pitch Black", value: "#09090b", previewClass: "bg-obsidian" },
];

const SPACING_OPTIONS = [
  { id: "compact", label: "Compact", icon: "−" },
  { id: "normal", label: "Balanced", icon: "☷" },
  { id: "spacious", label: "Airy", icon: "+" },
];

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

  const applyThemePreset = (preset) => {
    setTheme(preset.id);
    setAccentColor(preset.accent);
    setBackground(preset.bg);
  };

  return (
    <aside className="right-sidebar">
      {/* TABS */}
      <div className="settings-tabs">
        {["Theme", "Fonts", "Colors", "Layout", "BG", "Spacing"].map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="settings-content">
        {/* THEME */}
        {activeTab === "Theme" && (
          <>
            <h3>PORTFOLIO THEMES</h3>

            <div className="theme-grid">
<<<<<<< Updated upstream
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  className={`theme-card-option ${
                    theme === preset.id ? "selected-theme" : ""
                  }`}
                  onClick={() => applyThemePreset(preset)}
                >
                  <span
                    className="theme-swatch"
                    style={{ background: preset.swatch }}
                  >
                    <span
                      className="theme-swatch-dot"
                      style={{ background: preset.accent }}
                    />
                  </span>
                  <span className="theme-card-meta">
                    <strong>{preset.name}</strong>
                    <small>{preset.subtitle}</small>
                  </span>
=======
              {[
                { id: "indigo", label: "Indigo" },
                { id: "emerald", label: "Emerald" },
                { id: "sunset", label: "Sunset" },
                { id: "rose", label: "Rose" },
                { id: "warm-beige", label: "Warm Beige" },
                { id: "midnight", label: "Midnight" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`theme ${item.id} ${
                    theme === item.id ? "selected-theme" : ""
                  }`}
                  aria-pressed={theme === item.id}
                  onClick={() => setTheme(item.id)}
                >
                  {item.label}
>>>>>>> Stashed changes
                </button>
              ))}
            </div>
          </>
        )}

        {/* FONTS */}
        {activeTab === "Fonts" && (
          <>
            <h3>TYPOGRAPHY</h3>

            <div className="font-grid">
              {FONT_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  className={`font-option ${item.className} ${
                    font === item.id ? "selected-font" : ""
                  }`}
                  onClick={() => setFont(item.id)}
                >
                  <span className="font-preview-aa">Aa</span>
                  <span className="font-option-label">{item.label}</span>
                  <small className="font-option-sample">{item.sample}</small>
                </button>
              ))}
            </div>
          </>
        )}

        {/* COLORS */}
        {activeTab === "Colors" && (
          <>
            <h3>ACCENT COLOR</h3>

<<<<<<< Updated upstream
            <div className="color-options">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.value}
                  title={color.label}
                  className={`color-option ${
                    accentColor.toLowerCase() === color.value.toLowerCase()
                      ? "selected-color"
                      : ""
                  }`}
                  style={{ background: color.value }}
                  onClick={() => setAccentColor(color.value)}
                />
              ))}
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

        {/* LAYOUT */}
        {activeTab === "Layout" && (
          <>
            <h3>PORTFOLIO LAYOUT</h3>

            <div className="layout-grid">
              {LAYOUT_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  className={`layout-option ${
                    layout === item.id ? "selected-layout" : ""
                  }`}
                  onClick={() => setLayout(item.id)}
                >
                  <span>{item.icon}</span>
                  <strong>{item.label}</strong>
                  <small>{item.desc}</small>
                </button>
              ))}
            </div>
          </>
        )}
=======
    <div className="color-options">
      {[
        { cls: "purple", hex: "#5968f5", label: "Indigo accent" },
        { cls: "blue", hex: "#3b82f6", label: "Blue accent" },
        { cls: "green", hex: "#22c55e", label: "Green accent" },
        { cls: "orange", hex: "#f97316", label: "Orange accent" },
        { cls: "pink", hex: "#ec4899", label: "Pink accent" },
      ].map((c) => (
        <button
          key={c.cls}
          type="button"
          className={`color-option ${c.cls}`}
          aria-label={c.label}
          title={c.label}
          aria-pressed={accentColor === c.hex}
          onClick={() => setAccentColor(c.hex)}
        />
      ))}
    </div>
>>>>>>> Stashed changes

        {/* BACKGROUND */}
        {activeTab === "BG" && (
          <>
            <h3>SURFACE BACKGROUND</h3>

            <div className="background-grid">
              {BACKGROUND_OPTIONS.map((item) => (
                <button
                  key={item.label}
                  className={`background-option ${
                    background === item.value ? "selected-background" : ""
                  }`}
                  onClick={() => setBackground(item.value)}
                >
                  <span className={`bg-preview ${item.previewClass}`} />
                  <small>{item.label}</small>
                </button>
              ))}
            </div>

            <h3 className="background-custom-title">CUSTOM BACKGROUND</h3>

            <input
              type="color"
              value={background.startsWith("#") ? background : "#ffffff"}
              onChange={(event) => setBackground(event.target.value)}
              className="background-picker"
            />

            <div className="color-preview">
              <span>Selected background</span>

              <div
                className="color-preview-box"
                style={{ background }}
              />
            </div>
          </>
        )}

        {/* SPACING */}
        {activeTab === "Spacing" && (
          <>
            <h3>SECTION RHYTHM</h3>

            <div className="spacing-options">
              {SPACING_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  className={`spacing-option ${
                    spacing === item.id ? "selected-spacing" : ""
                  }`}
                  onClick={() => setSpacing(item.id)}
                >
                  <span>{item.icon}</span>
                  <small>{item.label}</small>
                </button>
              ))}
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
              <svg viewBox="0 0 24 24" aria-hidden="true">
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
