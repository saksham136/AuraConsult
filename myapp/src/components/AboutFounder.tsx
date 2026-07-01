import './AboutFounder.css';
import founderLogoImg from '../assets/AURACONSULT.IN LOGO.png';

export default function AboutFounder() {
  return (
    <section className="founder" id="founder">
      <div className="founder-container">
        <div className="founder-header">
          <div className="founder-badge">
            <img src={founderLogoImg} alt="Aura Design and Consulting logo" />
            <span>Founder-led structural expertise</span>
          </div>
          <p className="founder-label">About the Founder</p>
          <h2>Expertise You Can Trust</h2>
          <p className="founder-intro">
            Founded by a dedicated Structural Engineer holding an M.Tech in Structural Engineering, alongside active industry experience with top consultancies in Jaipur. We bring cutting-edge analysis and practical site knowledge to every project, delivering precision from concept to construction.
          </p>
        </div>

        <div className="founder-body">
          <h3>Building the Future with Uncompromising Safety and Precision</h3>
          <p>
            <strong>Authority &amp; Vision</strong>
            Aura Design and Consulting is a premier structural engineering firm dedicated to delivering high-performance, innovative design solutions. Led by an M.Tech-qualified Structural Engineer with active industry experience at top-tier consultancies, we inject advanced technical precision into every project—from bespoke residential builds to complex commercial infrastructure.
          </p>
          <blockquote className="founder-quote">
            “We blend advanced technical precision with practical site know-how so every structure is designed for long-term safety and performance.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
