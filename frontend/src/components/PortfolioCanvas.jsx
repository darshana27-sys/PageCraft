import { useState, useEffect } from "react";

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
}) {
  // =========================
  // PROFILE
  // =========================

  const [profileName, setProfileName] = useState("Your Name");
  const [profileImage, setProfileImage] = useState(null);

  const getInitials = (name) => {
    const words = name.trim().split(/\s+/).filter(Boolean);

    if (words.length === 0) {
      return "A";
    }

    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }

    return (
      words[0].charAt(0) +
      words[words.length - 1].charAt(0)
    ).toUpperCase();
  };

  const handleProfileImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);
  };

  const removeProfileImage = () => {
    setProfileImage(null);
  };

  // =========================
  // SKILLS
  // =========================

  const [skills, setSkills] = useState(["Add Skill"]);

  const addSkill = () => {
    setSkills((currentSkills) => [
      ...currentSkills,
      "New Skill",
    ]);
  };

  // =========================
  // PROJECTS
  // =========================

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Project Title",
      description: "Add a description of your project...",
    },
  ]);

  const addProject = () => {
    setProjects((currentProjects) => [
      ...currentProjects,
      {
        id: Date.now(),
        title: "Project Title",
        description: "Add a description of your project...",
      },
    ]);
  };

  // =========================
  // EXPERIENCE
  // =========================

  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: "Job Title",
      details: "Company Name · Start Year — End Year",
    },
  ]);

  const addExperience = () => {
    setExperiences((currentExperiences) => [
      ...currentExperiences,
      {
        id: Date.now(),
        title: "Job Title",
        details: "Company Name · Start Year — End Year",
      },
    ]);
  };

  // =========================
  // EDUCATION
  // =========================

  const [education, setEducation] = useState([
    {
      id: 1,
      degree: "Degree / Course",
      details: "Institution Name · Start Year — End Year",
    },
  ]);

  const addEducation = () => {
    setEducation((currentEducation) => [
      ...currentEducation,
      {
        id: Date.now(),
        degree: "Degree / Course",
        details: "Institution Name · Start Year — End Year",
      },
    ]);
  };

  // =========================
  // DELETE BLOCK
  // =========================

  const handleDeleteBlock = (blockId) => {
    const confirmed = window.confirm(
      "Delete this block?"
    );

    if (!confirmed) {
      return;
    }

    deleteBlock(blockId);
    setSelectedBlockId(null);
  };

  // =========================
  // DELETE KEYBOARD
  // =========================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!selectedBlockId) {
        return;
      }

      const activeElement = document.activeElement;

      if (
        activeElement &&
        activeElement.isContentEditable
      ) {
        return;
      }

      if (event.key === "Delete") {
        handleDeleteBlock(selectedBlockId);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedBlockId]);

  // =========================
  // TEXT SELECTION
  // =========================

  const selectTextOnFocus = (event) => {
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
      event.dataTransfer.setData(
        "canvasIndex",
        String(index)
      );

      event.dataTransfer.setData("blockType", "");
    };

    const handleDrop = (event) => {
      event.preventDefault();

      const canvasIndex =
        event.dataTransfer.getData("canvasIndex");

      if (canvasIndex === "") {
        return;
      }

      const fromIndex = Number(canvasIndex);

      if (
        !Number.isNaN(fromIndex) &&
        fromIndex !== index
      ) {
        moveBlock(fromIndex, index);
      }
    };

    const deleteButton =
      selectedBlockId === block.id ? (
        <button
          className="delete-block-button"
          onMouseDown={(event) => {
            event.stopPropagation();
          }}
          onClick={(event) => {
            event.stopPropagation();
            handleDeleteBlock(block.id);
          }}
        >
          🗑️
        </button>
      ) : null;

    // =========================
    // HEADER
    // =========================

    if (block.type === "Header") {
      return (
        <section
          className={`portfolio-header ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={true}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => setSelectedBlockId(block.id)}
        >
          {deleteButton}

          <div className="profile-wrapper">
            <label
              className={`profile-circle ${
                profileImage ? "has-profile-image" : ""
              }`}
              onClick={(event) => {
                event.stopPropagation();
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
            </label>

            {profileImage && (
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
          </div>

          <div className="header-info">
            <h1
              contentEditable={true}
              suppressContentEditableWarning={true}
              onFocus={selectTextOnFocus}
              onBlur={(event) => {
                setProfileName(
                  event.currentTarget.textContent || ""
                );
              }}
            >
              {profileName}
            </h1>

            <p
              contentEditable={true}
              suppressContentEditableWarning={true}
              onFocus={selectTextOnFocus}
            >
              Your Professional Title
            </p>

           <div className="social-icons">

  {/* GITHUB */}
  <a
    href={socialLinks.github || "#"}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(event) => {
      event.stopPropagation();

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

  {/* LINKEDIN */}
  <a
    href={socialLinks.linkedin || "#"}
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

  {/* WEBSITE */}
  <a
    href={socialLinks.website || "#"}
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

  {/* EMAIL */}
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
    }}
    title="Email"
  >
    ✉
  </a>

</div>
          </div>
        </section>
      );
    }

    // =========================
    // ABOUT
    // =========================

    if (block.type === "About") {
      return (
        <section
          className={`portfolio-section ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={true}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => setSelectedBlockId(block.id)}
        >
          {deleteButton}

          <h2
            contentEditable={true}
            suppressContentEditableWarning={true}
            onFocus={selectTextOnFocus}
          >
            About Me
          </h2>

          <p
            contentEditable={true}
            suppressContentEditableWarning={true}
            onFocus={selectTextOnFocus}
          >
            Add a short introduction about yourself...
          </p>
        </section>
      );
    }

    // =========================
    // SKILLS
    // =========================

    if (block.type === "Skills") {
      return (
        <section
          className={`portfolio-section ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={true}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => setSelectedBlockId(block.id)}
        >
          {deleteButton}

          <h2>Skills</h2>

          <div className="skills">
            {skills.map((skill, skillIndex) => (
              <div
                className="skill-item"
                key={skillIndex}
              >
                <span
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  onFocus={selectTextOnFocus}
                >
                  {skill}
                </span>

                <button
                  className="delete-item-button"
                  onMouseDown={(event) => {
                    event.stopPropagation();
                  }}
                  onClick={(event) => {
                    event.stopPropagation();

                    setSkills((currentSkills) =>
                      currentSkills.filter(
                        (_, index) =>
                          index !== skillIndex
                      )
                    );
                  }}
                >
                  ×
                </button>
              </div>
            ))}

            <button
              className="add-skill-button"
              onClick={(event) => {
                event.stopPropagation();
                addSkill();
              }}
            >
              + Add Skill
            </button>
          </div>
        </section>
      );
    }

    // =========================
    // PROJECTS
    // =========================

    if (block.type === "Projects") {
      return (
        <section
          className={`portfolio-section ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={true}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => setSelectedBlockId(block.id)}
        >
          {deleteButton}

          <h2>Projects</h2>

          <div className="projects">
            {projects.map((project) => (
              <div
                className="project-card"
                key={project.id}
              >
                <button
                  className="delete-item-button project-delete"
                  onMouseDown={(event) => {
                    event.stopPropagation();
                  }}
                  onClick={(event) => {
                    event.stopPropagation();

                    setProjects((currentProjects) =>
                      currentProjects.filter(
                        (item) =>
                          item.id !== project.id
                      )
                    );
                  }}
                >
                  🗑️
                </button>

                <h3
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  onFocus={selectTextOnFocus}
                >
                  {project.title}
                </h3>

                <p
                  contentEditable={true}
                  suppressContentEditableWarning={true}
                  onFocus={selectTextOnFocus}
                >
                  {project.description}
                </p>
              </div>
            ))}
          </div>

          <button
            className="add-project-button"
            onClick={(event) => {
              event.stopPropagation();
              addProject();
            }}
          >
            + Add Project
          </button>
        </section>
      );
    }

    // =========================
    // EXPERIENCE
    // =========================

    if (block.type === "Experience") {
      return (
        <section
          className={`portfolio-section ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={true}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => setSelectedBlockId(block.id)}
        >
          {deleteButton}

          <h2>Experience</h2>

          {experiences.map((experience) => (
            <div
              className="experience-item"
              key={experience.id}
            >
              <button
                className="delete-item-button experience-delete"
                onMouseDown={(event) => {
                  event.stopPropagation();
                }}
                onClick={(event) => {
                  event.stopPropagation();

                  setExperiences(
                    (currentExperiences) =>
                      currentExperiences.filter(
                        (item) =>
                          item.id !== experience.id
                      )
                  );
                }}
              >
                🗑️
              </button>

              <h3
                contentEditable={true}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
              >
                {experience.title}
              </h3>

              <p
                contentEditable={true}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
              >
                {experience.details}
              </p>
            </div>
          ))}

          <button
            className="add-experience-button"
            onClick={(event) => {
              event.stopPropagation();
              addExperience();
            }}
          >
            + Add Experience
          </button>
        </section>
      );
    }

    // =========================
    // EDUCATION
    // =========================

    if (block.type === "Education") {
      return (
        <section
          className={`portfolio-section ${
            selectedBlockId === block.id
              ? "selected-block"
              : ""
          }`}
          key={block.id}
          draggable={true}
          onDragStart={handleDragStart}
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => setSelectedBlockId(block.id)}
        >
          {deleteButton}

          <h2>Education</h2>

          {education.map((item) => (
            <div
              className="experience-item"
              key={item.id}
            >
              <button
                className="delete-item-button experience-delete"
                onMouseDown={(event) => {
                  event.stopPropagation();
                }}
                onClick={(event) => {
                  event.stopPropagation();

                  setEducation((currentEducation) =>
                    currentEducation.filter(
                      (educationItem) =>
                        educationItem.id !== item.id
                    )
                  );
                }}
              >
                🗑️
              </button>

              <h3
                contentEditable={true}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
              >
                {item.degree}
              </h3>

              <p
                contentEditable={true}
                suppressContentEditableWarning={true}
                onFocus={selectTextOnFocus}
              >
                {item.details}
              </p>
            </div>
          ))}

          <button
            className="add-education-button"
            onClick={(event) => {
              event.stopPropagation();
              addEducation();
            }}
          >
            + Add Education
          </button>
        </section>
      );
    }

// =========================
// CONTACT
// =========================

if (block.type === "Contact") {
  return (
    <section
      className={`portfolio-section contact-section ${
        selectedBlockId === block.id
          ? "selected-block"
          : ""
      }`}
      key={block.id}
      draggable={true}
      onDragStart={handleDragStart}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
      onClick={() => setSelectedBlockId(block.id)}
    >
      {deleteButton}

      <h2>Contact</h2>

      <div className="contact-items">

        {/* EMAIL */}
        <div className="contact-item">
          <div className="contact-icon">
            ✉
          </div>

          <p
            contentEditable={true}
            suppressContentEditableWarning={true}
            onFocus={selectTextOnFocus}
          >
            alex@example.com
          </p>
        </div>

        {/* PHONE */}
        <div className="contact-item">
          <div className="contact-icon">
            ☎
          </div>

          <p
            contentEditable={true}
            suppressContentEditableWarning={true}
            onFocus={selectTextOnFocus}
          >
            +1 (555) 234-5678
          </p>
        </div>

      </div>
    </section>
  );
}

// CLOSE renderBlock
};

  // =========================
  // CANVAS DROP
  // =========================

  const handleCanvasDrop = (event) => {
    event.preventDefault();

    const canvasIndex =
      event.dataTransfer.getData("canvasIndex");

    const blockType =
      event.dataTransfer.getData("blockType");

    // Existing canvas block
    if (canvasIndex !== "") {
      return;
    }

    // New block from sidebar
    if (blockType) {
      addBlock(blockType);
    }
  };

  // =========================
  // RETURN
  // =========================

  return (
    <main
      className="editor-area"
      onDragOver={(event) => {
        event.preventDefault();
      }}
      onDrop={handleCanvasDrop}
    >
      <div className="editor-hint">
        ⠿ &nbsp; Click a block to edit · Use arrows to
        reorder
      </div>

      <div
  className={`portfolio-page theme-${theme} font-${font} layout-${layout} spacing-${spacing} ${
    blocks.length === 0 ? "empty-page" : ""
  }`}
        style={{
          "--accent-color": accentColor,
          "--portfolio-bg": background,
        }}
      >
        {blocks.length === 0 ? (
          <div className="empty-canvas">
  <div className="empty-canvas-icon">✦</div>

  <h2>Start building your portfolio</h2>

  <p>
    Choose a block from the library to get started.
  </p>

  <div className="empty-canvas-hint">
    <span>＋</span>
    Add your first section
  </div>
</div>
        ) : (
          blocks.map((block, index) =>
            renderBlock(block, index)
          )
        )}
      </div>
    </main>
  );
}


export default PortfolioCanvas;