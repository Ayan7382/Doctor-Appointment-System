import { useState } from 'react';
import Navigation from '@/components/common/Navigation/Navigation';
import Footer from '@/components/common/Footer/Footer';
import { submitContactForm } from '@/Service/contactService';
import { getErrorMessage } from '@/Service/api';
import './Contact.css';

const EMPTY_FORM = { name: '', email: '', phone: '', subject: '', message: '' };

function Contact(){
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setSubmitting(true);
    try {
      const message = await submitContactForm(form);
      setSuccessMessage(message);
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navigation />

      <div className="contact-page">
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <p>Questions about a booking, a department, or anything else? Send us a message and we'll respond as soon as we can.</p>
        </div>

        <div className="contact-grid">

          <div className="contact-info-card">
            <h3>Contact Details</h3>
            <div className="contact-info-line">
              <span className="icon"><i className="fa-solid fa-location-pin"></i></span>
              <span>123 Health Avenue, Wellness City</span>
            </div>
            <div className="contact-info-line">
              <span className="icon"><i className="fa-solid fa-phone"></i></span>
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="contact-info-line">
              <span className="icon"><i className="fa-solid fa-envelope"></i></span>
              <span>contact@nuvica.med</span>
            </div>
            <div className="contact-info-line">
              <span className="icon"><i className="fa-regular fa-clock"></i></span>
              <span>Mon – Sat, 9:00 AM – 6:00 PM</span>
            </div>
          </div>

          <div className="contact-form-card">
            {successMessage ? (
              <p className="contact-success">{successMessage}</p>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && <p className="form-error">{error}</p>}

                <div className="contact-form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input id="name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input id="email" type="email" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number (optional)</label>
                    <input id="phone" value={form.phone} onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input id="subject" value={form.subject} onChange={handleChange} required />
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" value={form.message} onChange={handleChange} required />
                  </div>
                </div>

                <button type="submit" className="btn-send-message" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Contact;
