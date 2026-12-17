import { useEffect, useState } from "react";
import PortfolioCanvas from "../components/PortfolioCanvas";

function PublicPortfolio() {
  const [portfolio, setPortfolio] = useState(null);

  useEffect(() => {
    const slug = decodeURIComponent(
      window.location.pathname.replace(/^\/p\//, "")
    );
    let matchedPortfolio = null;

    try {
      const listRaw = localStorage.getItem("publishedPortfolios");
      if (listRaw && slug) {
        const list = JSON.parse(listRaw);
        matchedPortfolio =
          list.find((p) => p.slug === slug || p.id === slug) || null;
      }
    } catch {
      /* noop */
    }

    const viewRaw = localStorage.getItem("viewPortfolioData");
    if (viewRaw) {
      localStorage.removeItem("viewPortfolioData");
    }

    const savedPortfolio = matchedPortfolio
      ? JSON.stringify(matchedPortfolio)
      : viewRaw || localStorage.getItem("portfolioData");

    if (savedPortfolio) {
      try {
        const data = JSON.parse(savedPortfolio);

        // Load published content into the same storage
        // that PortfolioCanvas uses
        localStorage.setItem("profileName", data.profileName || "");
        localStorage.setItem("profileTitle", data.profileTitle || "");
        localStorage.setItem("profileImage", data.profileImage || "");
        localStorage.setItem("aboutHeading", data.aboutHeading || "");
        localStorage.setItem("aboutText", data.aboutText || "");
        localStorage.setItem("contactEmail", data.contactEmail || "");
        localStorage.setItem("contactPhone", data.contactPhone || "");
        localStorage.setItem(
          "contactGithub",
          data.contactGithub ?? data.socialLinks?.github ?? ""
        );
        localStorage.setItem(
          "contactLinkedin",
          data.contactLinkedin ?? data.socialLinks?.linkedin ?? ""
        );
        localStorage.setItem(
          "skills",
          JSON.stringify(data.skills || [])
        );
        localStorage.setItem(
          "projects",
          JSON.stringify(data.projects || [])
        );
        localStorage.setItem(
          "experiences",
          JSON.stringify(data.experiences || [])
        );
        localStorage.setItem(
          "education",
          JSON.stringify(data.education || [])
        );

        setPortfolio(data);
      } catch (error) {
        console.error("Failed to load portfolio:", error);
      }
    }
  }, []);

  if (!portfolio) {
    return (
      <div className="public-portfolio">
        <h2>No published portfolio found.</h2>
      </div>
    );
  }

  return (
    <div className="public-portfolio">
      <PortfolioCanvas
        blocks={portfolio.blocks || []}
        addBlock={() => {}}
        moveBlock={() => {}}
        deleteBlock={() => {}}
        selectedBlockId={null}
        setSelectedBlockId={() => {}}
        theme={portfolio.theme || "alabaster"}
        font={portfolio.font || "inter"}
        accentColor={portfolio.accentColor || "#18181b"}
        layout={portfolio.layout || "standard"}
        spacing={portfolio.spacing || "normal"}
        background={portfolio.background || "#ffffff"}
        socialLinks={
          portfolio.socialLinks || {
            github: "",
            linkedin: "",
            website: "",
            email: "",
            phone: "",
          }
        }
        previewMode={true}
      />
    </div>
  );
}

export default PublicPortfolio;