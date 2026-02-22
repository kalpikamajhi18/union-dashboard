import React from 'react'
import { Outlet } from 'react-router-dom'

const Users = () => {
  return (
   <div className='w-full h-screen bg-blue-200 text-white flex'>
     <div>hello from users</div>
     <Outlet/>
   </div>
  )
}

export default Users