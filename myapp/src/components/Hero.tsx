import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Precision and Innovation in Civil and Structural Engineering</h1>
        <p>Delivering advanced, future-ready solutions with expert design and detailed planning. At Aura Consultant, we bridge the gap between architectural vision and structural reality. From seismic analysis to comprehensive retrofitting, we ensure every project is safe, sustainable, and built to last.</p>
        <div className="hero-actions">
          <a href="#services" className="hero-btn primary">Explore Our Services</a>
          <a href="#contact" className="hero-btn secondary">Contact Us Today</a>
        </div>
      </div>
    </section>
  );
}
