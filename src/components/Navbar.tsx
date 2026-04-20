"use client";

import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#" className="navbar-logo" id="nav-logo">
          &lt;Raghuvansh /&gt;
        </a>
        <ul className="navbar-links">
          <li><a href="#about" id="nav-about" onClick={(e) => { e.preventDefault(); scrollTo("about"); }}>About</a></li>
          <li><a href="#skills" id="nav-skills" onClick={(e) => { e.preventDefault(); scrollTo("skills"); }}>Skills</a></li>
          <li><a href="#projects" id="nav-projects" onClick={(e) => { e.preventDefault(); scrollTo("projects"); }}>Projects</a></li>
          <li><a href="#contact" id="nav-contact" onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}>Contact</a></li>
        </ul>
        <button
          id="nav-hire-btn"
          className="btn btn-primary navbar-cta"
          onClick={() => scrollTo("contact")}
        >
          Hire Me ✦
        </button>
      </div>
    </nav>
  );
}
