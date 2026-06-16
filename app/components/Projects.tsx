"use client";

import React from "react";

export default function Projects() {
  const projects = [
    {
      title: "KATECH",
      role: "Frontend / Platform Engineer",
      demoUrl: "https://katech-local.vercel.app/",
      tech: ["Next.js", "Tailwind CSS", "TypeScript", "AI Data Workspace"],
      domain: "AI Data Platform",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      bullets: [
        "Engineered an advanced AI data handling and processing website utilizing Next.js, Tailwind CSS, and TypeScript.",
        "Implemented an interactive workspace workflow that streamlines secure collaboration between administrators, data experts, and developers to process datasets efficiently for Korea Automotive Technology Institute."
      ]
    },
    {
      title: "Water Regen",
      role: "Desktop App Lead",
      demoUrl: "https://water-regen.vercel.app/",
      tech: ["Electron.js", "React.js", "Telemetry", "Real-time Charts", "Sensor Arrays"],
      domain: "Aquaculture IoT",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      bullets: [
        "Constructed an Electron.js + React telemetry desktop dashboard for commercial aquaculture operations, enabling real-time visual streaming of water metrics, tank history trackers, and sensor arrays."
      ]
    },
    {
      title: "Sheqlee",
      role: "Frontend Engineer",
      demoUrl: "https://sheqlee-30sqt4usv-yohannes-weldays-projects.vercel.app/",
      tech: ["React.js", "CSS Modules", "Redux", "Application State"],
      domain: "Freelance Ecosystem",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      bullets: [
        "Developed a full freelance job board ecosystem leveraging React, CSS Modules, and Redux for scalable multi-step application states."
      ]
    },
    {
      title: "Kazna Equb",
      role: "Fullstack Developer",
      appUrl: "https://play.google.com/store/apps/details?id=com.kaznafinancialtechnology.kazna_app",
      tech: ["Next.js API", "TypeScript", "Prisma", "PostgreSQL", "FCM", "AfroMessage", "Chappa Gateway"],
      domain: "Fintech Platform",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      bullets: [
        "Architected a fullstack financial platform featuring a robust administrative dashboard frontend and a unified Next.js REST API for seamless mobile application integration.",
        "Developed secure database schemas and server-side logic using TypeScript, Prisma, and PostgreSQL.",
        "Successfully integrated Firebase Cloud Messaging (FCM) for push notifications, AfroMessage for SMS communication, and the Chappa payment gateway for reliable transaction processing."
      ]
    },
    {
      title: "Kazna Landing Page",
      role: "Frontend Lead",
      demoUrl: "https://www.kaznaequbs.com/",
      tech: ["Next.js", "Tailwind CSS", "TypeScript", "SEO Optimization", "Core Web Vitals"],
      domain: "Marketing Platform",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
      ),
      bullets: [
        "Designed and developed a high-conversion, responsive corporate landing page using Next.js, Tailwind CSS, and TypeScript, aligning seamlessly with company branding guidelines.",
        "Optimized production builds for Core Web Vitals and search engines (SEO), achieving sub-second load times and excellent performance scores.",
        "Implemented interactive UI sections, smooth animations, and streamlined lead-capture forms integrated with analytics tracking systems."
      ]
    },
    {
      title: "MPI SaaS Platform",
      role: "Frontend Lead",
      tech: ["Next.js", "Tailwind CSS", "SaaS Periodization", "Interactive Schedules"],
      domain: "Sports Management",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      bullets: [
        "Developed a multi-tenant sports management application fostering structured relationships between tennis coaches, players, and organizations.",
        "Built a responsive, interactive user interface utilizing Next.js and Tailwind CSS for seamless schedule visualization and periodization tracking."
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-100/60 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-base font-semibold text-brand dark:text-brand-light uppercase tracking-wider">
            Portfolio
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Featured Client Projects
          </p>
          <div className="mt-4 h-1 w-12 bg-brand dark:bg-brand-light mx-auto rounded-full" />
        </div>

        {/* Info Callout Staging note */}
        <div className="mx-auto max-w-4xl mb-12 rounded-xl border border-teal-100 bg-teal-50/50 p-4 dark:border-teal-950/40 dark:bg-teal-950/20">
          <div className="flex items-start">
            <div className="shrink-0">
              <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-xs text-teal-800 dark:text-teal-400 font-medium">
                Note: Some of the selected project links feature active staging environments with mock data or pre-integration builds to showcase interface design and architecture.
              </p>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm hover:shadow-lg hover:border-brand/40 dark:border-slate-800/80 dark:bg-slate-950 dark:hover:border-brand-light/40 transition-all duration-300 group overflow-hidden"
            >
              {/* Upper Banner Section */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                    {proj.domain}
                  </span>
                  
                  {/* Small round icon */}
                  <div className="h-9 w-9 rounded-lg bg-slate-50 dark:bg-slate-900 flex items-center justify-center border border-slate-100 dark:border-slate-800 group-hover:scale-110 transition-transform duration-300">
                    {proj.icon}
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
                  {proj.title}
                </h3>
                <p className="text-xs font-semibold text-brand dark:text-brand-light mt-1">
                  {proj.role}
                </p>

                {/* Bullets */}
                <ul className="mt-4 space-y-2 flex-1">
                  {proj.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand dark:bg-brand-light shrink-0 mr-2 mt-1.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-semibold bg-slate-50 text-slate-500 border border-slate-100 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800 px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Lower Actions Section */}
              {(proj.demoUrl || proj.appUrl) ? (
                <div className="border-t border-slate-100 bg-slate-50/50 p-4 dark:border-slate-900 dark:bg-slate-950/50">
                  {proj.demoUrl && (
                    <a
                      href={proj.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand/5 border border-brand/20 px-3 py-2 text-xs font-bold text-brand hover:bg-brand hover:text-white dark:bg-brand-light/5 dark:border-brand-light/20 dark:text-brand-light dark:hover:bg-brand-light dark:hover:text-slate-950 transition-all duration-300"
                    >
                      <span>Live Demo</span>
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                  {proj.appUrl && (
                    <a
                      href={proj.appUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand border border-brand px-3 py-2 text-xs font-bold text-white hover:bg-brand-hover dark:bg-brand-light dark:border-brand-light dark:text-slate-950 dark:hover:bg-brand-light/90 transition-all duration-300"
                    >
                      <span>Mobile APP Store</span>
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </a>
                  )}
                </div>
              ) : (
                <div className="border-t border-slate-100 bg-slate-50/50 p-4 dark:border-slate-900 dark:bg-slate-950/50 text-center text-[10px] font-semibold text-slate-400 dark:text-slate-500 font-mono">
                  PROD ENV INTEGRATED
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
