import { useState } from 'react';

export default function Contact() {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Home Loan',
    message: ''
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactData.name || !contactData.phone) {
      alert('Please enter your name and phone number.');
      return;
    }
    // Simulate API Submission
    setContactSubmitted(true);
  };

  return (
    <div>
      {/* Contact Us Section */}
      <section id="contact" className="section">
        <div className="container">
          
          <div className="text-center max-w-3xl">
            <span className="badge">Get in Touch</span>
            <h2 className="section-title">Contact Our Office</h2>
            <p className="section-subtitle">Reach out to our representatives directly by phone, visit our main office in Namakkal, or submit a digital inquiry form.</p>
          </div>

          <div className="contact-grid">
            
            {/* Contact Details cards */}
            <div className="contact-info-panel">
              
              <div className="contact-card-box">
                <div className="contact-card-icon">
                  <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div className="contact-card-details">
                  <h4>Office Address</h4>
                  <p>
                    No. 7 Arokiya Annai Vaniga Valagam,<br />
                    Near TVS Mobility Services, Main Road,<br />
                    Vallipuram, Namakkal - 637003
                  </p>
                </div>
              </div>

              <div className="contact-card-box">
                <div className="contact-card-icon">
                  <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div className="contact-card-details">
                  <h4>Call Customer Helpdesk</h4>
                  <p>
                    <a href="tel:+918073066787">+91 80730 66787</a><br />
                    <a href="tel:+919003566787">+91 90035 66787</a>
                  </p>
                </div>
              </div>

              <div className="contact-card-box">
                <div className="contact-card-icon">
                  <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                </div>
                <div className="contact-card-details">
                  <h4>Business Hours</h4>
                  <p>Monday - Saturday: 9:30 AM - 6:30 PM<br />Sunday: Closed</p>
                </div>
              </div>

            </div>

            {/* Interactive Contact Form */}
            <div className="contact-form-panel">
              {contactSubmitted ? (
                <div className="success-screen">
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <h3 className="success-title">Message Submitted!</h3>
                  <p className="success-message">
                    Thank you, {contactData.name}. We have received your query regarding {contactData.service}. 
                    Our advisory desk will get in touch with you shortly.
                  </p>
                  <button onClick={() => setContactSubmitted(false)} className="btn btn-outline-primary">
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit}>
                  <h3 className="form-title">Send a Quick Message</h3>
                  <div className="form-grid">
                    
                    <div className="form-group">
                      <label htmlFor="c-name">Full Name *</label>
                      <input 
                        type="text" 
                        id="c-name" 
                        className="form-control" 
                        required 
                        placeholder="Enter your name"
                        value={contactData.name}
                        onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="c-phone">Phone Number *</label>
                      <input 
                        type="tel" 
                        id="c-phone" 
                        className="form-control" 
                        required 
                        placeholder="10-digit mobile number"
                        pattern="[6-9][0-9]{9}"
                        value={contactData.phone}
                        onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="c-email">Email Address</label>
                      <input 
                        type="email" 
                        id="c-email" 
                        className="form-control" 
                        placeholder="yourname@gmail.com"
                        value={contactData.email}
                        onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="c-service">Interested In</label>
                      <select 
                        id="c-service" 
                        className="form-control"
                        value={contactData.service}
                        onChange={(e) => setContactData({ ...contactData, service: e.target.value })}
                      >
                        <option value="Home Loan">Home Loan</option>
                        <option value="Personal Loan">Personal Loan</option>
                        <option value="Business Loan">Business Loan</option>
                        <option value="Gold Loan">Gold Loan</option>
                        <option value="Vehicle Loan">Vehicle Loan</option>
                        <option value="Mortgage Loan">Mortgage Loan</option>
                        <option value="Mutual Funds & SIP">Mutual Funds & SIP</option>
                        <option value="Insurance Cover">Insurance Cover</option>
                        <option value="Business Consulting">Business Consulting</option>
                      </select>
                    </div>

                    <div className="form-group form-group-full">
                      <label htmlFor="c-message">How can we help you? *</label>
                      <textarea 
                        id="c-message" 
                        className="form-control" 
                        required 
                        placeholder="Tell us about your requirements"
                        value={contactData.message}
                        onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                      ></textarea>
                    </div>

                  </div>

                  <button type="submit" className="btn btn-secondary btn-form-submit">
                    Submit Details &rarr;
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
