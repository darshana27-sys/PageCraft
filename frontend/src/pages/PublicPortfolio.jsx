import { useEffect, useRef, useState } from "react";
import PortfolioCanvas from "../components/PortfolioCanvas";
import { fetchPublicPortfolio } from "../services/portfolioApi";
import { recordViewEvent } from "../utils/portfolioStore";

function PublicPortfolio() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const viewRecordedRef = useRef(false);

  useEffect(() => {
  let isMounted = true;

  const loadPortfolio = async () => {
    try {
      const slug = decodeURIComponent(
        window.location.pathname.replace(/^\/p\//, "")
      );

      if (!slug) {
        throw new Error("Portfolio slug is missing");
      }

      // Fetch published portfolio directly from MongoDB
      const data = await fetchPublicPortfolio(slug);

      if (!isMounted) return;

      if (!data) {
        throw new Error("Portfolio not found");
      }

      // Temporary compatibility with PortfolioCanvas,
      // which currently reads portfolio content from localStorage.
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

      if (isMounted) {
        setPortfolio(null);
      }
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  };

  loadPortfolio();

  return () => {
    isMounted = false;
  };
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