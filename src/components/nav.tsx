import React from 'react'
import "../components/nav.css";
import logo from "../assets/logo.png";

const Nav = () => {
  return (
    <nav>
        <div className='nav-logo'>
            <img src={logo} alt='Ofada and More logo' />
        </div>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#order">Order Online</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Nav
