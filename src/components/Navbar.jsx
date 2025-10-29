
import React from "react";
import "./Navbar.css"; // optional CSS file
 function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">MyApp</div>
        <ul className="nav-menu">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/services">Services</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}
export default Navbar;