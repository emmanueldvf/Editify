import React, { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

function WaveformClip({ clip }) {
  const waveformRef = useRef(null);

  useEffect(() => {
    if (!waveformRef.current) return;

    waveformRef.current.innerHTML = "";

    const wave = WaveSurfer.create({
      container: waveformRef.current,
      height: 60,
      waveColor: "#4f8cff",
      progressColor: "#7a5cff",
      cursorColor: "red",
      barWidth: 2,
      responsive: true
    });

    if (clip.media?.url) {
      wave.load(clip.media.url);
    }

    return () => wave.destroy();
  }, [clip]);

  return (
    <div className="waveform-clip">
      <div ref={waveformRef}></div>
    </div>
  );
}

export default WaveformClip;