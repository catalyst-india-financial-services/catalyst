import React, { useRef, useEffect, useState } from 'react';

const PRODUCTS = [
  {
    id: 1,
    title: 'Home Loans',
    image:
      'https://i.pinimg.com/736x/14/ee/99/14ee993e6d9b9c87cd25a663ae12587a.jpg'
  },
  {
    id: 2,
    title: 'Personal Finance',
    image:
      "https://i.pinimg.com/736x/23/4c/e9/234ce94baa64f82a60e93ec7cfa15253.jpg"
  },
  {
    id: 3,
    title: 'Business Finance',
    image:
      "https://i.pinimg.com/736x/23/74/f6/2374f6ed67e9f18826cad7c976789f89.jpg"
  },
  {
    id: 4,
    title: 'Vehicle Finance',
    image:
      'https://i.pinimg.com/1200x/5d/bb/1e/5dbb1e1e82c46ecf54a5abc8f38b2de7.jpg'
  },
  {
    id: 5,
    title: 'Mortgage & Secured Loans',
    image:
      'https://i.pinimg.com/1200x/9b/8e/f7/9b8ef737873524a95b586cc46bab7e03.jpg'
  },
  {
    id: 6,
    title: 'Agriculture Finance',
    image:
      'https://i.pinimg.com/736x/3e/0b/20/3e0b20f63aba66deef85d44e0cc9572c.jpg'
  },
  {
    id: 7,
    title: 'Mutual Funds',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 8,
    title: 'Insurance',
    image:
      "https://i.pinimg.com/736x/1c/a0/af/1ca0af46280953d8c674f1f7a57d7f93.jpg"
  },
  {
    id: 9,
    title: 'Wealth & Advisory',
    image:
      'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 10,
    title: 'Financial Services',
    image:
      "https://i.pinimg.com/736x/1c/eb/59/1ceb5925a13d54f8ee43f55637d9c2a7.jpg"
  }
];
export default function Products({ handleOpenModal }) {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const rafRef = useRef(null);
  const hoveredRef = useRef(null);
  const currentHoverScale = useRef(new Array(PRODUCTS.length).fill(0));

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // IntersectionObserver to mark the active (centered) card
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute('data-idx')) || 0;
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            setActiveIndex(idx);
          }
        });
      },
      { root: el, threshold: [0.3, 0.5, 0.8] }
    );

    cardRefs.current.forEach((c) => c && observer.observe(c));

    // Also observe the whole track to pause the rAF loop when offscreen
    const visObserver = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    visObserver.observe(el);

    return () => {
      observer.disconnect();
      visObserver.disconnect();
    };
  }, []);

  // rAF loop for smooth per-card transforms (parallax + tilt + lift)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isVisible) return;

    function update() {
      const trackRect = track.getBoundingClientRect();
      const center = trackRect.left + trackRect.width / 2;

      cardRefs.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const norm = (cardCenter - center) / trackRect.width; // -0.5..0.5
        const focus = Math.max(0, 1 - Math.abs(norm) * 2);

        // Smoothly interpolate hover state
        const targetHover = hoveredRef.current === idx ? 1 : 0;
        currentHoverScale.current[idx] += (targetHover - currentHoverScale.current[idx]) * 0.12;
        const h = currentHoverScale.current[idx]; // 0 to 1 smooth value

        const scale = 0.92 + focus * 0.16 + (h * 0.04); // lift up to 0.04 on hover
        const translateY = -10 * focus - (h * 15); // lift up 15px
        const rotateY = -norm * 18 * focus;

        card.style.transform = `translateY(${translateY}px) scale(${scale}) rotateY(${rotateY}deg)`;
        card.style.zIndex = `${Math.round(1000 * focus) + (h > 0.1 ? 2000 : 0)}`;

        const bg = card.querySelector('.products-slide-bg');
        if (bg) bg.style.transform = `translateX(${norm * 20}px) scale(${1 + focus * 0.02 + (h * 0.1)})`;
      });

      rafRef.current = requestAnimationFrame(update);
    }

    rafRef.current = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isVisible]);

  const scrollBy = (dir = 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.products-slide-card, .products-hero-card');
    const cardWidth = card ? card.getBoundingClientRect().width : 260;
    el.scrollBy({ left: dir * (cardWidth + 22), behavior: 'smooth' });
  };

  const onTrackKeyDown = (e) => {
    if (e.key === 'ArrowRight') { scrollBy(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { scrollBy(-1); e.preventDefault(); }
  };

  const handleCardClick = (idx, productTitle) => {
    const c = cardRefs.current[idx];
    if (c && trackRef.current) {
      c.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    // Always open the modal on click
    if (handleOpenModal) {
      handleOpenModal(productTitle || 'General Inquiry');
    }
  };

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="products-header">
          <h2 className="products-title">OUR PRODUCTS</h2>
        </div>
      </div>

      <div className="products-track-wrapper">
        <div className="products-track" ref={trackRef} tabIndex={0} onKeyDown={onTrackKeyDown}>
          {PRODUCTS.map((p, idx) => (
            p.hero ? (
              <article
                key={p.id}
                data-idx={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`products-hero-card ${activeIndex === idx ? 'is-active' : ''}`}
                tabIndex={0}
                aria-label={p.title}
                onClick={() => handleCardClick(idx, p.title)}
                onMouseEnter={() => (hoveredRef.current = idx)}
                onMouseLeave={() => (hoveredRef.current = null)}
                style={{ cursor: 'pointer' }}
              >
                <div className="products-slide-bg" style={{ backgroundImage: `url(${p.image})` }} role="img" aria-label={p.title} />
                <div className="products-hero-text">
                  <h3 className="products-hero-title">{p.title}</h3>
                  <p className="products-hero-desc">{p.description}</p>
                  <div style={{ height: 12 }} />
                  <button className="products-hero-cta" onClick={() => handleOpenModal && handleOpenModal('Product Enquiry')}>Apply Now</button>
                </div>
                <div className="products-sweep" />
              </article>
            ) : (
              <article
                key={p.id}
                data-idx={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`products-slide-card ${activeIndex === idx ? 'is-active' : ''}`}
                tabIndex={0}
                aria-label={p.title}
                onClick={() => handleCardClick(idx, p.title)}
                onMouseEnter={() => (hoveredRef.current = idx)}
                onMouseLeave={() => (hoveredRef.current = null)}
                style={{ cursor: 'pointer' }}
              >
                <div className="products-slide-bg" style={{ backgroundImage: `url(${p.image})` }} role="img" aria-label={p.title} />
                <div className="products-slide-overlay">
                  <div className="products-slide-title">{p.title}</div>
                </div>
                <div className="products-sweep" />
              </article>
            )
          ))}
        </div>

        <button className="products-arrow products-arrow--left" aria-label="Scroll left" onClick={() => scrollBy(-1)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <button className="products-arrow products-arrow--right" aria-label="Scroll right" onClick={() => scrollBy(1)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>

        <div className="products-dots" role="tablist" aria-label="Products">
          {PRODUCTS.map((_, i) => (
            <button
              key={i}
              className={`dot ${activeIndex === i ? 'active' : ''}`}
              aria-label={`Go to ${i + 1}`}
              onClick={() => handleCardClick(i)} // No productTitle passed here, so modal won't open
            />
          ))}
        </div>
      </div>
    </section>
  );
}
