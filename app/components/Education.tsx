"use client";

import React from "react";

export default function Education() {
  const educationItems = [
    {
      type: "Degree",
      title: "B.Sc. in Electrical and Computer Engineering",
      specialization: "Computer Engineering Stream",
      institution: "Addis Ababa University",
      year: "2019",
      description: "Rigorous engineering curriculum focusing on systems engineering, computer architecture, data structures & algorithms, digital systems design, and software development methodologies.",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l4-2.2v4c0 1.1-.9 2-2 2h-4c-1.1 0-2-.9-2-2v-4l4 2.2z" />
        </svg>
      )
    },
    {
      type: "Certification",
      title: "Meta Front-End Developer Professional Certificate",
      specialization: "Coursera Verified",
      institution: "Meta / Facebook",
      year: "2023",
      description: "Intensive 9-course program covering advanced React development, client-side script optimization, user experience (UX) layout design, mobile-first responsive architecture, and production testing tools.",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    }
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-10 h-72 w-72 rounded-full bg-brand/5 blur-3xl dark:bg-brand-light/2" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-brand dark:text-brand-light uppercase tracking-wider">
            Qualifications
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Education & Certifications
          </p>
          <div className="mt-4 h-1 w-12 bg-brand dark:bg-brand-light mx-auto rounded-full" />
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {educationItems.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col md:flex-row gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-brand/40 dark:border-slate-800/80 dark:bg-slate-950/70 dark:hover:border-brand-light/40 transition-all duration-300 group"
            >
              {/* Left Column: Icon Container */}
              <div className="shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>

              {/* Right Column: Details */}
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                    {item.type}
                  </span>
                  <span className="text-xs font-bold font-mono bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 px-2.5 py-1 rounded">
                    {item.year}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">
                  {item.title}
                </h3>
                
                <p className="text-sm font-semibold text-brand dark:text-brand-light">
                  {item.institution} <span className="text-slate-300 dark:text-slate-700">|</span> <span className="font-normal text-slate-500 dark:text-slate-400">{item.specialization}</span>
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
