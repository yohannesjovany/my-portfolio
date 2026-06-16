"use client";

import React from "react";

export default function Hero() {
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-32">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 -left-48 h-96 w-96 rounded-full bg-brand/10 blur-3xl dark:bg-brand-light/5" />
      <div className="absolute top-1/2 -right-48 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-400/5" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Text Info */}
          <div className="space-y-8 lg:col-span-7">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-brand dark:border-teal-900/55 dark:bg-teal-950/30 dark:text-brand-light">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75 dark:bg-brand-light"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand dark:bg-brand-light"></span>
              </span>
              Available for senior roles & consulting
            </div>

            {/* Main Headlines */}
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-brand to-teal-500 bg-clip-text text-transparent dark:from-brand-light dark:to-teal-400">
                  Yohannes Welday
                </span>
              </h1>
              <p className="text-xl font-bold text-brand dark:text-brand-light md:text-2xl">
                Senior Frontend Developer with backend experience.
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
                I engineer production-grade, highly responsive web interfaces optimized for Core Web Vitals and SEO. 
                With a strong background in React, Next.js, and desktop native applications leveraging Electron.js, 
                I bridge the gap between robust frontend design and backend service logic.
              </p>
            </div>

            {/* Contact Details Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-md">
              {/* Location */}
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-900">
                  <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">Location</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">Addis Ababa, Ethiopia</p>
                </div>
              </div>

              {/* Phone */}
              <a href="tel:+251914426078" className="flex items-center gap-3 text-slate-600 hover:text-brand dark:text-slate-400 dark:hover:text-brand-light group transition-colors">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 group-hover:bg-brand/10 dark:bg-slate-900 dark:group-hover:bg-brand-light/10 transition-colors">
                  <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">Phone</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">(+251) 0914426078</p>
                </div>
              </a>

              {/* Email */}
              <a href="mailto:yohanneswelday777@gmail.com" className="flex items-center gap-3 text-slate-600 hover:text-brand dark:text-slate-400 dark:hover:text-brand-light group transition-colors sm:col-span-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 group-hover:bg-brand/10 dark:bg-slate-900 dark:group-hover:bg-brand-light/10 transition-colors">
                  <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">Email</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">yohanneswelday777@gmail.com</p>
                </div>
              </a>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-brand-hover dark:bg-brand-light dark:text-slate-950 dark:hover:bg-brand hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                View Selected Work
                <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/yohannes-welday-2631531a3/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                LinkedIn Profile
                <svg className="ml-2 h-4 w-4 text-slate-400 group-hover:text-slate-600 dark:text-slate-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Premium Code IDE Mockup Graphic */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl border border-slate-200/80 bg-white p-2 shadow-2xl dark:border-slate-800/80 dark:bg-slate-950">
              
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5 dark:border-slate-900">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs font-medium text-slate-400 dark:text-slate-600 font-mono">
                  welday_stack.ts
                </div>
                <div className="w-10" />
              </div>

              {/* IDE Content */}
              <div className="bg-slate-50 p-4 rounded-b-xl dark:bg-slate-950/40 font-mono text-[11px] leading-relaxed text-slate-700 dark:text-slate-400 overflow-x-auto">
                <div>
                  <span className="text-pink-600 dark:text-pink-400">import</span>{" "}
                  <span className="text-blue-600 dark:text-blue-400">{"{ SeniorFrontend }"}</span>{" "}
                  <span className="text-pink-600 dark:text-pink-400">from</span>{" "}
                  <span className="text-teal-600 dark:text-teal-400">"yohannes-welday"</span>;
                </div>
                <div className="mt-1">
                  <span className="text-pink-600 dark:text-pink-400">const</span>{" "}
                  <span className="text-purple-600 dark:text-purple-400">developer</span>{" "}
                  = <span className="text-pink-600 dark:text-pink-400">new</span>{" "}
                  <span className="text-yellow-600 dark:text-yellow-500">SeniorFrontend</span>{" }"}
                </div>
                <div className="pl-4 mt-1">
                  <span className="text-slate-400 dark:text-slate-600">// Over 4 years of proven engineering experience</span>
                </div>
                <div className="pl-4">
                  <span className="text-blue-500 dark:text-blue-400">coreStack</span>: [
                  <span className="text-teal-600 dark:text-teal-400">"Next.js"</span>,{" "}
                  <span className="text-teal-600 dark:text-teal-400">"React.js"</span>,{" "}
                  <span className="text-teal-600 dark:text-teal-400">"TypeScript"</span>
                  ],
                </div>
                <div className="pl-4">
                  <span className="text-blue-500 dark:text-blue-400">desktopNative</span>:{" "}
                  <span className="text-teal-600 dark:text-teal-400">"Electron.js"</span>,
                </div>
                <div className="pl-4">
                  <span className="text-blue-500 dark:text-blue-400">backendCapabilities</span>: [
                  <span className="text-teal-600 dark:text-teal-400">"PostgreSQL"</span>,{" "}
                  <span className="text-teal-600 dark:text-teal-400">"Prisma"</span>,{" "}
                  <span className="text-teal-600 dark:text-teal-400">"REST APIs"</span>
                  ]
                </div>
                <div className="mt-1">{"};"}</div>
                
                {/* Visual Analytics Simulation widget inside IDE */}
                <div className="mt-4 border border-dashed border-slate-200 rounded-lg p-3 bg-white dark:border-slate-800 dark:bg-slate-900/60">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Web Performance</span>
                    <span className="text-[10px] font-bold text-green-500">99% OPTIMIZED</span>
                  </div>
                  <div className="flex items-end gap-2.5 h-16 pt-2">
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-t h-[40%] transition-all hover:bg-brand" />
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-t h-[65%] transition-all hover:bg-brand" />
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-t h-[50%] transition-all hover:bg-brand" />
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-t h-[85%] transition-all hover:bg-brand" />
                    <div className="w-full bg-brand dark:bg-brand-light rounded-t h-[98%] animate-pulse" />
                  </div>
                  <div className="flex justify-between text-[8px] text-slate-400 dark:text-slate-500 mt-2 font-mono">
                    <span>LCP 0.6s</span>
                    <span>FID 12ms</span>
                    <span>CLS 0.01</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Decorative Floating Circle */}
            <div className="absolute -bottom-6 -right-6 h-20 w-20 rounded-full border border-teal-200/50 bg-teal-50/50 backdrop-blur-md dark:border-teal-800/20 dark:bg-teal-950/20 flex items-center justify-center animate-bounce duration-1000">
              <svg className="h-8 w-8 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
