import React from 'react'
import Sidebar from './Sidebar'
import Feed from './feed'
import Suggestions from './suggestions'



function App() {
  return (
    <div className='flex h-dvh'>
      
      <div className='w-50'><Sidebar/>
      </div>

      <div className='w-260'>
        <Feed/>
      </div>

      <div className='w-110'>
        <Suggestions/>
      </div>

    </div>
  )
}

export default App