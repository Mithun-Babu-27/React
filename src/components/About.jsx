import "../index.css";

function About() {
  return (
    <section id="about" className="section">
      {/* Background glow orb on the right side */}
      <div className="bg-glow-orb orb-secondary"></div>

      <div className="container about-grid">
        {/* Left Column: Descriptive text and brand story */}
        <div className="about-text-content">
          <h2>Empowering Future Developers</h2>
          <p style={{ marginBottom: "20px" }}>
            We believe that high-quality programming education should be practical,
            interactive, and modern. ApexLab was built by a community of industry experts
            to help beginners transition seamlessly into professional software developers.
          </p>
          <p style={{ marginBottom: "30px" }}>
            By focusing on core engineering principles, real-world full-stack development, 
            and hands-on portfolio projects, we guide you step-by-step through the process
            of learning, deploying, and launching web apps.
          </p>

          {/* Simple bullet achievements list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ color: "var(--color-accent)", fontWeight: "bold" }}>✓</span>
              <span>Structured curriculum designed for job readiness</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ color: "var(--color-accent)", fontWeight: "bold" }}>✓</span>
              <span>Comprehensive coverage of React, Node, Express & MongoDB</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ color: "var(--color-accent)", fontWeight: "bold" }}>✓</span>
              <span>1-on-1 expert mentorship & code reviews</span>
            </div>
          </div>
        </div>

        {/* Right Column: Statistics Grid */}
        {/* --- BEGINNER REACT CONCEPT: INLINE STYLES ---
            In React, inline styles are written as JavaScript objects rather than strings.
            So we write style={{ gridGap: '20px' }} instead of style="grid-gap: 20px;".
            Keys are camelCased (e.g. backgroundColor, fontSize). */}
        <div className="about-stats">
          <div className="glass-panel stat-card">
            <div className="stat-number">95%</div>
            <h4 style={{ margin: "5px 0" }}>Success Rate</h4>
            <p style={{ fontSize: "0.9rem" }}>Graduates land engineering roles</p>
          </div>

          <div className="glass-panel stat-card">
            <div className="stat-number">50+</div>
            <h4 style={{ margin: "5px 0" }}>Modules</h4>
            <p style={{ fontSize: "0.9rem" }}>Deep dive learning paths</p>
          </div>

          <div className="glass-panel stat-card">
            <div className="stat-number">10k+</div>
            <h4 style={{ margin: "5px 0" }}>Students</h4>
            <p style={{ fontSize: "0.9rem" }}>Trained and active globally</p>
          </div>

          <div className="glass-panel stat-card">
            <div className="stat-number">24/7</div>
            <h4 style={{ margin: "5px 0" }}>Support</h4>
            <p style={{ fontSize: "0.9rem" }}>Direct guidance from mentors</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;