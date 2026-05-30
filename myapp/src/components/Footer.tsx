import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Aura Consultant</h4>
            <p>Engineering Design & Construction Pvt Ltd</p>
            <div className="social-icons">
              <a href="#facebook" className="social-link" title="Facebook">f</a>
              <a href="#twitter" className="social-link" title="Twitter">𝕏</a>
              <a href="#youtube" className="social-link" title="YouTube">▶</a>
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
              <p><span className="icon">📍</span> Jamui  Bihar , 811307</p>
              <p><span className="icon">📞</span> 7079925297</p>
              <p><span className="icon">✉️</span> <a href="mailto:auraaconsult@gmail.com">auraaconsult@gmail.com</a></p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Aura Consultant. All Right Reserved.</p>
          <p>Designed by <span className="highlight">Saksham Singh</span></p>
        </div>
      </div>
    </footer>
  );
}
