import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">Aura Design and Consulting</div>

        <ul className="navbar-menu">
          <li><a href="#home" className="navbar-link">Home</a></li>
          <li><a href="#about" className="navbar-link">About Us</a></li>
          <li><a href="#services" className="navbar-link">Services</a></li>
          <li><a href="#gallery" className="navbar-link">Gallery</a></li>
          <li><a href="#contact" className="navbar-link">Contact Us</a></li>
        </ul>

        <a href="#contact" className="navbar-cta">Get a Consultation</a>
      </div>
    </nav>
  );
}
