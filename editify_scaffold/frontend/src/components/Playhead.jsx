import React from "react";

function Playhead({ position }) {
  return (
    <div
      className="playhead"
      style={{ left: `${position}px` }}
    />
  );
}

export default Playhead;