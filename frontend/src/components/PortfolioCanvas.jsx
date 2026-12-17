import { useState, useEffect, useCallback } from "react";

function parseHexColor(hex) {
  if (!hex || typeof hex !== "string" || !hex.startsWith("#")) return null;
  let clean = hex.slice(1).trim();
  if (clean.length === 3) {
    clean = clean
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (clean.length !== 6) return null;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if ([r, g, b].some(Number.isNaN)) return null;
  return { r, g, b };
}

function mixHexColors(primaryHex, baseHex, primaryWeight) {
  const p = parseHexColor(primaryHex);
  const b = parseHexColor(baseHex);
  if (!p || !b) return baseHex;
  const w = Math.max(0, Math.min(1, primaryWeight));
  const r = Math.round(p.r * w + b.r * (1 - w));
  const g = Math.round(p.g * w + b.g * (1 - w));
  const bl = Math.round(p.b * w + b.b * (1 - w));
  return `rgb(${r}, ${g}, ${bl})`;
}

function hexToRgba(hex, alpha) {
  const c = parseHexColor(hex);
  if (!c) return `rgba(24, 24, 27, ${alpha})`;
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
}

function isDarkSurface(bg) {
  if (!bg || typeof bg !== "string") return false;
  const hexMatches = bg.match(/#[0-9a-fA-F]{3,6}\b/g);
  if (!hexMatches || hexMatches.length === 0) return false;

  let totalLuminance = 0;
  let validCount = 0;

  for (const rawHex of hexMatches) {
    let hex = rawHex.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length !== 6) continue;
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    totalLuminance += (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    validCount += 1;
  }

  if (validCount === 0) return false;
  return totalLuminance / validCount < 0.45;
}

const SIDEBAR_BLOCK_TYPES = new Set([
  "Header",
  "Skills",
  "Education",
  "Contact",
]);

function PortfolioCanvas({
  blocks,
  addBlock,
  moveBlock,
  deleteBlock,
  selectedBlockId,
  setSelectedBlockId,
  theme,
  font,
  accentColor,
  layout,
  spacing,
  background,
  socialLinks,
<<<<<<< Updated upstream
  previewMode,
  onDirty,
  onLoadStarter,
=======
  initialContent = {},
  onContentChange,
  previewMode = false,
>>>>>>> Stashed changes
}) {

  // =========================
  // PROFILE
  // =========================

  const [profileName, setProfileName] = useState(
<<<<<<< Updated upstream
    () => localStorage.getItem("profileName") || "Your Name"
  );

  const [profileTitle, setProfileTitle] = useState(
    () => localStorage.getItem("profileTitle") || "Your Professional Title"
  );

  const [profileImage, setProfileImage] = useState(
    () => localStorage.getItem("profileImage") || null
  );

  useEffect(() => {
    localStorage.setItem("profileName", profileName);
  }, [profileName]);

  useEffect(() => {
    localStorage.setItem("profileTitle", profileTitle);
  }, [profileTitle]);

  useEffect(() => {
    if (profileImage) {
      localStorage.setItem("profileImage", profileImage);
    } else {
      localStorage.removeItem("profileImage");
    }
  }, [profileImage]);

  const getInitials = (name) => {
    const words = name.trim().split(/\s+/).filter(Boolean);

    if (words.length === 0) return "A";

    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }

=======
    initialContent.profileName || "Your Name"
  );
  const [profileTitle, setProfileTitle] = useState(
    initialContent.profileTitle || "Your Professional Title"
  );
  const [profileImage, setProfileImage] = useState(
    initialContent.profileImage || null
  );
  const [imageError, setImageError] = useState("");

  // =========================
  // ABOUT
  // =========================

  const [aboutHeading, setAboutHeading] = useState(
    initialContent.aboutHeading || "About Me"
  );
  const [aboutText, setAboutText] = useState(
    initialContent.aboutText || "Add a short introduction about yourself..."
  );

  // =========================
  // CONTACT
  // =========================

  const [contactEmail, setContactEmail] = useState(
    initialContent.contactEmail || "alex@example.com"
  );
  const [contactPhone, setContactPhone] = useState(
    initialContent.contactPhone || "+1 (555) 234-5678"
  );

  // =========================
  // SKILLS
  // =========================

  const [skills, setSkills] = useState(
    Array.isArray(initialContent.skills) && initialContent.skills.length > 0
      ? initialContent.skills
      : ["Add Skill"]
  );

  // =========================
  // PROJECTS
  // =========================

  const [projects, setProjects] = useState(
    Array.isArray(initialContent.projects) && initialContent.projects.length > 0
      ? initialContent.projects
      : [
          {
            id: 1,
            title: "Project Title",
            description: "Add a description of your project...",
          },
        ]
  );

  // =========================
  // EXPERIENCE
  // =========================

  const [experiences, setExperiences] = useState(
    Array.isArray(initialContent.experiences) &&
      initialContent.experiences.length > 0
      ? initialContent.experiences
      : [
          {
            id: 1,
            title: "Job Title",
            details: "Company Name · Start Year — End Year",
          },
        ]
  );

  // =========================
  // EDUCATION
  // =========================

  const [education, setEducation] = useState(
    Array.isArray(initialContent.education) &&
      initialContent.education.length > 0
      ? initialContent.education
      : [
          {
            id: 1,
            degree: "Degree / Course",
            details: "Institution Name · Start Year — End Year",
          },
        ]
  );

  useEffect(() => {
    if (previewMode || !onContentChange) return;
    onContentChange({
      profileName,
      profileTitle,
      profileImage,
      aboutHeading,
      aboutText,
      contactEmail,
      contactPhone,
      skills,
      projects,
      experiences,
      education,
    });
  }, [
    previewMode,
    onContentChange,
    profileName,
    profileTitle,
    profileImage,
    aboutHeading,
    aboutText,
    contactEmail,
    contactPhone,
    skills,
    projects,
    experiences,
    education,
  ]);

  const getInitials = (name) => {
    const words = name.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "A";
    if (words.length === 1) return words[0].charAt(0).toUpperCase();
>>>>>>> Stashed changes
    return (
      words[0].charAt(0) + words[words.length - 1].charAt(0)
    ).toUpperCase();
  };

  const handleProfileImageChange = (event) => {
    const file = event.target.files?.[0];
<<<<<<< Updated upstream

    if (!file) return;

=======
    if (!file) return;
>>>>>>> Stashed changes
    if (!file.type.startsWith("image/")) {
      setImageError("Please select a valid image file (PNG, JPG, WebP).");
      return;
    }
<<<<<<< Updated upstream

    const reader = new FileReader();

    reader.onload = () => {
      setProfileImage(reader.result);
      onDirty?.();
    };

=======
    if (file.size > 2 * 1024 * 1024) {
      setImageError("Image must be under 2 MB.");
      return;
    }
    setImageError("");
    const reader = new FileReader();
    reader.onload = () => {
      setProfileImage(reader.result);
    };
>>>>>>> Stashed changes
    reader.readAsDataURL(file);
  };

  const removeProfileImage = () => {
    setProfileImage(null);
    onDirty?.();
  };

<<<<<<< Updated upstream
  const normalizeUrl = (url) => {
    if (!url) return "";

    if (!/^https?:\/\//i.test(url)) {
      return `https://${url}`;
    }

    return url;
  };

  // =========================
  // ABOUT
  // =========================

  const [aboutHeading, setAboutHeading] = useState(
    () => localStorage.getItem("aboutHeading") || "About Me"
  );

  const [aboutText, setAboutText] = useState(
    () =>
      localStorage.getItem("aboutText") ||
      "Add a short introduction about yourself..."
  );

  useEffect(() => {
    localStorage.setItem("aboutHeading", aboutHeading);
  }, [aboutHeading]);

  useEffect(() => {
    localStorage.setItem("aboutText", aboutText);
  }, [aboutText]);

  // =========================
  // CONTACT
  // =========================

  const [contactEmail, setContactEmail] = useState(
    () =>
      localStorage.getItem("contactEmail") ||
      "alex@example.com"
  );

  const [contactPhone, setContactPhone] = useState(
    () =>
      localStorage.getItem("contactPhone") ||
      "+1 (555) 234-5678"
  );

  const [contactGithub, setContactGithub] = useState(
    () =>
      localStorage.getItem("contactGithub") ||
      socialLinks?.github ||
      "github.com/username"
  );

  const [contactLinkedin, setContactLinkedin] = useState(
    () =>
      localStorage.getItem("contactLinkedin") ||
      socialLinks?.linkedin ||
      "linkedin.com/in/username"
  );

  useEffect(() => {
    localStorage.setItem("contactEmail", contactEmail);
  }, [contactEmail]);

  useEffect(() => {
    localStorage.setItem("contactPhone", contactPhone);
  }, [contactPhone]);

  useEffect(() => {
    localStorage.setItem("contactGithub", contactGithub);
  }, [contactGithub]);

  useEffect(() => {
    localStorage.setItem("contactLinkedin", contactLinkedin);
  }, [contactLinkedin]);

  // =========================
  // SKILLS
  // =========================

  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem("skills");

    return saved ? JSON.parse(saved) : ["Add Skill"];
  });

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const addSkill = () => {
    setSkills((currentSkills) => [
      ...currentSkills,
      "New Skill",
    ]);
    onDirty?.();
  };

  // =========================
  // PROJECTS
  // =========================

  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("projects");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Project Title",
            description:
              "Add a short summary of what you built and the impact it had...",
            tags: ["React", "TypeScript"],
            link: "",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "projects",
      JSON.stringify(projects)
    );
  }, [projects]);

