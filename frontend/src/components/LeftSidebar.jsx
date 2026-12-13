const BLOCK_ITEMS = [
  {
    type: "Header",
    description: "Name, title & photo",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 19c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    type: "About",
    description: "Bio & summary",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M4 6h16M4 11h16M4 16h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    type: "Skills",
    description: "Technical skills",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    type: "Projects",
    description: "Work, tags & links",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M9 9v11" />
      </svg>
    ),
  },
  {
    type: "Experience",
    description: "Work history",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
  },
  {
    type: "Education",
    description: "Academic background",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M12 4L2 9l10 5 10-5-10-5z" strokeLinejoin="round" />
        <path d="M6 11.5v5c0 1.8 2.7 3.5 6 3.5s6-1.7 6-3.5v-5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    type: "Contact",
    description: "Email & phone",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function LeftSidebar({ addBlock, blocks = [] }) {
  const addedTypes = new Set(blocks.map((b) => b.type));

  return (
    <aside className="left-sidebar">
      <div className="sidebar-title">BLOCK LIBRARY</div>

      <div className="block-list">
<<<<<<< Updated upstream
        {BLOCK_ITEMS.map((block) => {
          const isAdded = addedTypes.has(block.type);
          return (
            <div
              className={`block-card ${isAdded ? "is-added" : ""}`}
              key={block.type}
              draggable={true}
              onDragStart={(event) => {
                event.dataTransfer.setData("blockType", block.type);
              }}
              onClick={() => addBlock(block.type)}
            >
              <div className="block-icon">{block.icon}</div>
=======
        {blocks.map((block) => (
          <button
            type="button"
            className="block-card"
            key={block.title}
            draggable={true}
            aria-label={`Add ${block.title} block (${block.description})`}
            onDragStart={(event) => {
              event.dataTransfer.setData("blockType", block.title);
            }}
            onClick={() => addBlock(block.title)}
          >
            <div className="block-icon" aria-hidden="true">
              {block.icon}
            </div>
>>>>>>> Stashed changes

              <div className="block-card-content">
                <div className="block-name-row">
                  <span className="block-name">{block.type}</span>
                  {isAdded && <span className="block-added-pill">Added</span>}
                </div>

<<<<<<< Updated upstream
                <div className="block-description">{block.description}</div>
              </div>
            </div>
          );
        })}
=======
              <div className="block-description">{block.description}</div>
            </div>
          </button>
        ))}
>>>>>>> Stashed changes
      </div>
    </aside>
  );
}

export default LeftSidebar;
