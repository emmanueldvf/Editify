import React, { useState, useEffect } from "react";
import TimelineClip from "./TimelineClip";
import Playhead from "./Playhead";
import WaveformClip from "./WaveformClip";

const TRACKS = [
  "Video",
  "Overlay",
  "Audio"
];

function Timeline({ clips, setClips }) {
  const [zoom, setZoom] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [playhead, setPlayhead] = useState(0);

  useEffect(() => {
    let interval;

    if (playing) {
      interval = setInterval(() => {
        setPlayhead(prev => prev + 2);
      }, 30);
    }

    return () => clearInterval(interval);
  }, [playing]);

  function updateClip(id, updates) {
    setClips(prev =>
      prev.map(clip =>
        clip.id === id
          ? { ...clip, ...updates }
          : clip
      )
    );
  }

  return (
    <div className="timeline-wrapper">
      <div className="timeline-toolbar">
        <button
          className="timeline-btn"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? "Pause" : "Play"}
        </button>

        <button
          className="timeline-btn"
          onClick={() =>
            setZoom(z => Math.max(0.5, z - 0.1))
          }
        >
          −
        </button>

        <span>{Math.round(zoom * 100)}%</span>

        <button
          className="timeline-btn"
          onClick={() => setZoom(z => z + 0.1)}
        >
          +
        </button>
      </div>

      <div className="timeline-ruler">
        {Array.from({ length: 60 }).map((_, i) => (
          <span key={i}>{i}s</span>
        ))}
      </div>

      <div className="timeline-tracks">
        <Playhead position={playhead} />

        {TRACKS.map((track, index) => (
          <div
            key={track}
            className="track"
            style={{
              transform: `scaleX(${zoom})`,
              transformOrigin: "left"
            }}
          >
            <div className="track-label">
              {track}
            </div>

          {clips
  .filter(c => c.track === index)
  .map(clip =>
    clip.media.type.startsWith("audio") ? (
      <WaveformClip
        key={clip.id}
        clip={clip}
      />
    ) : (
      <TimelineClip
        key={clip.id}
        clip={clip}
        updateClip={() => {}}
      />
    )
  )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timeline;