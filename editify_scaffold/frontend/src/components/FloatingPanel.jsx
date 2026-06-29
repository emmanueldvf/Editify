import React, { useState } from "react";

function FloatingPanel({ title, children }) {
  const [closed, setClosed] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  if (closed) return null;

  return (
    <div className="floating-panel">
      <div className="floating-header">
        <span className="panel-title">{title}</span>

        <div className="panel-buttons">
          <button
            className="panel-btn"
            onClick={() =>
              setCollapsed(!collapsed)
            }
          >
            {collapsed ? "▢" : "—"}
          </button>

          <button
            className="panel-btn close-btn"
            onClick={() => setClosed(true)}
          >
            ✕
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="floating-content">
          {children}
        </div>
      )}
    </div>
  );
}

export default FloatingPanel;