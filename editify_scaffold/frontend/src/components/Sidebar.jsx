import React, { useState } from "react";

function Sidebar({ activeTool, setActiveTool }) {
  const [collapsed, setCollapsed] = useState(false);

  const tools = [
    { id: "media", icon: "🎬", label: "Media" },
    { id: "audio", icon: "🎵", label: "Audio Studio" },
    { id: "text", icon: "📝", label: "Text" },
    { id: "effects", icon: "✨", label: "Effects" },
    { id: "transitions", icon: "🔄", label: "Transitions" },
    { id: "ai", icon: "🤖", label: "AI Tools", premium: true },
    { id: "export", icon: "📦", label: "Export" }
  ];

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <button
        className="collapse-btn"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? "▶" : "◀"}
      </button>

      <div className="sidebar-logo">
        {!collapsed ? "EDITIFY" : "E"}
      </div>

      <div className="tool-list">
        {tools.map(tool => (
          <button
            key={tool.id}
            className={`tool ${activeTool === tool.id ? "active" : ""}`}
            onClick={() => setActiveTool(tool.id)}
          >
            <span className="tool-icon">{tool.icon}</span>

            {!collapsed && (
              <div className="tool-content">
                <span className="tool-label">
                  {tool.label}
                </span>

                {tool.premium && (
                  <span className="premium-badge">
                    PRO
                  </span>
                )}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;