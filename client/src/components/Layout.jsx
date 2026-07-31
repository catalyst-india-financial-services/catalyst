import { useState, useEffect } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import logoImg from '../assets/image1.png';
import dicLogo from '../assets/DIC.png';
import './homePage.css';

export default function Layout() {
  const location = useLocation();
  const currentPath = location.pathname;

  // Header scroll state & mobile menu state
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [stickyLeadPhone, setStickyLeadPhone] = useState('');

  // Lead modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState('General Inquiry');
  const [modalFormSubmitted, setModalFormSubmitted] = useState(false);
  const [modalData, setModalData] = useState({
    name: '',
    phone: '',
    email: '',
    amount: '',
    message: ''
  });

  // Scroll handler for navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Landing page (single scroll) drives the active tab via a custom event.
  const [activeSection, setActiveSection] = useState('home');
  const [landingTabClick, setLandingTabClick] = useState(null);

  useEffect(() => {
    const onTabChange = (e) => {
      setActiveSection(e.detail.activeTab);
      setLandingTabClick(() => e.detail.onTabClick);
    };
    window.addEventListener('landing-tab-change', onTabChange);
    return () => window.removeEventListener('landing-tab-change', onTabChange);
  }, []);

  const handleTabNav = (path, id) => (e) => {
    e.preventDefault();

    // Update the browser URL without a full reload
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));

    if (landingTabClick) {
      landingTabClick(id);
    } else {
      window.location.hash = '';
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Active nav link follows the visible landing section
  const activeNav = activeSection;

  // Close mobile menu when switching routes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPath]);

  const handleOpenModal = (product, prefills = {}) => {
    setModalProduct(product);
    setIsModalOpen(true);
    setModalFormSubmitted(false);
    setModalData({
      name: '',
      phone: '',
      email: '',
      amount: '',
      message: '',
      ...prefills
    });
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    if (!modalData.name || !modalData.phone || !modalProduct) {
      alert('Please enter your name, phone number, and select a product.');
      return;
    }

    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      const tableName = import.meta.env.VITE_SUPABASE_TABLE || 'applications';

      if (!supabaseUrl || !supabaseAnonKey) {
        console.error('Supabase configuration missing in environment variables.');
        alert('Configuration error: Supabase URL or Anon Key is missing.');
        return;
      }

      const response = await fetch(`${supabaseUrl}/rest/v1/${tableName}`, {
        method: 'POST',
        headers: {
          'apikey': supabaseAnonKey,
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify({
          product: modalProduct,
          name: modalData.name,
          phone: modalData.phone,
          email: modalData.email || null,
          amount: modalData.amount || null,
          message: modalData.message || null
        })
      });

      if (response.ok) {
        setModalFormSubmitted(true);
      } else {
        const errorText = await response.text();
        console.error('Supabase response error:', errorText);
        alert('Failed to submit application. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. Please try again later.');
    }
  };

  const handleStickyLeadSubmit = (e) => {
    e.preventDefault();
    handleOpenModal('Quick Callback Request', { phone: stickyLeadPhone });
  };

  return (
    <div className="home-root">
      {/* Sticky Header / Navbar */}
      <header className={`navbar iphone-theme ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          <Link to="/" className="navbar-brand">
            <img src={logoImg} alt="Catalyst India Logo" className="navbar-logo" />
          </Link>

          <nav>
            <ul className={`nav-menu ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
              <button className="mobile-menu-close" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                <svg viewBox="0 0 24 24" width="24" height="24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" /></svg>
              </button>
              <li>
                <a href="/" onClick={handleTabNav('/', 'home')} className={`nav-link ${activeNav === 'home' || activeNav === '/' ? 'active' : ''}`}>Home</a>
              </li>
              <li>
                <a href="/about" onClick={handleTabNav('/about', 'about')} className={`nav-link ${activeNav === 'about' || activeNav === '/about' ? 'active' : ''}`}>About Us</a>
              </li>
              <li>
                <a href="/loans" onClick={handleTabNav('/loans', 'loans')} className={`nav-link ${activeNav === 'loans' || activeNav === '/loans' ? 'active' : ''}`}>Loan Products</a>
              </li>
              <li>
                <a href="/mutual-funds" onClick={handleTabNav('/mutual-funds', 'mutual-funds')} className={`nav-link ${activeNav === 'mutual-funds' || activeNav === '/mutual-funds' ? 'active' : ''}`}>Mutual Funds</a>
              </li>
              <li>
                <a href="/insurance" onClick={handleTabNav('/insurance', 'insurance')} className={`nav-link ${activeNav === 'insurance' || activeNav === '/insurance' ? 'active' : ''}`}>Insurance</a>
              </li>
              <li>
                <a href="/consulting" onClick={handleTabNav('/consulting', 'consulting')} className={`nav-link ${activeNav === 'consulting' || activeNav === '/consulting' ? 'active' : ''}`}>Business Consulting</a>
              </li>
              <li>
                <a href="/promotions" onClick={handleTabNav('/promotions', 'promotions')} className={`nav-link ${activeNav === 'promotions' || activeNav === '/promotions' ? 'active' : ''}`}>Campaign & Promotions</a>
              </li>
              <li>
                <a href="/contact" onClick={handleTabNav('/contact', 'contact')} className={`nav-link ${activeNav === 'contact' || activeNav === '/contact' ? 'active' : ''}`}>Contact</a>
              </li>

              {/* Action buttons inside mobile dropdown */}
              <div className="navbar-actions-mobile">
                <a href="tel:+918073066787" className="btn btn-call">
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  Call Now
                </a>
                <button onClick={() => handleOpenModal('General Inquiry')} className="btn btn-secondary btn-apply-nav">
                  Apply Now &rarr;
                </button>
              </div>
            </ul>
          </nav>
          <div
            className={`nav-backdrop ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div className="navbar-actions">
            <a href="tel:+918073066787" className="btn btn-call">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              Call Now
            </a>
            {/* <button onClick={() => handleOpenModal('General Inquiry')} className="btn btn-secondary btn-apply-nav">
              Apply Now &rarr;
            </button> */}
          </div>

          {!isMobileMenuOpen && (
            <button className="mobile-nav-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="Toggle menu">
              <svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" /></svg>
            </button>
          )}
        </div>
      </header>

      {/* Main Routed Page Content */}
      <main className="main-content">
        <Outlet context={{ handleOpenModal }} />
      </main>

      <div className="sticky-lead-bar">
        <div className="container sticky-lead-bar__container">
          <form className="sticky-lead-bar__shell" onSubmit={handleStickyLeadSubmit}>
            <label className="sr-only" htmlFor="sticky-lead-phone">
              Mobile number
            </label>
            <div className="sticky-lead-bar__field">
              <span className="sticky-lead-bar__prefix">+91</span>
              <span className="sticky-lead-bar__divider" aria-hidden="true"></span>
              <input
                id="sticky-lead-phone"
                type="tel"
                inputMode="numeric"
                className="sticky-lead-bar__input"
                placeholder="Mobile Number"
                maxLength={10}
                aria-label="Enter your mobile number"
                value={stickyLeadPhone}
                onChange={(e) => setStickyLeadPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              />
            </div>
            <button type="submit" className="sticky-lead-bar__button">
              Apply Now
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="container">

          <div className="footer-top">
            <div className="footer-brand">
              <Link to="/">
                <img src={logoImg} alt="Catalyst India Footer Logo" className="footer-logo" />
              </Link>
              <p className="footer-brand-text">
                Inclusive Nurturing Capital. Providing simple, transparent, and technology-driven financial solutions to individuals, families, and businesses across Tamil Nadu.
              </p>
            </div>

            <div className="footer-col">
              <h4>Loan Products</h4>
              <ul className="footer-links">
                <li><Link to="/loans">Home Loans</Link></li>
                <li><Link to="/loans">Business Loans</Link></li>
                <li><Link to="/loans">Personal Loans</Link></li>
                <li><Link to="/loans">Gold Loans</Link></li>
                <li><Link to="/loans">Mortgage Loans</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Wealth & Advisories</h4>
              <ul className="footer-links">
                <li><Link to="/mutual-funds">Mutual Funds</Link></li>
                <li><Link to="/mutual-funds">SIP Growth Plans</Link></li>
                <li><Link to="/insurance">Insurance Cover</Link></li>
                <li><Link to="/consulting">Project Consulting</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Office Contacts</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  <span>No. 7 Arokiya Annai Vaniga Valagam, Vallipuram, Namakkal - 637003</span>
                </li>
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  <span>+91 80730 66787 / 90035 66787</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-info">
              <p>&copy; {new Date().getFullYear()} Catalyst India Financial Services. All Rights Reserved. Built with Integrity & Trust.</p>
              <div className="footer-powered-by">
                <span>Powered by</span>
                <img src={dicLogo} alt="DIC Logo" className="footer-dic-logo" />
              </div>
            </div>

            <div className="footer-socials">
              <a href="#" className="footer-social-icon" aria-label="Facebook">
                <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="footer-social-icon" aria-label="Twitter">
                <svg viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" className="footer-social-icon" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"></path><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Application / Lead Capture Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {modalFormSubmitted ? (
              <>
                <div className="modal-header-row">
                  <h3 className="success-title">Application Received!</h3>
                  <button className="modal-close-btn" onClick={handleCloseModal} aria-label="Close modal">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                </div>
                <div className="success-screen">
                  <div className="success-icon">
                    <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <p className="success-message">
                    Thank you, {modalData.name}. Your request for <strong>{modalProduct}</strong> has been logged.
                    Our loan managers and advisory specialists will call you at <strong>{modalData.phone}</strong> shortly.
                  </p>
                  <button onClick={handleCloseModal} className="btn btn-primary">
                    Close Window
                  </button>
                </div>
              </>
            ) : (
              <form onSubmit={handleModalSubmit}>
                <div className="modal-header-row">
                  <div className="modal-header">
                    <h3>Submit Request</h3>
                    <p>Fill out the form below and we'll get back to you shortly.</p>
                  </div>
                  <button className="modal-close-btn" onClick={handleCloseModal} aria-label="Close modal">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </button>
                </div>

                <div className="modal-body">
                  <div className="form-grid">
                    <div className="form-group form-group-full">
                      <label htmlFor="m-product">Interested Product / Service *</label>
                      <select
                        id="m-product"
                        className="form-control"
                        value={modalProduct}
                        onChange={(e) => setModalProduct(e.target.value)}
                        required
                        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #dcdfe3' }}
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <optgroup label="Loan Products">
                          <option value="Home Loan">Home Loan</option>
                          <option value="Business Loan">Business Loan</option>
                          <option value="Personal Loan">Personal Loan</option>
                          <option value="Gold Loan">Gold Loan</option>
                          <option value="Vehicle Loan">Vehicle Loan</option>
                          <option value="Mortgage Loan">Mortgage Loan</option>
                        </optgroup>
                        <optgroup label="Our Products">
                          <option value="Personal Finance">Personal Finance</option>
                          <option value="Business Finance">Business Finance</option>
                          <option value="Agriculture Finance">Agriculture Finance</option>
                          <option value="Mutual Funds">Mutual Funds</option>
                          <option value="Insurance">Insurance</option>
                          <option value="Wealth & Advisory">Wealth & Advisory</option>
                          <option value="Financial Services">Financial Services</option>
                        </optgroup>
                      </select>
                    </div>

                    <div className="form-group form-group-full">
                      <label htmlFor="m-name">Your Full Name *</label>
                      <input
                        type="text"
                        id="m-name"
                        className="form-control"
                        required
                        placeholder="Enter your full name"
                        value={modalData.name}
                        onChange={(e) => setModalData({ ...modalData, name: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="m-phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="m-phone"
                        className="form-control"
                        required
                        placeholder="10-digit mobile number"
                        pattern="[6-9][0-9]{9}"
                        value={modalData.phone}
                        onChange={(e) => setModalData({ ...modalData, phone: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="m-email">Email Address</label>
                      <input
                        type="email"
                        id="m-email"
                        className="form-control"
                        placeholder="name@email.com"
                        value={modalData.email}
                        onChange={(e) => setModalData({ ...modalData, email: e.target.value })}
                      />
                    </div>

                    <div className="form-group form-group-full">
                      <label htmlFor="m-amount">Expected Amount / Investment Requirement</label>
                      <input
                        type="text"
                        id="m-amount"
                        className="form-control"
                        placeholder="e.g. ₹10 Lakhs, ₹5,000 / month"
                        value={modalData.amount}
                        onChange={(e) => setModalData({ ...modalData, amount: e.target.value })}
                      />
                    </div>

                    <div className="form-group form-group-full">
                      <label htmlFor="m-message">Additional Notes (Optional)</label>
                      <textarea
                        id="m-message"
                        className="form-control"
                        placeholder="Describe your requirements briefly"
                        value={modalData.message}
                        onChange={(e) => setModalData({ ...modalData, message: e.target.value })}
                      ></textarea>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-secondary btn-form-submit" style={{ marginTop: '20px' }}>
                    Submit Request &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919003566787"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        title="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
