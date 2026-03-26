import React from 'react'
import "./Navbar.css"
import { NavLink } from 'react-router-dom'
import { Button } from '@mui/material'

function Navbar() {
  return (
    <>
    <nav>
        <div className="container">
            <img src="/imgs/logo.svg" alt="" />
            <ul>
                <li><NavLink to={"/"}>Home</NavLink></li>
                <li><NavLink to={"/about"}>About</NavLink></li>
                <li><NavLink to={"/location"}>Location</NavLink></li>
                <li><NavLink to={"/careers"}>Careers</NavLink></li>
                
            </ul>
            <Button className="btn" variant="contained">Get Scootin</Button>
        </div>
    </nav>
    </>
  )
}

export default Navbar