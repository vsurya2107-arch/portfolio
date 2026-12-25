import React, { useState, useRef } from 'react';
import { CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { certificationsData, technicalActivitiesData } from '../data/portfolioData';

export default function CertificationsAndActivities({ onSelectCert }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width + 20;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), certificationsData.length - 1));
  };

  const scrollToCard = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(idx, 0), certificationsData.length - 1);
    const targetCard = el.children[clamped];
    if (!targetCard) return;
    el.scrollTo({
      left: targetCard.offsetLeft - el.offsetLeft,
      behavior: 'smooth'
    });
    setActiveIndex(clamped);
  };

  const handlePrev = () => {
    scrollToCard(activeIndex > 0 ? activeIndex - 1 : certificationsData.length - 1);
  };

  const handleNext = () => {
    scrollToCard(activeIndex < certificationsData.length - 1 ? activeIndex + 1 : 0);
  };

  return (
    <section className="py-20 sm:py-28 bg-white text-zinc-950 border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Certifications Section (Single-Row 7-Card Carousel with Arrows) */}
        <div>
          <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2.5 mb-3">
                <span className="text-[#FF0033] font-mono font-bold text-xs select-none">//</span>
                <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                  VERIFIED CREDENTIALS
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-950">
                CERTIFICATIONS
              </h2>
            </div>

            {/* Arrow Navigation Controls */}
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="w-10 h-10 rounded-full border border-zinc-200 bg-white hover:bg-zinc-950 hover:text-white hover:border-zinc-950 text-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="w-10 h-10 rounded-full border border-zinc-200 bg-white hover:bg-[#FF0033] hover:text-white hover:border-[#FF0033] text-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Single-Row Horizontal Snap Carousel (Mobile + Desktop) */}
          <div>
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {certificationsData.map((cert) => (
                <article
                  key={cert.id}
                  onClick={() => onSelectCert?.(cert)}
                  className="group w-[82vw] sm:w-[56vw] lg:w-[calc((100%-2.5rem)/3)] shrink-0 snap-start bg-white rounded-2xl border border-zinc-200/90 p-4 lg:p-5 shadow-xs hover:border-zinc-400 transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200/70 mb-4">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>

                    <span className="text-[11px] font-bold text-[#FF0033] uppercase tracking-wider block mb-1">
                      {cert.issuer}
                    </span>

                    <h3 className="text-base lg:text-lg font-bold text-zinc-950 leading-snug group-hover:text-[#FF0033] transition-colors">
                      {cert.title}
                    </h3>

                    <p className="text-sm text-zinc-600 leading-relaxed mt-2 line-clamp-3 font-normal">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectCert?.(cert);
                      }}
                      className="inline-flex items-center space-x-1.5 bg-[#FF0033] lg:bg-transparent hover:bg-[#D9002B] lg:hover:bg-transparent text-white lg:text-[#FF0033] lg:hover:text-[#D9002B] px-5 py-2.5 lg:p-0 rounded-lg text-xs lg:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span>View Certificate</span>
                      <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Progress Bar & Dot Indicators */}
            <div className="mt-5 flex items-center justify-between">
              <div className="w-28 sm:w-36 h-1 bg-zinc-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FF0033] rounded-full transition-all duration-300"
                  style={{ width: `${((activeIndex + 1) / certificationsData.length) * 100}%` }}
                />
              </div>

              <div className="flex items-center space-x-1.5">
                {certificationsData.map((cert, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      aria-label={`View ${cert.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive ? 'w-6 bg-[#FF0033]' : 'w-1.5 bg-zinc-300 hover:bg-zinc-400'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Technical Activities */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center space-x-2.5 mb-3">
              <span className="text-[#FF0033] font-mono font-bold text-xs select-none">//</span>
              <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                ACTIVE ENGAGEMENT
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-950">
              TECHNICAL ACTIVITIES
            </h2>
          </div>

          <div className="bg-zinc-50 rounded-2xl p-6 sm:p-7 border border-zinc-200/80 space-y-5">
            <div className="space-y-2.5">
              {technicalActivitiesData.activities.map((activity, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3 bg-white rounded-xl border border-zinc-200/80">
                  <CheckCircle2 className="w-4 h-4 text-[#FF0033] shrink-0" />
                  <span className="text-xs font-semibold text-zinc-800">{activity}</span>
                </div>
              ))}
            </div>

            {/* Skills Growth Outcome Tags */}
            <div className="pt-3 border-t border-zinc-200/60">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block mb-2">
                Skills Enhanced
              </span>
              <div className="flex flex-wrap gap-1.5">
                {technicalActivitiesData.outcomes.map((outcome, idx) => (
                  <span key={idx} className="text-xs font-medium bg-white border border-zinc-200/80 text-zinc-700 px-3 py-1 rounded-lg">
                    {outcome}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
