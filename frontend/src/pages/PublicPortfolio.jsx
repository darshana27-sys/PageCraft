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

  profileName={portfolio.profileName || ""}
  setProfileName={() => {}}
  profileTitle={portfolio.profileTitle || ""}
  setProfileTitle={() => {}}
  profileImage={portfolio.profileImage || ""}
  setProfileImage={() => {}}

  aboutHeading={portfolio.aboutHeading || "About Me"}
  setAboutHeading={() => {}}
  aboutText={portfolio.aboutText || ""}
  setAboutText={() => {}}

  contactEmail={portfolio.contactEmail || portfolio.socialLinks?.email || ""}
  setContactEmail={() => {}}
  contactPhone={portfolio.contactPhone || portfolio.socialLinks?.phone || ""}
  setContactPhone={() => {}}
  contactGithub={portfolio.contactGithub ?? portfolio.socialLinks?.github ?? ""}
  setContactGithub={() => {}}
  contactLinkedin={portfolio.contactLinkedin ?? portfolio.socialLinks?.linkedin ?? ""}
  setContactLinkedin={() => {}}

  skills={portfolio.skills || []}
  setSkills={() => {}}
  projects={portfolio.projects || []}
  setProjects={() => {}}
  experiences={portfolio.experiences || []}
  setExperiences={() => {}}
  education={portfolio.education || []}
  setEducation={() => {}}

  socialLinks={portfolio.socialLinks || {}}
  previewMode={true}
/>

    </div>
  );
}

export default PublicPortfolio;