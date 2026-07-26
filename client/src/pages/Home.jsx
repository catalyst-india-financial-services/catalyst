import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Products from '../components/Products';

const partnersData = [
  {
    name: 'HDFC Bank',
    logoUrl: 'https://i.pinimg.com/1200x/ba/3d/db/ba3ddbb4c00767cd1f80c851a9f5c5af.jpg'
  },
  {
    name: 'IDFC First Bank',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Logo_of_IDFC_First_Bank.svg/3840px-Logo_of_IDFC_First_Bank.svg.png' // Placeholder for other banks to show how it works
  },
  {
    name: 'ICICI Bank',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg'
  },
  {
    name: 'Tata Capital',
    logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Tata_Capital_Logo-01.jpg'
  },
  {
    name: 'TVS Credit',
    logoUrl: 'https://fintechbiznews.com/cdn/images/BlogPost/Original/134140150174053823.png'
  }
];

export default function Home({ handleOpenModal: propModal }) {
  const outlet = useOutletContext();
  const handleOpenModal = propModal || outlet?.handleOpenModal;

  const [emiAmount, setEmiAmount] = useState('5000000');
  const [emiRate, setEmiRate] = useState('8.5');
  const [emiTenure, setEmiTenure] = useState('20');

  const cleanLeadingZeros = (val) => {
    if (val === '' || val === null || val === undefined) return '';
    let str = String(val);
    if (str === '') return '';
    if (/^0+$/.test(str)) return '0';
    str = str.replace(/^0+(?=\.)/, '0');
    str = str.replace(/^0+(?=[1-9])/, '');
    return str;
  };

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const principal = Number(emiAmount) || 0;
  const monthlyRate = (Number(emiRate) || 0) / 12 / 100;
  const months = (Number(emiTenure) || 0) * 12;
  const emi = (monthlyRate === 0 || months === 0)
    ? (months === 0 ? 0 : principal / months)
    : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  const totalEmiPayment = emi * months;
  const totalEmiInterest = totalEmiPayment - principal;

  return (
    <div>
      <section id="home" className="hero-section">
        <div className="container grid-2 hero-grid">
          <div className="hero-content">
            <div className="hero-logo-design">
              <div className="hero-logo-main">
                <span className="text-catalyst">Catalyst</span> <span className="text-india">India</span>
              </div>
              <div className="hero-logo-sub">
                <span className="logo-line"></span>
                <span className="text-financial">FINANCIAL SERVICES</span>
                <span className="logo-line"></span>
              </div>
            </div>
            <h1 className="hero-title">
              Inclusive <br />
              Nurturing <span className="accent">Capital</span>
            </h1>
            <h3 className="hero-subtitle">Financial Solutions for Every Need</h3>
            <p className="hero-description">
              Catalyst India Financial Services provides trusted financial solutions including loans,
              mutual funds, insurance, project consultancy and business financial services
              for individuals, families and entrepreneurs.
            </p>
            <div className="hero-ctas">
              <button onClick={() => handleOpenModal('Loan Application')} className="btn btn-primary">
                Apply for Loan &rarr;
              </button>
              <button onClick={() => handleOpenModal('SIP Investment')} className="btn btn-outline-secondary">
                Start SIP
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-num">10K+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">₹500Cr+</span>
                <span className="stat-label">Disbursed</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">15+</span>
                <span className="stat-label">Yrs Experience</span>
              </div>
            </div>
          </div>

          <div className="hero-graphic-column">
            <div className="hero-loan-card">
              <div className="hero-loan-card__header">
                <div>
                  <span className="hero-loan-card__eyebrow">Instant Loan Estimator</span>
                  <h3 className="hero-loan-card__title">Check your approximate EMI for reference</h3>
                </div>
                <div className="hero-loan-card__badge">
                  <svg viewBox="0 0 16 16" fill="none" width="12" height="12">
                    <path d="M8 1.5L10 5.5L14.5 6L11.25 9L12.1 13.5L8 11.35L3.9 13.5L4.75 9L1.5 6L6 5.5L8 1.5Z" fill="currentColor" />
                  </svg>
                  Reference only
                </div>
              </div>

              <p className="hero-loan-card__description">
                Adjust the loan amount, interest rate, and tenure to get an approximate EMI.
                This estimator is only for user reference and does not submit an application.
              </p>

              <div className="hero-loan-card__body">
                <div className="calc-inputs hero-loan-card__inputs">
                  <div className="input-group">
                    <div className="input-label-row">
                      <span className="input-label">Loan Amount</span>
                      <div className="input-val-box manual-input-box">
                        <span>₹</span>
                        <input
                          type="number"
                          className="manual-input"
                          value={emiAmount}
                          onChange={(e) => setEmiAmount(cleanLeadingZeros(e.target.value))}
                        />
                      </div>
                    </div>
                    <input
                      type="range"
                      className="slider-input"
                      min="100000"
                      max="20000000"
                      step="100000"
                      value={emiAmount || 0}
                      onChange={(e) => setEmiAmount(cleanLeadingZeros(e.target.value))}
                    />
                    <div className="slider-limits">
                      <span>₹1 Lakh</span>
                      <span>₹2 Crores</span>
                    </div>
                  </div>

                  <div className="input-group">
                    <div className="input-label-row">
                      <span className="input-label">Interest Rate (% p.a.)</span>
                      <div className="input-val-box manual-input-box">
                        <input
                          type="number"
                          step="any"
                          className="manual-input"
                          value={emiRate}
                          onChange={(e) => setEmiRate(cleanLeadingZeros(e.target.value))}
                        />
                        <span>%</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="slider-input"
                      min="5"
                      max="20"
                      step="0.1"
                      value={emiRate || 0}
                      onChange={(e) => setEmiRate(cleanLeadingZeros(e.target.value))}
                    />
                    <div className="slider-limits">
                      <span>5% p.a.</span>
                      <span>20% p.a.</span>
                    </div>
                  </div>

                  <div className="input-group">
                    <div className="input-label-row">
                      <span className="input-label">Tenure (Years)</span>
                      <div className="input-val-box manual-input-box">
                        <input
                          type="number"
                          className="manual-input"
                          value={emiTenure}
                          onChange={(e) => setEmiTenure(cleanLeadingZeros(e.target.value))}
                        />
                        <span>{Number(emiTenure) === 1 ? 'Yr' : 'Yrs'}</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="slider-input"
                      min="1"
                      max="30"
                      step="1"
                      value={emiTenure || 0}
                      onChange={(e) => setEmiTenure(cleanLeadingZeros(e.target.value))}
                    />
                    <div className="slider-limits">
                      <span>1 Year</span>
                      <span>30 Years</span>
                    </div>
                  </div>
                </div>

                <div className="calc-results hero-loan-card__result">

                  <div className="hero-loan-card__quick-stats">
                    <div className="hero-loan-card__quick-stat">
                      <span className="hero-loan-card__quick-label">Total Interest</span>
                      <strong>{formatINR(Math.round(totalEmiInterest))}</strong>
                    </div>
                    <div className="hero-loan-card__quick-stat">
                      <span className="hero-loan-card__quick-label">Total Payment</span>
                      <strong>{formatINR(Math.round(totalEmiPayment))}</strong>
                    </div>
                  </div>

                  <div className="result-breakdown hero-loan-card__breakdown">
                    <div className="breakdown-row">
                      <span className="breakdown-label">Principal Amount</span>
                      <span className="breakdown-value">{formatINR(principal)}</span>
                    </div>
                    <div className="breakdown-row">
                      <span className="breakdown-label">Monthly EMI</span>
                      <span className="breakdown-value">{formatINR(Math.round(emi))}</span>
                    </div>
                    <div className="breakdown-row" style={{ fontWeight: 'bold', paddingTop: '12px', borderTop: '1px solid rgba(226, 232, 240, 0.8)' }}>
                      <span className="breakdown-label" style={{ color: 'var(--text-dark)' }}>Total Payment</span>
                      <span className="breakdown-value" style={{ color: 'var(--primary)' }}>{formatINR(Math.round(totalEmiPayment))}</span>
                    </div>
                  </div>

                  <div className="hero-loan-card__footer">
                    <button
                      onClick={() => handleOpenModal('Loan Application')}
                      className="btn btn-secondary hero-loan-card__cta"
                    >
                      Apply Now &rarr;
                    </button>
                    <span className="hero-loan-card__footer-note">
                      Reference only. The values shown here are not submitted with your application.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Products handleOpenModal={handleOpenModal} />

      <section id="partners" className="partners-section">
        <div className="container">
          <div className="partners-header">
            <span className="partners-label">Our Tied-Up Partners</span>
            <div className="partners-divider" />
          </div>
        </div>

        <div className="partners-track-wrapper">
          <div className="partners-track">
            {/* We duplicate the array to create the infinite scroll effect seamlessly */}
            {[...partnersData, ...partnersData].map((partner, index) => (
              <div className="partner-logo-card" key={index}>
                <img
                  src={partner.logoUrl}
                  alt={partner.name}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '10px', background: 'white', borderRadius: '8px' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="section section-bg portfolio-section">
        <div className="container">
          <div className="portfolio-showcase">
            <div className="portfolio-copy">
              <span className="badge">Growth Dashboard</span>
              <h2 className="section-title">A professional view of lending and wealth momentum</h2>
              <p className="section-subtitle">
                The calculator now leads the journey above, while this section gives users a clean
                market-style snapshot of disbursals, growth, and financial progress.
              </p>

              <div className="portfolio-highlights">
                <div className="portfolio-highlight-card">
                  <strong>₹ 2.4 Cr</strong>
                  <span>Loans guided this cycle</span>
                </div>
                <div className="portfolio-highlight-card">
                  <strong>18.3%</strong>
                  <span>Return momentum</span>
                </div>
                <div className="portfolio-highlight-card">
                  <strong>10K+</strong>
                  <span>Clients served with confidence</span>
                </div>
              </div>

              <ul className="portfolio-points">
                <li>Structured support for personal, business, home, and mortgage loans.</li>
                <li>Clear planning that balances EMI commitments, protection, and long-term growth.</li>
                <li>Professional advisory guidance backed by trusted partner institutions.</li>
              </ul>

              <button onClick={() => handleOpenModal('Financial Planning Consultation')} className="btn btn-outline-secondary">
                Talk to an Advisor &rarr;
              </button>
            </div>

            <div className="portfolio-visual">
              <div className="hero-graphic-wrapper hero-graphic-wrapper--section">
                <div className="blur-circle blur-circle-green" style={{ top: '-8%', right: '-8%', width: '280px', height: '280px' }}></div>
                <div className="blur-circle blur-circle-blue" style={{ bottom: '-12%', left: '-12%', width: '260px', height: '260px' }}></div>

                <div className="pro-dashboard-panel pro-dashboard-panel--section">
                  <div className="pro-dash-header">
                    <div>
                      <div className="pro-dash-label">Portfolio AUM</div>
                      <div className="pro-dash-value">₹ 4,82,36,500</div>
                    </div>
                    <div className="pro-dash-badge up">
                      <svg viewBox="0 0 16 16" fill="none" width="12" height="12"><path d="M8 3L13 8H9V13H7V8H3L8 3Z" fill="currentColor" /></svg>
                      +14.8% YTD
                    </div>
                  </div>

                  <div className="pro-chart-area">
                    <svg viewBox="0 0 400 150" preserveAspectRatio="none" className="pro-chart-svg">
                      <defs>
                        <linearGradient id="areaGradSection" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#4ba246" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#4ba246" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="lineGradSection" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#26a69a" />
                          <stop offset="100%" stopColor="#4ba246" />
                        </linearGradient>
                        <filter id="glowSection">
                          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                      </defs>

                      {[30, 60, 90, 120].map((y) => (
                        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(13,56,112,0.06)" strokeWidth="1" strokeDasharray="4,4" />
                      ))}

                      <path
                        d="M0,138 C20,135 40,128 65,118 C90,108 100,115 125,100 C148,86 158,70 180,62 C202,54 215,65 240,52 C262,40 278,28 305,22 C328,16 355,20 380,12 L400,10 L400,150 L0,150 Z"
                        fill="url(#areaGradSection)"
                        className="pro-area-fill"
                      />

                      <path
                        d="M0,138 C20,135 40,128 65,118 C90,108 100,115 125,100 C148,86 158,70 180,62 C202,54 215,65 240,52 C262,40 278,28 305,22 C328,16 355,20 380,12 L400,10"
                        fill="none"
                        stroke="url(#lineGradSection)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        filter="url(#glowSection)"
                        className="pro-chart-line"
                      />

                      {[[65, 118], [125, 100], [180, 62], [240, 52], [305, 22], [380, 12]].map(([cx, cy], i) => (
                        <g key={i}>
                          <circle cx={cx} cy={cy} r="5" fill="white" stroke="#4ba246" strokeWidth="2" />
                          <circle cx={cx} cy={cy} r="2.5" fill="#4ba246" />
                        </g>
                      ))}

                      <line x1="380" y1="12" x2="380" y2="150" stroke="#4ba246" strokeWidth="1" strokeDasharray="3,3" opacity="0.3" />
                    </svg>

                    <div className="pro-chart-xaxis">
                      {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'].map((m) => (
                        <span key={m}>{m}</span>
                      ))}
                    </div>
                  </div>

                  <div className="pro-metrics-row">
                    <div className="pro-metric-item">
                      <div className="pro-metric-dot" style={{ background: '#4ba246' }}></div>
                      <div>
                        <div className="pro-metric-label">Loans Disbursed</div>
                        <div className="pro-metric-val">₹ 2.4 Cr</div>
                      </div>
                    </div>
                    <div className="pro-metric-divider"></div>
                    <div className="pro-metric-item">
                      <div className="pro-metric-dot" style={{ background: '#0d3870' }}></div>
                      <div>
                        <div className="pro-metric-label">SIP Corpus</div>
                        <div className="pro-metric-val">₹ 1.1 Cr</div>
                      </div>
                    </div>
                    <div className="pro-metric-divider"></div>
                    <div className="pro-metric-item">
                      <div className="pro-metric-dot" style={{ background: '#26a69a' }}></div>
                      <div>
                        <div className="pro-metric-label">Returns</div>
                        <div className="pro-metric-val" style={{ color: '#4ba246' }}>+18.3%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
