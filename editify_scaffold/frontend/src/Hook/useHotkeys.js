import { useEffect } from "react";

export default function useHotkeys() {
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.key === "z") {
        e.preventDefault();
        console.log("Undo");
      }

      if (e.code === "Space") {
        e.preventDefault();
        console.log("Play/Pause");
      }
    };

    window.addEventListener("keydown", handler);

    return () => {
      window.removeEventListener("keydown", handler);
    };
  }, []);
}