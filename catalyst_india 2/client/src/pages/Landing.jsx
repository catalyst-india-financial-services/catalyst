import { useState, useEffect, useRef } from 'react';
import { useOutletContext, useLocation } from 'react-router-dom';
import HomeContent from './Home';
import AboutContent from './About';
import LoansContent from './Loans';
import MutualFundsContent from './MutualFunds';
import InsuranceContent from './Insurance';
import ConsultingContent from './Consulting';
import ContactContent from './Contact';
import PromotionsContent from './Promotions';
import { SECTION_TABS } from '../constants/tabs';

export default function Landing() {
  const { handleOpenModal } = useOutletContext();
  
  const location = useLocation();
  const currentPath = location.pathname.replace(/^\//, '') || 'home';

  // activeTab tracks the active navbar tab highlight
  const [activeTab, setActiveTab] = useState(currentPath);

  // isSingleView determines if we show only the active section
  const [isSingleView, setIsSingleView] = useState(currentPath !== 'home');

  useEffect(() => {
    const path = location.pathname.replace(/^\//, '') || 'home';
    setActiveTab(path);
    setIsSingleView(path !== 'home');
  }, [location.pathname]);

  const switchingRef = useRef(false);
  const tabRefs = useRef({});

  const scrollToTab = (id) => {
    setActiveTab(id);
    if (id === 'home') {
      setIsSingleView(false);
      window.setTimeout(() => {
        const el = document.getElementById('home');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    } else {
      setIsSingleView(true);
    }
  };

  // Scroll-spy: highlight the navbar tab in view (only when in scroll stack mode)
  useEffect(() => {
    if (isSingleView) return;

    const ids = SECTION_TABS.map((t) => t.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && !switchingRef.current) {
          const targetId = visible[0].target.id;
          setActiveTab(targetId);
          if (targetId === 'home') {
            setIsSingleView(false);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSingleView]);



  // Expose tab info + click handler to the navbar via a custom event
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('landing-tab-change', {
        detail: { activeTab, onTabClick: scrollToTab }
      })
    );
  }, [activeTab]);

  // If we are not in single-view mode, show the full page stack (Home page scrolling cards)
  if (!isSingleView) {
    return (
      <div>
        <div id="home" ref={(el) => (tabRefs.current.home = el)}>
          <HomeContent handleOpenModal={handleOpenModal} />
        </div>
        <div className="landing-stacked-cards-container">
          <div id="about" className="page-stack-card" ref={(el) => (tabRefs.current.about = el)}>
            <AboutContent handleOpenModal={handleOpenModal} />
          </div>
          <div id="loans" className="page-stack-card" ref={(el) => (tabRefs.current.loans = el)}>
            <LoansContent handleOpenModal={handleOpenModal} />
          </div>
          <div id="mutual-funds" className="page-stack-card" ref={(el) => (tabRefs.current['mutual-funds'] = el)}>
            <MutualFundsContent handleOpenModal={handleOpenModal} />
          </div>
          <div id="insurance" className="page-stack-card" ref={(el) => (tabRefs.current.insurance = el)}>
            <InsuranceContent handleOpenModal={handleOpenModal} />
          </div>
          <div id="consulting" className="page-stack-card" ref={(el) => (tabRefs.current.consulting = el)}>
            <ConsultingContent handleOpenModal={handleOpenModal} />
          </div>
          <div id="promotions" className="page-stack-card" ref={(el) => (tabRefs.current.promotions = el)}>
            <PromotionsContent handleOpenModal={handleOpenModal} />
          </div>
          <div id="contact" className="page-stack-card" ref={(el) => (tabRefs.current.contact = el)}>
            <ContactContent handleOpenModal={handleOpenModal} />
          </div>
        </div>
      </div>
    );
  }

  // Otherwise, render ONLY the selected tab content in full flat view (no card styles)
  return (
    <div className="single-section-view">
      {activeTab === 'about' && <AboutContent handleOpenModal={handleOpenModal} />}
      {activeTab === 'loans' && <LoansContent handleOpenModal={handleOpenModal} />}
      {activeTab === 'mutual-funds' && <MutualFundsContent handleOpenModal={handleOpenModal} />}
      {activeTab === 'insurance' && <InsuranceContent handleOpenModal={handleOpenModal} />}
      {activeTab === 'consulting' && <ConsultingContent handleOpenModal={handleOpenModal} />}
      {activeTab === 'promotions' && <PromotionsContent handleOpenModal={handleOpenModal} />}
      {activeTab === 'contact' && <ContactContent handleOpenModal={handleOpenModal} />}
    </div>
  );
}
