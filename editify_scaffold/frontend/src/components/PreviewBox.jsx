import React, { useEffect, useRef } from "react";
import TextOverlay from "./TextOverlay";
import { applyEffects } from "../engines/effectsEngine";
import { applyTransition } from "../engines/transitionsEngine";

function PreviewBox({
  selectedMedia,
  selectedEffect = "none",
  selectedTransition = "cut",
  brightness = 100,
  volume = 100
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume / 100;
    }
  }, [volume]);

  if (!selectedMedia) {
    return (
      <div className="preview-box">
        <div className="empty-preview">
          Upload media
        </div>
      </div>
    );
  }

  const style = {
    ...applyEffects({}, selectedEffect),
    filter: `brightness(${brightness}%)`
  };

  const transitionClass =
    applyTransition(selectedTransition);

  return (
    <div className="preview-box">
      {selectedMedia.type.startsWith("image") && (
        <div style={{ position: "relative" }}>
          <img
            src={selectedMedia.url}
            alt=""
            className={`preview-media ${transitionClass}`}
            style={style}
          />

          <TextOverlay text="Editify Title" />
        </div>
      )}

      {selectedMedia.type.startsWith("video") && (
        <video
          ref={videoRef}
          src={selectedMedia.url}
          controls
          className={`preview-media ${transitionClass}`}
          style={style}
        />
      )}
    </div>
  );
}

export default PreviewBox;