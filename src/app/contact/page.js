"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MessageSquare, BookOpen, Clock, Shield, Users, ArrowRight, Check, ChevronDown, Send, Zap } from "lucide-react";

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
    <div className="min-h-screen bg-zinc-950">
      {/* Navigation */}
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="group flex items-center gap-3">
             
              <span className="text-xl font-bold tracking-tight text-white">15Links</span>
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
                  className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                    item.active ? 'text-emerald-400' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.name}
                  {item.active && (
                    <div className="absolute inset-x-2 -bottom-px h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400" />
                  )}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Link href="/login" className="hidden text-sm font-medium text-zinc-400 transition-colors hover:text-white sm:block">
                Sign In
              </Link>
              <Link href="/signup" className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-emerald-400 to-teal-400 px-5 py-2 text-sm font-semibold text-zinc-950 transition-transform hover:scale-105">
                <span className="relative z-10">Get Started</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        {/* Gradient Orbs Background */}
     

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
          

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Let's Talk
            </h1>

            <p className="mt-6 text-xl leading-relaxed text-zinc-400">
              Questions about earning with 15Links? Our team is ready to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { icon: Clock, value: "2h", label: "Avg Response", color: "emerald" },
              { icon: Users, value: "98%", label: "Satisfaction", color: "teal" },
              { icon: Shield, value: "24/7", label: "Available", color: "cyan" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-8 backdrop-blur-sm transition-all hover:border-zinc-700"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-${stat.color}-500/10`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}-400`} />
                  </div>
                  <div className="text-4xl font-bold text-white">{stat.value}</div>
                  <div className="mt-2 text-sm text-zinc-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="relative py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href="mailto:support@15links.com"
              className="group relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-emerald-500/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                  <Mail className="h-6 w-6 text-emerald-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-white">Email Us</h4>
                  <p className="truncate text-sm text-zinc-400">support@15links.com</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-zinc-600 transition-all group-hover:translate-x-1 group-hover:text-emerald-400" />
              </div>
            </a>

            <a
              href="#"
              className="group relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-teal-500/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-500/10">
                  <MessageSquare className="h-6 w-6 text-teal-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-white">Discord</h4>
                  <p className="truncate text-sm text-zinc-400">Join community</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-zinc-600 transition-all group-hover:translate-x-1 group-hover:text-teal-400" />
              </div>
            </a>

            <Link
              href="/help"
              className="group relative overflow-hidden rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-cyan-500/50"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10">
                  <BookOpen className="h-6 w-6 text-cyan-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-white">Help Center</h4>
                  <p className="truncate text-sm text-zinc-400">Browse FAQs</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-zinc-600 transition-all group-hover:translate-x-1 group-hover:text-cyan-400" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="relative py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800/50 bg-zinc-900/50 p-10 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/30 via-transparent to-transparent" />
            
            {submitted ? (
              <div className="relative flex min-h-[500px] flex-col items-center justify-center text-center">
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
                    <Check className="h-8 w-8 text-emerald-400" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-white">Message Delivered</h2>
                <p className="mt-4 max-w-md text-lg text-zinc-400">
                  We've received your message and will respond within 2 hours during business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", subject: "", message: "", userType: "writer" });
                  }}
                  className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" />
                  Send another message
                </button>
              </div>
            ) : (
              <div className="relative">
                <div className="mb-10">
                  <h2 className="text-3xl font-bold text-white">Drop us a line</h2>
                  <p className="mt-3 text-zinc-400">
                    Fill out the form and we'll get back to you shortly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* User Type */}
                  <div>
                    <label className="mb-4 block text-sm font-semibold text-white">I'm a...</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: "writer", label: "Writer" },
                        { value: "publisher", label: "Publisher" },
                        { value: "other", label: "Other" },
                      ].map((type) => (
                        <label
                          key={type.value}
                          className={`group cursor-pointer overflow-hidden rounded-xl border-2 p-5 text-center text-sm font-medium transition-all ${
                            formData.userType === type.value
                              ? "border-emerald-500 bg-emerald-500/10"
                              : "border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/50"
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
                          <span className={formData.userType === type.value ? "text-emerald-400" : "text-zinc-400 group-hover:text-zinc-300"}>
                            {type.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-3 block text-sm font-semibold text-white">
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-3 block text-sm font-semibold text-white">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="mb-3 block text-sm font-semibold text-white">
                      Subject
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                        onBlur={() => setTimeout(() => setIsSubjectOpen(false), 200)}
                        className="flex w-full items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-left outline-none transition-all hover:border-zinc-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      >
                        <span className={formData.subject ? "text-white" : "text-zinc-500"}>
                          {formData.subject
                            ? subjectOptions.find((opt) => opt.value === formData.subject)?.label
                            : "Select a topic"}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-zinc-500 transition-transform ${
                            isSubjectOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      {isSubjectOpen && (
                        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl">
                          {subjectOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, subject: option.value });
                                setIsSubjectOpen(false);
                              }}
                              className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm transition-colors ${
                                formData.subject === option.value
                                  ? "bg-emerald-500/10 text-emerald-400 font-semibold"
                                  : "text-zinc-300 hover:bg-zinc-800"
                              }`}
                            >
                              {formData.subject === option.value && (
                                <Check className="h-4 w-4 text-emerald-400" />
                              )}
                              <span className={formData.subject === option.value ? "" : "pl-7"}>
                                {option.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                      <input type="hidden" name="subject" value={formData.subject} required />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="mb-3 block text-sm font-semibold text-white">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3.5 text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                      placeholder="Tell us how we can help you..."
                    />
                    <div className="mt-2 flex items-center justify-between text-xs text-zinc-500">
                      <span>Be as detailed as you'd like</span>
                      <span>{formData.message.length}/1000</span>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 py-4 text-base font-semibold text-zinc-950 transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-3">
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Send Message
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    )}
                  </button>

                  {/* Privacy */}
                  <p className="text-center text-xs text-zinc-500">
                    By submitting, you agree to our{" "}
                    <Link href="/privacy" className="text-emerald-400 hover:text-emerald-300">
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/terms" className="text-emerald-400 hover:text-emerald-300">
                      Terms
                    </Link>
                    .
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-white">Common Questions</h2>
            <p className="mt-4 text-lg text-zinc-400">Quick answers to help you get started</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                q: "How quickly can I start earning?",
                a: "Once verified, you can begin completing tasks immediately. Most writers see their first earnings within 24-48 hours.",
              },
              {
                q: "When and how do I get paid?",
                a: "We process payments weekly via PayPal. Once tasks are verified, earnings are included in the next payment cycle.",
              },
              {
                q: "What types of websites are accepted?",
                a: "We accept sites from real businesses with genuine traffic. Minimum requirement: 1,000 monthly visitors.",
              },
              {
                q: "Is there a minimum payout threshold?",
                a: "Yes, $25 minimum. This helps reduce transaction fees and ensures efficient payment processing.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="group rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:border-zinc-700"
              >
                <h3 className="font-semibold text-white">{faq.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
            >
              View all FAQs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-zinc-800/50 bg-zinc-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="relative">
                
                
              </div>
              <span className="text-xl font-bold text-white">15Links</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-400">
              <Link href="/privacy" className="transition-colors hover:text-emerald-400">
                Privacy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-emerald-400">
                Terms
              </Link>
              <Link href="/help" className="transition-colors hover:text-emerald-400">
                Help
              </Link>
              <Link href="/contact" className="transition-colors hover:text-emerald-400">
                Contact
              </Link>
            </div>

            <p className="text-sm text-zinc-500">© 2026 15Links. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}