import React, { useEffect, useState } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import FeaturedProjects from './components/FeaturedProjects';
import OtherProjects from './components/OtherProjects';
import Mentoring from './components/Mentoring';
import CertificationsAndActivities from './components/CertificationsAndActivities';
import Services from './components/Services';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DetailPage from './components/DetailPage';
import { mainProjects, secondaryProjects, certificationsData } from './data/portfolioData';

function parseDetailFromHash() {
  const hash = window.location.hash;
  const match = hash.match(/^#detail\/(project|archive|certificate)\/(.+)$/);
  if (!match) return null;
  const [, type, id] = match;
  if (type === 'project') {
    const item = mainProjects.find((p) => p.id === id);
    return item ? { type, item } : null;
  }
  if (type === 'archive') {
    const item = secondaryProjects.find((p) => p.id === id);
    return item ? { type, item } : null;
  }
  if (type === 'certificate') {
    const item = certificationsData.find((c) => c.id === id);
    return item ? { type, item } : null;
  }
  return null;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [detailView, setDetailView] = useState(() => parseDetailFromHash());

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseDetailFromHash();
      setDetailView(parsed);
      if (!parsed && window.location.hash && !window.location.hash.startsWith('#detail/')) {
        const targetId = window.location.hash.slice(1);
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  useEffect(() => {
    if (detailView) return;
    // Section Observer for active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, [detailView]);

  const openDetail = (type, item) => {
    window.history.pushState(null, '', `#detail/${type}/${item.id}`);
    setDetailView({ type, item });
  };

  const closeDetail = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.history.replaceState(null, '', '#work');
      setDetailView(null);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans selection:bg-[#FF0033] selection:text-white relative">
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Global Navigation Header */}
      <Navbar
        activeSection={activeSection}
        isDetailView={Boolean(detailView)}
        onBack={closeDetail}
      />

      {/* Main Content or Dedicated Detail Page */}
      {detailView ? (
        <main>
          <DetailPage
            type={detailView.type}
            item={detailView.item}
            onBack={closeDetail}
          />
        </main>
      ) : (
        <main>
          {/* 01. HERO SECTION */}
          <Hero />

          {/* 02. WHO I AM / ABOUT SECTION */}
          <About />

          {/* 03. TECHNICAL SKILLS EXPERIENCE */}
          <Skills />

          {/* 04. SELECTED MAIN PROJECTS SHOWCASE */}
          <FeaturedProjects onSelectProject={(p) => openDetail('project', p)} />

          {/* 05. SECONDARY PROJECTS ARCHIVE */}
          <OtherProjects onSelectProject={(p) => openDetail('archive', p)} />

          {/* 06. LEADERSHIP & MENTORING EXPERIENCE */}
          <Mentoring />

          {/* 07. CERTIFICATIONS & TECHNICAL ACTIVITIES */}
          <CertificationsAndActivities onSelectCert={(c) => openDetail('certificate', c)} />

          {/* 08. TECHNICAL CAPABILITIES / SERVICES */}
          <Services />

          {/* 09. RESUME SECTION */}
          <ResumeSection />

          {/* 10. CONTACT SECTION */}
          <Contact />
        </main>
      )}

      {/* 11. FOOTER */}
      <Footer />
    </div>
  );
}
