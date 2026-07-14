import "../styles/Hero.css";
import FeatureCard from "./FeatureCard";

function Hero() {
  return (
    <section id="home" className="hero">
      <h1>Empowering Women's Health & Safety</h1>

      <p>
        Track your wellness, access emergency resources,
        and find trusted healthcare support all in one place.
      </p>

      <div className="hero-buttons">
<a href="#tracker">
  <button>
    Get Started
  </button>
</a>
  <a href="#helplines">
  <button className="secondary-btn">
  Learn More
</button>
</a>
</div>

<div className="feature-container">
        <FeatureCard
          title="Period Tracker"
          description="Track cycles and symptoms."
        />

        <FeatureCard
          title="Emergency Helplines"
          description="Quick access to women safety resources."
        />

        <FeatureCard
          title="Find Gynecologists"
          description="Locate nearby healthcare professionals."
        />
      </div>
    </section>
  );
}

export default Hero;