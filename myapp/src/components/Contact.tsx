import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_e5lzv7b';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_3dlwirh';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'jawIOSj28B6umwr8L';
const CONTACT_EMAIL = import.meta.env.VITE_EMAILJS_TO_EMAIL || 'auraaconsult@gmail.com';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (PUBLIC_KEY) {
      emailjs.init(PUBLIC_KEY);
    }
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage('');

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatusMessage('Email service is not configured. Please set the EmailJS keys in your environment file.');
      setLoading(false);
      return;
    }

    try {
      const templateParams = {
        to_email: CONTACT_EMAIL,
        to_name: 'Aura Consultant',
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        user_phone: formData.phone,
        user_name: formData.name,
        user_email: formData.email,
        message: formData.message,
        user_message: formData.message,
        time: new Date().toLocaleString()
      };

      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      if (response.status === 200) {
        setStatusMessage('Message sent successfully! We will get back to you soon.');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatusMessage('Failed to send message. Please try again later.');
      }
    } catch (error) {
      console.error('Failed to send message:', error);
      setStatusMessage('Failed to send message. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-content">
          <h2>Drop us a line to contact!</h2>
          <p className="contact-subtext">Have a project in mind or need expert structural advice? Fill out the form below, and our engineering team will get back to you promptly.</p>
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
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="send-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            {statusMessage && (
              <p className={`form-message ${statusMessage.includes('successfully') ? 'success' : 'error'}`}>
                {statusMessage}
              </p>
            )}
          </form>

          <div className="contact-direct-email">
            <p>Or email us directly:</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="email-link">{CONTACT_EMAIL}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
