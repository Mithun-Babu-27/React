import "../index.css";

// --- BEGINNER REACT CONCEPT: PROPS (Properties) ---
// TestimonialCard is a child component that receives data from its parent.
// The data is passed inside an object called 'props'.
// Here, we destructure the props object directly: { name, role, quote, avatar }
function TestimonialCard({ name, role, quote, avatar }) {
  return (
    <div className="glass-panel testimonial-card">
      {/* Testimonial Quote */}
      <p className="testimonial-quote">"{quote}"</p>

      {/* User Info block */}
      <div className="testimonial-user">
        <div className="testimonial-avatar">
          <img src={avatar} alt={`${name}'s avatar profile`} />
        </div>
        <div className="testimonial-info">
          <h4>{name}</h4>
          <p>{role}</p>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  // Mock data representing client testimonials
  const testimonialsList = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Frontend Engineer at TechCorp",
      quote: "ApexLab completely changed the trajectory of my career. The structured React lessons and styling guides gave me the exact skills I needed to land my first engineering role.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    },
    {
      id: 2,
      name: "Marcus Chen",
      role: "SaaS Founder & Creator",
      quote: "The hands-on project building focus is unmatched. I went from having a simple concept to launching my product's MVP in under three months. The community support was awesome!",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    },
    {
      id: 3,
      name: "Elena Rostova",
      role: "Full-Stack Developer",
      quote: "The deep dive into Node.js and Express coupled with database management modules made me feel confident building secure systems. High quality lessons all around.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    },
  ];

  return (
    <section id="testimonials" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2>Loved by Developers</h2>
          <p>Read what our graduates and members are saying about their learning experience.</p>
        </div>

        {/* Testimonial Grid */}
        <div className="testimonial-grid">
          {/* --- BEGINNER REACT CONCEPT: LIST RENDERING WITH MAP ---
              In React, we use the JavaScript map() function to loop over an array of objects
              and return JSX elements for each one.
              
              We MUST provide a unique 'key' prop to the top-level element we return.
              This key helps React keep track of which items change, get added, or get removed. */}
          {testimonialsList.map((item) => (
            <TestimonialCard
              key={item.id} // Essential for React's rendering efficiency
              name={item.name}
              role={item.role}
              quote={item.quote}
              avatar={item.avatar}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
