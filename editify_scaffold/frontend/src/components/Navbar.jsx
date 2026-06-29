import React, { useState } from "react";

function Navbar({
  onExport,
  onUndo,
  onRedo,
  onSave,
  isPremium = false
}) {
  const [showExportMenu, setShowExportMenu] = useState(false);

  const exportVideo = resolution => {
    if (
      (resolution === "1080p" || resolution === "4K")
      && !isPremium
    ) {
      alert("Upgrade to Pro for HD export");
      return;
    }

    onExport?.(resolution);
    setShowExportMenu(false);
  };

  return (
    <header className="navbar">
      <div className="logo">Editify Pro</div>

      <div className="nav-center">
        <button onClick={onUndo}>Undo</button>
        <button onClick={onRedo}>Redo</button>
        <button onClick={onSave}>Save</button>
      </div>

      <div className="nav-right">
        <button
          className="export-btn"
          onClick={() =>
            setShowExportMenu(prev => !prev)
          }
        >
          Export
        </button>

        {showExportMenu && (
          <div className="export-menu">
            <button onClick={() => exportVideo("720p")}>
              Export 720p
            </button>

            <button onClick={() => exportVideo("1080p")}>
              Export 1080p {!isPremium && "🔒"}
            </button>

            <button onClick={() => exportVideo("4K")}>
              Export 4K {!isPremium && "🔒"}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;