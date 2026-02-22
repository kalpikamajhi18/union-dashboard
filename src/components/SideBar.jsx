import React from 'react'
import { LuLayoutDashboard } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";
import { FaUsersRays } from "react-icons/fa6";
import { GiMoneyStack } from "react-icons/gi";
import { IoMdSettings } from "react-icons/io";
import { MdContactPage } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { Link } from 'react-router-dom';
const SideBar = () => {
  return (
    <>
      <div className='w-[20%] h-screen bg-neutral-700 relative'>
        <div className='w-full flex items-center justify-center'>
            <img src="./unionlogo.png" alt=""  className='w-[50%]'/>
        </div>
        <ul className='text-2xl flex flex-col gap-4'>
              <li className='w-full flex gap-2 items-center cursor-pointer px-10 py-2 bg-[#2370F2] text-amber-50'><LuLayoutDashboard /> Dashboard</li>
             <Link to="/profile"> <li className='w-full flex gap-2 items-center cursor-pointer px-10 py-2  text-amber-50'><CgProfile /> Profile</li></Link>
            <Link to= "/user">  <li className='w-full flex gap-2 items-center cursor-pointer px-10 py-2  text-amber-50'><FaUsersRays /> Users</li></Link>
              <li className='w-full flex gap-2 items-center cursor-pointer px-10 py-2  text-amber-50'><GiMoneyStack /> Income</li>
              <li className='w-full flex gap-2 items-center cursor-pointer px-10 py-2  text-amber-50'><IoMdSettings /> Setting</li>
              <li className='w-full flex gap-2 items-center cursor-pointer px-10 py-2  text-amber-50'><MdContactPage /> Contact</li>
              
        </ul>
        <div className='w-full cursor-pointer px-10 py-2 text-amber-50 bg-red-500 text-2xl absolute bottom-0'>
            <a href="" className='flex gap-2 items-center'><BiLogOut /> Logout</a>
        </div>
        </div> 
    </>
  )
}

export default SideBar