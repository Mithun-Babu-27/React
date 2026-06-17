import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MissionVision from "./components/MissionVision";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      {/* 1. Header Navigation */}
      <Navbar />

      {/* 2. Welcome Banner / Hero */}
      <Hero />

      {/* 3. Core Values: Mission & Vision */}
      <MissionVision />

      {/* 4. Footer & Newsletter Sign-up */}
      <Footer />
    </>
  );
}

export default App;
