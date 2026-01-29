"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    userType: "writer",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);

  const subjectOptions = [
    { value: "getting-started", label: "Getting Started" },
    { value: "payments", label: "Payments & Earnings" },
    { value: "tasks", label: "Help with Tasks" },
    { value: "account", label: "Account Issues" },
    { value: "feedback", label: "Feedback & Suggestions" },
    { value: "partnership", label: "Partnership Inquiry" },
    { value: "other", label: "Other" },
  ];

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0A0A0F]">
      {/* Animated Background */}
      <div className="pointer-events-none fixed inset-0">
        <div
          className="absolute h-[800px] w-[800px] rounded-full opacity-30 blur-[120px] transition-all duration-1000"
          style={{
            background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
            left: mousePosition.x - 400,
            top: mousePosition.y - 400,
          }}
        />
        <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-violet-600/20 to-transparent blur-[100px]" />
        <div className="absolute -right-40 bottom-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-indigo-600/20 to-transparent blur-[100px]" />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-purple-600/10 to-transparent blur-[80px]" />
        
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        
        <div className="absolute left-[10%] top-[20%] h-2 w-2 animate-pulse rounded-full bg-indigo-500/60" />
        <div className="absolute left-[80%] top-[15%] h-1.5 w-1.5 animate-pulse rounded-full bg-violet-500/60" style={{ animationDelay: '0.5s' }} />
        <div className="absolute left-[70%] top-[70%] h-2 w-2 animate-pulse rounded-full bg-purple-500/60" style={{ animationDelay: '1s' }} />
        <div className="absolute left-[20%] top-[80%] h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-500/60" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Navigation */}
      <nav className="fixed left-0 right-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-6 backdrop-blur-xl">
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 opacity-80 blur-sm transition-all group-hover:opacity-100 group-hover:blur-md" />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500">
                  <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
              </div>
              <span className="text-xl font-bold text-white">
                15<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Links</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 md:flex">
              {[
                { name: 'Home', href: '/' },
                { name: 'How It Works', href: '/how-it-works' },
                { name: 'About', href: '/about' },
                { name: 'Contact', href: '/contact', active: true },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium transition-all ${
                    item.active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.active && <span className="absolute inset-0 rounded-lg bg-white/10" />}
                  <span className="relative">{item.name}</span>
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link href="/login" className="hidden px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white sm:block">
                Sign In
              </Link>
              <Link href="/signup" className="group relative overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold text-white">
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500" />
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="relative">Get Started</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-32">
        {/* Hero Section */}
        <section className="relative pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                </span>
                <span className="text-sm font-medium text-indigo-300">We typically respond within 2 hours</span>
              </div>

              <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Let's Start a{' '}
                <span className="relative">
                  <span className="relative bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
                    Conversation
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path d="M2 10C50 4 150 0 298 6" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round"/>
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                        <stop stopColor="#818cf8"/>
                        <stop offset="0.5" stopColor="#a78bfa"/>
                        <stop offset="1" stopColor="#c084fc"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              <p className="mt-8 text-lg leading-relaxed text-slate-400 sm:text-xl">
                Have questions about earning with 15Links? Our team is here to help writers like you succeed.
              </p>
            </div>
          </div>
        </section>

        {/* Info Cards Section - TOP */}
        <section className="relative py-8">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* Stats Row */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 text-center backdrop-blur-xl transition-all hover:border-indigo-500/30">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-500/20 blur-2xl transition-all group-hover:bg-indigo-500/30" />
                <div className="relative">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/25">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-3xl font-bold text-white">2h</div>
                  <div className="mt-1 text-sm text-slate-400">Avg. Response</div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 text-center backdrop-blur-xl transition-all hover:border-violet-500/30">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-violet-500/20 blur-2xl transition-all group-hover:bg-violet-500/30" />
                <div className="relative">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 shadow-lg shadow-violet-500/25">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-3xl font-bold text-white">98%</div>
                  <div className="mt-1 text-sm text-slate-400">Satisfaction</div>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-6 text-center backdrop-blur-xl transition-all hover:border-purple-500/30">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-purple-500/20 blur-2xl transition-all group-hover:bg-purple-500/30" />
                <div className="relative">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/25">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="text-3xl font-bold text-white">24/7</div>
                  <div className="mt-1 text-sm text-slate-400">Available</div>
                </div>
              </div>
            </div>

            {/* Contact Methods Row */}
            <div className="grid gap-4 sm:grid-cols-3">
              <a href="mailto:support@15links.com" className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all hover:border-indigo-500/50 hover:bg-white/10">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 ring-1 ring-white/10">
                    <svg className="h-6 w-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-white">Email Us</h4>
                    <p className="truncate text-sm text-indigo-400">support@15links.com</p>
                  </div>
                  <svg className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>

              <a href="#" className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all hover:border-violet-500/50 hover:bg-white/10">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 ring-1 ring-white/10">
                    <svg className="h-6 w-6 text-violet-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-white">Join Discord</h4>
                    <p className="truncate text-sm text-violet-400">Community & Support</p>
                  </div>
                  <svg className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>

              <Link href="/help" className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all hover:border-purple-500/50 hover:bg-white/10">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 ring-1 ring-white/10">
                    <svg className="h-6 w-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-white">Help Center</h4>
                    <p className="truncate text-sm text-purple-400">Browse FAQs & Guides</p>
                  </div>
                  <svg className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Form Section - BOTTOM */}
        <section className="relative py-12">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-1 backdrop-blur-xl">
              <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-indigo-500/50 via-transparent to-violet-500/50 opacity-0 transition-opacity duration-500 hover:opacity-100" />
              
              <div className="relative rounded-[22px] bg-[#0A0A0F]/80 p-8 sm:p-10">
                {submitted ? (
                  <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                    <div className="relative mb-8">
                      <div className="absolute inset-0 animate-ping rounded-full bg-green-500/20" />
                      <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-emerald-500 shadow-lg shadow-green-500/25">
                        <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-white">Message Sent!</h2>
                    <p className="mt-4 max-w-md text-lg text-slate-400">
                      Thank you for reaching out. We'll get back to you within 2 hours during business hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", subject: "", message: "", userType: "writer" });
                      }}
                      className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/20"
                    >
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8 text-center">
                      <h2 className="text-2xl font-bold text-white sm:text-3xl">Send us a message</h2>
                      <p className="mt-2 text-slate-400">Fill out the form below and our team will respond promptly.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* User Type Selection */}
                      <div>
                        <label className="mb-3 block text-center text-sm font-medium text-slate-300">I am a...</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { value: 'writer', label: 'Writer', icon: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z' },
                            { value: 'publisher', label: 'Publisher', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' },
                            { value: 'other', label: 'Other', icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
                          ].map((type) => (
                            <label
                              key={type.value}
                              className={`group relative flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all ${
                                formData.userType === type.value
                                  ? 'border-indigo-500 bg-indigo-500/10'
                                  : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                              }`}
                            >
                              <input
                                type="radio"
                                name="userType"
                                value={type.value}
                                checked={formData.userType === type.value}
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <svg
                                className={`h-6 w-6 transition-colors ${
                                  formData.userType === type.value ? 'text-indigo-400' : 'text-slate-500'
                                }`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={type.icon} />
                              </svg>
                              <span className={`text-sm font-medium ${formData.userType === type.value ? 'text-white' : 'text-slate-400'}`}>
                                {type.label}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Name & Email Row */}
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="group relative">
                          <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                            Full Name
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              onFocus={() => setActiveField('name')}
                              onBlur={() => setActiveField(null)}
                              required
                              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/10"
                              placeholder="John Doe"
                            />
                            {activeField === 'name' && (
                              <div className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-50 blur-sm" />
                            )}
                          </div>
                        </div>
                        <div className="group relative">
                          <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                            Email Address
                          </label>
                          <div className="relative">
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              onFocus={() => setActiveField('email')}
                              onBlur={() => setActiveField(null)}
                              required
                              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/10"
                              placeholder="john@example.com"
                            />
                            {activeField === 'email' && (
                              <div className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-50 blur-sm" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Subject - Custom Dropdown */}
                      <div className="group relative">
                        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-300">
                          Subject
                        </label>
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                            onBlur={() => setTimeout(() => setIsSubjectOpen(false), 150)}
                            className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 text-left outline-none transition-all ${
                              isSubjectOpen
                                ? 'border-indigo-500/50 bg-white/10 ring-4 ring-indigo-500/10'
                                : 'border-white/10 bg-white/5 hover:bg-white/10'
                            }`}
                          >
                            <span className={formData.subject ? 'text-white' : 'text-slate-500'}>
                              {formData.subject
                                ? subjectOptions.find((opt) => opt.value === formData.subject)?.label
                                : 'Select a topic'}
                            </span>
                            <svg
                              className={`h-5 w-5 text-slate-500 transition-transform ${isSubjectOpen ? 'rotate-180' : ''}`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>

                          {/* Dropdown Menu */}
                          {isSubjectOpen && (
                            <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#1a1a24] shadow-2xl shadow-black/50">
                              {subjectOptions.map((option) => (
                                <button
                                  key={option.value}
                                  type="button"
                                  onClick={() => {
                                    setFormData({ ...formData, subject: option.value });
                                    setIsSubjectOpen(false);
                                  }}
                                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-all ${
                                    formData.subject === option.value
                                      ? 'bg-indigo-500/20 text-indigo-300'
                                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                                  }`}
                                >
                                  {formData.subject === option.value && (
                                    <svg className="h-4 w-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                  <span className={formData.subject === option.value ? '' : 'pl-7'}>{option.label}</span>
                                </button>
                              ))}
                            </div>
                          )}

                          {isSubjectOpen && (
                            <div className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-50 blur-sm" />
                          )}
                        </div>
                        {/* Hidden input for form validation */}
                        <input
                          type="hidden"
                          name="subject"
                          value={formData.subject}
                          required
                        />
                      </div>

                      {/* Message */}
                      <div className="group relative">
                        <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                          Message
                        </label>
                        <div className="relative">
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            onFocus={() => setActiveField('message')}
                            onBlur={() => setActiveField(null)}
                            required
                            rows={5}
                            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white placeholder-slate-500 outline-none transition-all focus:border-indigo-500/50 focus:bg-white/10 focus:ring-4 focus:ring-indigo-500/10"
                            placeholder="Tell us how we can help you..."
                          />
                          {activeField === 'message' && (
                            <div className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-50 blur-sm" />
                          )}
                        </div>
                        <p className="mt-2 text-right text-xs text-slate-500">{formData.message.length}/1000</p>
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative w-full overflow-hidden rounded-xl py-4 text-base font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500" />
                        <span className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 opacity-0 transition-opacity group-hover:opacity-100" />
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        
                        <span className={`relative flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                          Send Message
                          <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </span>
                        
                        {isSubmitting && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <svg className="h-6 w-6 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                          </span>
                        )}
                      </button>

                      {/* Privacy Notice */}
                      <p className="text-center text-xs text-slate-500">
                        By submitting this form, you agree to our{' '}
                        <Link href="/privacy" className="text-indigo-400 hover:underline">Privacy Policy</Link>
                        {' '}and{' '}
                        <Link href="/terms" className="text-indigo-400 hover:underline">Terms of Service</Link>.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-8 flex items-center justify-center gap-8 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">Secure & Encrypted</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-2 text-slate-400">
                <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span className="text-sm">100% Confidential</span>
              </div>
              <div className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-2 text-slate-400">
                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-sm">Trusted by 10k+ Writers</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="relative py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Frequently Asked Questions</h2>
              <p className="mt-4 text-lg text-slate-400">Quick answers to common questions</p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {[
                {
                  q: "How quickly can I start earning?",
                  a: "Once your account is verified, you can start completing tasks immediately. Most writers see earnings within 24-48 hours."
                },
                {
                  q: "When and how do I get paid?",
                  a: "We process payments weekly via PayPal. Once tasks are verified, earnings are paid on the next payment cycle."
                },
                {
                  q: "What types of websites are accepted?",
                  a: "We accept websites from real businesses with genuine traffic. Sites must have at least 1,000 monthly visitors."
                },
                {
                  q: "Is there a minimum payout threshold?",
                  a: "Yes, the minimum payout is $25. This helps reduce transaction fees for efficient payment processing."
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10"
                >
                  <h3 className="flex items-center gap-3 font-semibold text-white">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-violet-500/20 text-xs font-bold text-indigo-400">
                      {index + 1}
                    </span>
                    {faq.q}
                  </h3>
                  <p className="mt-3 pl-10 text-sm text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 text-indigo-400 transition-colors hover:text-indigo-300"
              >
                View all FAQs
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">15Links</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-400">
              <Link href="/privacy" className="transition-colors hover:text-white">Privacy</Link>
              <Link href="/terms" className="transition-colors hover:text-white">Terms</Link>
              <Link href="/help" className="transition-colors hover:text-white">Help</Link>
              <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
            </div>

            <p className="text-sm text-slate-500">© 2026 15Links. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