=======
  const addSkill = () => {
    setSkills((currentSkills) => [...currentSkills, "New Skill"]);
  };

>>>>>>> Stashed changes
  const addProject = () => {
    setProjects((currentProjects) => [
      ...currentProjects,
      {
        id: Date.now(),
        title: "Project Title",
        description:
          "Add a short summary of what you built and the impact it had...",
        tags: ["React"],
        link: "",
      },
    ]);
    onDirty?.();
  };

<<<<<<< Updated upstream
  // =========================
  // EXPERIENCE
  // =========================

  const [experiences, setExperiences] = useState(() => {
    const saved = localStorage.getItem("experiences");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Job Title",
            details:
              "Company Name · Start Year — End Year",
            summary:
              "Describe your key responsibilities, tech stack, or measurable results...",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "experiences",
      JSON.stringify(experiences)
    );
  }, [experiences]);

=======
>>>>>>> Stashed changes
  const addExperience = () => {
    setExperiences((currentExperiences) => [
      ...currentExperiences,
      {
        id: Date.now(),
        title: "Job Title",
        details:
          "Company Name · Start Year — End Year",
        summary:
          "Describe your key responsibilities, tech stack, or measurable results...",
      },
    ]);
    onDirty?.();
  };

<<<<<<< Updated upstream
  // =========================
  // EDUCATION
  // =========================

  const [education, setEducation] = useState(() => {
    const saved = localStorage.getItem("education");

    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            degree: "Degree / Course",
            details:
              "Institution Name · Start Year — End Year",
            summary: "",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem(
      "education",
      JSON.stringify(education)
    );
  }, [education]);

