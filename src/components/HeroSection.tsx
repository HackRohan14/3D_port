"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero" id="hero">
      <div className="container hero-content">
        {/* Left Text */}
        <div>
          <div className="hero-badge animate-fadeUp">
            <span></span>
            Available for Freelance
          </div>
          <h1 className="hero-title animate-fadeUp delay-1">
            Hi, I&apos;m{" "}
            <span className="gradient-text">Raghuvansh</span>
            <br />
            I Build the Web
          </h1>
          <p className="hero-subtitle animate-fadeUp delay-2">
            Full-Stack Developer &amp; Creative Coder — crafting beautiful,
            performant digital experiences that leave a lasting impression.
          </p>
          <div className="hero-actions animate-fadeUp delay-3">
            <button
              id="hero-view-work-btn"
              className="btn btn-primary"
              onClick={() => scrollTo("projects")}
            >
              View My Work ↓
            </button>
            <button
              id="hero-contact-btn"
              className="btn btn-outline"
              onClick={() => scrollTo("contact")}
            >
              Get in Touch
            </button>
          </div>
          <div className="hero-stats animate-fadeUp delay-4">
            <div>
              <div className="hero-stat-value">1+</div>
              <div className="hero-stat-label">Year Learning</div>
            </div>
            <div>
              <div className="hero-stat-value">10+</div>
              <div className="hero-stat-label">Projects Built</div>
            </div>
            <div>
              <div className="hero-stat-value">24/7</div>
              <div className="hero-stat-label">Active Coding</div>
            </div>
          </div>
        </div>

        {/* Right 3D Scene */}
        <div className="hero-visual animate-fadeIn delay-2">
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
