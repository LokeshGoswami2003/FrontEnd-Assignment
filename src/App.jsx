import { useEffect, useState } from "react";
import StoryList from "./components/StoryList";
import StoryViewer from "./components/StoryViewer";

function App() {
  const [stories, setStories] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    fetch("/stories.json")
      .then((res) => res.json())
      .then((data) => setStories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <StoryList stories={stories} onOpen={setActiveIndex} />

      {activeIndex !== null && (
        <StoryViewer
          stories={stories}
          startIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  );
}

export default App;
