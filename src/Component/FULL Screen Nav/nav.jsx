
import React, { useState } from "react";
import { Link } from "react-router-dom";
import './nav.css';

const Nav = () => {
  const [isOpen, setOpen] = useState(false);

  const toggleMenu = () => {
    setOpen((prev) => {
      const nextState = !prev;
      document.body.style.overflow = nextState ? 'hidden' : 'auto';
      return nextState;
    });
  };

  return (
    <section className="bg-grid">
   <nav className="nav-wrapper">
  <div className="top-bar">
    <div className="logo">LOGO</div>
    <button className="menu-btn" onClick={toggleMenu}>
      {isOpen ? "CLOSE" : "MENU"}
    </button>
  </div>

  {isOpen && (
    <div className="fullscreen-overlay">
      <div className="overlay-content">
        {/* Bam pashe image thakbe */}
        <div className="section-one">
        <div className="nav-image">
          <img 
            src="https://i.pinimg.com/736x/ab/96/26/ab9626e6c7591560b25687c1cca1c918.jpg" 
            alt="Nav Illustration"
          />
        </div>
        <div className="one-text">
<h3 className="text-[20px] pt-[5px] pb-[5px] font-dirty ">Case Study</h3>
<p className="text-[30px] font-dirty ">We help developer<br></br> in learning new thing </p>
        </div>
        </div>
        
        {/* Dan pashe links thakbe */}
        <ul className="nav-links">
          <li className="link"><Link to="/" className="anchor" onClick={toggleMenu}>Home</Link></li>
          <li className="link"><Link to="/social" className="anchor" onClick={toggleMenu}>SOCIAL</Link></li>
          <li className="link"><Link to="/work" className="anchor" onClick={toggleMenu}>Case Studies</Link></li>
          <li className="link"><Link to="/contact" className="anchor" onClick={toggleMenu}>Contact</Link></li>
        </ul>
      </div>
    </div>
  )}
</nav>
</section>
  );
};

export default Nav;