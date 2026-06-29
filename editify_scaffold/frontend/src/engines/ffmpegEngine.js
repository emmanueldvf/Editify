import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile } from "@ffmpeg/util";

let ffmpeg = null;

export async function initFFmpeg() {
  if (ffmpeg) return ffmpeg;

  ffmpeg = new FFmpeg();

  await ffmpeg.load();

  return ffmpeg;
}

export async function exportVideo(file, onProgress) {
  const ffmpeg = await initFFmpeg();

  ffmpeg.on("progress", ({ progress }) => {
    if (onProgress) {
      onProgress(Math.round(progress * 100));
    }
  });

  await ffmpeg.writeFile(
    "input.mp4",
    await fetchFile(file)
  );

  await ffmpeg.exec([
    "-i",
    "input.mp4",
    "-c:v",
    "libx264",
    "-preset",
    "ultrafast",
    "output.mp4"
  ]);

  const data = await ffmpeg.readFile("output.mp4");

  const blob = new Blob([data.buffer], {
    type: "video/mp4"
  });

  return URL.createObjectURL(blob);
}