import React from "react";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-inner">
        <div className="hero-content">
          <h1>Hit Your Target IELTS Band — Faster.</h1>
          <p className="lead">
            Personalized coaching, realistic mock tests and AI feedback to increase your score.
          </p>

          <div className="hero-cta">
            <button className="btn primary">Get Started</button>
            <a href="#features" className="btn ghost">Our Programs</a>
          </div>

          <div className="stats">
            <div className="stat">
              <strong>1500+</strong>
              <span>Students</span>
            </div>
            <div className="stat">
              <strong>8.2</strong>
              <span>Avg Band</span>
            </div>
            <div className="stat">
              <strong>95%</strong>
              <span>Satisfaction</span>
            </div>
          </div>
        </div>

        <div className="hero-image" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80&auto=format&fit=crop"
            alt="Students studying together"
          />
        </div>
      </div>
    </section>
  );
}
