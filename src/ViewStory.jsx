import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';

function ViewStory() {
  const { id, tot } = useParams();
  const navigate = useNavigate();
  const [story, setStory] = useState(null);

  const index = Number(id.split('_')[1]);
  const total = Number(tot);

  // bounds protection
  useEffect(() => {
    if (index < 1 || index > total) {
      navigate('/');
    }
  }, [index, total, navigate]);

  // fetch
  useEffect(() => {
    fetch(`http://localhost:3000/stories/${id}`)
      .then(res => res.json())
      .then(setStory)
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (!story) return <div>Loading...</div>;

  return (
    <div className="flex justify-center items-center">
      {index > 1 && (
        <Link to={`/story/story_${index - 1}/${total}`}>◀</Link>
      )}

      <img src={story.storyImage} alt="story" className="h-dvh" />

      {index < total && (
        <Link to={`/story/story_${index + 1}/${total}`}>▶</Link>
      )}
    </div>
  );
}

export default ViewStory;
