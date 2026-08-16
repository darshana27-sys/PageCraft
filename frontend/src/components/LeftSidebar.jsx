function LeftSidebar({ addBlock }) {
  const blocks = [
    { icon: "♙", title: "Header", description: "Name, title & photo" },
    { icon: "▤", title: "About", description: "Bio & summary" },
    { icon: "</>", title: "Skills", description: "Technical skills" },
    { icon: "▱", title: "Projects", description: "Portfolio projects" },
    { icon: "♧", title: "Experience", description: "Work history" },
    { icon: "🎓", title: "Education", description: "Academic background" },
    { icon: "□", title: "Contact", description: "Get in touch" },
  ];

  return (
    <aside className="left-sidebar">
      <h2>BLOCK LIBRARY</h2>

      <div className="block-list">
        {blocks.map((block) => (
          <div
  className="block-card"
  key={block.title}
  draggable={true}
  onDragStart={(event) => {
    event.dataTransfer.setData("blockType", block.title);
  }}
  onClick={() => addBlock(block.title)}
>
       
            <div className="block-icon">{block.icon}</div>

            <div>
              <div className="block-name">{block.title}</div>

              <div className="block-description">
                {block.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default LeftSidebar;