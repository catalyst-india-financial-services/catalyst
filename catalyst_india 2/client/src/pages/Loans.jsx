import { useOutletContext } from 'react-router-dom';

export default function Loans({ handleOpenModal: propModal }) {
  const outlet = useOutletContext();
  const handleOpenModal = propModal || outlet?.handleOpenModal;

  /* ── Per-card themed illustration banners ──
     Each banner now gets a large display title that OVERLAPS the
     illustration (positioned at the bottom, sitting on top of the art)
     plus a unique decorative motif so every card reads differently. */

  const HomeLoanIllustration = () => (
    <div className="card-visual card-visual--home">
      <div className="card-visual__bg" />
      {/* Unique motif: soft concentric arcs */}
      <div className="card-visual__motif card-visual__motif--rings" />
      <div className="card-visual__scene">
        <img 
          className="card-visual__svg" 
          src="https://images.moneycontrol.com/static-mcnews/2022/10/Home-Loan.png?impolicy=website&width=1600&height=900" 
          alt="Home Loan" 
          style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: 'inherit' }} 
        />
      </div>
     <h3 className="card-visual__title">Home</h3>
    </div >
  );

  const BusinessLoanIllustration = () => (
    <div className="card-visual card-visual--business">
      <div className="card-visual__bg" />
      {/* Unique motif: ascending bars */}
      <div className="card-visual__motif card-visual__motif--bars" />
      <div className="card-visual__scene">
          <img 
          className="card-visual__svg" 
          src="https://i.pinimg.com/736x/55/66/29/556629d7866c29e422d7619f4c1cc171.jpg" 
          alt="Home Loan" 
          style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: 'inherit' }} 
        />
      </div>
       <h3 className="card-visual__title">Business</h3>
    </div>
  );

  const PersonalLoanIllustration = () => (
    <div className="card-visual card-visual--personal">
      <div className="card-visual__bg" />
      {/* Unique motif: floating coins */}
      <div className="card-visual__motif card-visual__motif--coins" />
      <div className="card-visual__scene">
          <img 
          className="card-visual__svg" 
          src="https://i.pinimg.com/736x/d2/ec/28/d2ec28fd04da979583b078215c6c8df3.jpg" 
          alt="Home Loan" 
          style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: 'inherit' }} 
        />
      </div>
      <h3 className="card-visual__title">Personal</h3>
    </div>
  );

  const GoldLoanIllustration = () => (
    <div className="card-visual card-visual--gold">
      <div className="card-visual__bg" />
      {/* Unique motif: shimmer rays */}
      <div className="card-visual__motif card-visual__motif--rays" />
      <div className="card-visual__scene">
          <img 
          className="card-visual__svg" 
          src="https://i.pinimg.com/736x/56/d8/12/56d8123376bd696ee363405b3f7e1081.jpg" 
          alt="Home Loan" 
          style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: 'inherit' }} 
        />
      </div>
      <h3 className="card-visual__title">Gold</h3>
    </div>
  );

  const VehicleLoanIllustration = () => (
    <div className="card-visual card-visual--vehicle">
      <div className="card-visual__bg" />
      {/* Unique motif: speed streaks */}
      <div className="card-visual__motif card-visual__motif--streaks" />
      <div className="card-visual__scene">
           <img 
          className="card-visual__svg" 
          src="https://i.pinimg.com/736x/15/a1/51/15a1510326c94b381fd5c5740fd8df27.jpg" 
          alt="Home Loan" 
          style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: 'inherit' }} 
        />
      </div>
      <h3 className="card-visual__title">Vehicle</h3>
    </div>
  );

  const MortgageLoanIllustration = () => (
    <div className="card-visual card-visual--mortgage">
      <div className="card-visual__bg" />
      {/* Unique motif: key silhouette */}
      <div className="card-visual__motif card-visual__motif--key" />
      <div className="card-visual__scene">
          <img 
          className="card-visual__svg" 
          src="https://i.pinimg.com/1200x/64/86/a2/6486a2e894312de3107da9f89fee2b15.jpg" 
          alt="Home Loan" 
          style={{ objectFit: 'cover', width: '100%', height: '100%', borderRadius: 'inherit' }} 
        />
      </div>
       <h3 className="card-visual__title">Mortgage</h3>
    </div>
  );

  /* ── Checkmark icon ── */
  const Check = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="3" fill="none">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  const cards = [
    {
      visual: <HomeLoanIllustration />,
      text: 'Build or buy your dream home with low rates, customized tenures, and seamless legal evaluations.',
      bullets: ['Rates starting from 8.4% p.a.', 'Tenure up to 30 years', 'Balance Transfer option'],
      action: 'Home Loan',
    },
    {
      visual: <BusinessLoanIllustration />,
      text: 'Empower your small enterprise, expand operations, or fund working capital with convenient business loans.',
      bullets: ['High loan quantum', 'Minimum document work', 'Flexible collateral terms'],
      action: 'Business Loan',
    },
    {
      visual: <PersonalLoanIllustration />,
      text: 'Cover personal expenses, medical emergencies, travel, or education with collateral-free funding options.',
      bullets: ['Collateral-free security', 'Instant digital approval', 'Flexible tenure (1–5 years)'],
      action: 'Personal Loan',
    },
    {
      visual: <GoldLoanIllustration />,
      text: 'Unlock the value of your gold jewelry instantly. High per-gram rates, minimum rates, and absolute security.',
      bullets: ['Highest per-gram valuation', 'Interest rate starting from 9%', 'Secured locker storage'],
      action: 'Gold Loan',
    },
    {
      visual: <VehicleLoanIllustration />,
      text: 'Drive home your choice of new or pre-owned car or two-wheeler with simplified finance packages.',
      bullets: ['Up to 90% funding on-road', 'Repayment up to 7 years', 'Quick document check'],
      action: 'Vehicle Loan',
    },
    {
      visual: <MortgageLoanIllustration />,
      text: 'Leverage your residential or commercial property to secure long-term capital for personal or business needs.',
      bullets: ['Low rate loan against property', 'High loan margins (up to 70%)', 'Flexible repayment options'],
      action: 'Mortgage Loan',
    },
  ];

  return (
    <div>
      <section id="loans" className="section">
        <div className="container">
          <div className="text-center max-w-3xl">
            <span className="badge">Our Financial Products</span>
            <h2 className="section-title">Loan Solutions Tailored for You</h2>
            <p className="section-subtitle">
              We offer diverse loan options backed by quick documentation, attractive interest rates,
              and flexible repayment terms.
            </p>
          </div>

          <div className="product-grid">
            {cards.map((card, i) => (
              <div className="product-card" key={card.action} style={{ animationDelay: `${i * 0.1}s` }}>
                {/* Thematic visual banner */}
                {card.visual}

                {/* Card content */}
                <div className="product-card__body">
                  <p className="product-text">{card.text}</p>
                  <ul className="product-bullets">
                    {card.bullets.map(b => (
                      <li key={b}><Check />{b}</li>
                    ))}
                  </ul>
                  <button
                    onClick={() => handleOpenModal(card.action)}
                    className="btn btn-outline-primary btn-card-action"
                  >
                    Apply for {card.action}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
