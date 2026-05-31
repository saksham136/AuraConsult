import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section footer-brand">
            <h4>AURA CONSULTANT</h4>
            <p>Engineering Design & Construction Pvt Ltd.</p>
            <p>Innovate. Design. Inspire. Delivering excellence in structural and architectural engineering.</p>
            <div className="social-icons">
              <a href="#facebook" className="social-link" title="Facebook">f</a>
              <a href="#twitter" className="social-link" title="Twitter">𝕏</a>
              <a href="#youtube" className="social-link" title="YouTube">▶</a>
              <a href="#linkedin" className="social-link" title="LinkedIn">in</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>USEFUL LINKS</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>CONTACT INFO</h4>
            <div className="contact-info">
              <p><strong>Headquarters:</strong> Jamui, Bihar, 811307</p>
              <p><strong>Regional Presence:</strong> Patna & Munger</p>
              <p><strong>Phone:</strong> +91 74880-89381</p>
              <p><strong>Website:</strong> <a href="https://auraconsult.in">auraconsult.in</a></p>
              <p><strong>Email:</strong> <a href="mailto:contact@auraconsult.in">contact@auraconsult.in</a></p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Aura Consultant. All Rights Reserved.</p>
          <p>Designed by <span className="highlight">Saksham Singh</span></p>
        </div>
      </div>
    </footer>
  );
}
