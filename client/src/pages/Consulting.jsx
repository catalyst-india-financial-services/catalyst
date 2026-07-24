import { useOutletContext } from 'react-router-dom';

export default function Consulting({ handleOpenModal: propModal }) {
  const outlet = useOutletContext();
  const handleOpenModal = propModal || outlet?.handleOpenModal;

  return (
    <div>
      {/* Business Consulting Section */}
      <section id="consulting" className="section section-bg">
        <div className="container">

          <div className="text-center max-w-3xl">
            <span className="badge">Corporate Strategy</span>
            <h2 className="section-title">Business & Project Consulting</h2>
            <p className="section-subtitle">Empowering corporate scale-ups, commercial audits, and business planning with expert advisory services.</p>
          </div>

          <div style={{
            backgroundColor: 'var(--bg-white)',
            borderRadius: '24px',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-md)',
            padding: '50px',
            maxWidth: '960px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: '40px',
            alignItems: 'center'
          }} className="consulting-box">
            <div>
              <h3 style={{ fontSize: '24px', color: 'var(--primary)', marginBottom: '16px' }}>Project and Audit Guidance</h3>
              <p style={{ fontSize: '15.5px', color: 'var(--text-body)', marginBottom: '20px', lineHeight: '1.6' }}>
                We guide businesses, entrepreneurs, and industrial partners through project feasibility studies, business structuring, debt structuring, financial audits, and regulatory evaluations.
              </p>
              <p style={{ fontSize: '15.5px', color: 'var(--text-body)', marginBottom: '30px', lineHeight: '1.6' }}>
                Whether you are launching a new factory in Tamil Nadu or need support streamlining working capital metrics, our experienced analysts provide data-driven consultancy.
              </p>
              <button onClick={() => handleOpenModal('Business Consulting')} className="btn btn-primary">
                Book Consult Session
              </button>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-light)',
              borderRadius: '16px',
              padding: '30px',
              border: '1px solid var(--border-light)'
            }}>
              <h4 style={{ fontSize: '16px', color: 'var(--text-dark)', marginBottom: '16px', fontWeight: '700' }}>Advisory Capabilities:</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', color: 'var(--text-dark)' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--secondary)" strokeWidth="3" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Detailed Project Reports (DPR)
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', color: 'var(--text-dark)' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--secondary)" strokeWidth="3" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Loan Syndication Assistance
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', color: 'var(--text-dark)' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--secondary)" strokeWidth="3" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Working Capital Structuring
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', color: 'var(--text-dark)' }}>
                  <svg viewBox="0 0 24 24" width="16" height="16" stroke="var(--secondary)" strokeWidth="3" fill="none"><polyline points="20 6 9 17 4 12"></polyline></svg> Corporate Feasibility Audits
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
