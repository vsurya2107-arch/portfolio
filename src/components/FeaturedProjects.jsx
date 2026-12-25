import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { mainProjects } from '../data/portfolioData';

export default function FeaturedProjects({ onSelectProject }) {
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const mobileCarouselRef = useRef(null);

  const handleCarouselScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    if (!firstCard) return;
    const cardWidth = firstCard.getBoundingClientRect().width + 16;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveMobileIndex(Math.min(Math.max(index, 0), mainProjects.length - 1));
  };

  const scrollToMobileCard = (idx) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const targetCard = el.children[idx];
    if (!targetCard) return;
    el.scrollTo({
      left: targetCard.offsetLeft - el.offsetLeft,
      behavior: 'smooth'
    });
    setActiveMobileIndex(idx);
  };

  return (
    <section id="work" className="py-20 sm:py-28 bg-white text-zinc-950 border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-2.5 mb-3">
          <span className="text-[#FF0033] font-mono font-bold text-xs select-none">//</span>
          <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            SELECTED PROJECTS
          </span>
        </div>

        <div className="mb-12 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-950">
            FEATURED <span className="text-[#FF0033]">WORK</span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed mt-2 max-w-2xl font-normal">
            Selected full-stack software applications featuring React, Node.js, Express, MongoDB, and practical AI integrations.
          </p>
        </div>

        {/* Mobile Snap Carousel (< lg) */}
        <div className="lg:hidden">
          <div
            ref={mobileCarouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {mainProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject?.(project)}
                className="w-[82vw] sm:w-[58vw] shrink-0 snap-start bg-white rounded-2xl border border-zinc-200/90 p-4 shadow-xs flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200/70 mb-4">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-zinc-400">
                        {project.title}
                      </div>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-zinc-950 leading-snug">
                    {project.title} — {project.subtitle}
                  </h3>

                  <p className="text-sm text-zinc-600 leading-relaxed mt-2 line-clamp-3 font-normal">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject?.(project);
                    }}
                    className="inline-flex items-center space-x-1.5 bg-[#FF0033] hover:bg-[#D9002B] text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile Progress Bar & Dot Indicators */}
          <div className="mt-5 flex items-center justify-between">
            <div className="w-28 h-1 bg-zinc-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#FF0033] rounded-full transition-all duration-300"
                style={{ width: `${((activeMobileIndex + 1) / mainProjects.length) * 100}%` }}
              />
            </div>

            <div className="flex items-center space-x-1.5">
              {mainProjects.map((project, idx) => {
                const isActive = idx === activeMobileIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => scrollToMobileCard(idx)}
                    aria-label={`View ${project.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-6 bg-[#FF0033]' : 'w-1.5 bg-zinc-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop Horizontal 5-Column Editorial Grid (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-5 lg:divide-x lg:divide-zinc-200/80">
          {mainProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              onClick={() => onSelectProject?.(project)}
              className="group flex flex-col justify-between lg:px-5 lg:first:pl-0 lg:last:pr-0 cursor-pointer"
            >
              <div>
                {/* Top Project Thumbnail */}
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200/80 mb-5">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-zinc-400">
                      {project.title}
                    </div>
                  )}
                </div>

                {/* Bold Title */}
                <h3 className="text-lg font-bold text-zinc-950 leading-snug group-hover:text-[#FF0033] transition-colors">
                  {project.title} — {project.subtitle}
                </h3>

                {/* Concise Summary */}
                <p className="text-sm text-zinc-600 leading-relaxed mt-2.5 line-clamp-3 font-normal">
                  {project.description}
                </p>
              </div>

              {/* Learn More Action */}
              <div className="mt-5 pt-1">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject?.(project);
                  }}
                  className="inline-flex items-center space-x-1.5 text-sm font-semibold text-[#FF0033] hover:text-[#D9002B] transition-colors cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
