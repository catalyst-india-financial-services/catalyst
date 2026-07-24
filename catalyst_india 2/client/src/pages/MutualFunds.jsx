import { useOutletContext } from 'react-router-dom';

export default function MutualFunds({ handleOpenModal: propModal }) {
  const outlet = useOutletContext();
  const handleOpenModal = propModal || outlet?.handleOpenModal;

  return (
    <div>
      <section className="section">
        {/* Soft blur backgrounds */}
        <div className="blur-circle blur-circle-green" style={{ top: '20%', left: '-5%', width: '400px', height: '400px' }}></div>
        
        <div className="container">
          <div className="text-center max-w-3xl">
            <span className="badge">Wealth Growth</span>
            <h2 className="section-title">Mutual Funds & SIP Investments</h2>
            <p className="section-subtitle">Harness the power of compounding to build long-term wealth through professional investment management.</p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="highlight-card" style={{ width: '100%' }}>
              <div className="highlight-card-icon green">
                <svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline></svg>
              </div>
              <h3 className="highlight-title">Systematic Investment Plans (SIP)</h3>
              <p className="highlight-desc">
                Grow your surplus funds systematically over time. SIP lets you start investing small, harnessing compound interest for wealth building. Portfolios are managed by expert asset managers and customized to match your risk profile and horizon goals.
              </p>
              <ul className="highlight-bullets" style={{ marginBottom: '30px' }}>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Start with as low as ₹500/month</li>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Structured diversified portfolios</li>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Professional asset manager allocation</li>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Flexible options: Equity, Debt, Hybrid, and Tax-Saving (ELSS) funds</li>
              </ul>
              <button onClick={() => handleOpenModal('SIP Investment')} className="btn btn-primary" style={{ width: '100%' }}>
                Start Wealth Journey &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
