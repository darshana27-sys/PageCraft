function BrandLogo({ size = "md", className = "" }) {
  const sizes = {
    sm: { badge: 28, icon: 16, font: 18, gap: 8 },
    md: { badge: 34, icon: 19, font: 20, gap: 10 },
    lg: { badge: 38, icon: 21, font: 22, gap: 10 },
  };

  const s = sizes[size] || sizes.md;

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${s.gap}px`,
        fontWeight: 700,
        fontSize: `${s.font}px`,
        letterSpacing: "-0.02em",
        lineHeight: 1,
        color: "#111827",
        userSelect: "none",
      }}
    >
      <span
        style={{
          width: `${s.badge}px`,
          height: `${s.badge}px`,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #6366f1, #7c3aed)",
          color: "#ffffff",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        <svg
          width={s.icon}
          height={s.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </svg>
      </span>
      <span>
  <span style={{ color: "#000000" }}>Page</span>
  <span style={{ color: "#6849db" }}>craft</span>
</span>
    </span>
  );
}

export default BrandLogo;
