import { useEffect, useState } from "react";
import PortfolioCanvas from "../components/PortfolioCanvas";

function PublicPortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const loadPortfolio = async () => {
    const slug = decodeURIComponent(
      window.location.pathname.replace(/^\/p\//, "")
    );

    try {
      // Fetch published portfolio from MongoDB
      const response = await fetch(
        `http://localhost:5000/api/public/portfolios/${encodeURIComponent(slug)}`
      );

      if (!response.ok) {
        throw new Error("Published portfolio not found");
      }

      const data = await response.json();

      // Keep existing PortfolioCanvas storage compatibility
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

      localStorage.setItem("skills", JSON.stringify(data.skills || []));
      localStorage.setItem("projects", JSON.stringify(data.projects || []));
      localStorage.setItem("experiences", JSON.stringify(data.experiences || []));
      localStorage.setItem("education", JSON.stringify(data.education || []));

      setPortfolio(data);
    } catch (error) {
      console.error("Failed to load public portfolio:", error);
      setPortfolio(null);
    }
    finally {
  setLoading(false);
}
  };

  loadPortfolio();
}, []);

if (loading) {
  return (
    <div className="public-portfolio">
      <h2>Loading portfolio...</h2>
    </div>
  );
}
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