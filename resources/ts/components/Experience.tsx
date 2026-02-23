import React, { useEffect, useRef, useState } from 'react';
import { experiences } from '../data/portfolioData';

const Experience: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('.experience-item');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section id="experience" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">My professional journey</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          {/* Mobile: left-4 (center of dot area), Desktop: left-1/2 */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-gradient-to-b from-purple-500 to-pink-500"></div>

          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              id={exp.id}
              className={`experience-item mb-12 relative ${
                index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto md:text-left'
              } md:w-1/2 transition-all duration-700 transform ${
                visibleItems.has(exp.id)
                  ? 'translate-y-0 opacity-100'
                  : index % 2 === 0
                  ? '-translate-x-10 opacity-0'
                  : 'translate-x-10 opacity-0'
              }`}
            >
              {/*
                Timeline dot:
                - Mobile: always left-4, -translate-x-1/2 → titik selalu di tengah garis kiri
                - Desktop even (kanan): right-0, translate-x-1/2 → titik di tepi kanan card, nempel ke garis tengah
                - Desktop odd (kiri): left-0, -translate-x-1/2 → titik di tepi kiri card, nempel ke garis tengah
              */}
              <div
                className={`absolute top-5 w-4 h-4 bg-purple-500 rounded-full ring-4 ring-slate-900 z-10
                  left-4 -translate-x-1/2
                  ${index % 2 === 0
                    ? 'md:left-auto md:right-0 md:translate-x-1/2'
                    : 'md:left-0 md:-translate-x-1/2'
                  }
                `}
              ></div>

              {/* Content card */}
              <div className="ml-12 md:ml-0 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl hover:shadow-purple-500/20 transition-all duration-300 border border-slate-700 hover:border-purple-500/50 group">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-purple-400 text-sm font-semibold">{exp.period}</span>
                  <span className="text-gray-600">•</span>
                  <span className="text-gray-400 text-sm">{exp.company}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors duration-300">
                  {exp.title}
                </h3>

                <ul className="space-y-3">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="text-gray-400 flex items-start gap-3">
                      <svg className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;