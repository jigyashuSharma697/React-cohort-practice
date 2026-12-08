import React from "react";
import "./components/Navbar";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">Ashu.dev</div>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      <button className="nav-btn">Hire Me</button>
    </nav>
  );
};

export default Navbar;
