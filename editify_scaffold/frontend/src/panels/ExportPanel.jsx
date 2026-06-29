// Editify scaffold
import React, { useState } from "react";
import { exportVideo } from "../engines/ffmpegEngine";

function ExportPanel({ selectedMedia }) {
  const [progress, setProgress] = useState(0);
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    if (!selectedMedia) {
      alert("Select a video first");
      return;
    }

    setExporting(true);

    try {
      const outputUrl = await exportVideo(
        selectedMedia.file,
        setProgress
      );

      const a = document.createElement("a");
      a.href = outputUrl;
      a.download = "editify-export.mp4";
      a.click();
    } catch (err) {
      console.error(err);
      alert("Export failed");
    }

    setExporting(false);
  };

  return (
    <div>
      <h2>Export</h2>

      <button onClick={handleExport}>
        Start Export
      </button>

      {exporting && (
        <p>Rendering... {progress}%</p>
      )}
    </div>
  );
}

export default ExportPanel;