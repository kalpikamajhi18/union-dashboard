import React from 'react'
import { Outlet } from 'react-router-dom'

const Profile = () => {
  return (
    <div className='w-full h-screen bg-amber-300 text-white flex'>
    <div>hello from profile</div>
    <Outlet/>
    </div>
  )
}

export default Profile