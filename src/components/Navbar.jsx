import React from 'react'
import { NavLink } from 'react-router'


function Navbar() {
  return (
    <div>
        <div className="logo">
            <NavLink to='/'>KP</NavLink>
        </div>
        <div className="navlink">
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/about'>About</NavLink>
            <NavLink to='/projects'>Projects</NavLink>
            <NavLink to='/contact'>Contact</NavLink>
        </div>
    </div>
  )
}

export default Navbar