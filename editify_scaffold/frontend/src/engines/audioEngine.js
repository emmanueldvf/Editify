export async function extractWaveform(file) {
  const audioContext = new AudioContext();

  const arrayBuffer = await file.arrayBuffer();
  const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

  const raw = audioBuffer.getChannelData(0);

  const samples = 120;
  const blockSize = Math.floor(raw.length / samples);

  const filtered = [];

  for (let i = 0; i < samples; i++) {
    let sum = 0;

    for (let j = 0; j < blockSize; j++) {
      sum += Math.abs(raw[(i * blockSize) + j]);
    }

    filtered.push((sum / blockSize) * 120);
  }

  return filtered;
}
