"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { copyToClipboard } from "@/utils/clipboard";
import {
  InquiryFormData,
  PROJECT_TYPE_OPTIONS,
  BUDGET_OPTIONS,
  validateInquiryForm,
  generateWhatsAppUrl,
  ValidationErrors,
} from "@/utils/contactForm";
import {
  Send,
  MessageCircle,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});

  const [formData, setFormData] = useState<InquiryFormData>({
    name: "",
    email: "",
    projectType: PROJECT_TYPE_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    message: "",
  });

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(PERSONAL_INFO.contacts.email);
    if (success) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateInquiryForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setFormSubmitted(true);

    const waUrl = generateWhatsAppUrl(formData);
    if (typeof window !== "undefined") {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleInputChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#141414] text-[#dedede] relative border-t border-[#2d2d2d]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1c1c1c] border border-[#2d2d2d] text-[#8a8a8a] text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#ffdd1a]" />
            <span>Initiate Collaboration</span>
          </div>
          {/* Copyright (c) Rendy Ariawindana - 081805040354 - rendy.ariawindana@gmail.com */}
          <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#dedede] tracking-tight">
            Let&apos;s Build Something <br />
            <span className="text-[#8a8a8a]">Extraordinary Together</span>
          </h2>
          <p className="text-sm sm:text-base text-[#8a8a8a] leading-relaxed">
            Have a product concept, design system initiative, or engineering collaboration? Reach out directly via WhatsApp, email, or serialize your brief below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Coordinates & Fast Channels */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* WhatsApp Priority Card */}
            <a
              href={PERSONAL_INFO.contacts.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-2.5 rounded-xl bg-[#242424] text-[#dedede] border border-[#2d2d2d]">
                  <MessageCircle className="w-5 h-5 text-[#16ca52]" />
                </div>
                <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded-full bg-[#242424] text-[#16ca52] border border-[#2d2d2d] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16ca52] animate-pulse" />
                  Fastest Response
                </span>
              </div>
              <h3 className="font-display font-medium text-lg text-[#dedede] group-hover:text-[#ffdd1a] transition-colors">
                Direct WhatsApp
              </h3>
              <p className="text-xs text-[#8a8a8a] mt-1">
                Direct messaging for immediate project inquiries, scoping, and call coordination.
              </p>
              <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#2d2d2d] text-xs font-mono text-[#dedede]">
                <span>{PERSONAL_INFO.contacts.whatsapp}</span>
                <ArrowUpRight className="w-4 h-4 text-[#8a8a8a] group-hover:text-[#ffdd1a] transition-colors transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>

            {/* Email Inquiry Card with Copy Trigger */}
            <div className="p-6 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] space-y-4">
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-[#242424] text-[#dedede] border border-[#2d2d2d]">
                  <Mail className="w-5 h-5 text-[#dedede]" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#242424] hover:bg-[#2d2d2d] text-xs font-mono text-[#dedede] border border-[#2d2d2d] transition-colors focus:outline-none focus:ring-1 focus:ring-[#ffdd1a]"
                  aria-label="Copy Email to Clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#16ca52]" />
                      <span className="text-[#16ca52]">Copied to clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#8a8a8a]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div>
                <h3 className="font-display font-medium text-lg text-[#dedede]">
                  Email Inquiry
                </h3>
                <p className="text-xs text-[#8a8a8a] mt-1">
                  Send RFPs, comprehensive briefs, or contract proposals.
                </p>
              </div>

              <div className="pt-2 border-t border-[#2d2d2d]">
                <a
                  href={`mailto:${PERSONAL_INFO.contacts.email}`}
                  className="font-mono text-sm text-[#dedede] hover:text-[#ffdd1a] transition-colors"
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
                className="group p-4 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] transition-all"
              >
                <div className="flex items-center justify-between text-[#8a8a8a] mb-2">
                  <span className="font-mono text-xs font-semibold text-[#dedede] group-hover:text-[#ffdd1a] transition-colors">LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#ffdd1a] transition-colors" />
                </div>
                <p className="text-[11px] font-mono text-[#8a8a8a] truncate">
                  {PERSONAL_INFO.contacts.linkedin}
                </p>
              </a>

              <a
                href={PERSONAL_INFO.contacts.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] hover:border-[#393939] transition-all"
              >
                <div className="flex items-center justify-between text-[#8a8a8a] mb-2">
                  <span className="font-mono text-xs font-semibold text-[#dedede] group-hover:text-[#ffdd1a] transition-colors">Behance</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#ffdd1a] transition-colors" />
                </div>
                <p className="text-[11px] font-mono text-[#8a8a8a] truncate">
                  {PERSONAL_INFO.contacts.behance}
                </p>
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

          {/* Right Column: Interactive Brief Form (5 Controlled Inputs) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#1c1c1c] border border-[#2d2d2d] relative shadow-lg">
            
            <div className="space-y-1 pb-5 border-b border-[#2d2d2d] mb-6">
              <h3 className="font-display font-medium text-xl sm:text-2xl text-[#dedede]">
                Send a Project Brief
              </h3>
              <p className="text-xs text-[#8a8a8a]">
                Fill out the required parameters. Submitting automatically serializes and launches your formatted WhatsApp inquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              
              {/* Field 1 & 2: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-mono uppercase text-[#8a8a8a] tracking-wider block">
                    Your Name / Company *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan / Acme Corp"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] placeholder-[#8a8a8a] text-sm focus:outline-none focus:ring-1 focus:ring-[#ffdd1a] focus:border-[#ffdd1a] transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 font-mono mt-1">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-mono uppercase text-[#8a8a8a] tracking-wider block">
                    Your Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] placeholder-[#8a8a8a] text-sm focus:outline-none focus:ring-1 focus:ring-[#ffdd1a] focus:border-[#ffdd1a] transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 font-mono mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Field 3: Project Type */}
              <div className="space-y-1.5">
                <label htmlFor="contact-project-type" className="text-xs font-mono uppercase text-[#8a8a8a] tracking-wider block">
                  Project Scope / Service Required *
                </label>
                <select
                  id="contact-project-type"
                  value={formData.projectType}
                  onChange={(e) => handleInputChange("projectType", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] text-sm focus:outline-none focus:ring-1 focus:ring-[#ffdd1a] focus:border-[#ffdd1a] transition-colors"
                >
                  {PROJECT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#1c1c1c] text-[#dedede]">
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.projectType && (
                  <p className="text-xs text-red-400 font-mono mt-1">{errors.projectType}</p>
                )}
              </div>

              {/* Field 4: Budget Range */}
              <div className="space-y-1.5">
                <label htmlFor="contact-budget" className="text-xs font-mono uppercase text-[#8a8a8a] tracking-wider block">
                  Estimated Budget Range *
                </label>
                <select
                  id="contact-budget"
                  value={formData.budget}
                  onChange={(e) => handleInputChange("budget", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] text-sm focus:outline-none focus:ring-1 focus:ring-[#ffdd1a] focus:border-[#ffdd1a] transition-colors"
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
                <label htmlFor="contact-message" className="text-xs font-mono uppercase text-[#8a8a8a] tracking-wider block">
                  Project Brief &amp; Goals *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  placeholder="Describe your current product challenge, timeline, and what you aim to achieve..."
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#1c1c1c] border border-[#2d2d2d] text-[#dedede] placeholder-[#8a8a8a] text-sm focus:outline-none focus:ring-1 focus:ring-[#ffdd1a] focus:border-[#ffdd1a] transition-colors resize-none"
                />
                {errors.message && (
                  <p className="text-xs text-red-400 font-mono mt-1">{errors.message}</p>
                )}
              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-[#dedede] hover:bg-[#ffdd1a] text-[#141414] font-semibold text-sm tracking-wide transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm focus:outline-none focus:ring-2 focus:ring-[#ffdd1a] focus:ring-offset-2 focus:ring-offset-[#141414]"
              >
                <Send className="w-4 h-4" />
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
