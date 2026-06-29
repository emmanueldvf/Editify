export function splitClip(clips, clipId) {
  const clip = clips.find(c => c.id === clipId);
  if (!clip) return clips;

  const half = clip.width / 2;

  const leftClip = {
    ...clip,
    id: Date.now()
  };

  leftClip.width = half;

  const rightClip = {
    ...clip,
    id: Date.now() + 1,
    x: clip.x + half,
    width: half
  };

  return clips.flatMap(c => {
    if (c.id !== clipId) return [c];
    return [leftClip, rightClip];
  });
}