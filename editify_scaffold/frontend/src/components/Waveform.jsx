import React, { useEffect, useRef } from "react";
import WaveSurfer from "wavesurfer.js";

function Waveform({ audioUrl }) {
  const containerRef = useRef(null);
  const waveRef = useRef(null);

  useEffect(() => {
    if (!audioUrl || !containerRef.current) return;

    if (waveRef.current) {
      waveRef.current.destroy();
    }

    waveRef.current = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#666",
      progressColor: "#4f46e5",
      height: 80,
      responsive: true,
      barWidth: 2,
      barGap: 1,
      cursorWidth: 2
    });

    waveRef.current.load(audioUrl);

    return () => {
      waveRef.current?.destroy();
    };
  }, [audioUrl]);

  return <div ref={containerRef}></div>;
}

export default Waveform;