=======
>>>>>>> Stashed changes
  const addEducation = () => {
    setEducation((currentEducation) => [
      ...currentEducation,
      {
        id: Date.now(),
        degree: "Degree / Course",
        details:
          "Institution Name · Start Year — End Year",
        summary: "",
      },
    ]);
    onDirty?.();
  };

  // =========================
  // DELETE BLOCK
  // =========================

<<<<<<< Updated upstream
  const handleDeleteBlock = useCallback(
    (blockId) => {
      const confirmed = window.confirm(
        "Delete this block?"
      );

      if (!confirmed) return;

      deleteBlock(blockId);
      setSelectedBlockId(null);
    },
    [deleteBlock, setSelectedBlockId]
  );
=======
  const handleDeleteBlock = (blockId) => {
    const confirmed = window.confirm("Delete this block?");
    if (!confirmed) return;
    deleteBlock(blockId);
    setSelectedBlockId(null);
  };
>>>>>>> Stashed changes

  useEffect(() => {
    if (previewMode) return;
    const handleKeyDown = (event) => {
      if (!selectedBlockId) return;
<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes
      const activeElement = document.activeElement;
      if (activeElement && activeElement.isContentEditable) return;
      if (event.key === "Delete") {
        const confirmed = window.confirm("Delete this block?");
        if (!confirmed) return;
        deleteBlock(selectedBlockId);
        setSelectedBlockId(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
<<<<<<< Updated upstream
  }, [selectedBlockId, handleDeleteBlock]);
=======
  }, [selectedBlockId, previewMode, deleteBlock, setSelectedBlockId]);
>>>>>>> Stashed changes

  // =========================
  // TEXT SELECTION
  // =========================

  const selectTextOnFocus = (event) => {
    if (previewMode) return;
<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(event.target);
    selection.removeAllRanges();
    selection.addRange(range);
  };

  // =========================
  // RENDER BLOCK
  // =========================

  const renderBlock = (block, index) => {

    const handleDragStart = (event) => {
      event.dataTransfer.setData("canvasIndex", String(index));
      event.dataTransfer.setData("blockType", "");
    };

    const handleDrop = (event) => {
      event.preventDefault();
<<<<<<< Updated upstream

      const canvasIndex =
        event.dataTransfer.getData("canvasIndex");

      if (canvasIndex === "") return;

=======
      const canvasIndex = event.dataTransfer.getData("canvasIndex");
      if (canvasIndex === "") return;
>>>>>>> Stashed changes
      const fromIndex = Number(canvasIndex);
      if (!Number.isNaN(fromIndex) && fromIndex !== index) {
        moveBlock(fromIndex, index);
      }
    };

    const deleteButton =
<<<<<<< Updated upstream
      !previewMode &&
      selectedBlockId === block.id ? (
        <div
          className="block-toolbar delete-block-button"
=======
      !previewMode && selectedBlockId === block.id ? (
        <button
          className="delete-block-button"
>>>>>>> Stashed changes
          onMouseDown={(event) => {
            event.stopPropagation();
          }}
        >
          <button
            type="button"
            className="block-toolbar-btn"
            title="Move block up"
            disabled={index === 0}
            onClick={(event) => {
              event.stopPropagation();
              moveBlock(index, index - 1);
            }}
          >
            ↑
          </button>

          <button
            type="button"
            className="block-toolbar-btn"
            title="Move block down"
            disabled={index === blocks.length - 1}
            onClick={(event) => {
              event.stopPropagation();
              moveBlock(index, index + 1);
            }}
          >
            ↓
          </button>

          <button
            type="button"
            className="block-toolbar-btn block-toolbar-delete"
            title="Delete block"
            onClick={(event) => {
              event.stopPropagation();
              handleDeleteBlock(block.id);
            }}
          >
            🗑️
          </button>
        </div>
      ) : null;

    // HEADER
    if (block.type === "Header") {
      return (
        <section
          className={`portfolio-header ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
<<<<<<< Updated upstream
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
=======
            if (!previewMode) setSelectedBlockId(block.id);
>>>>>>> Stashed changes
          }}
        >
          {deleteButton}

          <div className="profile-wrapper">
            <label
              className={`profile-circle ${
                profileImage
                  ? "has-profile-image"
                  : ""
              }`}
              onClick={(event) => {
                event.stopPropagation();
<<<<<<< Updated upstream

                if (previewMode) {
                  event.preventDefault();
                }
=======
                if (previewMode) event.preventDefault();
>>>>>>> Stashed changes
              }}
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="profile-image"
                />
              ) : (
                <span className="profile-initials">
                  {getInitials(profileName)}
                </span>
              )}

              {!previewMode && (
<<<<<<< Updated upstream
                <div className="profile-overlay">
                  📷
                  <span>Change photo</span>
                </div>
              )}

              {!previewMode && (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfileImageChange}
                  hidden
                />
=======
                <>
                  <div className="profile-overlay">
                    📷
                    <span>Change photo</span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfileImageChange}
                    hidden
                  />
                </>
>>>>>>> Stashed changes
              )}
            </label>

            {profileImage && !previewMode && (
              <button
                className="remove-photo-button"
                onClick={(event) => {
                  event.stopPropagation();
                  removeProfileImage();
                }}
              >
                Remove
              </button>
            )}
            {imageError && !previewMode && (
              <p
                style={{
                  color: "#fecaca",
                  fontSize: "12px",
                  marginTop: "6px",
                }}
                role="alert"
              >
                {imageError}
              </p>
            )}
          </div>

          <div className="header-info">
            <h1
              contentEditable={!previewMode}
<<<<<<< Updated upstream
              suppressContentEditableWarning
=======
              suppressContentEditableWarning={true}
>>>>>>> Stashed changes
              onFocus={selectTextOnFocus}
              onBlur={(event) => {
                setProfileName(event.currentTarget.textContent || "");
              }}
            >
              {profileName}
            </h1>

            <p
              contentEditable={!previewMode}
<<<<<<< Updated upstream
              suppressContentEditableWarning
              onFocus={selectTextOnFocus}
              onBlur={(event) => {
                setProfileTitle(
                  event.currentTarget.textContent || ""
                );
=======
              suppressContentEditableWarning={true}
              onFocus={selectTextOnFocus}
              onBlur={(event) => {
                setProfileTitle(event.currentTarget.textContent || "");
>>>>>>> Stashed changes
              }}
            >
              {profileTitle}
            </p>

            <div className="social-icons">
<<<<<<< Updated upstream

              <a
                href={
                  normalizeUrl(socialLinks.github) || "#"
                }
=======
              <a
                href={socialLinks.github || "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  event.stopPropagation();
                  if (!socialLinks.github) event.preventDefault();
                }}
                title="GitHub"
              >
                <svg
                  className="github-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                  />
                </svg>
              </a>

              <a
                href={socialLinks.linkedin || "#"}
>>>>>>> Stashed changes
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  event.stopPropagation();
<<<<<<< Updated upstream

                  if (!socialLinks.github) {
                    event.preventDefault();
                  }
                }}
                title="GitHub"
              >
                <svg
                  className="github-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                  />
                </svg>
              </a>

              <a
                href={
                  normalizeUrl(socialLinks.linkedin) || "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  event.stopPropagation();

                  if (!socialLinks.linkedin) {
                    event.preventDefault();
                  }
                }}
                title="LinkedIn"
              >
                in
              </a>

              <a
                href={
                  normalizeUrl(socialLinks.website) || "#"
                }
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  event.stopPropagation();

                  if (!socialLinks.website) {
                    event.preventDefault();
                  }
                }}
                title="Website"
              >
                🌐
              </a>

              <a
                href={
                  socialLinks.email
                    ? `mailto:${socialLinks.email}`
                    : "#"
                }
                onClick={(event) => {
                  event.stopPropagation();

                  if (!socialLinks.email) {
                    event.preventDefault();
                  }
=======
                  if (!socialLinks.linkedin) event.preventDefault();
                }}
                title="LinkedIn"
              >
                in
              </a>

              <a
                href={socialLinks.website || "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  event.stopPropagation();
                  if (!socialLinks.website) event.preventDefault();
                }}
                title="Website"
              >
                🌐
              </a>

              <a
                href={socialLinks.email ? `mailto:${socialLinks.email}` : "#"}
                onClick={(event) => {
                  event.stopPropagation();
                  if (!socialLinks.email) event.preventDefault();
>>>>>>> Stashed changes
                }}
                title="Email"
              >
                ✉
              </a>
<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes
            </div>
          </div>
        </section>
      );
    }

    // ABOUT
    if (block.type === "About") {
      return (
        <section
<<<<<<< Updated upstream
          className={`portfolio-section section-about ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
=======
          className={`portfolio-section ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
>>>>>>> Stashed changes
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
<<<<<<< Updated upstream
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
=======
            if (!previewMode) setSelectedBlockId(block.id);
>>>>>>> Stashed changes
          }}
        >
          {deleteButton}

          <h2
            contentEditable={!previewMode}
<<<<<<< Updated upstream
            suppressContentEditableWarning
            onFocus={selectTextOnFocus}
            onBlur={(event) => {
              setAboutHeading(
                event.currentTarget.textContent || ""
              );
=======
            suppressContentEditableWarning={true}
            onFocus={selectTextOnFocus}
            onBlur={(event) => {
              setAboutHeading(event.currentTarget.textContent || "");
>>>>>>> Stashed changes
            }}
          >
            {aboutHeading}
          </h2>

          <p
            contentEditable={!previewMode}
<<<<<<< Updated upstream
            suppressContentEditableWarning
            onFocus={selectTextOnFocus}
            onBlur={(event) => {
              setAboutText(
                event.currentTarget.textContent || ""
              );
=======
            suppressContentEditableWarning={true}
            onFocus={selectTextOnFocus}
            onBlur={(event) => {
              setAboutText(event.currentTarget.textContent || "");
>>>>>>> Stashed changes
            }}
          >
            {aboutText}
          </p>
        </section>
      );
    }

    // SKILLS
    if (block.type === "Skills") {
      return (
        <section
<<<<<<< Updated upstream
          className={`portfolio-section section-skills ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
=======
          className={`portfolio-section ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
>>>>>>> Stashed changes
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
<<<<<<< Updated upstream
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
=======
            if (!previewMode) setSelectedBlockId(block.id);
>>>>>>> Stashed changes
          }}
        >
          {deleteButton}

          <h2>Skills</h2>

          <div className="skills">
            {skills.map((skill, skillIndex) => (
              <div className="skill-item" key={skillIndex}>
                <span
                  contentEditable={!previewMode}
<<<<<<< Updated upstream
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value =
                      event.currentTarget.textContent ||
                      "";

                    setSkills((currentSkills) =>
                      currentSkills.map(
                        (item, index) =>
                          index === skillIndex
                            ? value
                            : item
=======
                  suppressContentEditableWarning={true}
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value = event.currentTarget.textContent || "";
                    setSkills((currentSkills) =>
                      currentSkills.map((item, idx) =>
                        idx === skillIndex ? value : item
>>>>>>> Stashed changes
                      )
                    );
                  }}
                >
                  {skill}
                </span>

                {!previewMode && (
                  <button
                    className="delete-item-button"
<<<<<<< Updated upstream
                    onMouseDown={(event) =>
                      event.stopPropagation()
                    }
                    onClick={(event) => {
                      event.stopPropagation();

                      setSkills((currentSkills) =>
                        currentSkills.filter(
                          (_, index) =>
                            index !== skillIndex
                        )
                      );
                      onDirty?.();
=======
                    onMouseDown={(event) => {
                      event.stopPropagation();
                    }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setSkills((currentSkills) =>
                        currentSkills.filter((_, idx) => idx !== skillIndex)
                      );
>>>>>>> Stashed changes
                    }}
                  >
                    ×
                  </button>
                )}
              </div>
            ))}

            {!previewMode && (
              <button
                className="add-skill-button"
                onClick={(event) => {
                  event.stopPropagation();
                  addSkill();
                }}
              >
                + Add Skill
              </button>
            )}
          </div>
        </section>
      );
    }

    // PROJECTS
    if (block.type === "Projects") {
      return (
        <section
<<<<<<< Updated upstream
          className={`portfolio-section section-projects ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
=======
          className={`portfolio-section ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
>>>>>>> Stashed changes
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
<<<<<<< Updated upstream
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
=======
            if (!previewMode) setSelectedBlockId(block.id);
>>>>>>> Stashed changes
          }}
        >
          {deleteButton}

          <h2>Projects</h2>

          <div className="projects">
            {projects.map((project) => (
<<<<<<< Updated upstream
              <div
                className="project-card"
                key={project.id}
              >
                {!previewMode && (
                  <button
                    className="delete-item-button"
                    onMouseDown={(event) =>
                      event.stopPropagation()
                    }
                    onClick={(event) => {
                      event.stopPropagation();

                      setProjects(
                        (currentProjects) =>
                          currentProjects.filter(
                            (item) =>
                              item.id !== project.id
                          )
                      );
                      onDirty?.();
                    }}
                  >
                    🗑️
                  </button>
                )}

                <h3
                  contentEditable={!previewMode}
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value =
                      event.currentTarget.textContent ||
                      "";

                    setProjects(
                      (currentProjects) =>
                        currentProjects.map((item) =>
                          item.id === project.id
                            ? {
                                ...item,
                                title: value,
                              }
                            : item
                        )
=======
              <div className="project-card" key={project.id}>
                {!previewMode && (
                  <button
                    className="delete-item-button project-delete"
                    onMouseDown={(event) => {
                      event.stopPropagation();
                    }}
                    onClick={(event) => {
                      event.stopPropagation();
                      setProjects((currentProjects) =>
                        currentProjects.filter((item) => item.id !== project.id)
                      );
                    }}
                  >
                    🗑️
                  </button>
                )}

                <h3
                  contentEditable={!previewMode}
                  suppressContentEditableWarning={true}
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value = event.currentTarget.textContent || "";
                    setProjects((currentProjects) =>
                      currentProjects.map((item) =>
                        item.id === project.id ? { ...item, title: value } : item
                      )
>>>>>>> Stashed changes
                    );
                  }}
                >
                  {project.title}
                </h3>

                <p
                  contentEditable={!previewMode}
<<<<<<< Updated upstream
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value =
                      event.currentTarget.textContent ||
                      "";

                    setProjects(
                      (currentProjects) =>
                        currentProjects.map((item) =>
                          item.id === project.id
                            ? {
                                ...item,
                                description: value,
                              }
                            : item
                        )
=======
                  suppressContentEditableWarning={true}
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value = event.currentTarget.textContent || "";
                    setProjects((currentProjects) =>
                      currentProjects.map((item) =>
                        item.id === project.id
                          ? { ...item, description: value }
                          : item
                      )
>>>>>>> Stashed changes
                    );
                  }}
                >
                  {project.description}
                </p>

                {/* PROJECT TAGS */}
                {((Array.isArray(project.tags) && project.tags.length > 0) || !previewMode) && (
                  <div className="project-tags">
                    {(project.tags || []).map((tag, tagIdx) => (
                      <div className="project-tag-pill" key={tagIdx}>
                        <span
                          contentEditable={!previewMode}
                          suppressContentEditableWarning
                          onFocus={selectTextOnFocus}
                          onBlur={(event) => {
                            const value = event.currentTarget.textContent || "";
                            setProjects((currentProjects) =>
                              currentProjects.map((item) =>
                                item.id === project.id
                                  ? {
                                      ...item,
                                      tags: (item.tags || []).map((t, i) =>
                                        i === tagIdx ? value : t
                                      ),
                                    }
                                  : item
                              )
                            );
                          }}
                        >
                          {tag}
                        </span>
                        {!previewMode && (
                          <button
                            type="button"
                            className="delete-tag-button"
                            onMouseDown={(event) => event.stopPropagation()}
                            onClick={(event) => {
                              event.stopPropagation();
                              setProjects((currentProjects) =>
                                currentProjects.map((item) =>
                                  item.id === project.id
                                    ? {
                                        ...item,
                                        tags: (item.tags || []).filter(
                                          (_, i) => i !== tagIdx
                                        ),
                                      }
                                    : item
                                )
                              );
                              onDirty?.();
                            }}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}

                    {!previewMode && (
                      <button
                        type="button"
                        className="add-tag-button"
                        onClick={(event) => {
                          event.stopPropagation();
                          setProjects((currentProjects) =>
                            currentProjects.map((item) =>
                              item.id === project.id
                                ? {
                                    ...item,
                                    tags: [...(item.tags || []), "Tag"],
                                  }
                                : item
                            )
                          );
                          onDirty?.();
                        }}
                      >
                        + Tag
                      </button>
                    )}
                  </div>
                )}

                {/* PROJECT LINK */}
                {previewMode ? (
                  project.link && (
                    <a
                      className="project-link-pill"
                      href={normalizeUrl(project.link)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                    >
                      View Project ↗
                    </a>
                  )
                ) : (
                  <div
                    className="project-link-editor"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <span>🔗</span>
                    <input
                      type="url"
                      placeholder="https://github.com/project-link"
                      value={project.link || ""}
                      onChange={(event) => {
                        const value = event.target.value;
                        setProjects((currentProjects) =>
                          currentProjects.map((item) =>
                            item.id === project.id
                              ? { ...item, link: value }
                              : item
                          )
                        );
                        onDirty?.();
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {!previewMode && (
            <button
              className="add-project-button"
              onClick={(event) => {
                event.stopPropagation();
                addProject();
              }}
            >
              + Add Project
            </button>
          )}
        </section>
      );
    }

    // EXPERIENCE
    if (block.type === "Experience") {
      return (
        <section
<<<<<<< Updated upstream
          className={`portfolio-section section-experience ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
=======
          className={`portfolio-section ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
>>>>>>> Stashed changes
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
<<<<<<< Updated upstream
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
=======
            if (!previewMode) setSelectedBlockId(block.id);
>>>>>>> Stashed changes
          }}
        >
          {deleteButton}

          <h2>Experience</h2>

          {experiences.map((experience) => (
<<<<<<< Updated upstream
            <div
              className="experience-item"
              key={experience.id}
            >
              {!previewMode && (
  <button
    className="delete-item-button experience-delete-button"
    onMouseDown={(event) =>
      event.stopPropagation()
    }
    onClick={(event) => {
      event.stopPropagation();

      setExperiences(
        (currentExperiences) =>
          currentExperiences.filter(
            (item) =>
              item.id !== experience.id
          )
      );
      onDirty?.();
    }}
  >
    🗑️
  </button>
)}
              

              <h3
                contentEditable={!previewMode}
                suppressContentEditableWarning
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value =
                    event.currentTarget.textContent ||
                    "";

                  setExperiences(
                    (currentExperiences) =>
                      currentExperiences.map((item) =>
                        item.id === experience.id
                          ? {
                              ...item,
                              title: value,
                            }
                          : item
                      )
=======
            <div className="experience-item" key={experience.id}>
              {!previewMode && (
                <button
                  className="delete-item-button experience-delete"
                  onMouseDown={(event) => {
                    event.stopPropagation();
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    setExperiences((currentExperiences) =>
                      currentExperiences.filter(
                        (item) => item.id !== experience.id
                      )
                    );
                  }}
                >
                  🗑️
                </button>
              )}

              <h3
                contentEditable={!previewMode}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value = event.currentTarget.textContent || "";
                  setExperiences((currentExperiences) =>
                    currentExperiences.map((item) =>
                      item.id === experience.id
                        ? { ...item, title: value }
                        : item
                    )
>>>>>>> Stashed changes
                  );
                }}
              >
                {experience.title}
              </h3>

              <p
                contentEditable={!previewMode}
<<<<<<< Updated upstream
                suppressContentEditableWarning
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value =
                    event.currentTarget.textContent ||
                    "";

                  setExperiences(
                    (currentExperiences) =>
                      currentExperiences.map((item) =>
                        item.id === experience.id
                          ? {
                              ...item,
                              details: value,
                            }
                          : item
                      )
=======
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value = event.currentTarget.textContent || "";
                  setExperiences((currentExperiences) =>
                    currentExperiences.map((item) =>
                      item.id === experience.id
                        ? { ...item, details: value }
                        : item
                    )
>>>>>>> Stashed changes
                  );
                }}
              >
                {experience.details}
              </p>

              {(experience.summary || !previewMode) && (
                <p
                  className="item-summary"
                  contentEditable={!previewMode}
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value =
                      event.currentTarget.textContent || "";

                    setExperiences((currentExperiences) =>
                      currentExperiences.map((item) =>
                        item.id === experience.id
                          ? { ...item, summary: value }
                          : item
                      )
                    );
                  }}
                >
                  {experience.summary ||
                    "Describe your key impact or responsibilities..."}
                </p>
              )}
            </div>
          ))}

          {!previewMode && (
            <button
              className="add-experience-button"
              onClick={(event) => {
                event.stopPropagation();
                addExperience();
              }}
            >
              + Add Experience
            </button>
          )}
        </section>
      );
    }

    // EDUCATION
    if (block.type === "Education") {
      return (
        <section
<<<<<<< Updated upstream
          className={`portfolio-section section-education ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
=======
          className={`portfolio-section ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
>>>>>>> Stashed changes
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
<<<<<<< Updated upstream
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
=======
            if (!previewMode) setSelectedBlockId(block.id);
>>>>>>> Stashed changes
          }}
        >
          {deleteButton}

          <h2>Education</h2>

          {education.map((item) => (
<<<<<<< Updated upstream
            <div
              className="experience-item"
              key={item.id}
            >
              {!previewMode && (
                <button
                  className="delete-item-button"
                  onMouseDown={(event) =>
                    event.stopPropagation()
                  }
                  onClick={(event) => {
                    event.stopPropagation();

                    setEducation(
                      (currentEducation) =>
                        currentEducation.filter(
                          (educationItem) =>
                            educationItem.id !==
                            item.id
                        )
                    );
                    onDirty?.();
                  }}
                >
                  🗑️
                </button>
              )}

              <h3
                contentEditable={!previewMode}
                suppressContentEditableWarning
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value =
                    event.currentTarget.textContent ||
                    "";

                  setEducation(
                    (currentEducation) =>
                      currentEducation.map(
                        (educationItem) =>
                          educationItem.id === item.id
                            ? {
                                ...educationItem,
                                degree: value,
                              }
                            : educationItem
                      )
=======
            <div className="experience-item" key={item.id}>
              {!previewMode && (
                <button
                  className="delete-item-button experience-delete"
                  onMouseDown={(event) => {
                    event.stopPropagation();
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    setEducation((currentEducation) =>
                      currentEducation.filter(
                        (educationItem) => educationItem.id !== item.id
                      )
                    );
                  }}
                >
                  🗑️
                </button>
              )}

              <h3
                contentEditable={!previewMode}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value = event.currentTarget.textContent || "";
                  setEducation((currentEducation) =>
                    currentEducation.map((educationItem) =>
                      educationItem.id === item.id
                        ? { ...educationItem, degree: value }
                        : educationItem
                    )
>>>>>>> Stashed changes
                  );
                }}
              >
                {item.degree}
              </h3>

              <p
                contentEditable={!previewMode}
<<<<<<< Updated upstream
                suppressContentEditableWarning
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value =
                    event.currentTarget.textContent ||
                    "";

                  setEducation(
                    (currentEducation) =>
                      currentEducation.map(
                        (educationItem) =>
                          educationItem.id === item.id
                            ? {
                                ...educationItem,
                                details: value,
                              }
                            : educationItem
                      )
=======
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  const value = event.currentTarget.textContent || "";
                  setEducation((currentEducation) =>
                    currentEducation.map((educationItem) =>
                      educationItem.id === item.id
                        ? { ...educationItem, details: value }
                        : educationItem
                    )
>>>>>>> Stashed changes
                  );
                }}
              >
                {item.details}
              </p>

              {(item.summary || !previewMode) && (
                <p
                  className="item-summary"
                  contentEditable={!previewMode}
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    const value =
                      event.currentTarget.textContent || "";

                    setEducation((currentEducation) =>
                      currentEducation.map((educationItem) =>
                        educationItem.id === item.id
                          ? { ...educationItem, summary: value }
                          : educationItem
                      )
                    );
                  }}
                >
                  {item.summary || "Coursework, honors, or focus area..."}
                </p>
              )}
            </div>
          ))}

          {!previewMode && (
            <button
              className="add-education-button"
              onClick={(event) => {
                event.stopPropagation();
                addEducation();
              }}
            >
              + Add Education
            </button>
          )}
        </section>
      );
    }

<<<<<<< Updated upstream
    // =========================
    // CONTACT
    // =========================

    if (block.type === "Contact") {
      return (
        <section
          className={`portfolio-section section-contact contact-section ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) =>
            event.preventDefault()
          }
          onDrop={handleDrop}
          onClick={() => {
            if (!previewMode) {
              setSelectedBlockId(block.id);
            }
          }}
        >
          {deleteButton}

          <h2>Contact</h2>

          <div className="contact-items">

            <div className="contact-item">
              <div className="contact-icon">
                ✉
              </div>

              <p
                contentEditable={!previewMode}
                suppressContentEditableWarning
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  setContactEmail(
                    event.currentTarget.textContent ||
                      ""
                  );
                }}
              >
                {contactEmail}
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                ☎
              </div>

              <p
                contentEditable={!previewMode}
                suppressContentEditableWarning
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  setContactPhone(
                    event.currentTarget.textContent ||
                      ""
                  );
=======
    // CONTACT
    if (block.type === "Contact") {
      return (
        <section
          className={`portfolio-section contact-section ${
            !previewMode && selectedBlockId === block.id ? "selected-block" : ""
          }`}
          key={block.id}
          draggable={!previewMode}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => {
            if (!previewMode) setSelectedBlockId(block.id);
          }}
        >
          {deleteButton}

          <h2>Contact</h2>

          <div className="contact-items">
            <div className="contact-item">
              <div className="contact-icon">✉</div>
              <p
                contentEditable={!previewMode}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  setContactEmail(event.currentTarget.textContent || "");
                }}
              >
                {contactEmail}
              </p>
            </div>

            <div className="contact-item">
              <div className="contact-icon">☎</div>
              <p
                contentEditable={!previewMode}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
                onBlur={(event) => {
                  setContactPhone(event.currentTarget.textContent || "");
>>>>>>> Stashed changes
                }}
              >
                {contactPhone}
              </p>
            </div>
<<<<<<< Updated upstream

            <div className="contact-item">
              <div className="contact-icon">
                <svg
                  className="github-icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                  />
                </svg>
              </div>

              {previewMode && normalizeUrl(contactGithub) ? (
                <a
                  className="contact-link"
                  href={normalizeUrl(contactGithub)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contactGithub}
                </a>
              ) : (
                <p
                  contentEditable={!previewMode}
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    setContactGithub(
                      event.currentTarget.textContent || ""
                    );
                  }}
                >
                  {contactGithub}
                </p>
              )}
            </div>

            <div className="contact-item">
              <div className="contact-icon contact-linkedin-icon">
                in
              </div>

              {previewMode && normalizeUrl(contactLinkedin) ? (
                <a
                  className="contact-link"
                  href={normalizeUrl(contactLinkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contactLinkedin}
                </a>
              ) : (
                <p
                  contentEditable={!previewMode}
                  suppressContentEditableWarning
                  onFocus={selectTextOnFocus}
                  onBlur={(event) => {
                    setContactLinkedin(
                      event.currentTarget.textContent || ""
                    );
                  }}
                >
                  {contactLinkedin}
                </p>
              )}
            </div>

=======
>>>>>>> Stashed changes
          </div>
        </section>
      );
    }

    return null;
  };

  // =========================
  // CANVAS DROP
  // =========================

  const handleCanvasDrop = (event) => {
    event.preventDefault();
<<<<<<< Updated upstream

    const canvasIndex =
      event.dataTransfer.getData("canvasIndex");

    const blockType =
      event.dataTransfer.getData("blockType");

    if (canvasIndex !== "") return;

=======
    if (previewMode) return;
    const canvasIndex = event.dataTransfer.getData("canvasIndex");
    const blockType = event.dataTransfer.getData("blockType");
    if (canvasIndex !== "") return;
>>>>>>> Stashed changes
    if (blockType) {
      addBlock(blockType);
    }
  };

  return (
    <main
      className="editor-area"
      onDragOver={(event) =>
        event.preventDefault()
      }
      onDrop={handleCanvasDrop}
    >
      {!previewMode && (
<<<<<<< Updated upstream
        <div className="canvas-instruction">
          ⠿ Click a block to edit · Use arrows to reorder
=======
        <div className="editor-hint">
          ⠿ &nbsp; Click a block to edit · Drag to reorder
>>>>>>> Stashed changes
        </div>
      )}

      <div
        className={`portfolio-page theme-${theme} font-${font} layout-${layout} spacing-${spacing} ${
<<<<<<< Updated upstream
          isDarkSurface(background) ? "dark-surface" : ""
        } ${
          blocks.length === 0
            ? "empty-page"
            : ""
=======
          blocks.length === 0 ? "empty-page" : ""
>>>>>>> Stashed changes
        }`}
        style={{
          "--accent-color": accentColor,
          "--portfolio-bg": background,
          "--accent-tint-light": mixHexColors(accentColor, "#ffffff", 0.11),
          "--accent-tint-icon": mixHexColors(accentColor, "#ffffff", 0.12),
          "--accent-tint-dark": mixHexColors(accentColor, "#0f172a", 0.18),
          "--accent-border-dark": hexToRgba(accentColor, 0.32),
          "--accent-border-hover": hexToRgba(accentColor, 0.45),
          "--accent-glow-22": hexToRgba(accentColor, 0.22),
          "--accent-border-obsidian": mixHexColors(accentColor, "#27272a", 0.4),
          "--accent-ring-obsidian": hexToRgba(accentColor, 0.65),
        }}
        onInput={() => {
          if (!previewMode) {
            onDirty?.();
          }
        }}
      >
        {blocks.length === 0 ? (
          <div className="empty-canvas">
<<<<<<< Updated upstream
            <div className="empty-canvas-icon">
              ✦
            </div>

            <h2>
              Start building your portfolio
            </h2>

            <p>
              Choose a block from the library on the left, or load a ready-to-edit starter portfolio.
            </p>

            {onLoadStarter && (
              <button
                type="button"
                className="starter-template-button"
                onClick={onLoadStarter}
              >
                ✦ Load Starter Portfolio
              </button>
            )}

            <div className="empty-canvas-hint">
              <span>＋</span>
              Or add sections one by one
            </div>
          </div>
        ) : layout === "sidebar" ? (
          (() => {
            const indexedBlocks = blocks.map((block, index) => ({
              block,
              index,
            }));
            const sidebarBlocks = indexedBlocks.filter(({ block }) =>
              SIDEBAR_BLOCK_TYPES.has(block.type)
            );
            const mainBlocks = indexedBlocks.filter(
              ({ block }) => !SIDEBAR_BLOCK_TYPES.has(block.type)
            );

            if (sidebarBlocks.length > 0 && mainBlocks.length > 0) {
              return (
                <>
                  <div className="sidebar-column">
                    {sidebarBlocks.map(({ block, index }) =>
                      renderBlock(block, index)
                    )}
                  </div>
                  <div className="main-column">
                    {mainBlocks.map(({ block, index }) =>
                      renderBlock(block, index)
                    )}
                  </div>
                </>
              );
            }

            return indexedBlocks.map(({ block, index }) =>
              renderBlock(block, index)
            );
          })()
=======
            <div className="empty-canvas-icon">✦</div>
            <h2>Start building your portfolio</h2>
            <p>Choose a block from the library to get started.</p>
            <div className="empty-canvas-hint">
              <span>＋</span>
              Add your first section
            </div>
          </div>
>>>>>>> Stashed changes
        ) : (
          blocks.map((block, index) => renderBlock(block, index))
        )}
      </div>
    </main>
  );
}

<<<<<<< Updated upstream
export default PortfolioCanvas;
=======
export default PortfolioCanvas;
>>>>>>> Stashed changes
