import React from "react";
import "../styles/Features.css";

export default function Features() {
  const cards = [
    {
      title: "Speaking Practice",
      desc: "One-on-one speaking sessions with structured feedback.",
      emoji: "🗣️"
    },
    {
      title: "Mock Tests",
      desc: "Real exam simulations with timed sections and review.",
      emoji: "📝"
    },
    {
      title: "AI Band Score",
      desc: "Instant AI scoring and detailed analytics per skill.",
      emoji: "🤖"
    },
    {
      title: "Study Materials",
      desc: "Updated notes, model answers, and strategy guides.",
      emoji: "📚"
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <h2>What We Offer</h2>
        <div className="card-grid">
          {cards.map((c) => (
            <div key={c.title} className="feature-card">
              <div className="badge">{c.emoji}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
