import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Commercial',
    budget: '₹300 - ₹1,000',
    brief: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.brief) {
      const msg = `Hello Muhammed Sinan C,

I'd like to discuss a project with you. Here are the details:
• Name: ${formData.name}
• Email: ${formData.email}
• Project Type: ${formData.projectType}
• Budget: ${formData.budget}
• Brief: ${formData.brief}`;

      const encodedMsg = encodeURIComponent(msg);
      const whatsappUrl = `https://wa.me/918943627792?text=${encodedMsg}`;
      window.open(whatsappUrl, '_blank');

      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        projectType: 'Commercial',
        budget: '₹300 - ₹1,000',
        brief: ''
      });
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        
        <div className="section-header">
          <span className="section-tag">Let's Connect</span>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-desc">
            Let's discuss how we can bring your cinematic vision to life. Drop a message below or call directly.
          </p>
        </div>

        <div className="contact-grid">
          
          {/* Info Column */}
          <div className="contact-info-column">
            
            <div className="contact-info-item">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div className="contact-details">
                <h4>Email</h4>
                <p><a href="mailto:sinanctplm@gmail.com">sinanctplm@gmail.com</a></p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-box">
                <Phone size={20} />
              </div>
              <div className="contact-details">
                <h4>Phone</h4>
                <p><a href="tel:+918943627792">+91 8943627792</a></p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon-box">
                <MapPin size={20} />
              </div>
              <div className="contact-details">
                <h4>Location</h4>
                <p>Kozhikode, Kerala, India (Available Worldwide)</p>
              </div>
            </div>

            <div className="social-links-box">
              <h4 className="social-links-title">Follow Me</h4>
              <div className="social-icons-wrapper">
                <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="YouTube Channel">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><polygon points="10 15 15 12 10 9" /></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Instagram Profile">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn Profile">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
              </div>
            </div>

          </div>

          {/* Form Column */}
          <div className="contact-form-column">
            <form onSubmit={handleSubmit} className="contact-form">
              
              <div className="form-row-double">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Muhammed"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row-double">
                <div className="form-group">
                  <label htmlFor="projectType" className="form-label">Project Type</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="Commercial">Commercial & Ads</option>
                    <option value="Music Video">Music Video</option>
                    <option value="YouTube Vlog">YouTube & Vlog</option>
                    <option value="Short Film">Cinematic & Short Film</option>
                    <option value="Color Grading">Color Grading Only</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="budget" className="form-label">Estimated Budget</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="₹300 - ₹1,000">₹300 - ₹1,000</option>
                    <option value="₹1,000 - ₹3,000">₹1,000 - ₹3,000</option>
                    <option value="₹3,000 - ₹5,000">₹3,000 - ₹5,000</option>
                    <option value="Over ₹5,000">Over ₹5,000</option>
                  </select>
                </div>
              </div>

              <div className="form-group form-group-single">
                <label htmlFor="brief" className="form-label">Project Brief</label>
                <textarea
                  id="brief"
                  name="brief"
                  value={formData.brief}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Tell me about your project, timeline, and goals..."
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
              </button>

              {isSubmitted && (
                <div className="form-success-alert">
                  Thank you! Your message has been received successfully. I will get back to you shortly.
                </div>
              )}

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
