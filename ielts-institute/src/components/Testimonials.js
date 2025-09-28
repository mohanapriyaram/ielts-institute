import React from "react";
import "../styles/Testimonials.css";

export default function Testimonials() {
  const items = [
    { text: "I improved from Band 6 to Band 7.5 in 8 weeks — the mock tests were the best.", author: "Rahul K." },
    { text: "Teachers are so supportive; the AI feedback highlighted my weak grammar areas.", author: "Priya S." },
    { text: "Great practice materials and flexible batch timings.", author: "Aisha M." }
  ];

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <h2>Student Reviews</h2>
        <div className="testimonial-list">
          {items.map((t, i) => (
            <div key={i} className="testimonial-card">
              <p className="quote">“{t.text}”</p>
              <h4>{t.author}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
