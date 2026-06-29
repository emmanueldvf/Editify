import React, { useState } from "react";
import Navbar from "./components/Navbar";
import DockLayout from "./components/DockLayout";

function App() {
  const [activeTool, setActiveTool] = useState("media");
  const [mediaFiles, setMediaFiles] = useState([]);
  const [selectedMedia, setSelectedMedia] = useState(null);

  // Timeline clips
  const [clips, setClips] = useState([]);

  // Premium state
  const [isPremium, setIsPremium] = useState(false);

  // History for Undo / Redo
  const [history, setHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);

  function saveHistory(newClips) {
    setHistory(prev => [...prev, clips]);
    setRedoStack([]);
    setClips(newClips);
  }

  function addClipToTimeline(media, track = 0) {
    const newClip = {
      id: Date.now(),
      name: media.name,
      track,
      x: 20,
      y: 0,
      width: 200,
      media
    };

    saveHistory([...clips, newClip]);
  }

  function handleUndo() {
    if (!history.length) return;

    const previous = history[history.length - 1];

    setRedoStack(prev => [...prev, clips]);
    setClips(previous);
    setHistory(prev => prev.slice(0, -1));
  }

  function handleRedo() {
    if (!redoStack.length) return;

    const restored = redoStack[redoStack.length - 1];

    setHistory(prev => [...prev, clips]);
    setClips(restored);
    setRedoStack(prev => prev.slice(0, -1));
  }

  function handleSave() {
    const projectData = {
      mediaFiles,
      clips,
      activeTool
    };

    localStorage.setItem(
      "editify-project",
      JSON.stringify(projectData)
    );

    alert("Project saved!");
  }

  function handleExport(resolution) {
    if (
      (resolution === "1080p" || resolution === "4K") &&
      !isPremium
    ) {
      alert("Upgrade to Pro for HD export");
      return;
    }

    console.log("Exporting project at:", resolution);

    const exportData = {
      clips,
      resolution
    };

    fetch("http://localhost:5000/export", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(exportData)
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        alert("Export started");
      })
      .catch(err => {
        console.error(err);
        alert("Export failed");
      });
  }

  return (
    <div className="app">
      <Navbar
        onExport={handleExport}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onSave={handleSave}
        isPremium={isPremium}
      />

      <DockLayout
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        mediaFiles={mediaFiles}
        setMediaFiles={setMediaFiles}
        selectedMedia={selectedMedia}
        setSelectedMedia={setSelectedMedia}
        clips={clips}
        setClips={setClips}
        addClipToTimeline={addClipToTimeline}
      />
    </div>
  );
}

export default App;