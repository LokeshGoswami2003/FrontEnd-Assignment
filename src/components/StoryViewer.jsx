import { useEffect, useRef, useState } from "react";

function StoryViewer({ stories, startIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [loading, setLoading] = useState(true);
  const timerRef = useRef(null);

  const goNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex((i) => i + 1);
      setLoading(true);
    } else {
      onClose();
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
      setLoading(true);
    }
  };

  useEffect(() => {
    timerRef.current = setTimeout(goNext, 5000);
    return () => clearTimeout(timerRef.current);
  }, [currentIndex]);

  return (
    <div className="viewer">
      <div className="progress-container">
        {stories.map((_, i) => (
          <div key={i} className="progress-bar">
            <div
              className={`progress-fill ${
                i < currentIndex
                  ? "completed"
                  : i === currentIndex
                  ? "active"
                  : ""
              }`}
            />
          </div>
        ))}
      </div>
      {loading && <div className="loader">Loading...</div>}

      <img
        key={currentIndex}
        src={stories[currentIndex].image}
        className="story-image"
        onLoad={() => setLoading(false)}
        alt="story"
      />

      <div className="tap left" onClick={goPrev} />
      <div className="tap right" onClick={goNext} />
    </div>
  );
}

export default StoryViewer;
