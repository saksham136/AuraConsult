import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Precision and Innovation in Civil and Structural Engineering</h1>
        <p>Bridging the gap between architectural vision and structural reality. At Aura Design and Consulting, we deliver advanced, future-ready engineering solutions. From high-rises to seismic retrofitting, we ensure every structure is safe, sustainable, and built to last .</p>
        <div className="hero-actions">
          <a href="#services" className="hero-btn primary">Explore Our Services</a>
          <a href="#contact" className="hero-btn secondary">Contact Us Today</a>
        </div>
      </div>
    </section>
  );
}
