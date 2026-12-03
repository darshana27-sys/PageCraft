import { useState } from "react";
import LeftSidebar from "./components/LeftSidebar";
import PortfolioCanvas from "./components/PortfolioCanvas";
import RightSidebar from "./components/RightSidebar";
import Dashboard from "./pages/Dashboard";
import Templates from "./pages/Templates";
import MyPortfolios from "./pages/MyPortfolios";
import Settings from "./pages/Settings";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("indigo");
  const [page, setPage] = useState("dashboard");
  const [font, setFont] = useState("inter");
  const [accentColor, setAccentColor] = useState("#5968f5");
  const [layout, setLayout] = useState("standard");
  const [spacing, setSpacing] = useState("normal");
  const [background, setBackground] = useState("#ffffff");
  const [socialLinks, setSocialLinks] = useState({
  github: "",
  linkedin: "",
  email: "",
  phone: "",
});
  const [blocks, setBlocks] = useState([]);
  const [selectedBlockId, setSelectedBlockId] = useState(null);
 
  const addBlock = (blockName) => {
  setBlocks((currentBlocks) => [
    ...currentBlocks,
    {
      id: Date.now(),
      type: blockName,
    },
  ]);
};

const deleteBlock = (blockId) => {
  setBlocks((currentBlocks) =>
    currentBlocks.filter((block) => block.id !== blockId)
  );
};

const moveBlock = (fromIndex, toIndex) => {
  if (toIndex < 0 || toIndex >= blocks.length) {
    return;
  }

  const updatedBlocks = [...blocks];

  const [movedBlock] = updatedBlocks.splice(fromIndex, 1);

  updatedBlocks.splice(toIndex, 0, movedBlock);

  setBlocks(updatedBlocks);
};
if (page === "templates") {
  return <Templates setPage={setPage} />;
}

  if (page === "dashboard") {
  return <Dashboard setPage={setPage} />;
}
if (page === "portfolios") {
  return <MyPortfolios setPage={setPage} />;
}
if (page === "settings") {
  return <Settings setPage={setPage} />;
}
return (
  <div className="app">

      {/* TOP BAR */}
      <header className="topbar">

        <div className="brand">
          <span className="brand-icon">▱</span>
          <span>Page<span>craft</span></span>
        </div>

        <div className="portfolio-name">
          My Dev Portfolio
        </div>

        <div className="topbar-actions">
          <button>↶</button>
          <button>↷</button>

          <span className="save-status">
            Unsaved
          </span>

          <button>▣</button>

          <button className="preview-button">
            ◉ Preview
          </button>

          <button className="publish-button">
            ◉ Publish
          </button>
        </div>

      </header>

      {/* EDITOR */}
      <div className="editor-layout">

        
        <LeftSidebar addBlock={addBlock} />

        <PortfolioCanvas
  blocks={blocks}
  addBlock={addBlock}
  moveBlock={moveBlock}
  deleteBlock={deleteBlock}
  selectedBlockId={selectedBlockId}
  setSelectedBlockId={setSelectedBlockId}
  theme={theme}
  font={font}
  accentColor={accentColor}
  setAccentColor={setAccentColor}
  layout={layout}
  spacing={spacing}
  background={background}
  socialLinks={socialLinks}
  setSocialLinks={setSocialLinks}
/>

      <RightSidebar
  theme={theme}
  setTheme={setTheme}
  font={font}
  setFont={setFont}
  accentColor={accentColor}
  setAccentColor={setAccentColor}
  layout={layout}
  setLayout={setLayout}
  spacing={spacing}
  setSpacing={setSpacing}
  background={background}
  setBackground={setBackground}
  socialLinks={socialLinks}
  setSocialLinks={setSocialLinks}
/>

      </div>

    </div>
  );
}

export default App;