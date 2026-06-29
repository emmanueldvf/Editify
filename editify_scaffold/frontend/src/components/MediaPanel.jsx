import React from "react";

function MediaPanel({
  mediaFiles,
  setMediaFiles,
  setSelectedMedia,
  addClipToTimeline
}) {
  const uploadMedia = e => {
    const files = Array.from(e.target.files);

    const formatted = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      file,
      type: file.type,
      url: URL.createObjectURL(file)
    }));

    setMediaFiles(prev => [...prev, ...formatted]);
  };

  return (
    <div className="media-panel">
      <input
        type="file"
        multiple
        accept="image/*,video/*,audio/*"
        onChange={uploadMedia}
      />

      <div className="media-list">
        {mediaFiles.map(media => (
          <div
            key={media.id}
            className="media-item"
          >
            <span
              onClick={() => setSelectedMedia(media)}
            >
              {media.name}
            </span>

            <button
              onClick={() => {
                setSelectedMedia(media);
                addClipToTimeline(media, 0);
              }}
            >
              Add to Timeline
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MediaPanel;