import { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Initialize EmailJS
      emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your EmailJS public key

      // Send email
      const response = await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your service ID
        'YOUR_TEMPLATE_ID', // Replace with your template ID
        {
          to_email: 'ersaksham13@gmail.com',
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}`
        }
      );

      if (response.status === 200) {
        setMessage('Message sent successfully! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '' });
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setMessage('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-content">
          <h2>Drop us a line to contact!</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input 
              type="text"
              name="name"
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
            <input 
              type="email"
              name="email"
              placeholder="Add email" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
            <input 
              type="tel"
              name="phone"
              placeholder="Add Phone no." 
              value={formData.phone}
              onChange={handleChange}
              required 
            />
            <button 
              type="submit" 
              className="send-btn"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {message && <p className={`form-message ${message.includes('successfully') ? 'success' : 'error'}`}>{message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
