<<<<<<< Updated upstream
import { useEffect, useRef, useState } from "react";
import "./App.css";

=======
import { useCallback, useEffect, useState } from "react";
>>>>>>> Stashed changes
import LeftSidebar from "./components/LeftSidebar";
import PortfolioCanvas from "./components/PortfolioCanvas";
import RightSidebar from "./components/RightSidebar";

import PublishPage from "./pages/PublishPage";
import PublicPortfolio from "./pages/PublicPortfolio";
import MyPortfolios from "./pages/MyPortfolios";
<<<<<<< Updated upstream
import PublishedPortfolios from "./pages/PublishedPortfolios";

import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
=======
import Settings from "./pages/Settings";
import {
  getPortfolios,
  getSettings,
  recordPortfolioView,
  saveOrUpdatePortfolio,
} from "./utils/portfolioStore";
import "./App.css";
>>>>>>> Stashed changes

const DEFAULT_SOCIALS = {
  github: "",
  linkedin: "",
  website: "",
  email: "",
  phone: "",
};

function App() {
<<<<<<< Updated upstream
  const [theme, setTheme] = useState("alabaster");
=======
  const [page, setPage] = useState("dashboard");
  const [portfolios, setPortfolios] = useState(() => getPortfolios());

  const [activePortfolioId, setActivePortfolioId] = useState(null);
  const [portfolioTitle, setPortfolioTitle] = useState("My Dev Portfolio");
  const [theme, setTheme] = useState("indigo");
>>>>>>> Stashed changes
  const [font, setFont] = useState("inter");
  const [accentColor, setAccentColor] = useState("#18181b");
  const [layout, setLayout] = useState("standard");
  const [spacing, setSpacing] = useState("normal");
  const [background, setBackground] = useState("#ffffff");
<<<<<<< Updated upstream

  const [socialLinks, setSocialLinks] = useState({
    github: "",
    linkedin: "",
    website: "",
    email: "",
    phone: "",
  });

  const [portfolioName, setPortfolioName] = useState("My Dev Portfolio");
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

  // Check if user clicked EDIT from My Portfolios
  const editMode =
    new URLSearchParams(window.location.search).get("edit") === "true";

  // --------------------------------
  // LOAD DATA
  // --------------------------------
  useEffect(() => {
  try {
    if (editMode) {
      const savedPortfolio = localStorage.getItem("portfolioData");

      if (savedPortfolio) {
        const data = JSON.parse(savedPortfolio);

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
      
      // NEW PORTFOLIO → clear old editor content BEFORE Canvas renders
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

      isRestoringRef.current = true;
      setPortfolioName("My Dev Portfolio");
      setBlocks([]);
      setTheme("alabaster");
      setFont("inter");
      setAccentColor("#18181b");
      setLayout("standard");
      setSpacing("normal");
      setBackground("#ffffff");
      setSocialLinks(emptySocials);

      setHistory([
        {
          portfolioName: "My Dev Portfolio",
          blocks: [],
          theme: "alabaster",
          font: "inter",
          accentColor: "#18181b",
          layout: "standard",
          spacing: "normal",
          background: "#ffffff",
          socialLinks: emptySocials,
        },
      ]);
      setHistoryIndex(0);
    }
  } catch (error) {
    console.error("Failed to load portfolio:", error);
  }

  setIsLoaded(true);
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
          details: "Linearity Labs · 2023 — Present",
          summary:
            "Led the design system migration and reduced dashboard bundle size by 38% across core customer workflows.",
        },
        {
          id: base + 202,
          title: "Software Engineer",
          details: "Northstar Cloud · 2021 — 2023",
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
          details: "University of Washington · 2017 — 2021",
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
        const newId = Date.now().toString();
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
      setSaveStatus("✓ Saved");
    } catch (error) {
      console.error(
        "Failed to publish portfolio:",
        error
      );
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
      setSaveStatus("✓ Saved");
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
  if (!isLoaded) {
  return null;
  }

  const path = window.location.pathname;

  if (path === "/my-portfolios") {
    return <MyPortfolios />;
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
    ← Back to Editor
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

=======
  const [socialLinks, setSocialLinks] = useState(DEFAULT_SOCIALS);
  const [blocks, setBlocks] = useState([]);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [initialContent, setInitialContent] = useState({});
  const [portfolioContent, setPortfolioContent] = useState({});
  const [editorSessionKey, setEditorSessionKey] = useState(0);

  const [saveStatus, setSaveStatus] = useState("Unsaved");
  const [previewMode, setPreviewMode] = useState(false);
  const [livePortfolio, setLivePortfolio] = useState(null);
  const [returnPage, setReturnPage] = useState("dashboard");
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, action = null) => {
    setToast({ message, action });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const getShareUrl = useCallback((portfolioId) => {
    return `${window.location.origin}${window.location.pathname}?portfolio=${encodeURIComponent(
      portfolioId
    )}`;
  }, []);

  const handleCopyShareUrl = useCallback(
    async (portfolioId) => {
      const url = getShareUrl(portfolioId);
      try {
        await navigator.clipboard.writeText(url);
        showToast("Shareable URL copied to clipboard.");
      } catch {
        window.prompt("Copy your portfolio URL:", url);
      }
    },
    [getShareUrl, showToast]
  );

  const handleExportPdf = useCallback((title) => {
    const prevTitle = document.title;
    if (title) {
      document.title = title;
    }
    window.print();
    setTimeout(() => {
      document.title = prevTitle;
    }, 300);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedId = params.get("portfolio");
    if (!sharedId) return;
    const list = getPortfolios();
    const match = list.find(
      (item) => item.id === sharedId && item.status === "Published"
    );
    if (!match) return;
    const updatedList = recordPortfolioView(match.id);
    setPortfolios(updatedList);
    const updated =
      updatedList.find((item) => item.id === match.id) || match;
    setLivePortfolio(updated);
    setReturnPage("dashboard");
    setPage("live-view");
  }, []);

  const markUnsaved = () => setSaveStatus("Unsaved");

  const handleContentChange = useCallback((nextContent) => {
    setPortfolioContent(nextContent);
  }, []);

  const addBlock = (blockName) => {
    setBlocks((currentBlocks) => [
      ...currentBlocks,
      { id: Date.now(), type: blockName },
    ]);
    markUnsaved();
    showToast(`Added ${blockName} block.`);
  };

  const deleteBlock = useCallback(
    (blockId) => {
      setBlocks((currentBlocks) =>
        currentBlocks.filter((block) => block.id !== blockId)
      );
      setSaveStatus("Unsaved");
      showToast("Block removed.");
    },
    [showToast]
  );

  const moveBlock = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= blocks.length) return;
    const updatedBlocks = [...blocks];
    const [movedBlock] = updatedBlocks.splice(fromIndex, 1);
    updatedBlocks.splice(toIndex, 0, movedBlock);
    setBlocks(updatedBlocks);
    markUnsaved();
  };

  const handleCreateNew = () => {
    const userSettings = getSettings();
    const starterContent = {
      ...(userSettings.name ? { profileName: userSettings.name } : {}),
      ...(userSettings.role ? { profileTitle: userSettings.role } : {}),
      ...(userSettings.bio ? { aboutText: userSettings.bio } : {}),
      ...(userSettings.email ? { contactEmail: userSettings.email } : {}),
    };

    setActivePortfolioId(null);
    setPortfolioTitle(
      userSettings.name
        ? `${userSettings.name.split(" ")[0]}'s Portfolio`
        : "Untitled Portfolio"
    );
    setTheme(userSettings.defaultTheme || "indigo");
    setFont(userSettings.defaultFont || "inter");
    setAccentColor("#5968f5");
    setLayout(userSettings.defaultLayout || "standard");
    setSpacing("normal");
    setBackground(
      userSettings.defaultTheme === "midnight" ? "#0f172a" : "#ffffff"
    );
    setSocialLinks(DEFAULT_SOCIALS);
    setBlocks([]);
    setSelectedBlockId(null);
    setInitialContent(starterContent);
    setPortfolioContent(starterContent);
    setSaveStatus("Unsaved");
    setPreviewMode(false);
    setEditorSessionKey((k) => k + 1);
    setPage("editor");
  };

  const handleEditPortfolio = (portfolio) => {
    setActivePortfolioId(portfolio.id);
    setPortfolioTitle(portfolio.title || "Untitled Portfolio");
    setTheme(portfolio.theme || "indigo");
    setFont(portfolio.font || "inter");
    setAccentColor(portfolio.accentColor || "#5968f5");
    setLayout(portfolio.layout || "standard");
    setSpacing(portfolio.spacing || "normal");
    setBackground(portfolio.background || "#ffffff");
    setSocialLinks(portfolio.socialLinks || DEFAULT_SOCIALS);
    setBlocks(Array.isArray(portfolio.blocks) ? portfolio.blocks : []);
    setSelectedBlockId(null);
    setInitialContent(portfolio.content || {});
    setPortfolioContent(portfolio.content || {});
    setSaveStatus("✓ Saved");
    setPreviewMode(false);
    setEditorSessionKey((k) => k + 1);
    setPage("editor");
  };

  const handleViewPortfolio = (portfolio) => {
    const updatedList = recordPortfolioView(portfolio.id);
    setPortfolios(updatedList);
    const updatedPortfolio =
      updatedList.find((item) => item.id === portfolio.id) || portfolio;
    setLivePortfolio(updatedPortfolio);
    setReturnPage(page);
    setPage("live-view");
  };

  const handleUseTemplate = (template) => {
    const cfg = template?.config;
    if (!cfg) {
      handleCreateNew();
      return;
    }

    const now = Date.now();
    const starterBlocks = (cfg.blocks || []).map((type, idx) => ({
      id: now + idx + 1,
      type,
    }));

    const clonedContent = cfg.content
      ? JSON.parse(JSON.stringify(cfg.content))
      : {};

    const saved = saveOrUpdatePortfolio({
      title: `${template.name} Portfolio`,
      status: "Draft",
      theme: cfg.theme || "indigo",
      font: cfg.font || "inter",
      accentColor: cfg.accentColor || "#5968f5",
      layout: cfg.layout || "standard",
      spacing: cfg.spacing || "normal",
      background: cfg.background || "#ffffff",
      socialLinks: {
        ...DEFAULT_SOCIALS,
        ...(cfg.socialLinks || {}),
      },
      blocks: starterBlocks,
      content: clonedContent,
    });

    setPortfolios(getPortfolios());
    handleEditPortfolio(saved);
  };

  const handleSavePortfolio = (targetStatus) => {
    const saved = saveOrUpdatePortfolio({
      id: activePortfolioId,
      title: portfolioTitle,
      status: targetStatus,
      theme,
      font,
      accentColor,
      layout,
      spacing,
      background,
      socialLinks,
      blocks,
      content: portfolioContent,
    });
    setActivePortfolioId(saved.id);
    setPortfolios(getPortfolios());
    setSaveStatus(
      targetStatus === "Published" ? "✓ Published" : "✓ Draft Saved"
    );

    if (targetStatus === "Published") {
      showToast(`Published "${saved.title}". Shareable link is ready.`, {
        label: "Copy Link",
        onClick: () => handleCopyShareUrl(saved.id),
      });
    } else {
      showToast(`Saved draft "${saved.title}".`);
    }
  };

  const toastBanner = toast ? (
    <div className="app-toast" role="status" aria-live="polite">
      <span>{toast.message}</span>
      {toast.action && (
        <button
          type="button"
          className="app-toast-action"
          onClick={toast.action.onClick}
        >
          {toast.action.label}
        </button>
      )}
      <button
        type="button"
        className="app-toast-close"
        aria-label="Dismiss notification"
        onClick={() => setToast(null)}
      >
        ×
      </button>
    </div>
  ) : null;

  if (page === "templates") {
    return (
      <>
        <Templates
          setPage={setPage}
          onCreateNew={handleCreateNew}
          onUseTemplate={handleUseTemplate}
        />
        {toastBanner}
      </>
    );
  }

  if (page === "dashboard") {
    return (
      <>
        <Dashboard
          setPage={setPage}
          portfolios={portfolios}
          onPortfoliosChange={setPortfolios}
          onCreateNew={handleCreateNew}
          onEditPortfolio={handleEditPortfolio}
          onViewPortfolio={handleViewPortfolio}
          onCopyShareUrl={handleCopyShareUrl}
          onNotify={showToast}
        />
        {toastBanner}
      </>
    );
  }

  if (page === "portfolios") {
    return (
      <>
        <MyPortfolios
          setPage={setPage}
          portfolios={portfolios}
          onPortfoliosChange={setPortfolios}
          onCreateNew={handleCreateNew}
          onEditPortfolio={handleEditPortfolio}
          onViewPortfolio={handleViewPortfolio}
          onCopyShareUrl={handleCopyShareUrl}
          onNotify={showToast}
        />
        {toastBanner}
      </>
    );
  }

  if (page === "settings") {
    return (
      <>
        <Settings setPage={setPage} onPortfoliosChange={setPortfolios} />
        {toastBanner}
      </>
    );
  }

  if (page === "live-view" && livePortfolio) {
    return (
      <div className="preview-screen">
        <div className="preview-toolbar">
          <button
            className="back-editor-button"
            onClick={() => {
              if (window.location.search.includes("portfolio=")) {
                window.history.replaceState({}, "", window.location.pathname);
              }
              setPage(returnPage);
            }}
          >
            ← Back
          </button>

          <span className="live-view-badge">
            ● Live · {livePortfolio.views || 0} view
            {livePortfolio.views === 1 ? "" : "s"}
          </span>

          <div className="preview-toolbar-actions">
            <button
              className="back-editor-button"
              onClick={() => handleCopyShareUrl(livePortfolio.id)}
            >
              Copy Share Link
            </button>
            <button
              className="back-editor-button"
              onClick={() => handleExportPdf(livePortfolio.title)}
            >
              Export PDF
            </button>
            <button
              className="publish-button"
              onClick={() => handleEditPortfolio(livePortfolio)}
            >
              Edit Portfolio
            </button>
          </div>
        </div>

        <PortfolioCanvas
          key={`live-${livePortfolio.id}`}
          blocks={livePortfolio.blocks || []}
          addBlock={() => { }}
          moveBlock={() => { }}
          deleteBlock={() => { }}
          selectedBlockId={null}
          setSelectedBlockId={() => { }}
          theme={livePortfolio.theme || "indigo"}
          font={livePortfolio.font || "inter"}
          accentColor={livePortfolio.accentColor || "#5968f5"}
          layout={livePortfolio.layout || "standard"}
          spacing={livePortfolio.spacing || "normal"}
          background={livePortfolio.background || "#ffffff"}
          socialLinks={livePortfolio.socialLinks || DEFAULT_SOCIALS}
          initialContent={livePortfolio.content || {}}
          previewMode={true}
        />
        {toastBanner}
      </div>
    );
  }

  if (previewMode) {
    return (
      <div className="preview-screen">
        <div className="preview-toolbar">
          <button
            className="back-editor-button"
            onClick={() => setPreviewMode(false)}
          >
            ← Back to Editor
          </button>
          <div className="preview-toolbar-actions">
            <button
              className="back-editor-button"
              onClick={() => handleExportPdf(portfolioTitle)}
            >
              Export PDF
            </button>
            <button
              className="publish-button"
              onClick={() => {
                handleSavePortfolio("Published");
                setPreviewMode(false);
              }}
            >
              Publish Portfolio
            </button>
          </div>
        </div>

        <PortfolioCanvas
          key={`preview-${editorSessionKey}`}
          blocks={blocks}
          addBlock={() => { }}
          moveBlock={() => { }}
          deleteBlock={() => { }}
          selectedBlockId={null}
          setSelectedBlockId={() => { }}
          theme={theme}
          font={font}
          accentColor={accentColor}
          layout={layout}
          spacing={spacing}
          background={background}
          socialLinks={socialLinks}
          initialContent={portfolioContent}
          previewMode={true}
        />
        {toastBanner}
      </div>
    );
  }

  return (
    <div className="app">
      {/* TOP BAR */}
>>>>>>> Stashed changes
      <header className="topbar">
        <button
          className="back-dashboard-button"
          onClick={() => {
            setPortfolios(getPortfolios());
            setPage("dashboard");
          }}
        >
          ← Dashboard
        </button>

        <div className="brand">
<<<<<<< Updated upstream
          <h2>Pagecraft</h2>
=======
          <span className="brand-icon">▱</span>
          <span>
            Page<span>craft</span>
          </span>
>>>>>>> Stashed changes
        </div>

        <div className="portfolio-name">
          <input
            type="text"
            className="portfolio-name-input"
<<<<<<< Updated upstream
            value={portfolioName}
            aria-label="Portfolio Name"
            onChange={(event) => {
              setPortfolioName(event.target.value);
              markUnsaved();
            }}
=======
            value={portfolioTitle}
            onChange={(e) => {
              setPortfolioTitle(e.target.value);
              markUnsaved();
            }}
            aria-label="Portfolio Name"
>>>>>>> Stashed changes
          />
        </div>

        <div className="topbar-actions">
<<<<<<< Updated upstream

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
            className="published-portfolios-button"
            onClick={() => {
              window.location.href =
                "/published-portfolios";
            }}
          >
            🌐 Published
          </button>

          <button
            className="undo-button"
            title="Undo"
            disabled={historyIndex <= 0}
            onClick={handleUndo}
          >
            ↶
          </button>

          <button
            className="redo-button"
            title="Redo"
            disabled={historyIndex >= history.length - 1}
            onClick={handleRedo}
          >
            ↷
          </button>

          <span
            className={`save-status ${
              saveStatus === "✓ Saved" ? "is-saved" : ""
            }`}
=======
          <span
            className={`save-status ${saveStatus.startsWith("✓") ? "is-saved" : ""
              }`}
>>>>>>> Stashed changes
          >
            {saveStatus}
          </span>

          <button
            className="preview-button"
<<<<<<< Updated upstream
            onClick={() =>
              setPreviewMode(true)
            }
          >
            Preview
=======
            onClick={() => handleSavePortfolio("Draft")}
          >
            Save Draft
          </button>

          <button
            className="preview-button"
            onClick={() => handleExportPdf(portfolioTitle)}
          >
            Export PDF
          </button>

          <button
            className="preview-button"
            onClick={() => setPreviewMode(true)}
          >
            ◉ Preview
>>>>>>> Stashed changes
          </button>

          <button
            className="publish-button"
<<<<<<< Updated upstream
            onClick={publishPortfolio}
          >
            Publish
=======
            onClick={() => handleSavePortfolio("Published")}
          >
            ◉ Publish
>>>>>>> Stashed changes
          </button>

        </div>
      </header>

      <div className="editor-layout">
<<<<<<< Updated upstream

        <LeftSidebar
          addBlock={addBlock}
          blocks={blocks}
        />

        <main className="canvas-area">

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

        </main>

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
=======
        <LeftSidebar addBlock={addBlock} />

        <PortfolioCanvas
          key={editorSessionKey}
          blocks={blocks}
          addBlock={addBlock}
          moveBlock={moveBlock}
          deleteBlock={deleteBlock}
          selectedBlockId={selectedBlockId}
          setSelectedBlockId={setSelectedBlockId}
          theme={theme}
          font={font}
          accentColor={accentColor}
          layout={layout}
          spacing={spacing}
          background={background}
          socialLinks={socialLinks}
          initialContent={initialContent}
          onContentChange={handleContentChange}
>>>>>>> Stashed changes
        />

        <RightSidebar
          theme={theme}
          setTheme={(val) => {
            setTheme(val);
            if (val === "midnight") {
              setBackground("#0f172a");
            } else if (val === "warm-beige") {
              setBackground("#faf7f2");
            } else if (background === "#0f172a" || background === "#faf7f2") {
              setBackground("#ffffff");
            }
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
      {toastBanner}
    </div>
  );
}

export default App;
