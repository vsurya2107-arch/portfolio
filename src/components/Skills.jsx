import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  MonitorSmartphone,
  Globe,
  Layers,
  Table2,
  Braces,
  Hand,
  Sparkles
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const SKILL_LOGOS = {
  'React.js': 'https://cdn.simpleicons.org/react/61DAFB',
  'Flutter': 'https://cdn.simpleicons.org/flutter/02569B',
  'JavaScript (ES6+)': 'https://cdn.simpleicons.org/javascript/F7DF1E',
  'HTML5': 'https://cdn.simpleicons.org/html5/E34F26',
  'CSS3': 'https://cdn.simpleicons.org/css/1572B6',
  'Node.js': 'https://cdn.simpleicons.org/nodedotjs/5FA04E',
  'Express.js': 'https://cdn.simpleicons.org/express/000000',
  'MongoDB': 'https://cdn.simpleicons.org/mongodb/47A248',
  'Git': 'https://cdn.simpleicons.org/git/F05032',
  'GitHub': 'https://cdn.simpleicons.org/github/181717',
  'Vite': 'https://cdn.simpleicons.org/vite/646CFF',
  'Postman': 'https://cdn.simpleicons.org/postman/FF6C37',
  'Vercel / Deployment Workflows': 'https://cdn.simpleicons.org/vercel/000000',
  'Cloudflare': 'https://cdn.simpleicons.org/cloudflare/F38020',
  'OpenAI API / Gemini API': 'https://cdn.simpleicons.org/googlegemini/8E75B2',
  'Python ML Pipelines': 'https://cdn.simpleicons.org/python/3776AB'
};

const FALLBACK_ICONS = {
  'Responsive Web Design': MonitorSmartphone,
  'RESTful APIs': Globe,
  'Middleware Architecture': Layers,
  'Schema Architecture': Table2,
  'NoSQL Data Modeling': Braces,
  'AI Gesture Recognition': Hand,
  'AI-Assisted Workflows': Sparkles
};

function SkillBadgeIcon({ skill }) {
  const logoUrl = SKILL_LOGOS[skill];
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt=""
        aria-hidden="true"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
        className="w-5 h-5 object-contain shrink-0"
      />
    );
  }
  const FallbackIcon = FALLBACK_ICONS[skill] || Code2;
  return <FallbackIcon className="w-5 h-5 text-zinc-600 shrink-0" aria-hidden="true" />;
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const visibleCategories = skillsData.categories.filter(
    (cat) => activeCategory === "all" || activeCategory === cat.id
  );

  return (
    <section id="skills" className="py-20 sm:py-28 bg-zinc-50/60 border-t border-zinc-200/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center space-x-2.5 mb-3">
          <span className="text-[#FF0033] font-mono font-bold text-xs select-none">//</span>
          <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            TECHNICAL STACK
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-950 uppercase tracking-tight">
              TECHNICAL <span className="text-[#FF0033]">SKILLS</span>
            </h2>
            <p className="text-zinc-600 text-sm mt-2 max-w-xl font-normal">
              Core technologies applied in practical full-stack project development.
            </p>
          </div>

          {/* Clean Category Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                activeCategory === "all"
                  ? 'bg-zinc-950 text-white'
                  : 'bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200/80'
              }`}
            >
              All Skills
            </button>
            {skillsData.categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-zinc-950 text-white'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100 border border-zinc-200/80'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Alternating Marquee Category Rows */}
        <div className="space-y-9">
          {visibleCategories.map((category, rowIndex) => {
            const isLeftToRight = rowIndex % 2 === 1;
            // Repeat items enough times per half so wide screens have zero gaps
            const repeatCount = category.skills.length <= 4 ? 4 : 3;
            const halfTrack = Array.from({ length: repeatCount }, () => category.skills).flat();
            const fullTrack = [...halfTrack, ...halfTrack];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4 }}
                className="space-y-3"
              >
                {/* Category Label */}
                <h3 className="text-xs font-bold tracking-widest text-zinc-700 uppercase">
                  {category.title}
                </h3>

                {/* Marquee Track with Edge Fade */}
                <div
                  className="marquee-container relative w-full overflow-hidden py-1"
                  style={{
                    maskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
                    WebkitMaskImage: 'linear-gradient(to right, transparent, black 6%, black 94%, transparent)'
                  }}
                >
                  <div
                    className={`flex w-max gap-4 ${
                      isLeftToRight ? 'animate-marquee-right' : 'animate-marquee-left'
                    }`}
                  >
                    {fullTrack.map((skill, idx) => (
                      <div
                        key={`${category.id}-${idx}`}
                        className="inline-flex items-center space-x-3 bg-white px-5 py-3 rounded-xl border border-zinc-200/90 shadow-xs hover:border-zinc-950 transition-colors shrink-0 select-none"
                      >
                        <SkillBadgeIcon skill={skill} />
                        <span className="text-sm font-semibold text-zinc-900 whitespace-nowrap">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
