import { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch with the Football Hub team</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>Have questions or feedback? We'd love to hear from you.</p>
          
          <div className="info-item">
            <span className="info-icon">📍</span>
            <div>
              <h4>Address</h4>
              <p>123 Football Street<br />Sports City, SC 12345</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">📧</span>
            <div>
              <h4>Email</h4>
              <p>info@footballhub.com<br />support@footballhub.com</p>
            </div>
          </div>

          <div className="info-item">
            <span className="info-icon">📞</span>
            <div>
              <h4>Phone</h4>
              <p>+1 (555) 123-4567<br />+1 (555) 987-6543</p>
            </div>
          </div>

          <div className="social-links">
            <a href="#facebook" className="social-link">f</a>
            <a href="#twitter" className="social-link">𝕏</a>
            <a href="#instagram" className="social-link">📷</a>
            <a href="#youtube" className="social-link">▶</a>
          </div>
        </div>

        <div className="contact-form-container">
          {submitted ? (
            <div className="success-message">
              <span className="success-icon">✓</span>
              <h3>Thank You!</h3>
              <p>Your message has been sent successfully. We'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <h2>Send Us a Message</h2>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="feedback">Feedback</option>
                  <option value="partnership">Partnership</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  rows="5"
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .contact-page {
          min-height: 100vh;
          background: #0f172a;
        }
        .contact-hero {
          background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%);
          padding: 60px 40px;
          text-align: center;
        }
        .contact-hero h1 {
          color: #ffffff;
          font-size: 2.5rem;
          margin0 10: 0 px 0;
        }
        .contact-hero p {
          color: #93c5fd;
          font-size: 1.1rem;
          margin: 0;
        }
        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 60px 40px;
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 60px;
        }
        .contact-info {
          background: #1e3a8a;
          padding: 40px;
          border-radius: 16px;
        }
        .contact-info h2 {
          color: #ffffff;
          margin: 0 0 20px 0;
          font-size: 1.8rem;
        }
        .contact-info > p {
          color: #93c5fd;
          margin: 0 0 30px 0;
        }
        .info-item {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
        }
        .info-icon {
          font-size: 1.5rem;
        }
        .info-item h4 {
          color: #ffffff;
          margin: 0 0 5px 0;
          font-size: 1rem;
        }
        .info-item p {
          color: #93c5fd;
          margin: 0;
          font-size: 0.9rem;
        }
        .social-links {
          display: flex;
          gap: 12px;
          margin-top: 30px;
        }
        .social-link {
          width: 44px;
          height: 44px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          text-decoration: none;
          font-weight: bold;
          transition: all 0.3s ease;
        }
        .social-link:hover {
          background: #ffffff;
          color: #1e3a8a;
        }
        .contact-form-container {
          background: #1e293b;
          padding: 40px;
          border-radius: 16px;
          border: 2px solid #3b82f6;
        }
        .contact-form h2 {
          color: #ffffff;
          margin: 0 0 30px 0;
          font-size: 1.5rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .form-group {
          margin-bottom: 20px;
        }
        .form-group label {
          display: block;
          color: #cbd5e1;
          margin-bottom: 8px;
          font-size: 0.9rem;
        }
        .form-group input,
        .form-group select,
        .form-group textarea {
          width: 100%;
          padding: 14px 16px;
          border-radius: 10px;
          border: 1px solid #3b82f6;
          background: #0f172a;
          color: #ffffff;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }
        .form-group textarea {
          resize: vertical;
        }
        .submit-btn {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          color: #ffffff;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
        }
        .success-message {
          text-align: center;
          padding: 40px;
        }
        .success-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          color: #ffffff;
          margin: 0 auto 20px;
        }
        .success-message h3 {
          color: #ffffff;
          font-size: 1.8rem;
          margin: 0 0 10px 0;
        }
        .success-message p {
          color: #93c5fd;
        }
        @media (max-width: 768px) {
          .contact-container {
            grid-template-columns: 1fr;
            padding: 40px 20px;
          }
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

export default Contact;
