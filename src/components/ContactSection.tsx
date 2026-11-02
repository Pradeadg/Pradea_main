"use client";

import React, { useState, useRef, useEffect } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { 
  validateContactForm, 
  ContactFormData, 
  FormErrors 
} from "@/utils/contactValidation";
import { 
  Send, 
  MessageCircle, 
  Mail, 
  Copy, 
  Check, 
  ArrowUpRight, 
  Sparkles 
} from "lucide-react";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    projectType: PROJECT_TYPE_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    message: "",
  });
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const copyTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field as keyof FormErrors]) {
      setFormErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  /**
   * Client-side validation logic
   */
  const validateForm = () => {
    const { isValid, errors } = validateContactForm(formData);
    setFormErrors(errors);
    return isValid;
  };

  /**
   * Resilient clipboard copy with fallback to document.execCommand('copy')
   * and 2,500ms timeout feedback state
   */
  const handleCopyEmail = async () => {
    const email = PERSONAL_INFO.contacts.email;
    let success = false;

    if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(email);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success && typeof document !== "undefined") {
      try {
        const textArea = document.createElement("textarea");
        textArea.value = email;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "-9999px";
        textArea.setAttribute("readonly", "");
        document.body.appendChild(textArea);
        textArea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textArea);
      } catch {
        success = false;
      }
    }

    setCopiedEmail(true);
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setCopiedEmail(false);
    }, 2500);
  };

  /**
   * Dynamic WhatsApp submission with pop-up blocker fallback
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validateForm();
    if (!isValid) {
      return;
    }

    setFormSubmitted(true);

    const messageLines = [
      `*Halo Adam Teja (Pradea)!*`,
      `Saya ingin mendiskusikan project baru:`,
      ``,
      `• *Nama / Perusahaan:* ${formData.name.trim()}`,
      `• *Email:* ${formData.email.trim()}`,
      `• *Kebutuhan Layanan:* ${formData.projectType}`,
      ``,
      `*Detail & Goals Project:*`,
      formData.message.trim(),
    ];
    const text = encodeURIComponent(messageLines.join("\n"));
    const targetUrl = `${PERSONAL_INFO.contacts.whatsappUrl}?text=${text}`;

    try {
      const openedWindow = window.open(targetUrl, "_blank", "noopener,noreferrer");
      if (!openedWindow || openedWindow.closed || typeof openedWindow.closed === "undefined") {
        window.location.href = targetUrl;
      }
    } catch {
      window.location.href = targetUrl;
    }
  };

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-32 relative overflow-hidden bg-surface-canvas text-text-body border-t border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header: Editorial Pill Badge & Solid Typography */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-card border border-border-subtle text-text-muted text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-text-muted" />
            <span>Initiate Collaboration</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-medium text-3xl sm:text-5xl text-text-primary tracking-tight">
            Let&apos;s Build Something <br />
            <span className="text-text-primary">
              Extraordinary Together
            </span>
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Have a product concept, design system need, or high-growth project? Reach out directly via WhatsApp, email, or send a project brief below.
          </p>
        </div>

        {/* 12-Column Desktop Grid / 1-Column Mobile Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
          
          {/* Left Column: Direct Fast Channels (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Priority Card */}
            <a
              href={PERSONAL_INFO.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 sm:p-7 rounded-2xl bg-surface-card hover:bg-surface-hover border border-border-subtle hover:border-border-strong transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-surface-canvas text-accent-green border border-border-subtle">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-ping" />
                  Fastest Response
                </span>
              </div>
              <h3 className="font-display font-medium text-xl text-text-primary group-hover:text-white transition-colors">
                Direct WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-text-muted mt-1">
                Chat directly on WhatsApp for immediate inquiries and call scheduling.
              </p>
              <div className="mt-4 flex items-center justify-between pt-4 border-t border-border-subtle text-xs font-mono text-accent-green font-semibold">
                <span>{PERSONAL_INFO.contacts.whatsapp}</span>
                <ArrowUpRight className="w-4 h-4 text-[#8a8a8a] group-hover:text-[#ffdd1a] transition-colors transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>

            {/* Email Card with Copy Trigger */}
            <div className="p-6 sm:p-7 rounded-2xl bg-surface-card border border-border-subtle space-y-4">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-xl bg-surface-canvas text-text-primary border border-border-subtle">
                  <Mail className="w-6 h-6 text-text-primary" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors border ${
                    copiedEmail
                      ? "bg-accent-green/10 text-accent-green border-accent-green/30"
                      : "bg-surface-canvas hover:bg-surface-hover text-text-muted border-border-subtle hover:text-text-primary"
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent-green" />
                      <span>Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-text-muted" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <h3 className="font-display font-medium text-xl text-text-primary">
                  Email Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-text-muted mt-1">
                  Send RFPs, detailed briefs, or job opportunities.
                </p>
              </div>

              <div className="pt-2 border-t border-[#2d2d2d]">
                <a
                  href={`mailto:${PERSONAL_INFO.contacts.email}`}
                  className="font-mono text-sm text-text-primary hover:text-accent-gold transition-colors"
                >
                  {PERSONAL_INFO.contacts.email}
                </a>
              </div>
            </div>

            {/* Social & Professional Coordinates */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={PERSONAL_INFO.contacts.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-surface-card hover:bg-surface-hover border border-border-subtle hover:border-border-strong text-left transition-all duration-200"
              >
                <div className="flex items-center justify-between text-text-muted mb-2">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.96 0-1.74.78-1.74 1.74 0 .96.78 1.74 1.74 1.74.96 0 1.74-.78 1.74-1.74 0-.96-.78-1.74-1.74-1.74Z" />
                  </svg>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
                </div>
                <p className="text-xs font-medium text-text-primary">LinkedIn</p>
                <p className="text-[11px] font-mono text-text-muted">{PERSONAL_INFO.contacts.linkedin}</p>
              </a>

              <a
                href={PERSONAL_INFO.contacts.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-surface-card hover:bg-surface-hover border border-border-subtle hover:border-border-strong text-left transition-all duration-200"
              >
                <div className="flex items-center justify-between text-text-muted mb-2">
                  <span className="font-bold font-mono text-sm">Bē</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-muted" />
                </div>
                <p className="text-xs font-medium text-text-primary">Behance</p>
                <p className="text-[11px] font-mono text-text-muted">{PERSONAL_INFO.contacts.behance}</p>
              </a>
            </div>

            {/* Location & Timezone Stamp */}
            <div className="p-4 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] flex items-center justify-between text-xs font-mono text-[#8a8a8a]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#ffdd1a]" />
                <span className="text-[#dedede]">{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#8a8a8a]" />
                <span>GMT+7 (Bogor, ID)</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Brief Form (7 cols on lg) */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-card border border-border-subtle shadow-editorial">
            
            <div className="space-y-2 pb-6 border-b border-border-subtle mb-6">
              <h3 className="font-display font-medium text-2xl text-text-primary">
                Send a Project Brief
              </h3>
              <p className="text-xs sm:text-sm text-text-muted">
                Fill in the details and I will reply within 24 hours with an initial estimation.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} className="space-y-5">
              
              {/* Field 1 & 2: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-mono uppercase text-text-muted tracking-wider block">
                    Your Name / Company *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="e.g. Alex Morgan / Acme Corp"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-surface-canvas text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:ring-0 transition-colors border ${
                      formErrors.name 
                        ? "border-accent-gold focus:border-accent-gold" 
                        : "border-border-subtle focus:border-border-strong"
                    }`}
                  />
                  {formErrors.name && (
                    <p className="text-xs font-mono text-text-muted mt-1" role="alert">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-mono uppercase text-text-muted tracking-wider block">
                    Your Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-surface-canvas text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:ring-0 transition-colors border ${
                      formErrors.email 
                        ? "border-accent-gold focus:border-accent-gold" 
                        : "border-border-subtle focus:border-border-strong"
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-xs font-mono text-text-muted mt-1" role="alert">
                      {formErrors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Field 3: Project Type */}
              <div className="space-y-1.5">
                <label htmlFor="contact-project-type" className="text-xs font-mono uppercase text-text-muted tracking-wider block">
                  Project Scope / Service Required
                </label>
                <select
                  id="contact-project-type"
                  name="projectType"
                  value={formData.projectType}
                  onChange={(e) => handleInputChange("projectType", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-surface-canvas text-text-primary border border-border-subtle focus:border-border-strong text-sm focus:outline-none focus:ring-0 transition-colors"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#1c1c1c] text-[#dedede]">
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p className="text-xs text-red-400 font-mono mt-1">{errors.budget}</p>
                )}
              </div>

              {/* Field 5: Message / Brief */}
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-mono uppercase text-text-muted tracking-wider block">
                  Project Brief &amp; Goals *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Describe your current product challenge, timeline, and what you aim to achieve..."
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl bg-surface-canvas text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:ring-0 transition-colors resize-none border ${
                    formErrors.message 
                      ? "border-accent-gold focus:border-accent-gold" 
                      : "border-border-subtle focus:border-border-strong"
                  }`}
                />
                {formErrors.message && (
                  <p className="text-xs font-mono text-text-muted mt-1" role="alert">
                    {formErrors.message}
                  </p>
                )}
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-text-primary hover:bg-white text-surface-canvas font-medium text-sm tracking-wide flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-surface-canvas" />
                <span>Submit Inquiry &amp; Launch WhatsApp Chat</span>
              </button>

              {formSubmitted && (
                <div className="p-3 rounded-xl bg-[#1c1c1c] border border-[#16ca52]/40 text-[#16ca52] text-xs font-mono text-center flex items-center justify-center gap-2">
                  <Check className="w-3.5 h-3.5" />
                  <span>Inquiry formatted &amp; dispatched! Connecting you directly via WhatsApp...</span>
                </div>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
