import { useState } from "react";
import "../index.css";

function MissionVision() {
  // --- BEGINNER REACT CONCEPT: useState HOOK ---
  // useState lets us add state to a functional component.
  // 'activeTab' stores the current tab name (either "mission" or "vision").
  // 'setActiveTab' is the function we call to change the tab.
  const [activeTab, setActiveTab] = useState("mission");

  return (
    <section id="mission-vision" className="section section-alt">
      <div className="container">
        {/* Header Title */}
        <div className="section-header">
          <h2>Mission & Vision</h2>
          <p>What we stand for and where we are going.</p>
        </div>

        {/* Tab Buttons */}
        <div className="mv-tabs">
          <button
            className={`tab-btn ${activeTab === "mission" ? "active" : ""}`}
            onClick={() => setActiveTab("mission")}
          >
            Our Mission
          </button>
          <button
            className={`tab-btn ${activeTab === "vision" ? "active" : ""}`}
            onClick={() => setActiveTab("vision")}
          >
            Our Vision
          </button>
        </div>

        {/* Tab Contents */}
        {/* --- BEGINNER REACT CONCEPT: CONDITIONAL RENDERING ---
            Using the && operator, React will only display the code block on the right 
            if the condition on the left is true. */}
        <div className="mv-content">
          {activeTab === "mission" && (
            <div>
              <h3>Our Mission</h3>
              <p>
                To provide high-quality, step-by-step programming education that is 
                accessible to everyone. We believe that learning to code should be 
                straightforward, rewarding, and built on practical, hands-on projects.
              </p>
            </div>
          )}

          {activeTab === "vision" && (
            <div>
              <h3>Our Vision</h3>
              <p>
                To create a global community of self-taught programmers and innovators who 
                collaborate, build tools, and solve real-world problems. We envision a future 
                where technical skills are open and available to all.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
