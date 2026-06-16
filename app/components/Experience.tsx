"use client";

import React from "react";

export default function Experience() {
  const experiences = [
    {
      role: "Senior Frontend Developer",
      company: "Metni Systems",
      location: "Addis Ababa, Ethiopia",
      period: "Oct 2024 -- Present",
      tech: ["Next.js", "React.js", "Electron.js", "Tailwind CSS", "SEO", "Core Web Vitals"],
      bullets: [
        "Engineer production-grade, highly responsive web interfaces using Next.js and React optimized for Core Web Vitals and SEO.",
        "Design and maintain secure, cross-platform desktop native applications leveraging Electron.js for offline monitoring capabilities.",
        "Standardize modular UI components using Tailwind CSS, dramatically reducing development cycle times for secondary apps."
      ]
    },
    {
      role: "AI Engineer & Frontend Developer",
      company: "Mindsight Performance Institute (MPI)",
      location: "Remote",
      period: "Feb 2024 -- Present",
      tech: ["React.js", "Zustand", "AI Chatbots", "REST APIs", "Prediction Widgets"],
      bullets: [
        "Developed complex multi-tenant client interfaces allowing intuitive administrative control over scheduling, progressive tracking, and membership systems.",
        "Designed smooth, intuitive UI elements interacting cleanly with fast AI model endpoints (chatbots and prediction widgets)."
      ]
    },
    {
      role: "Fullstack / Frontend Developer",
      company: "Kazna Financial Technologies",
      location: "Mekelle, Ethiopia",
      period: "Nov 2022 -- Oct 2024",
      tech: ["Next.js", "Prisma", "PostgreSQL", "AfroMessage", "Chappa Gateway", "FCM"],
      bullets: [
        "Iterated on custom administrative control dashboards utilizing Next.js, crafting highly functional charting and transaction interfaces.",
        "Managed client-side codebases, aligning web components with backend notification services and mobile endpoint specifications."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative">
      {/* Decorative vertical background bar */}
      <div className="absolute top-1/3 right-10 h-80 w-80 rounded-full bg-brand/5 blur-3xl dark:bg-brand-light/2" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-brand dark:text-brand-light uppercase tracking-wider">
            History
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Professional Experience
          </p>
          <div className="mt-4 h-1 w-12 bg-brand dark:bg-brand-light mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Over the past several years, I have worked across systems and systems architectures, engineering web applications, cross-platform native software, and robust financial platforms.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-12 max-w-4xl mx-auto">
          {experiences.map((exp, idx) => (
            <div key={idx} className="mb-12 relative pl-8 md:pl-10 group">
              
              {/* Timeline dot marker with hover pulse */}
              <div className="absolute -left-[11px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white border-2 border-brand dark:bg-slate-950 dark:border-brand-light group-hover:scale-125 transition-transform duration-300">
                <span className="h-1.5 w-1.5 rounded-full bg-brand dark:bg-brand-light" />
              </div>

              {/* Card wrapper */}
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md dark:border-slate-800/80 dark:bg-slate-950/70 transition-all duration-300">
                
                {/* Upper Metadata Row */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-900">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1 text-sm font-semibold text-brand dark:text-brand-light">
                      <span>{exp.company}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="text-slate-500 font-normal dark:text-slate-400">{exp.location}</span>
                    </div>
                  </div>
                  <div className="shrink-0 text-xs md:text-sm font-semibold font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-3.5 py-1.5 rounded-lg border border-slate-200/30 dark:border-slate-800/30">
                    {exp.period}
                  </div>
                </div>

                {/* Accomplishment list */}
                <ul className="mt-5 space-y-3">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                      {/* Custom checkmark svg indicator */}
                      <svg className="h-5 w-5 text-brand dark:text-brand-light shrink-0 mr-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Pills */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-900 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 dark:bg-slate-900/60 dark:text-slate-400 px-2.5 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
