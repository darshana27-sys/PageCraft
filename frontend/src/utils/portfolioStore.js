const STORAGE_KEY = "pagecraft_portfolios";
const SETTINGS_KEY = "pagecraft_settings";
const VIEW_STATS_KEY = "pagecraft_view_stats";

function getViewStatsMap() {
  try {
    const raw = localStorage.getItem(VIEW_STATS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function recordViewEvent({ id, slug } = {}) {
  const keys = [id, slug].filter((k) => typeof k === "string" && k.trim());
  if (keys.length === 0) return;

  const now = new Date().toISOString();
  const statsMap = getViewStatsMap();

  for (const key of keys) {
    const existing = statsMap[key] || { views: 0, viewHistory: [] };
    const history = Array.isArray(existing.viewHistory) ? existing.viewHistory : [];
    statsMap[key] = {
      views: (existing.views || 0) + 1,
      viewHistory: [...history, now],
    };
  }

  try {
    localStorage.setItem(VIEW_STATS_KEY, JSON.stringify(statsMap));
  } catch {
    /* ignore storage quota errors */
  }

  // Also keep localStorage portfolios in sync if present
  const next = getPortfolios().map((item) => {
    if (
      (id && item.id === id) ||
      (slug && item.slug === slug)
    ) {
      const history = Array.isArray(item.viewHistory) ? item.viewHistory : [];
      return {
        ...item,
        views: (item.views || 0) + 1,
        viewHistory: [...history, now],
      };
    }
    return item;
  });
  savePortfolios(next);
}

export function mergeViewStats(portfolios = []) {
  const statsMap = getViewStatsMap();

  return portfolios.map((p) => {
    const byId = p.id ? statsMap[p.id] : null;
    const bySlug = p.slug ? statsMap[p.slug] : null;
    const local = byId || bySlug;

    const existingViews = p.views ?? p.visitCount ?? 0;
    const localViews = local?.views || 0;
    const mergedViews = Math.max(existingViews, localViews);

    const existingHistory = Array.isArray(p.viewHistory) ? p.viewHistory : [];
    const localHistory = Array.isArray(local?.viewHistory) ? local.viewHistory : [];
    const mergedHistory = [...new Set([...existingHistory, ...localHistory])].sort();

    return {
      ...p,
      title: p.title || p.portfolioName || p.name || "Untitled Portfolio",
      role: p.role || p.profileTitle || "Portfolio",
      initial: p.initial || (p.title || p.portfolioName || p.name || "P").charAt(0).toUpperCase(),
      views: mergedViews,
      viewHistory: mergedHistory,
    };
  });
}

export const DEFAULT_SETTINGS = {
  name: "",
  email: "",
  role: "",
  bio: "",
  defaultTheme: "albaster",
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

export function clearAllPortfolios() {
  localStorage.removeItem(STORAGE_KEY);
  return [];
}

export function getPortfolios() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function savePortfolios(portfolios) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolios));
  return portfolios;
}

export function saveOrUpdatePortfolio(data) {
  const list = getPortfolios();
  const now = new Date().toISOString();
  const existingIndex = data.id
    ? list.findIndex((item) => item.id === data.id)
    : -1;

  const title = (data.title || "Untitled Portfolio").trim() || "Untitled Portfolio";
  const profileName = data.content?.profileName || "Your Name";
  const role = data.content?.profileTitle || data.role || "Portfolio";
  const initial =
    (profileName.trim()[0] || title.trim()[0] || "P").toUpperCase();

  if (existingIndex !== -1) {
    const existing = list[existingIndex];
    const updated = {
      ...existing,
      ...data,
      title,
      role,
      initial,
      updatedAt: now,
      publishedAt:
        data.status === "Published"
          ? existing.publishedAt || now
          : existing.publishedAt || null,
    };
    const next = [...list];
    next[existingIndex] = updated;
    savePortfolios(next);
    return updated;
  }

  const created = {
    id: data.id || `pf_${Date.now()}`,
    title,
    role,
    initial,
    status: data.status || "Draft",
    views: data.views || 0,
    viewHistory: Array.isArray(data.viewHistory) ? data.viewHistory : [],
    theme: data.theme || "indigo",
    font: data.font || "inter",
    accentColor: data.accentColor || "#5968f5",
    layout: data.layout || "standard",
    spacing: data.spacing || "normal",
    background: data.background || "#ffffff",
    socialLinks: data.socialLinks || {
      github: "",
      linkedin: "",
      website: "",
      email: "",
      phone: "",
    },
    blocks: Array.isArray(data.blocks) ? data.blocks : [],
    content: data.content || {},
    createdAt: now,
    updatedAt: now,
    publishedAt: data.status === "Published" ? now : null,
  };

  const next = [created, ...list];
  savePortfolios(next);
  return created;
}

export function deletePortfolio(id) {
  const next = getPortfolios().filter((item) => item.id !== id);
  return savePortfolios(next);
}

export function togglePortfolioStatus(id) {
  const now = new Date().toISOString();
  const next = getPortfolios().map((item) => {
    if (item.id !== id) return item;
    const nextStatus = item.status === "Published" ? "Draft" : "Published";
    return {
      ...item,
      status: nextStatus,
      updatedAt: now,
      publishedAt: nextStatus === "Published" ? item.publishedAt || now : item.publishedAt,
    };
  });
  return savePortfolios(next);
}

export function duplicatePortfolio(id) {
  const list = getPortfolios();
  const source = list.find((item) => item.id === id);
  if (!source) return list;
  const now = new Date().toISOString();
  const copy = {
    ...source,
    id: `pf_${Date.now()}`,
    title: `${source.title} (Copy)`,
    status: "Draft",
    views: 0,
    viewHistory: [],
    createdAt: now,
    updatedAt: now,
    publishedAt: null,
  };
  return savePortfolios([copy, ...list]);
}

export function recordPortfolioView(id) {
  const now = new Date().toISOString();
  const next = getPortfolios().map((item) => {
    if (item.id !== id) return item;
    const history = Array.isArray(item.viewHistory) ? item.viewHistory : [];
    return {
      ...item,
      views: (item.views || 0) + 1,
      viewHistory: [...history, now],
    };
  });
  return savePortfolios(next);
}

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDashboardAnalytics(portfolios) {
  const totalPortfolios = portfolios.length;
  const publishedCount = portfolios.filter(
    (p) => p.status === "Published"
  ).length;
  const draftCount = portfolios.filter((p) => p.status === "Draft").length;
  const totalViews = portfolios.reduce((sum, p) => sum + (p.views || 0), 0);

  const publishRate =
    totalPortfolios > 0
      ? Math.round((publishedCount / totalPortfolios) * 100)
      : 0;

  const avgViewsPerPublished =
    publishedCount > 0 ? Math.round(totalViews / publishedCount) : 0;

  const topPortfolio =
    portfolios.length > 0
      ? [...portfolios].sort((a, b) => (b.views || 0) - (a.views || 0))[0]
      : null;

  // Build 7-day rolling view breakdown from real viewHistory timestamps (local time)
  const today = new Date();
  const dayBuckets = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateKey = toLocalDateKey(d);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    dayBuckets.push({ dateKey, label, count: 0 });
  }

  const bucketMap = new Map(dayBuckets.map((b) => [b.dateKey, b]));
  for (const p of portfolios) {
    const history = Array.isArray(p.viewHistory) ? p.viewHistory : [];
    for (const ts of history) {
      if (typeof ts !== "string") continue;
      const parsed = new Date(ts);
      if (Number.isNaN(parsed.getTime())) continue;
      const key = toLocalDateKey(parsed);
      const bucket = bucketMap.get(key);
      if (bucket) {
        bucket.count += 1;
      }
    }
  }

  // Build recent activity directly from real portfolio records
  const activity = [];
  for (const p of portfolios) {
    if (p.updatedAt) {
      activity.push({
        id: `${p.id}-upd`,
        type: p.status === "Published" ? "published" : "edited",
        title: p.title,
        text:
          p.status === "Published"
            ? `Published "${p.title}"`
            : `Saved draft "${p.title}"`,
        time: p.updatedAt,
      });
    }
    const history = Array.isArray(p.viewHistory) ? p.viewHistory : [];
    if (history.length > 0) {
      activity.push({
        id: `${p.id}-view`,
        type: "viewed",
        title: p.title,
        text: `"${p.title}" received a view (${p.views} total)`,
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
