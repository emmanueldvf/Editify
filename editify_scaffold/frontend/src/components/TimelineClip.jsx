import React from "react";

function TimelineClip({ clip }) {
  return (
    <div
      className="timeline-clip"
      style={{
        position: "absolute",
        left: clip.x || 20,
        top: 10,
        width: clip.width || 200,
        height: 50
      }}
    >
      <div className="clip-thumbnail"></div>
      <span>{clip.name}</span>
    </div>
  );
}

export default TimelineClip;