import { useState } from "react";
import {
  ChevronDown,
  UserRound,
  FileText,
  Code,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  FolderKanban,
} from "lucide-react";
import BrandLogo from "./BrandLogo";

const BLOCK_ITEMS = [
  {
    type: "Header",
    description: "Name, title & photo",
    icon: <UserRound/>
  },
  {
    type: "About",
    description: "Bio & summary",
    icon: <FileText/>
  },
  {
    type: "Skills",
    description: "Technical skills",
    icon: <Code/>
  },
  {
    type: "Projects",
    description: "Work, tags & links",
    icon: <FolderKanban/>
  },
  {
    type: "Experience",
    description: "Work history",
    icon: <BriefcaseBusiness/>
  },
  {
    type: "Education",
    description: "Academic background",
    icon: <GraduationCap/>
  },
  {
    type: "Contact",
    description: "Email & phone",
    icon: <Mail/>
  },
];

function LeftSidebar({ addBlock, blocks = [] }) {
  const addedTypes = new Set(blocks.map((b) => b.type));

  const [showAccountMenu, setShowAccountMenu] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const displayName =
    user.name ||
    user.firstName ||
    user.username ||
    user.email?.split("@")[0] ||
    "User";

  const initial = displayName.charAt(0).toUpperCase();

  return (
    <aside className="left-sidebar">
      <div className="sidebar-title">BLOCK LIBRARY</div>

      <div className="block-list">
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

              <div className="block-card-content">
                <div className="block-name-row">
                  <span className="block-name">{block.type}</span>
                  {isAdded && <span className="block-added-pill">Added</span>}
                </div>

                <div className="block-description">{block.description}</div>
              </div>
            </div>
          );
        })}
            </div>

      <div className="editor-sidebar-bottom">
        <div className="editor-sidebar-account">
          <button
            type="button"
            className="editor-sidebar-user"
            onClick={() => setShowAccountMenu(!showAccountMenu)}
          >
            <div className="editor-user-avatar">{initial}</div>

            <div className="editor-user-info">
              <strong>{displayName}</strong>
              <span>Workspace · Settings</span>
            </div>

            <ChevronDown size={14} />
          </button>

          {showAccountMenu && (
            <div className="editor-account-menu">
              <button
                onClick={() => {
                  window.location.href = "/settings";
                }}
              >
                Profile & Settings
              </button>

              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("user");
                  window.location.href = "/login";
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default LeftSidebar;
