import { useState } from "react";
import "../index.css";

function Footer() {
  // --- BEGINNER REACT CONCEPT: CONTROLLED COMPONENT ---
  // We manage the input field value using React state.
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Form submission handler
  const handleSubscribe = (e) => {
    // Prevent the default form behavior (which reloads the page)
    e.preventDefault();

    if (email) {
      setIsSubscribed(true);
      setEmail(""); // Reset input field
    }
  };

  return (
    <footer id="footer" className="footer">
      <div className="container">
        {/* Footer Grid */}
        <div className="footer-grid">
          {/* Column 1: Brand details */}
          <div className="footer-col">
            <h4>ApexLab</h4>
            <p>Simple coding tutorials and guides for beginner developers.</p>
          </div>

          {/* Column 2: Link list */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#mission-vision">Mission & Vision</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter sign up */}
          <div className="footer-col footer-newsletter">
            <h4>Newsletter</h4>
            <p>Sign up to receive our weekly coding tips directly in your inbox.</p>

            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>

            {/* Show success message if user clicks subscribe */}
            {isSubscribed && (
              <p className="newsletter-success">
                ✓ Thank you for subscribing!
              </p>
            )}
          </div>
        </div>

        {/* Footer Bottom copyright bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} ApexLab. All rights reserved.</p>
          <p>Created by ApexLab Team</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
