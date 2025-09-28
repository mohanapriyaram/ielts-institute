import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-inner">
        <div className="footer-col">
          <h3>IELTS Institute</h3>
          <p>Helping students reach their international goals since 2024.</p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>Email: xyz@ieltsinstitute.com</p>
          <p>Phone: +91 1234567890</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="#features">Programs</a>
          <a href="#testimonials">Testimonials</a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} IELTS Institute — All rights reserved.
      </div>
    </footer>
  );
}
