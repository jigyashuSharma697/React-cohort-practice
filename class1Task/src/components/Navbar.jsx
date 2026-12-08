import React from 'react'
import './Navbar.scss'

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">Horizon Courts</div>

      <nav className="nav-links">
        <a href="#about" className="active">About Us</a>
        <a href="#services">Services</a>
        <a href="#coaches">Coaches</a>
        <a href="#events">Events</a>
        <a href="#contacts">Contacts</a>
      </nav>

      <button className="book-btn">
        Book now <span>↗</span>
      </button>
    </header>
  )
}

export default Navbar