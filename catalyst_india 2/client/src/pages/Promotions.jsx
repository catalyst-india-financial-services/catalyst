import './Promotions.css';

export default function Promotions({ handleOpenModal }) {
  return (
    <section id="promotions" className="promotions-normal-section">
      <div className="promotions-title-container">
        <span className="promotions-badge">Campaigns & Promotions</span>
        <h2 className="section-title">Special Offers & Tools</h2>
      </div>

      <div className="promotions-normal-grid">
        {/* CARD 1: LOAN STEPPER */}
        <div className="promo-normal-card card-loan">
          <div className="promo-card-grid">
            <div className="promo-card-copy">
              <span className="promo-tag">Loan in 60 Minutes</span>
              <h3 className="promo-heading">
                High Loan Amount and Low EMIs
              </h3>
              <p className="promo-subtext">
                Low installments up to ₹3000 for loan amounts up to ₹10 Lakhs
              </p>
              <button 
                onClick={() => handleOpenModal('Campaign Loan Application')} 
                className="promo-btn"
              >
                Apply Now
              </button>
            </div>

            <div className="promo-card-visual">
              <div className="iphone-mockup">
                <div className="iphone-screen">
                  <div className="iphone-header-notch"></div>
                  
                  {/* Stepper Track */}
                  <div className="stepper-track-wrapper">
                    <div className="stepper-dot active">1</div>
                    <div className="stepper-line active"></div>
                    <div className="stepper-dot active">2</div>
                    <div className="stepper-line active"></div>
                    <div className="stepper-dot active">3</div>
                    <div className="stepper-line active"></div>
                    <div className="stepper-dot check">✓</div>
                  </div>

                  {/* Step Cards */}
                  <div className="iphone-steps">
                    <div className="step-item">
                      <div className="step-icon doc-icon">📄</div>
                      <div className="step-info">
                        <h4>1. Application</h4>
                        <span>Easy 1 Minute Report & Recommendations</span>
                      </div>
                    </div>

                    <div className="step-item">
                      <div className="step-icon verify-icon">👤</div>
                      <div className="step-info">
                        <h4>2. Verification</h4>
                        <span>Verification & Video KYC</span>
                      </div>
                    </div>

                    <div className="step-item">
                      <div className="step-icon contract-icon">✍️</div>
                      <div className="step-info">
                        <h4>3. Agreement</h4>
                        <span>Loan Agreement & Auto Payment Setup</span>
                      </div>
                    </div>
                  </div>

                  {/* Overlay step 4 */}
                  <div className="step-item-floating">
                    <div className="step-icon disbursal-icon">✓</div>
                    <div className="step-info">
                      <h4>4. Loan Disbursement</h4>
                      <span>Amount Credited</span>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARD 2: CREDIT SCORE */}
        <div className="promo-normal-card card-credit">
          <div className="promo-card-grid">
            <div className="promo-card-copy">
              <span className="promo-tag">Free Credit Score</span>
              <h3 className="promo-heading">
                Know Your Credit Score
              </h3>
              <p className="promo-subtext">
                Know your financial status in minutes. Find errors and improve your score.
              </p>
              <button 
                onClick={() => handleOpenModal('Free Credit Score Check')} 
                className="promo-btn"
              >
                Check Score
              </button>
            </div>

            <div className="promo-card-visual">
              <div className="iphone-mockup">
                <div className="iphone-screen credit-screen">
                  <div className="iphone-header-notch"></div>
                  <div className="credit-app-header">
                    <span className="logo-f">F</span>
                    <span className="app-title">Credit Score</span>
                    <span className="menu-dot">⋮</span>
                  </div>

                  <div className="credit-score-summary">
                    <p className="user-greeting">Amit, your credit score is</p>
                    
                    {/* Credit Dial */}
                    <div className="dial-container">
                      <svg className="dial-svg" viewBox="0 0 100 50">
                        <path 
                          d="M 10 50 A 40 40 0 0 1 90 50" 
                          fill="none" 
                          stroke="#e2e8f0" 
                          strokeWidth="8" 
                          strokeLinecap="round"
                        />
                        <path 
                          d="M 10 50 A 40 40 0 0 1 90 50" 
                          fill="none" 
                          stroke="url(#dialGradientNormal)" 
                          strokeWidth="8" 
                          strokeLinecap="round"
                          strokeDasharray="125"
                          strokeDashoffset="35"
                        />
                        <defs>
                          <linearGradient id="dialGradientNormal" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ef4444" />
                            <stop offset="50%" stopColor="#eab308" />
                            <stop offset="100%" stopColor="#22c55e" />
                          </linearGradient>
                        </defs>
                      </svg>
                      
                      <div className="dial-content">
                        <span className="score-num">710</span>
                        <span className="score-badge">Good</span>
                        <span className="score-change">▲ +4 pts</span>
                        <span className="score-update-btn">🔄 Update</span>
                      </div>

                      <div className="dial-limits">
                        <span>300</span>
                        <span>600</span>
                        <span>710</span>
                        <span>900</span>
                      </div>
                    </div>

                    <div className="ecn-info">
                      <span>ECN: <strong>1234567890</strong></span>
                      <span className="report-link">📄 View full report</span>
                    </div>
                  </div>

                  {/* Account Tabs */}
                  <div className="credit-tabs">
                    <div className="credit-tab active">ACCOUNTS (30)</div>
                    <div className="credit-tab">ENQUIRIES (4)</div>
                  </div>

                  <div className="account-details-card">
                    <div className="bank-info">
                      <div>
                        <span className="bank-label">Name</span>
                        <strong>HDFC Bank</strong>
                      </div>
                      <div>
                        <span className="bank-label">Type</span>
                        <span>Home Loan</span>
                      </div>
                    </div>
                    <div className="payment-record">
                      <span className="bank-label">Payment Record</span>
                      <strong className="text-green">100% on-time</strong>
                    </div>
                    <div className="amount-info">
                      <div>
                        <span className="bank-label">Amount to be paid</span>
                        <strong>₹2,00,531</strong>
                      </div>
                      <div>
                        <span className="bank-label">Status</span>
                        <span className="status-badge-active">ACTIVE</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
