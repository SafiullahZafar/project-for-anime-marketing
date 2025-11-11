import React from 'react'
import '../App.css'
import { NavLink } from 'react-router-dom'
const NavBar = () => {
  return (
    <nav className='gap-4 Text items-center justify-between py-4 px-8 relative flex bg-gray-800/50 backdrop-blur-md text-white text-lg '>
        <div className='flex gap-4 Gap'>
      <NavLink to='/'  className={({ isActive }) =>
            `btn-glow  rounded-md  ${isActive ? 'active-glow' : ''}`
          }><button className='btnstyle'>Home</button></NavLink>
      <NavLink to='/channel' className={({ isActive }) =>
            `btn-glow  rounded-md  ${isActive ? 'active-glow' : ''}`
          }><button className='btnstyle'>Channel</button></NavLink>
      <NavLink to='/shorts'  className={({ isActive }) =>
            `btn-glow  rounded-md  ${isActive ? 'active-glow' : ''}`
          }><button className='btnstyle'>Shorts</button></NavLink>
      </div>
      <div className='flex gap-4 Gap'>
       <NavLink to={'/login'}  className={({ isActive }) =>
            `btnL-glow  rounded-md ${isActive ? 'activate-glow' : ''}`
          }><button className='btnstyleL'>Logout</button></NavLink>
      </div>
    </nav>
  )
}

export default NavBar
