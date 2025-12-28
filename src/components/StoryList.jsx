function StoryList({ stories, onOpen }) {
  return (
    <div className="story-list">
      {stories.map((story, index) => (
        <img
          key={story.id}
          src={story.image}
          alt="story"
          className="story-thumb"
          onClick={() => onOpen(index)}
        />
      ))}
    </div>
  );
}

export default StoryList;
