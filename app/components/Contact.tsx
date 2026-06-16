"use client";

import React, { useState, FormEvent } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }
    
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
    }

    // Reset status after 5 seconds
    setTimeout(() => {
      setStatus("idle");
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-100/60 dark:bg-slate-900/30 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base font-semibold text-brand dark:text-brand-light uppercase tracking-wider">
            Connect
          </h2>
          <p className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Get In Touch
          </p>
          <div className="mt-4 h-1 w-12 bg-brand dark:bg-brand-light mx-auto rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 max-w-5xl mx-auto items-start">
          
          {/* Left Column: Direct info cards */}
          <div className="space-y-6 lg:col-span-5">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Let's talk about your next project
            </h3>
            
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              I am always looking to collaborate on production-grade web interfaces, desktop software architectures, or fullstack integrations. Send a message, or use the direct coordinates below to connect.
            </p>

            <div className="space-y-4 pt-4">
              
              {/* Coordinate: Email */}
              <a href="mailto:yohanneswelday777@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-brand/30 dark:bg-slate-950 dark:border-slate-800/80 dark:hover:border-brand-light/35 transition-all duration-300 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-900 group-hover:bg-brand/10 dark:group-hover:bg-brand-light/10 transition-colors">
                  <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500">Email Address</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">yohanneswelday777@gmail.com</p>
                </div>
              </a>

              {/* Coordinate: Phone */}
              <a href="tel:+251914426078" className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-brand/30 dark:bg-slate-950 dark:border-slate-800/80 dark:hover:border-brand-light/35 transition-all duration-300 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-900 group-hover:bg-brand/10 dark:group-hover:bg-brand-light/10 transition-colors">
                  <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-455 dark:text-slate-500">Phone Number</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">(+251) 0914426078</p>
                </div>
              </a>

              {/* Coordinate: LinkedIn */}
              <a href="https://www.linkedin.com/in/yohannes-welday-2631531a3/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-brand/30 dark:bg-slate-950 dark:border-slate-800/80 dark:hover:border-brand-light/35 transition-all duration-300 group">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-900 group-hover:bg-brand/10 dark:group-hover:bg-brand-light/10 transition-colors">
                  <svg className="h-5 w-5 text-brand dark:text-brand-light" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-460 dark:text-slate-500">LinkedIn Profile</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">yohannes-welday-2631531a3</p>
                </div>
              </a>

            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-950/70">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Row 1: Name and Email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm bg-transparent outline-none focus:border-brand dark:border-slate-800 dark:focus:border-brand-light text-slate-850 dark:text-slate-100 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm bg-transparent outline-none focus:border-brand dark:border-slate-800 dark:focus:border-brand-light text-slate-850 dark:text-slate-100 transition-colors"
                  />
                </div>
              </div>

              {/* Row 2: Subject */}
              <div>
                <label htmlFor="subject" className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Collaboration details"
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm bg-transparent outline-none focus:border-brand dark:border-slate-800 dark:focus:border-brand-light text-slate-850 dark:text-slate-100 transition-colors"
                />
              </div>

              {/* Row 3: Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-1.5">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm bg-transparent outline-none focus:border-brand dark:border-slate-800 dark:focus:border-brand-light text-slate-850 dark:text-slate-100 transition-colors resize-none"
                />
              </div>

              {/* Status Banner */}
              {status === "success" && (
                <div className="flex items-center gap-2 rounded-lg bg-green-50/50 border border-green-200/50 px-4 py-3 text-xs text-green-700 dark:bg-green-950/20 dark:border-green-900/40 dark:text-green-400 animate-fade-in">
                  <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Your message has been sent successfully! I will get back to you shortly.</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50/50 border border-red-200/50 px-4 py-3 text-xs text-red-700 dark:bg-red-950/20 dark:border-red-900/40 dark:text-red-400">
                  <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Please fill out all required fields (*).</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex w-full items-center justify-center rounded-lg bg-brand py-3 text-sm font-semibold text-white shadow-md hover:bg-brand-hover dark:bg-brand-light dark:text-slate-950 dark:hover:bg-brand hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
              >
                {status === "submitting" ? (
                  <div className="flex items-center gap-2">
                    {/* Simple Spinner */}
                    <svg className="animate-spin h-4 w-4 text-white dark:text-slate-950" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Sending message...</span>
                  </div>
                ) : (
                  <span>Send Message</span>
                )}
              </button>

            </form>
          </div>

        </div>

        {/* Footer Coordinate details */}
        <div className="mt-24 pt-8 border-t border-slate-200/60 dark:border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 max-w-5xl mx-auto text-xs text-slate-500 dark:text-slate-400">
          <div>
            <p>© {new Date().getFullYear()} Yohannes Welday. All rights reserved.</p>
          </div>
          <div>
            <p>Built with React 19, Next.js 16, and Tailwind CSS v4.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
