"use client";

import React from "react";

export default function Skills() {
  const categories = [
    {
      title: "Languages & Core",
      description: "Foundational programming languages and core web specifications.",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      ),
      skills: ["TypeScript", "JavaScript (ES6+)", "Python", "HTML5", "CSS3", "C++", "Java"],
    },
    {
      title: "Frameworks & Libraries",
      description: "Frontend frameworks and state management tools powering modern apps.",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      skills: ["React.js", "Next.js", "Redux", "Zustand", "Electron.js", "Tailwind CSS", "i18next"],
    },
    {
      title: "Tooling & DevOps",
      description: "Version control, containerization, and communication protocols.",
      icon: (
        <svg className="h-6 w-6 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
        </svg>
      ),
      skills: ["Git", "GitHub", "Docker", "RESTful API Integration", "FCM (Firebase)", "Socket.IO"],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-100/60 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-brand dark:text-brand-light uppercase tracking-wider">
            Expertise
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Core Technical Stack
          </p>
          <div className="mt-4 h-1 w-12 bg-brand dark:bg-brand-light mx-auto rounded-full" />
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            A comprehensive list of engineering frameworks, libraries, languages, and orchestration tooling I leverage to construct secure, scalable applications.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm hover:shadow-md hover:border-brand/40 dark:border-slate-800/80 dark:bg-slate-950 dark:hover:border-brand-light/40 transition-all duration-300 group"
            >
              {/* Category Icon */}
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-900 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>

              {/* Title & Description */}
              <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
                {cat.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {cat.description}
              </p>

              {/* Skills Tags List */}
              <div className="mt-6 flex flex-wrap gap-2.5 flex-1 items-start content-start">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg bg-slate-100/80 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-brand/10 hover:text-brand dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-brand-light/10 dark:hover:text-brand-light border border-slate-200/30 dark:border-slate-800/30 transition-all duration-200 hover:scale-[1.03]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
