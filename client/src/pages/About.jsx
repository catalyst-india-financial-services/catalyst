import { useOutletContext } from 'react-router-dom';

export default function About({ handleOpenModal: propModal }) {
  const outlet = useOutletContext();
  const handleOpenModal = propModal || outlet?.handleOpenModal;
  return (
    <div>
      {/* About Us Section */}
      <section id="about" className="section section-bg">
        <div className="container">

          <div className="text-center max-w-3xl">
            <span className="badge">Who We Are</span>
            <h2 className="section-title">About Catalyst India</h2>
            <p className="section-subtitle">We combine digital financial integration with transparent guidance to empower communities and fund businesses.</p>
          </div>

          <div className="about-grid">
            {/* About Narrative */}
            <div>
              <h3 className="about-intro-title">Inclusive Nurturing Capital</h3>
              <p className="about-text">
                <strong>Catalyst India Financial Services</strong> is a customer-focused financial services company committed to making finance simple, transparent, and accessible. We help individuals, families, entrepreneurs, farmers, and small businesses achieve their financial goals through reliable financial solutions and personalized guidance.
              </p>
              <p className="about-text">
                At Catalyst, we combine technology with personalized service to deliver a seamless customer experience. Our mission is to build long-term relationships by providing honest advice, quick service, and innovative financial solutions that empower people to grow and prosper.
              </p>
              <p className="about-text">
                As we continue to expand across Tamil Nadu, our vision is to become one of the most trusted financial service providers by embracing digital innovation while maintaining a strong commitment to customer satisfaction.
              </p>
              <p className="about-text about-text-bold">
                Catalyst India Financial Services – Inclusive Nurturing Capital. Building Trust. Enabling Growth.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="mission-vision-grid">
              <div className="mission-card">
                <div className="about-card-title">
                  <svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
                  <h4>Our Mission</h4>
                </div>
                <p style={{ fontSize: '14.5px', lineHeight: '1.6' }}>
                  To provide accessible, transparent, and technology-driven financial solutions that help individuals and businesses achieve sustainable growth and financial well-being.
                </p>
              </div>

              <div className="vision-card">
                <div className="about-card-title">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                  <h4>Our Vision</h4>
                </div>
                <p style={{ fontSize: '14.5px', lineHeight: '1.6' }}>
                  To become one of India's most trusted and innovative financial service organizations by delivering exceptional customer experiences and empowering communities through responsible financial services.
                </p>
              </div>
            </div>
          </div>

          {/* Core Values Section */}
          <div className="values-section">
            <h3 className="text-center" style={{ fontSize: '24px', marginBottom: '32px', color: 'var(--primary)' }}>Our Core Values</h3>
            <div className="values-grid">

              {/* Integrity */}
              <div className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <h4 className="value-title">Integrity</h4>
                <p className="value-description">Honest, ethical, and transparent in every transaction and guidance.</p>
              </div>

              {/* Customer First */}
              <div className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                </div>
                <h4 className="value-title">Customer First</h4>
                <p className="value-description">Building long-term relationships through high-touch personalized service.</p>
              </div>

              {/* Innovation */}
              <div className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 24 24"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
                </div>
                <h4 className="value-title">Innovation</h4>
                <p className="value-description">Leveraging tech and digital portals to simplify and speed up loans.</p>
              </div>

              {/* Excellence */}
              <div className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                </div>
                <h4 className="value-title">Excellence</h4>
                <p className="value-description">Delivering professional, efficient, and thoroughly reliable financial solutions.</p>
              </div>

              {/* Trust */}
              <div className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <h4 className="value-title">Trust</h4>
                <p className="value-description">Creating confidence through deep commitment and absolute accountability.</p>
              </div>

              {/* Growth Together */}
              <div className="value-card">
                <div className="value-icon">
                  <svg viewBox="0 0 24 24"><path d="M23 6l-9.5 9.5-5-5L1 18"></path><polyline points="17 6 23 6 23 12"></polyline></svg>
                </div>
                <h4 className="value-title">Growth Together</h4>
                <p className="value-description">Growing alongside our clients, employees, partners and local communities.</p>
              </div>

            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
