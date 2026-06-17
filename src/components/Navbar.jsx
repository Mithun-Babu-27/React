import "../index.css";

// --- BEGINNER REACT CONCEPT: FUNCTIONAL COMPONENT ---
// A functional component in React is just a standard JavaScript function
// that returns JSX (which looks like HTML).
function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-container">
        {/* Brand Logo link */}
        <a href="#home" className="logo">
          ApexLab
        </a>

        {/* Navigation Links list */}
        <ul className="nav-menu">
          <li>
            <a href="#home" className="nav-link">
              Home
            </a>
          </li>
          <li>
            <a href="#mission-vision" className="nav-link">
              Mission & Vision
            </a>
          </li>
          <li>
            <a href="#footer" className="nav-link">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
