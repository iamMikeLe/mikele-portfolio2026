"use client";
import Link from "next/link";
import { useState } from "react";
import NavLinks from "./navLinks/NavLinks";

export default function Navbar() {
  const [isMenuActive, setIsMenuActive] = useState(false);
  return (
    <div className="hero-head">
      <nav className="navbar" aria-label="Main">
        <div className="container">
          <div className="navbar-brand">
            <Link href="/" className="navbar-item navbar-name">
              Mike Le - Praha
            </Link>
            <button
              type="button"
              className={`navbar-burger burger ${isMenuActive ? "is-active" : ""}`}
              aria-label="Menu"
              aria-expanded={isMenuActive}
              aria-controls="navbarMenu"
              onClick={() => setIsMenuActive(!isMenuActive)}
            >
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </button>
          </div>
          <NavLinks isMenuActive={isMenuActive} onNavigate={() => setIsMenuActive(false)} />
        </div>
      </nav>
    </div>
  );
}
