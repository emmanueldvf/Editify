import React from "react";

function AudioStudio() {
  return (
    <div className="audio-studio">
      <h3>Audio Studio</h3>

      <label>Volume</label>
      <input type="range" min="0" max="100" />

      <label>Fade In</label>
      <input type="range" min="0" max="100" />

      <label>Fade Out</label>
      <input type="range" min="0" max="100" />
    </div>
  );
}

export default AudioStudio;