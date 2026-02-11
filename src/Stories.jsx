import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';


function Stories() {
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/stories")
      .then((res) => res.json())
      .then((data) => setStories(data))
      .catch((err) => console.log(err));
  }, []);

  const total = stories.length;

  return (
    <div className="h-24 m-4 flex items-center gap-4 overflow-x-auto">
      {stories.length > 0 ? (
        stories.map((story) => (
          <div
            key={story.id}
            className="flex flex-col items-center cursor-pointer"
            onClick={() => navigate(`/story/${story.id}/${total}`)}
          >
            <img
              className="h-14 w-14 rounded-full object-cover border-2 border-pink-500"
              src={story.userImage}
              alt="dp"
            />
            <p className="text-xs truncate w-16 text-center">
              {story.username}
            </p>
          </div>
        ))
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Stories;
