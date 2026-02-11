import React, { useEffect, useState } from 'react';

function Post() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div className='flex justify-center'>
      {posts.length > 0 ? (
        <div>
          {posts.map((item) => (
            <div key={item.id}> 
              <div className='flex gap-2 font-bold mt-3 mb-3'>
                <img className='h-8 w-8 rounded-full object-cover' src={item.userImage} alt="user" />
                <h5>{item.username}</h5>
              </div>
              
              <img 
                className='w-full h-auto object-cover rounded-sm' 
                src={item.postImage} 
                alt="post content"
              />

              <div className='flex mt-2 mb-2 gap-3'>
                
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={23}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={23}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
                </svg>
                
                
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={23}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
              </div>

              <div className='font-bold mb-2'>
                {item.likes} Likes
              </div>

              <div className='font-medium mb-8'>
                <p>{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 italic">Loading data from [JSON Server](https://github.com)...</div>
      )}
    </div>
  );
}

export default Post;

// //http://localhost:3000/posts
// http://localhost:3000/comments
// http://localhost:3000/users
// json-server --watch Db.json --port 3000