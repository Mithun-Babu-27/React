import "../index.css";

// --- BEGINNER REACT CONCEPT: JSX ATTRIBUTES ---
// In React JSX, we use 'className' instead of 'class' because 'class' is a 
// reserved keyword in JavaScript.
function Hero() {
  return (
    <section id="home" className="section">
      <div className="container hero">
        {/* Left Column: Heading and Call to Action */}
        <div className="hero-content">
          <h1>Learn Web Development Step by Step</h1>
          <p>
            Welcome to ApexLab. We offer simple, beginner-friendly resources
            to help you understand HTML, CSS, JavaScript, and React. Start your coding 
            journey with us today!
          </p>
          <div className="hero-buttons">
            <a href="#mission-vision" className="btn btn-primary">
              Learn More
            </a>
            <a href="#footer" className="btn btn-secondary">
              Get Started
            </a>
          </div>
        </div>

        {/* Right Column: Visual illustration */}
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
            alt="Coding on a laptop"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;