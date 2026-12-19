import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Globe, LayoutTemplate, Redo2, Undo2 } from "lucide-react";
import { fetchPortfolios, fetchPortfolioById, createPortfolio, updatePortfolio,  publishPortfolioApi } from "./services/portfolioApi";
import "./App.css";

import LeftSidebar from "./components/LeftSidebar";
import PortfolioCanvas from "./components/PortfolioCanvas";
import RightSidebar, {THEME_PRESETS} from "./components/RightSidebar";
import BrandLogo from "./components/BrandLogo";

import PublishPage from "./pages/PublishPage";
import PublicPortfolio from "./pages/PublicPortfolio";
import MyPortfolios from "./pages/MyPortfolios";
import PublishedPortfolios from "./pages/PublishedPortfolios";
import Templates from "./pages/Templates";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";

import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import {
  getSettings,
  getPortfolios,
  mergeViewStats,
  saveOrUpdatePortfolio,
} from "./utils/portfolioStore";

const DEFAULT_SOCIALS = {
  github: "",
  linkedin: "",
  website: "",
  email: "",
  phone: "",
};

function App() {
  const [theme, setTheme] = useState("alabaster");
  const [font, setFont] = useState("inter");
  const [accentColor, setAccentColor] = useState("#18181b");
  const [layout, setLayout] = useState("standard");
  const [spacing, setSpacing] = useState("normal");
  const [background, setBackground] = useState("#ffffff");

  const [socialLinks, setSocialLinks] = useState({
    github: "",
    linkedin: "",
    website: "",
    email: "",
    phone: "",
  });

  const [portfolioName, setPortfolioName] = useState("My Dev Portfolio");
  const [portfolios, setPortfolios] = useState(() => getPortfolios());
  const [blocks, setBlocks] = useState([]);
  const [selectedBlockId, setSelectedBlockId] = useState(null);

  const [previewMode, setPreviewMode] = useState(false);
  const [published, setPublished] = useState(false);
  const [publishedSlug, setPublishedSlug] = useState("my-dev-portfolio");

  const [saveStatus, setSaveStatus] = useState("Unsaved");
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [canvasVersion, setCanvasVersion] = useState(0);

  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const isRestoringRef = useRef(false);

  const markUnsaved = () => {
    setSaveStatus("Unsaved");
  };

useEffect(() => {
  if (!localStorage.getItem("token")) return;

  const syncPortfolios = () => {
    fetchPortfolios()
      .then((data) => {
        setPortfolios(mergeViewStats(data));
      })
      .catch((error) => {
        console.error("Failed to load MongoDB portfolios:", error);
        setPortfolios((prev) => mergeViewStats(prev));
      });
  };

  syncPortfolios();

  const handleStorage = (event) => {
    if (event.key === "pagecraft_view_stats" || event.key === "pagecraft_portfolios") {
      setPortfolios((prev) => mergeViewStats(prev));
    }
  };

  const handlePageShow = () => {
    setPortfolios((prev) => mergeViewStats(prev));
    syncPortfolios();
  };

  const handleVisibilityOrFocus = () => {
    if (document.visibilityState === "hidden") return;
    setPortfolios((prev) => mergeViewStats(prev));
    syncPortfolios();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener("pageshow", handlePageShow);
  window.addEventListener("focus", handleVisibilityOrFocus);
  document.addEventListener("visibilitychange", handleVisibilityOrFocus);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("pageshow", handlePageShow);
    window.removeEventListener("focus", handleVisibilityOrFocus);
    document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
  };
}, []);

  // Check if user clicked EDIT from My Portfolios
  const editMode =
    new URLSearchParams(window.location.search).get("edit") === "true";

  // --------------------------------
  // LOAD DATA
  // --------------------------------
  useEffect(() => {
    const loadData = async () => {
  try {
    if (editMode) {
      const portfolioId = new URLSearchParams(window.location.search).get("portfolioId");

      const data = await fetchPortfolioById(portfolioId);

      if (data) {

        const loadedBlocks = data.blocks || [];
        const loadedTheme = data.theme || "alabaster";
        const loadedFont = data.font || "inter";
        const loadedAccent = data.accentColor || "#18181b";
        const loadedLayout = data.layout || "standard";
        const loadedSpacing = data.spacing || "normal";
        const loadedBg = data.background || "#ffffff";
        const loadedName = data.portfolioName || data.name || "My Dev Portfolio";
        const loadedSocials = data.socialLinks || {
          github: "",
          linkedin: "",
          website: "",
          email: "",
          phone: "",
        };

        isRestoringRef.current = true;
        setPortfolioName(loadedName);
        setBlocks(loadedBlocks);
        setTheme(loadedTheme);
        setFont(loadedFont);
        setAccentColor(loadedAccent);
        setLayout(loadedLayout);
        setSpacing(loadedSpacing);
        setBackground(loadedBg);
        setSocialLinks(loadedSocials);

        setHistory([
          {
            portfolioName: loadedName,
            blocks: loadedBlocks,
            theme: loadedTheme,
            font: loadedFont,
            accentColor: loadedAccent,
            layout: loadedLayout,
            spacing: loadedSpacing,
            background: loadedBg,
            socialLinks: loadedSocials,
          },
        ]);
        setHistoryIndex(0);

        localStorage.setItem("profileName", data.profileName || "");
        localStorage.setItem("profileTitle", data.profileTitle || "");
        localStorage.setItem("profileImage", data.profileImage || "");
        localStorage.setItem("aboutHeading", data.aboutHeading || "");
        localStorage.setItem("aboutText", data.aboutText || "");
        localStorage.setItem("contactEmail", data.contactEmail || "");
        localStorage.setItem("contactPhone", data.contactPhone || "");
        localStorage.setItem(
          "contactGithub",
          data.contactGithub ?? loadedSocials.github ?? ""
        );
        localStorage.setItem(
          "contactLinkedin",
          data.contactLinkedin ?? loadedSocials.linkedin ?? ""
        );
        localStorage.setItem("skills", JSON.stringify(data.skills || []));
        localStorage.setItem("projects", JSON.stringify(data.projects || []));
        localStorage.setItem(
          "experiences",
          JSON.stringify(data.experiences || [])
        );
        localStorage.setItem(
          "education",
          JSON.stringify(data.education || [])
        );
      }
    } else {
      
      // NEW PORTFOLIO â†’ clear old editor content BEFORE Canvas renders
      localStorage.removeItem("profileName");
      localStorage.removeItem("profileTitle");
      localStorage.removeItem("profileImage");
      localStorage.removeItem("aboutHeading");
      localStorage.removeItem("aboutText");
      localStorage.removeItem("contactEmail");
      localStorage.removeItem("contactPhone");
      localStorage.removeItem("contactGithub");
      localStorage.removeItem("contactLinkedin");
      localStorage.removeItem("skills");
      localStorage.removeItem("projects");
      localStorage.removeItem("experiences");
      localStorage.removeItem("education");

      const emptySocials = {
        github: "",
        linkedin: "",
        website: "",
        email: "",
        phone: "",
      };

      const settings = getSettings();

const newPortfolioName = "My Dev Portfolio";
const newTheme = settings.defaultTheme || "alabaster";
const newFont = settings.defaultFont || "inter";
const newLayout = settings.defaultLayout || "standard";

const selectedTheme =
  THEME_PRESETS.find((preset) => preset.id === newTheme) ||
  THEME_PRESETS[0];

localStorage.setItem("profileName", settings.name || "");
localStorage.setItem("profileTitle", settings.role || "");
localStorage.setItem("aboutText", settings.bio || "");
localStorage.setItem("contactEmail", settings.email || "");

isRestoringRef.current = true;

setPortfolioName(newPortfolioName);
setBlocks([]);
setTheme(newTheme);
setFont(newFont);
setAccentColor(selectedTheme.accent);
setLayout(newLayout);
setSpacing("normal");
setBackground(selectedTheme.bg);
setSocialLinks(emptySocials);

setHistory([
  {
    portfolioName: newPortfolioName,
    blocks: [],
    theme: newTheme,
    font: newFont,
    accentColor: selectedTheme.accent,
    layout: newLayout,
    spacing: "normal",
    background: selectedTheme.bg,
    socialLinks: emptySocials,
  },
]);

setHistoryIndex(0);
    }
      } catch (error) {
      console.error("Failed to load portfolio:", error);
    } finally {
      setIsLoaded(true);
    }
  };

  loadData();
}, [editMode]);
  // --------------------------------
  // HISTORY (UNDO / REDO)
  // --------------------------------
  useEffect(() => {
    if (!isLoaded) return;
    if (isRestoringRef.current) {
      isRestoringRef.current = false;
      return;
    }

    const snapshot = {
      portfolioName,
      blocks,
      theme,
      font,
      accentColor,
      layout,
      spacing,
      background,
      socialLinks,
    };

    setHistory((prev) => {
      const current = prev[historyIndex];
      if (current && JSON.stringify(current) === JSON.stringify(snapshot)) {
        return prev;
      }
      const next = prev.slice(0, historyIndex + 1);
      next.push(snapshot);
      if (next.length > 40) {
        next.shift();
      }
      setHistoryIndex(next.length - 1);
      return next;
    });
  }, [
    isLoaded,
    portfolioName,
    blocks,
    theme,
    font,
    accentColor,
    layout,
    spacing,
    background,
    socialLinks,
    historyIndex,
  ]);

  const applySnapshot = (snapshot) => {
    isRestoringRef.current = true;
    setPortfolioName(snapshot.portfolioName);
    setBlocks(snapshot.blocks);
    setTheme(snapshot.theme);
    setFont(snapshot.font);
    setAccentColor(snapshot.accentColor);
    setLayout(snapshot.layout);
    setSpacing(snapshot.spacing);
    setBackground(snapshot.background);
    setSocialLinks(snapshot.socialLinks);
    markUnsaved();
  };

  const handleUndo = () => {
    if (historyIndex <= 0) return;
    const prevIdx = historyIndex - 1;
    setHistoryIndex(prevIdx);
    applySnapshot(history[prevIdx]);
  };

  const handleRedo = () => {
    if (historyIndex >= history.length - 1) return;
    const nextIdx = historyIndex + 1;
    setHistoryIndex(nextIdx);
    applySnapshot(history[nextIdx]);
  };

  // --------------------------------
  // LOAD STARTER PORTFOLIO
  // --------------------------------
  const loadStarterTemplate = () => {
    const base = Date.now();
    const starterBlocks = [
      { id: base + 1, type: "Header" },
      { id: base + 2, type: "About" },
      { id: base + 3, type: "Skills" },
      { id: base + 4, type: "Projects" },
      { id: base + 5, type: "Experience" },
      { id: base + 6, type: "Education" },
      { id: base + 7, type: "Contact" },
    ];

    localStorage.setItem("profileName", "Alex Rivera");
    localStorage.setItem("profileTitle", "Full-Stack Product Engineer");
    localStorage.removeItem("profileImage");
    localStorage.setItem("aboutHeading", "About Me");
    localStorage.setItem(
      "aboutText",
      "I design and build fast, accessible web applications with clean architecture and thoughtful UX. Over the past 4 years I've shipped developer tools, design systems, and SaaS dashboards from 0 to 1."
    );
    localStorage.setItem("contactEmail", "alex.rivera@example.com");
    localStorage.setItem("contactPhone", "+1 (415) 890-4312");
    localStorage.setItem("contactGithub", "github.com/alexrivera");
    localStorage.setItem("contactLinkedin", "linkedin.com/in/alexrivera");
    localStorage.setItem(
      "skills",
      JSON.stringify([
        "React",
        "TypeScript",
        "Node.js",
        "Next.js",
        "PostgreSQL",
        "Tailwind CSS",
        "Figma",
      ])
    );
    localStorage.setItem(
      "projects",
      JSON.stringify([
        {
          id: base + 101,
          title: "Pulse Analytics",
          description:
            "Real-time product metrics dashboard with a custom query builder and automated anomaly alerts for SaaS teams.",
          tags: ["React", "TypeScript", "PostgreSQL"],
          link: "https://github.com/alexrivera/pulse-analytics",
        },
        {
          id: base + 102,
          title: "Dockyard CLI",
          description:
            "Zero-config local container orchestrator and log viewer built to speed up microservice onboarding.",
          tags: ["Node.js", "Docker", "CLI"],
          link: "https://github.com/alexrivera/dockyard",
        },
      ])
    );
    localStorage.setItem(
      "experiences",
      JSON.stringify([
        {
          id: base + 201,
          title: "Senior Frontend Engineer",
          details: "Linearity Labs Â· 2023 â€” Present",
          summary:
            "Led the design system migration and reduced dashboard bundle size by 38% across core customer workflows.",
        },
        {
          id: base + 202,
          title: "Software Engineer",
          details: "Northstar Cloud Â· 2021 â€” 2023",
          summary:
            "Built billing, usage metering, and collaborative workspace APIs serving 12,000+ monthly active teams.",
        },
      ])
    );
    localStorage.setItem(
      "education",
      JSON.stringify([
        {
          id: base + 301,
          degree: "B.S. in Computer Science",
          details: "University of Washington Â· 2017 â€” 2021",
          summary: "Focus in Human-Computer Interaction and Distributed Systems.",
        },
      ])
    );

    setSocialLinks({
      github: "https://github.com/alexrivera",
      linkedin: "https://linkedin.com/in/alexrivera",
      website: "https://alexrivera.dev",
      email: "alex.rivera@example.com",
      phone: "",
    });
    if (portfolioName === "My Dev Portfolio") {
      setPortfolioName("Alex Rivera Portfolio");
    }
    setBlocks(starterBlocks);
    setCanvasVersion((v) => v + 1);
    markUnsaved();
  };

  const handleUseTemplate = (template) => {
    const config = template.config;
    const content = config.content;
    const base = Date.now();

    const newBlocks = config.blocks.map((type, index) => ({
      id: base + index + 1,
      type,
    }));

    // Apply editor settings
    setTheme(config.theme);
    setFont(config.font);
    setAccentColor(config.accentColor);
    setLayout(config.layout);
    setSpacing(config.spacing);
    setBackground(config.background);
    setSocialLinks(config.socialLinks);

    // Apply portfolio content
    setPortfolioName(`${content.profileName} Portfolio`);
    setBlocks(newBlocks);

    // Store content for PortfolioCanvas
    localStorage.setItem("profileName", content.profileName || "");
    localStorage.setItem("profileTitle", content.profileTitle || "");
    localStorage.removeItem("profileImage");
    localStorage.setItem("aboutHeading", content.aboutHeading || "");
    localStorage.setItem("aboutText", content.aboutText || "");
    localStorage.setItem("skills", JSON.stringify(content.skills || []));
    localStorage.setItem("projects", JSON.stringify(content.projects || []));
    localStorage.setItem("experiences", JSON.stringify(content.experiences || []));
    localStorage.setItem("education", JSON.stringify(content.education || []));
    localStorage.setItem("contactEmail", content.contactEmail || "");
    localStorage.setItem("contactPhone", content.contactPhone || "");
    localStorage.setItem("contactGithub", config.socialLinks.github || "");
    localStorage.setItem("contactLinkedin", config.socialLinks.linkedin || "");

    setCanvasVersion((v) => v + 1);
    markUnsaved();

    // Return to editor
    window.history.pushState({}, "", "/editor");
  };

 
  // --------------------------------
  // ADD BLOCK
  // --------------------------------

  const addBlock = (blockType) => {
    const newBlock = {
      id: Date.now(),
      type: blockType,
    };

    setBlocks((prev) => [...prev, newBlock]);
    markUnsaved();
  };

  // --------------------------------
  // DELETE BLOCK
  // --------------------------------

  const deleteBlock = (id) => {
    setBlocks((prev) =>
      prev.filter((block) => block.id !== id)
    );

    if (selectedBlockId === id) {
      setSelectedBlockId(null);
    }
    markUnsaved();
  };

  // --------------------------------
  // MOVE BLOCK
  // --------------------------------

  const moveBlock = (fromIndex, toIndex) => {
    setBlocks((prev) => {
      const updated = [...prev];

      if (
        fromIndex < 0 ||
        fromIndex >= updated.length ||
        toIndex < 0 ||
        toIndex >= updated.length
      ) {
        return prev;
      }

      const [movedBlock] = updated.splice(fromIndex, 1);

      updated.splice(toIndex, 0, movedBlock);

      return updated;
    });
    markUnsaved();
  };

  // --------------------------------
  // GET PORTFOLIO DATA
  // --------------------------------

  const getPortfolioData = () => {
    return {
      portfolioName,
      blocks,
      theme,
      font,
      accentColor,
      layout,
      spacing,
      background,
      socialLinks,

      profileName:
        localStorage.getItem("profileName") || "",

      profileTitle:
        localStorage.getItem("profileTitle") || "",

      profileImage:
        localStorage.getItem("profileImage") || "",

      aboutHeading:
        localStorage.getItem("aboutHeading") || "",

      aboutText:
        localStorage.getItem("aboutText") || "",

      contactEmail:
        localStorage.getItem("contactEmail") || "",

      contactPhone:
        localStorage.getItem("contactPhone") || "",

      contactGithub:
        localStorage.getItem("contactGithub") || "",

      contactLinkedin:
        localStorage.getItem("contactLinkedin") || "",

      skills: JSON.parse(
        localStorage.getItem("skills") || "[]"
      ),

      projects: JSON.parse(
        localStorage.getItem("projects") || "[]"
      ),

      experiences: JSON.parse(
        localStorage.getItem("experiences") || "[]"
      ),

      education: JSON.parse(
        localStorage.getItem("education") || "[]"
      ),
    };
  };

  // --------------------------------
  // PUBLISH
  // --------------------------------

  const publishPortfolio = async () => {
    try {
      setSaveStatus("Saving...");

      const portfolioData = getPortfolioData();

      localStorage.setItem(
        "portfolioData",
        JSON.stringify(portfolioData)
      );

      const portfolioElement = document.querySelector(
  ".canvas-area .portfolio-page"
);

      let previewImage = "";

      if (portfolioElement) {
        console.log("PORTFOLIO ELEMENT FOUND");
        const canvas = await html2canvas(
          portfolioElement,
          {
            scale: 1,
            useCORS: true,
            backgroundColor: background.startsWith("#") ? background : "#f8fafc",

            ignoreElements: (element) =>
              element.classList.contains(
                "delete-block-button"
              ) ||
              element.classList.contains(
                "add-block-button"
              ),
          }
        );

        previewImage =
          canvas.toDataURL("image/png");

        localStorage.setItem(
          "portfolioPreview",
          previewImage
        );
      }

      // ---- Save to published portfolios list ----
      const profileName = localStorage.getItem("profileName") || "";
      const displayName =
        portfolioName.trim() || profileName.trim() || "Untitled Portfolio";
      const existing = JSON.parse(localStorage.getItem("publishedPortfolios") || "[]");

      const makeSlug = (title, idStr) => {
        const base = (title || "")
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
        return base ? `${base}-${idStr.slice(-4)}` : `portfolio-${idStr}`;
      };

      const editId = new URLSearchParams(window.location.search).get("portfolioId");

      let portfolioId = editId;

const portfolioPayload = {
  ...portfolioData,
  title: displayName,
  name: displayName,
  preview: previewImage,
};

if (editId) {
  await updatePortfolio(editId, portfolioPayload);
} else {
  const result = await createPortfolio(portfolioPayload);
  portfolioId = result.portfolioId;
}

if (!portfolioId) {
  throw new Error("Portfolio ID was not received from MongoDB");
}

await publishPortfolioApi(portfolioId);
const updatedPortfolios = await fetchPortfolios();
setPortfolios(mergeViewStats(updatedPortfolios));
      let finalSlug = "";

      if (editId) {
        const idx = existing.findIndex((p) => p.id === editId);
        if (idx !== -1) {
          finalSlug =
            existing[idx].slug || makeSlug(displayName, editId);
          existing[idx] = {
            ...existing[idx],
            ...portfolioData,
            slug: finalSlug,
            preview: previewImage,
            publishedAt: new Date().toISOString(),
            name: displayName,
          };
        } else {
          finalSlug = makeSlug(displayName, editId);
          existing.push({
            id: editId,
            slug: finalSlug,
            ...portfolioData,
            preview: previewImage,
            publishedAt: new Date().toISOString(),
            name: displayName,
          });
        }
      } else {
        const newId = portfolioId;
        finalSlug = makeSlug(displayName, newId);
        existing.push({
          id: newId,
          slug: finalSlug,
          ...portfolioData,
          preview: previewImage,
          publishedAt: new Date().toISOString(),
          name: displayName,
        });
      }

      localStorage.setItem("publishedPortfolios", JSON.stringify(existing));
      setPublishedSlug(finalSlug);
      // -------------------------------------------

      setPublished(true);
      setSaveStatus("Saved");
    } catch (error) {
      console.error(
        "Failed to publish portfolio:",
        error
      );
    }
  };

  const saveDraft = async () => {
  try {
    setSaveStatus("Saving...");

    const portfolioData = getPortfolioData();

    const profileName = localStorage.getItem("profileName") || "";
    const displayName =
      portfolioName.trim() || profileName.trim() || "Untitled Portfolio";

    const editId = new URLSearchParams(window.location.search).get("portfolioId");

    const portfolioPayload = {
      ...portfolioData,
      title: displayName,
      name: displayName,
      published: false,
    };

    if (editId) {
      await updatePortfolio(editId, portfolioPayload);
    } else {
      await createPortfolio(portfolioPayload);
    }

    const updatedPortfolios = await fetchPortfolios();
    setPortfolios(mergeViewStats(updatedPortfolios));

    setSaveStatus("Draft Saved");
    alert("Portfolio saved as draft successfully!");
  } catch (error) {
    console.error("Failed to save draft:", error);
    setSaveStatus("Save Failed");
    alert("Failed to save draft. Please try again.");
  }
};

  // --------------------------------
  // EXPORT PDF
  // --------------------------------

  const exportToPDF = async () => {
    const portfolioElement = document.querySelector(
      ".preview-screen .portfolio-page"
    );

    if (!portfolioElement || isExportingPDF) {
      return;
    }

    try {
      setIsExportingPDF(true);
      setSaveStatus("Saving...");

      const canvas = await html2canvas(
        portfolioElement,
        {
          scale: 2,
          useCORS: true,
          allowTaint: false,
          backgroundColor: background.startsWith("#") ? background : "#ffffff",

          ignoreElements: (element) =>
            element.classList.contains(
              "delete-block-button"
            ) ||
            element.classList.contains(
              "add-block-button"
            ),
        }
      );

      const imgData =
        canvas.toDataURL("image/png");

      const pdf = new jsPDF(
        "p",
        "mm",
        "a4"
      );

      const pageWidth = 210;
      const pageHeight = 297;

      const imgWidth = pageWidth;

      const imgHeight =
        (canvas.height * imgWidth) /
        canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(
        imgData,
        "PNG",
        0,
        position,
        imgWidth,
        imgHeight
      );

      heightLeft -= pageHeight;

      while (heightLeft > 1) {
        position = heightLeft - imgHeight;

        pdf.addPage();

        pdf.addImage(
          imgData,
          "PNG",
          0,
          position,
          imgWidth,
          imgHeight
        );

        heightLeft -= pageHeight;
      }

      const safeFileName = (portfolioName || "Pagecraft-Portfolio")
        .trim()
        .replace(/[\\/:*?"<>|]+/g, "-") || "Pagecraft-Portfolio";

      pdf.save(`${safeFileName}.pdf`);
      setSaveStatus("Saved");
    } catch (error) {
      console.error(
        "Failed to export PDF:",
        error
      );
      setSaveStatus("Unsaved");
      window.alert("Could not export PDF. Check the browser console for details.");
    } finally {
      setIsExportingPDF(false);
    }
  };

  // --------------------------------
  // PAGE ROUTES
  // --------------------------------
 const setPage = (page) => {
  const routes = {
    dashboard: "/dashboard",
    templates: "/templates",
    portfolios: "/my-portfolios",
    settings: "/settings",
    published: "/published-portfolios",
    editor: "/editor",
  };

  window.location.href = routes[page] || "/dashboard";
};

  const path = window.location.pathname;
  if (path === "/login") {
    return <Login />;
  }

  if (path === "/register") {
   return <Register />;
}

if (path === "/") {
  return <Landing />;
}

if (!localStorage.getItem("token") &&
    path !== "/login" &&
    path !== "/register" &&
    path !=="/" &&
  !path.startsWith("/p/")) {
  window.location.href = "/login";
  return null;
}

  if (!isLoaded) {
    return null;
  }

 if (path !== "/editor" &&
    path !== "/dashboard" &&
    path !== "/my-portfolios" &&
    path !== "/templates" &&
    path !== "/settings" &&
    path !== "/published-portfolios" &&
    !path.startsWith("/p/")) {
  window.location.href = "/editor";
  return null;
}

if (path === "/dashboard") {
  return (
    <Dashboard
      setPage={setPage}
      portfolios={portfolios}
      onPortfoliosChange={(updated) => setPortfolios(updated)}
      onCreateNew={() => setPage("editor")}
      onEditPortfolio={(portfolio) => {
  window.location.href = `/editor?edit=true&portfolioId=${portfolio.id}`;
}}
      onViewPortfolio={(portfolio) => {
        localStorage.setItem("viewPortfolioData", JSON.stringify(portfolio));
        window.location.href = `/p/${encodeURIComponent(portfolio.slug || portfolio.id)}`;
      }}
onCopyShareUrl={(portfolio) => {
  const shareUrl = `${window.location.origin}/p/${portfolio.slug}`;
  navigator.clipboard.writeText(shareUrl);
}}
onNotify={(message) => {
  alert(message);
}}
    />
  );
}
  if (path === "/my-portfolios") {
    return <MyPortfolios />;
  }

  if (path === "/templates") {
    return (
      <Templates
        setPage={setPage}
        onCreateNew={() => setPage("editor")}
        onUseTemplate={handleUseTemplate}
      />
    );
  }

  if (path === "/settings") {
    return <Settings setPage={setPage} />;
  }

  if (path === "/published-portfolios") {
    return <PublishedPortfolios />;
  }

  if (path.startsWith("/p/")) {
    return <PublicPortfolio />;
  }

  if (published) {
  return (
    <PublishPage
      slug={publishedSlug}
      onBackToEditor={() => setPublished(false)}
    />
  );
}

  // --------------------------------
  // PREVIEW MODE
  // --------------------------------

  if (previewMode) {
    return (
      <div className="preview-screen">

     <div className="preview-toolbar">
  <button
    className="back-editor-button"
    onClick={() => {
      setPublished(false);
      setPreviewMode(false);
    }}
  >
    <ArrowLeft size={15} style={{ marginRight: "6px", verticalAlign: "middle" }} aria-hidden="true" /> Back to Editor
  </button>

  <button
    className="save-pdf-button"
    onClick={exportToPDF}
    disabled={isExportingPDF}
  >
    {isExportingPDF ? "Saving PDF..." : "Save as PDF"}
  </button>
</div>

        <PortfolioCanvas
          blocks={blocks}
          addBlock={addBlock}
          moveBlock={moveBlock}
          deleteBlock={deleteBlock}
          selectedBlockId={null}
          setSelectedBlockId={() => {}}
          theme={theme}
          font={font}
          accentColor={accentColor}
          layout={layout}
          spacing={spacing}
          background={background}
          socialLinks={socialLinks}
          previewMode={true}
        />

      </div>
    );
  }

  // --------------------------------
  // MAIN EDITOR
  // --------------------------------

  return (
    <div className="app">

      <header className="topbar">
        <button
          className="back-dashboard-button"
          onClick={() => {
            setPortfolios(getPortfolios());
            setPage("dashboard");
          }}
        >
          <ArrowLeft size={15} style={{ marginRight: "6px", verticalAlign: "middle" }} aria-hidden="true" /> Dashboard
        </button>

        <div className="brand">
          <BrandLogo size="sm" />
        </div>

        <div className="portfolio-name">
          <input
            type="text"
            className="portfolio-name-input"
            value={portfolioName}
            aria-label="Portfolio Name"
            onChange={(event) => {
              setPortfolioName(event.target.value);
              markUnsaved();
            }}
          />
        </div>

        <div className="topbar-actions">

          <button
            className="my-portfolios-button"
            onClick={() => {
              window.location.href =
                "/my-portfolios";
            }}
          >
            My Portfolios
          </button>

          <button
            className="templates-nav-button"
            onClick={() => setPage("templates")}
          >
            <LayoutTemplate size={15} aria-hidden="true" /> Templates
          </button>

          <button
            className="published-portfolios-button"
            onClick={() => {
              window.location.href =
                "/published-portfolios";
            }}
          >
            <Globe size={15} style={{ marginRight: "6px", verticalAlign: "middle" }} aria-hidden="true" /> Published
          </button>

                      <button
            className="logout-button"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
          >
            Logout
          </button>


          <button
            className="undo-button"
            title="Undo"
            aria-label="Undo"
            disabled={historyIndex <= 0}
            onClick={handleUndo}
          >
            <Undo2 size={16} aria-hidden="true" />
          </button>

          <button
            className="redo-button"
            title="Redo"
            aria-label="Redo"
            disabled={historyIndex >= history.length - 1}
            onClick={handleRedo}
          >
            <Redo2 size={16} aria-hidden="true" />
          </button>

          <span
            className={`save-status ${
              saveStatus === "Saved" ? "is-saved" : ""
            }`}
            style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}
          >
            {saveStatus === "Saved" && <Check size={14} strokeWidth={2.5} aria-hidden="true" />}
            {saveStatus}
          </span>

          <button
            className="preview-button"
            onClick={() =>
              setPreviewMode(true)
            }
          >
            Preview
          </button>

            <button
  className="save-draft-button"
  onClick={saveDraft}
>
  Save as Draft
</button>
          <button
            className="publish-button"
            onClick={publishPortfolio}
          >
            Publish
          </button>

        </div>
      </header>

      <div className="editor-layout">

        <LeftSidebar
          addBlock={addBlock}
          blocks={blocks}
        />

        <div className="canvas-area">

          <PortfolioCanvas
            key={canvasVersion}
            blocks={blocks}
            addBlock={addBlock}
            moveBlock={moveBlock}
            deleteBlock={deleteBlock}
            selectedBlockId={selectedBlockId}
            setSelectedBlockId={
              setSelectedBlockId
            }
            theme={theme}
            font={font}
            accentColor={accentColor}
            layout={layout}
            spacing={spacing}
            background={background}
            socialLinks={socialLinks}
            previewMode={false}
            onDirty={markUnsaved}
            onLoadStarter={loadStarterTemplate}
          />

        </div>

        <RightSidebar
          theme={theme}
          setTheme={(val) => {
            setTheme(val);
            markUnsaved();
          }}
          font={font}
          setFont={(val) => {
            setFont(val);
            markUnsaved();
          }}
          accentColor={accentColor}
          setAccentColor={(val) => {
            setAccentColor(val);
            markUnsaved();
          }}
          layout={layout}
          setLayout={(val) => {
            setLayout(val);
            markUnsaved();
          }}
          spacing={spacing}
          setSpacing={(val) => {
            setSpacing(val);
            markUnsaved();
          }}
          background={background}
          setBackground={(val) => {
            setBackground(val);
            markUnsaved();
          }}
          socialLinks={socialLinks}
          setSocialLinks={(val) => {
            setSocialLinks(val);
            markUnsaved();
          }}
        />
      </div>
    </div>
  );
}

export default App;
