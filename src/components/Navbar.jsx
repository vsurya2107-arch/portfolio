import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ArrowLeft, Download } from 'lucide-react';
import { personalData } from '../data/portfolioData';

export default function Navbar({ activeSection = "hero", isDetailView = false, onBack }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "ABOUT", href: "#about", id: "about" },
    { name: "SKILLS", href: "#skills", id: "skills" },
    { name: "PROJECTS", href: "#work", id: "work" },
    { name: "EXPERIENCE", href: "#mentoring", id: "mentoring" },
    { name: "RESUME", href: "#resume", id: "resume" },
    { name: "CONTACT", href: "#contact", id: "contact" }
  ];

  const handleMobileNavClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const target = document.getElementById(id);
    if (!target) return;

    // Wait briefly for the mobile drawer collapse animation before scrolling
    setTimeout(() => {
      const headerOffset = 72;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementPosition - headerOffset),
        behavior: 'smooth'
      });
      window.history.replaceState(null, '', `#${id}`);
    }, 150);
  };

  return (
    <>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-[1px] md:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen || isDetailView
            ? 'py-3 bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shadow-xs'
            : 'py-5 bg-transparent'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between md:justify-end">
        {/* Mobile Fixed Back to Portfolio Button (only when viewing a detail page) */}
        {isDetailView ? (
          <button
            type="button"
            onClick={onBack}
            className="md:hidden inline-flex items-center space-x-2 py-1.5 text-sm font-bold text-zinc-900 hover:text-[#FF0033] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF0033] group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Portfolio</span>
          </button>
        ) : (
          <div className="md:hidden" />
        )}
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-zinc-100/90 p-1.5 rounded-full border border-zinc-200/80 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  data-cursor="GO"
                  className={`relative px-3.5 py-1.5 text-xs font-bold tracking-wider rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 bg-[#FF0033] rounded-full shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Quick Resume Link */}
          <a
            href={personalData.assets.resumePdf}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="DOWNLOAD"
            className="ml-2 inline-flex items-center space-x-1.5 bg-zinc-950 hover:bg-zinc-800 text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </a>
        </nav>

        {/* Mobile Menu Toggle Button (hidden on detail view) */}
        {!isDetailView && (
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2.5 text-zinc-900 focus:outline-none rounded-xl hover:bg-zinc-100 cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-[#FF0033]" /> : <Menu className="w-6 h-6" />}
          </button>
        )}
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden bg-white border-b border-zinc-200 px-6 py-6 space-y-4 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleMobileNavClick(e, link.id)}
                    className={`flex items-center justify-between py-2 text-sm font-bold border-b border-zinc-100 transition-colors ${
                      isActive ? 'text-[#FF0033]' : 'text-zinc-800 hover:text-[#FF0033]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className={`w-4 h-4 ${isActive ? 'text-[#FF0033]' : 'text-zinc-400'}`} />
                  </a>
                );
              })}
              <a
                href={personalData.assets.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 flex items-center justify-center space-x-2 bg-[#FF0033] text-white py-3 rounded-xl text-xs font-bold tracking-wider"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD RESUME (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
    </>
  );
}
