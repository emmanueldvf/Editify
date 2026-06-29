import React, { useState } from "react";
import Sidebar from "./Sidebar";
import PreviewBox from "./PreviewBox";
import Timeline from "./Timeline";
import MediaPanel from "./MediaPanel";

import { effectsList } from "../data/effects";
import { transitionsList } from "../data/transitions";

function DockLayout({
  activeTool,
  setActiveTool,
  mediaFiles,
  setMediaFiles,
  selectedMedia,
  setSelectedMedia,
  clips,
  setClips,
  addClipToTimeline
}) {
  const [selectedEffect, setSelectedEffect] = useState("none");
  const [selectedTransition, setSelectedTransition] = useState("cut");

  const [brightness, setBrightness] = useState(100);
  const [volume, setVolume] = useState(100);

  return (
    <div className="dock-layout">
      <Sidebar
        activeTool={activeTool}
        setActiveTool={setActiveTool}
      />

      {/* Smaller import panel */}
      <div className="left-panel">
        <MediaPanel
          mediaFiles={mediaFiles}
          setMediaFiles={setMediaFiles}
          setSelectedMedia={setSelectedMedia}
          addClipToTimeline={addClipToTimeline}
        />
      </div>

      {/* Center workspace */}
      <div className="main-workspace">
        <div className="preview-editor-wrapper">
          {/* Preview */}
          <div className="preview-side">
           <PreviewBox
  selectedMedia={selectedMedia}
  selectedEffect={selectedEffect}
  selectedTransition={selectedTransition}
  brightness={brightness}
  volume={volume}
/>
          </div>

          {/* Right editor panel */}
          <div className="editor-panel">
            <h3>Edit Panel</h3>

            <div className="slider-group">
              <label>Brightness</label>
              <input
                type="range"
                min="0"
                max="200"
                value={brightness}
                onChange={(e) =>
                  setBrightness(e.target.value)
                }
              />
            </div>

            <div className="slider-group">
              <label>Volume</label>
              <input
                type="range"
                min="0"
                max="200"
                value={volume}
                onChange={(e) =>
                  setVolume(e.target.value)
                }
              />
            </div>

            <button>Cut Clip</button>
            <button>Trim Clip</button>
            <button>Denoise Audio</button>
          </div>
        </div>

        <Timeline
          clips={clips}
          setClips={setClips}
        />
      </div>

      {/* Effects panel */}
      {activeTool === "effects" && (
        <div className="tool-panel">
          <h3>Effects</h3>
          <div className="effects-grid">
            {effectsList.map(effect => (
              <button
                key={effect.id}
                className="effect-card"
                onClick={() => {
                  if (effect.premium) {
                    alert("Upgrade to Editify Pro");
                    return;
                  }
                  setSelectedEffect(effect.id);
                }}
              >
                <div>{effect.name}</div>
                <small>
                  {effect.premium ? "🔒 PRO" : "Free"}
                </small>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Transitions panel */}
      {activeTool === "transitions" && (
        <div className="tool-panel">
          <h3>Transitions</h3>
          <div className="effects-grid">
            {transitionsList.map(transition => (
              <button
                key={transition.id}
                className="effect-card"
                onClick={() => {
                  if (transition.premium) {
                    alert("Upgrade to Editify Pro");
                    return;
                  }
                  setSelectedTransition(
                    transition.id
                  );
                }}
              >
                <div>{transition.name}</div>
                <small>
                  {transition.premium ? "🔒 PRO" : "Free"}
                </small>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Audio studio */}
      {activeTool === "audio" && (
        <div className="tool-panel">
          <h3>Audio Studio</h3>

          <div className="slider-group">
            <label>Volume</label>
            <input type="range" min="0" max="200" />
          </div>

          <div className="slider-group">
            <label>Bass</label>
            <input type="range" min="-100" max="100" />
          </div>

          <div className="slider-group">
            <label>Denoise</label>
            <input type="range" min="0" max="100" />
          </div>
        </div>
      )}
    </div>
  );
}

export default DockLayout;