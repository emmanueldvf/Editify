import React from "react";

function TextOverlay({
  text,
  x = 100,
  y = 100,
  fontSize = 32,
  color = "#ffffff"
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontSize,
        color,
        fontWeight: "bold",
        textShadow: "2px 2px 5px black"
      }}
    >
      {text}
    </div>
  );
}

export default TextOverlay;
