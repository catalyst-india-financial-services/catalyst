import { useOutletContext } from 'react-router-dom';

export default function Insurance({ handleOpenModal: propModal }) {
  const outlet = useOutletContext();
  const handleOpenModal = propModal || outlet?.handleOpenModal;

  return (
    <div>
      <section className="section">
        {/* Soft blur backgrounds */}
        <div className="blur-circle blur-circle-blue" style={{ bottom: '20%', right: '-5%', width: '400px', height: '400px' }}></div>

        <div className="container">
          <div className="text-center max-w-3xl">
            <span className="badge">Protection</span>
            <h2 className="section-title">Comprehensive Insurance Policies</h2>
            <p className="section-subtitle">Shield your family, life goals, business properties, and commercial assets from unexpected occurrences.</p>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="highlight-card" style={{ width: '100%' }}>
              <div className="highlight-card-icon blue">
                <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3 className="highlight-title">Insurance Solutions</h3>
              <p className="highlight-desc">
                We provide a full portfolio of curated policies. From health plans with extensive cashless networks to direct life covers ensuring your family's future, we guide you to pick policies with clear terms and high claim-settlement ratios.
              </p>
              <ul className="highlight-bullets" style={{ marginBottom: '30px' }}>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Health Insurance with cashless hospital claims</li>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Life Cover plans (Term & Endowment) for family safety</li>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> General property, machinery & commercial fire policies</li>
                <li><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3.5" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Vehicle/Fleet insurance with zero-depreciation options</li>
              </ul>
              <button onClick={() => handleOpenModal('Insurance Policy')} className="btn btn-primary" style={{ width: '100%' }}>
                Get Insurance Quote &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
