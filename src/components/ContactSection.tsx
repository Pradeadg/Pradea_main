"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { 
  Send, 
  MessageCircle, 
  Mail, 
  Copy, 
  Check, 
  ArrowUpRight, 
  Sparkles, 
  MapPin, 
  Phone, 
  ExternalLink
} from "lucide-react";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "Product Design (SaaS / Web)",
    budget: "$1,000 - $3,000",
    message: ""
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.contacts.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    const messageLines = [
      `*Halo Adam Teja (Pradea)!*`,
      `Saya ingin mendiskusikan project baru:`,
      ``,
      `• *Nama / Perusahaan:* ${formData.name}`,
      `• *Email:* ${formData.email}`,
      `• *Kebutuhan Layanan:* ${formData.projectType}`,
      ``,
      `*Detail & Goals Project:*`,
      formData.message,
    ];
    const text = encodeURIComponent(messageLines.join("\n"));
    window.open(`https://wa.me/6285819699796?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-28 relative overflow-hidden bg-obsidian-950/80 border-t border-white/[0.08]">
      
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-solar-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-solar-500/10 border border-solar-500/20 text-solar-400 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initiate Collaboration</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
            Let&apos;s Build Something <br />
            <span 
              className="text-gradient-split heading-glitch"
              data-text="Extraordinary Together"
            >
              Extraordinary Together
            </span>
          </h2>
          <p className="text-sm sm:text-base text-chrome-400 leading-relaxed">
            Have a product concept, design system need, or high-growth project? Reach out directly via WhatsApp, email, or send a project brief below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Fast Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Priority Card */}
            <a
              href={PERSONAL_INFO.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-obsidian-900 to-obsidian-900 border border-emerald-500/30 hover:border-emerald-500/60 shadow-xl shadow-emerald-500/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Fastest Response
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-emerald-300 transition-colors">
                Direct WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-chrome-400 mt-1">
                Chat directly on WhatsApp for immediate inquiries and call scheduling.
              </p>
              <div className="mt-4 flex items-center justify-between pt-4 border-t border-white/[0.06] text-xs font-mono text-emerald-400 font-semibold">
                <span>{PERSONAL_INFO.contacts.whatsapp}</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </a>

            {/* Email Card with Copy Trigger */}
            <div className="p-6 sm:p-7 rounded-3xl bg-obsidian-900/80 border border-white/[0.08] backdrop-blur-xl space-y-4">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-2xl bg-solar-500/15 text-solar-400 border border-solar-500/30">
                  <Mail className="w-6 h-6" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-mono text-chrome-300 border border-white/[0.08] transition-colors"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? "Copied to Clipboard!" : "Copy Email"}</span>
                </button>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Email Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-chrome-400 mt-1">
                  Send RFPs, detailed briefs, or job opportunities.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`mailto:${PERSONAL_INFO.contacts.email}`}
                  className="font-mono text-sm text-solar-400 hover:text-solar-300 transition-colors"
                >
                  {PERSONAL_INFO.contacts.email}
                </a>
              </div>
            </div>

            {/* Social & Professional Links */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PERSONAL_INFO.contacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-obsidian-900/70 border border-white/[0.08] hover:border-sky-400/40 text-left transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between text-sky-400 mb-2">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.96 0-1.74.78-1.74 1.74 0 .96.78 1.74 1.74 1.74.96 0 1.74-.78 1.74-1.74 0-.96-.78-1.74-1.74-1.74Z" />
                  </svg>
                  <ArrowUpRight className="w-3.5 h-3.5 text-chrome-400" />
                </div>
                <p className="text-xs font-semibold text-white">LinkedIn</p>
                <p className="text-[11px] font-mono text-chrome-400">{PERSONAL_INFO.contacts.linkedin}</p>
              </a>

              <a
                href={PERSONAL_INFO.contacts.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-obsidian-900/70 border border-white/[0.08] hover:border-solar-500/40 text-left transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between text-solar-400 mb-2">
                  <span className="font-bold font-mono text-sm">Bē</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-chrome-400" />
                </div>
                <p className="text-xs font-semibold text-white">Behance</p>
                <p className="text-[11px] font-mono text-chrome-400">{PERSONAL_INFO.contacts.behance}</p>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Brief Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-obsidian-900/80 border border-white/[0.08] backdrop-blur-xl relative shadow-2xl">
            
            <div className="space-y-2 pb-6 border-b border-white/[0.08] mb-6">
              <h3 className="font-display font-bold text-2xl text-white">
                Send a Project Brief
              </h3>
              <p className="text-xs sm:text-sm text-chrome-400">
                Fill in the details and I will reply within 24 hours with an initial estimation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                    Your Name / Company *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan / Acme Corp"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-950/80 border border-white/[0.1] focus:border-solar-500 text-white placeholder-chrome-600 text-sm focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-obsidian-950/80 border border-white/[0.1] focus:border-solar-500 text-white placeholder-chrome-600 text-sm focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                  Project Scope / Service Required
                </label>
                <select
                  value={formData.projectType}
                  onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-950/80 border border-white/[0.1] focus:border-solar-500 text-white text-sm focus:outline-none transition-colors"
                >
                  <option value="Product Design (SaaS / Web)">Product Design (SaaS / Web App)</option>
                  <option value="Mobile App UI/UX (iOS & Android)">Mobile App UI/UX (iOS &amp; Android)</option>
                  <option value="Design System & Component Tokenization">Design System &amp; Component Tokens</option>
                  <option value="Brand Identity & Marketing System">Brand Identity &amp; Visual Strategy</option>
                  <option value="Full-Time / Contract Designer Role">Full-Time / Contract Designer Role</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-chrome-400 tracking-wider">
                  Project Brief &amp; Goals *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your current product challenge, timeline, and what you aim to achieve..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-950/80 border border-white/[0.1] focus:border-solar-500 text-white placeholder-chrome-600 text-sm focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-solar-500 via-solar-600 to-amber-600 hover:from-solar-400 hover:to-amber-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-solar-500/25 hover:shadow-solar-500/40 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry &amp; Launch WhatsApp Chat</span>
              </button>

              {formSubmitted && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-mono text-center">
                  ✓ Inquiry initiated! Connecting you directly with Adam Teja...
                </div>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
