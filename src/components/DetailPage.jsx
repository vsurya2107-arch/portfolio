import React, { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Award } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import ProjectCaseStudy from './ProjectCaseStudy';

export default function DetailPage({ type, item, onBack }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [item?.id]);

  if (!item) return null;

  const isProject = type === 'project';
  const isArchive = type === 'archive';
  const isCert = type === 'certificate';

  const badgeText = isCert
    ? item.issuer
    : isArchive
    ? 'ARCHIVED PROJECT'
    : `${item.category}${item.number ? ` // ${item.number}` : ''}`;

  return (
    <section className="min-h-[85vh] bg-white text-zinc-950 pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Back Button (mobile uses fixed top bar) */}
        <button
          type="button"
          onClick={onBack}
          className="hidden md:inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-[#FF0033] transition-colors mb-8 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Portfolio</span>
        </button>

        {/* Left Image/Certificate + Right Description Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image / Certificate */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="w-full rounded-2xl overflow-hidden bg-zinc-50 border border-zinc-200/90 p-3 sm:p-4 shadow-xs">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl mx-auto"
                />
              ) : (
                <div className="aspect-[16/10] flex items-center justify-center text-sm font-semibold text-zinc-400">
                  {item.title}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Description & Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#FF0033] uppercase tracking-wider block">
                {badgeText}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-zinc-950 tracking-tight uppercase leading-tight">
                {item.title}
              </h1>
              {item.subtitle && (
                <p className="text-base font-semibold text-zinc-600">
                  {item.subtitle}
                </p>
              )}
              {isCert && item.collaboration && (
                <div className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-600 bg-zinc-100 px-3 py-1.5 rounded-lg mt-1">
                  <Award className="w-3.5 h-3.5 text-[#FF0033]" />
                  <span>{item.collaboration}</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">
                OVERVIEW
              </span>
              <p className="text-sm sm:text-base text-zinc-700 leading-relaxed whitespace-pre-line font-normal">
                {item.description}
              </p>
            </div>

            {/* Problem & Outcome (if available on Featured Project) */}
            {isProject && item.problem && (
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200/80 space-y-1.5">
                <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider block">
                  Problem Solved
                </span>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {item.problem}
                </p>
              </div>
            )}

            {isProject && item.contribution && (
              <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200/80 space-y-1.5">
                <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider block">
                  My Contribution
                </span>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  {item.contribution}
                </p>
              </div>
            )}

            {/* Key Features */}
            {item.keyFeatures && item.keyFeatures.length > 0 && (
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">
                  KEY FEATURES
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs sm:text-sm font-medium text-zinc-800 leading-snug">
                      <CheckCircle2 className="w-4 h-4 text-[#FF0033] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Stack */}
            {item.technologies && item.technologies.length > 0 && (
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider block">
                  TECHNOLOGY STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-zinc-50 text-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-200/80 text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Project Links */}
            {(isProject || isArchive) && (
              <div className="pt-4 border-t border-zinc-200/80 flex flex-wrap items-center gap-3">
                {item.github ? (
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-zinc-950 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <span className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-400 border border-zinc-200/80 px-3.5 py-2 rounded-xl text-xs font-medium">
                    <GithubIcon className="w-3.5 h-3.5 text-zinc-400" />
                    <span>GitHub Link Unavailable</span>
                  </span>
                )}

                {item.live ? (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-[#FF0033] hover:bg-[#D9002B] text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center space-x-2 bg-zinc-100 text-zinc-400 border border-zinc-200/80 px-3.5 py-2 rounded-xl text-xs font-medium">
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Demo Link Unavailable</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Full Technical Case Study (for Featured Projects) */}
        {isProject && item.caseStudy && (
          <div className="mt-12">
            <ProjectCaseStudy project={item} />
          </div>
        )}
      </div>
    </section>
  );
}
