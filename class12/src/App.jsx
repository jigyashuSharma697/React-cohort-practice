import React from "react";
import Home from "../page/Home";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import About from "../page/About";
import Contact from "../page/Contact";


const App = () => {
  return (
    <div>
      App
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;
