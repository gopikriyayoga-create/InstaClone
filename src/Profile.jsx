import React, { useEffect, useState } from 'react'
import axios, { Axios } from 'axios'


function Profile() {

   const [profile, setProfile] = useState(null);

   const [followers, setFollowers] = useState([]);

   const [unfollow, setUnfollow] = useState(0);

   useEffect(()=>{
    axios.get('http://localhost:3000/currentUser')
    .then(data=>{setProfile(data.data);console.log(data)})
    .catch(err=>console.log(err))

    axios.get('http://localhost:3000/followers')
    .then(data => setFollowers(data.data))
    .catch(err=>console.log(err))

   },[unfollow])

   function HandleOnChange(e){
    setProfile(prev=>({
      ...prev,
      [e.target.name] : e.target.value
    }))
   }

   const handleUpdate = async () => {
    axios.put('http://localhost:3000/currentUser',profile)
    .then(console.log("Updated"))
    .catch(err=>console.log(err))
    
   }

   const handleUnfollow = async(id)=>{
    axios.delete(`http://localhost:3000/followers/${id}`)
    .then(alert("unfollowed"))
    .then(setUnfollow(!unfollow))
    .catch(err=>console.log(err))
   }



  return (
    <div className='m-5'>
        {profile ? (
            <div className='grid'>
                <img src={profile.avatar} alt="img" className='profile rounded-4xl w-15 h-15' />
               <h5>{profile.username}</h5>
               
             <input type="text"
                    value={profile.username}
                    name='username' className='border p-2 my-4 w-70'
                    onChange={HandleOnChange}
                    />

              <input type="text"
                      value={profile.avatar}
                       name='profile_pic' className='border p-2 w-70' 
                       onChange={HandleOnChange}
                       />

                       <button className='p-2 font-bold text-white my-4 w-30 bg-blue-600 cursor-pointer'
                       onClick={handleUpdate}>Update</button>

            </div>
        ) : ( 
        
          <div>

            Loading Profile...

        </div> )}

       {followers.length > 0 ? (
           followers.map(follower =>(
            <div key={follower.id}>
                 {follower.username}
                 <button className='p-2 rounded-md font-md text-white my-4 w-30 bg-blue-600 m-5 cursor-pointer'
                 onClick={()=>{handleUnfollow(follower.id)}}>Unfollow</button>
            </div>
           ))
       ):(
        <div>Loading followers...</div>
       )}
         

        </div>
  )
}

export default Profile