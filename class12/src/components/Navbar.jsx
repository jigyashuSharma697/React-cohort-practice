import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-sky-400 font-bold underline"
      : "text-zinc-300 hover:text-white transition-colors";

  return (
    <nav className="flex items-center justify-around px-6 py-4 bg-zinc-900 border-b border-zinc-800">
      <NavLink to="/" end className={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" className={linkStyle}>
        About
      </NavLink>
      <NavLink to="/contact" className={linkStyle}>
        Contact
      </NavLink>
    </nav>
  );
};

export default Navbar;
