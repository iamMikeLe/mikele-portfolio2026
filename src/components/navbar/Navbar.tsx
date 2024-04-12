"use client";
import { useState } from "react";
import NavLinks from "./navLinks/NavLinks";

export default function Navbar() {
  const [isMenuActive, setIsMenuActive] = useState(false);
  return (
    <div className="hero-head">
      <nav className="navbar">
        <div className="container">
          <div className="navbar-brand">
            <span
              className={`navbar-burger burger ${
                isMenuActive ? "is-active" : ""
              }`}
              data-target="navbarMenu"
              onClick={() => setIsMenuActive(!isMenuActive)}
            >
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>
          <NavLinks isMenuActive={isMenuActive} />
        </div>
      </nav>
    </div>
  );
}
