import React from 'react'
import SideBar from './components/SideBar'
import { Outlet } from 'react-router-dom'

const MainOutlet = () => {
  return (
    <div className='w-full h-screen bg-black text-white flex'>
    <SideBar />

    <Outlet />
    </div>
  )
}

export default MainOutlet