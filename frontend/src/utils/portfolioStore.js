
const SETTINGS_KEY = "pagecraft_settings";

export const DEFAULT_SETTINGS = {
  name: "",
  email: "",
  role: "",
  bio: "",
  defaultTheme: "alabaster",
  defaultFont: "inter",
  defaultLayout: "standard",
};

export function getSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(nextSettings) {
  const merged = { ...DEFAULT_SETTINGS, ...nextSettings };
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(merged));
  return merged;
}

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDashboardAnalytics(portfolios = []) {
  const totalPortfolios = portfolios.length;

  const publishedCount = portfolios.filter(
    (p) => p.status === "Published"
  ).length;

  const draftCount = portfolios.filter(
    (p) => p.status === "Draft"
  ).length;

  const totalViews = portfolios.reduce(
    (sum, p) => sum + (p.views ?? p.visitCount ?? 0),
    0
  );

  const publishRate =
    totalPortfolios > 0
      ? Math.round((publishedCount / totalPortfolios) * 100)
      : 0;

  const avgViewsPerPublished =
    publishedCount > 0
      ? Math.round(totalViews / publishedCount)
      : 0;

  const topPortfolio =
    portfolios.length > 0
      ? [...portfolios].sort(
          (a, b) =>
            (b.views ?? b.visitCount ?? 0) -
            (a.views ?? a.visitCount ?? 0)
        )[0]
      : null;

  const today = new Date();
  const dayBuckets = [];

  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    dayBuckets.push({
      dateKey: toLocalDateKey(d),
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      count: 0,
    });
  }

  const bucketMap = new Map(
    dayBuckets.map((bucket) => [bucket.dateKey, bucket])
  );

  for (const p of portfolios) {
    const history = Array.isArray(p.viewHistory) ? p.viewHistory : [];

    for (const timestamp of history) {
      const parsed = new Date(timestamp);

      if (Number.isNaN(parsed.getTime())) continue;

      const bucket = bucketMap.get(toLocalDateKey(parsed));

      if (bucket) bucket.count += 1;
    }
  }

  const activity = [];

  for (const p of portfolios) {
    const title = p.title || p.name || "Untitled Portfolio";

    if (p.updatedAt) {
      activity.push({
        id: `${p.id}-upd`,
        type: p.status === "Published" ? "published" : "edited",
        title,
        text:
          p.status === "Published"
            ? `Published "${title}"`
            : `Saved draft "${title}"`,
        time: p.updatedAt,
      });
    }

    const history = Array.isArray(p.viewHistory) ? p.viewHistory : [];

    if (history.length > 0) {
      activity.push({
        id: `${p.id}-view`,
        type: "viewed",
        title,
        text: `"${title}" received a view`,
        time: history[history.length - 1],
      });
    }
  }

  activity.sort((a, b) => new Date(b.time) - new Date(a.time));

  return {
    totalPortfolios,
    publishedCount,
    draftCount,
    totalViews,
    publishRate,
    avgViewsPerPublished,
    topPortfolio,
    weeklyViews: dayBuckets,
    recentActivity: activity.slice(0, 5),
  };
}

export function formatRelativeTime(isoString) {
  if (!isoString) return "just now";

  const diffMs = Date.now() - new Date(isoString).getTime();

  if (Number.isNaN(diffMs) || diffMs < 60000) return "just now";

  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${mins}m ago`;

  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;

  const days = Math.floor(hrs / 24);
  if (days === 1) return "yesterday";
  if (days < 7) return `${days}d ago`;

  return new Date(isoString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function getThemePreviewClass(theme) {
  switch (theme) {
    case "emerald":
      return "green-preview";
    case "sunset":
    case "warm-beige":
      return "orange-preview";
    case "rose":
      return "pink-preview";
    case "midnight":
      return "dark-preview";
    default:
      return "purple-preview";
  }
}
