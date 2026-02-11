import axios from "axios";
import React, { useEffect, useState } from "react";

function Suggestions() {
  const [currentUser, setCurrentUser] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);

  useEffect(() => {
    
    fetch("http://localhost:3000/currentUser")
      .then(res => res.json())
      .then(setCurrentUser);

    
    fetch("http://localhost:3000/followers")
      .then(res => res.json())
      .then(setFollowers);
  }, []);

  
  const toggleFollow = (id) => {
    setFollowing(prev =>
      prev.includes(id)
        ? prev.filter(x => x !== id)
        : [...prev, id]
    );
  };

  const handleFlow = async (user) => {
  try {
    if (following.includes(user.id)) {
     
      await axios.delete(`http://localhost:3000/followers/${user.id}`);
    } else {
      
      await axios.post("http://localhost:3000/followers", user);
    }

    toggleFollow(user.id);
  } catch (err) {
    console.log(err);
  }
};


  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md p-6 space-y-6">

        
        {currentUser && (
          <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
            <div className="flex items-center gap-3">
              <img
                src={currentUser.avatar}
                alt=""
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold text-sm">
                  {currentUser.username}
                </p>
                <p className="text-xs text-gray-400">
                  {currentUser.bio}
                </p>
              </div>
            </div>

            <button className="text-blue-500 text-sm font-semibold">
              Switch
            </button>
          </div>
        )}

        
        <div className="flex justify-between text-sm font-semibold text-gray-500">
          <p>Suggestions for you</p>
          <button className="text-black">See All</button>
        </div>

        
        <div className="space-y-3">
          {followers
  .filter((user) => !following.includes(user.id))
  .map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="flex items-center gap-3">
                <img
                  src={user.userImage}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold">
                    {user.username}
                  </p>
                  <p className="text-xs text-gray-400">
                    Suggested for you
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleFlow(user)}
                className={`text-sm font-semibold cursor-pointer ${
                  following.includes(user.id)
                    ? "text-gray-500"
                    : "text-blue-500"
                }`}
              >
                {following.includes(user.id)
                  ? "Following"
                  : "Follow"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Suggestions;
