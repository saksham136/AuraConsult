import './Contact.css';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-content">
          <h2>Drop us a line to contact!</h2>
          <form className="contact-form">
            <input 
              type="text" 
              placeholder="Your Name" 
              required 
            />
            <input 
              type="email" 
              placeholder="Add email" 
              required 
            />
            <input 
              type="tel" 
              placeholder="Add Phone no." 
              required 
            />
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
