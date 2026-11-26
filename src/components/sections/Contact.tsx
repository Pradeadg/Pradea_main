"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import {
  budgetOptions,
  contactOptions,
  createWhatsAppUrl,
} from "@/data/contact";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import { Arrow } from "../ui/Icons";
import styles from "./Contact.module.css";

type Fields = {
  name: string;
  email: string;
  service: string;
  budget: string;
  brief: string;
};

export default function Contact() {
  const [service, setService] = useState(""),
    [errors, setErrors] = useState<Partial<Fields>>({}),
    [copyStatus, setCopyStatus] = useState(""),
    [submission, setSubmission] = useState("");
  const summary = useRef<HTMLDivElement>(null),
    emailText = useRef<HTMLInputElement>(null),
    copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    const select = (event: Event) => {
      const value = (event as CustomEvent<string>).detail;
      if (contactOptions.includes(value)) {
        setService(value);
        setErrors((current) => ({ ...current, service: undefined }));
      }
    };
    window.addEventListener("select-service", select);
    return () => {
      window.removeEventListener("select-service", select);
      clearTimeout(copyTimer.current);
    };
  }, []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email copied.");
    } catch {
      emailText.current?.focus();
      emailText.current?.select();
      setCopyStatus("Select and copy the email address below.");
    }
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(""), 5000);
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = Object.fromEntries(
      ["name", "email", "service", "budget", "brief"].map((key) => [
        key,
        String(data.get(key) || "").trim(),
      ]),
    ) as Fields;
    const next: Partial<Fields> = {};
    if (!values.name) next.name = "Enter your name or company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email address.";
    if (!contactOptions.includes(values.service))
      next.service = "Choose a project scope.";
    if (!budgetOptions.includes(values.budget))
      next.budget = "Choose a budget range.";
    if (!values.brief) next.brief = "Tell me about your project.";
    setErrors(next);
    if (Object.keys(next).length) {
      setSubmission("");
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    const url = createWhatsAppUrl(profile.whatsapp, values);
    setSubmission(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const errorProps = (field: keyof Fields) => ({
    "aria-invalid": !!errors[field],
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });
  const error = (field: keyof Fields) =>
    errors[field] && (
      <span id={`${field}-error`} className={styles.error}>
        {errors[field]}
      </span>
    );
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <p className="eyebrow">Initiate Collaboration</p>
        <div className={styles.grid}>
          <ScrollReveal>
            <h2 id="contact-heading">
              Let’s Build Something
              <br />
              <span>Extraordinary</span> Together
            </h2>
            <p className={styles.intro}>
              Have a product concept, design system initiative, or engineering
              collaboration? Reach out directly via WhatsApp, email, or
              serialize your brief below.
            </p>
            <div className={styles.contactList}>
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <small>Direct WhatsApp</small>
                  <strong>{profile.whatsappLabel}</strong>
                </span>
                <Arrow />
              </a>
              <div className={styles.emailRow}>
                <a href={`mailto:${profile.email}`}>
                  <small>Email Inquiry</small>
                  <strong>{profile.email}</strong>
                </a>
                <button
                  onClick={copyEmail}
                  type="button"
                  aria-label="Copy email address"
                >
                  Copy
                </button>
              </div>
              <div className={styles.copyFeedback} role="status">
                {copyStatus}
              </div>
              {copyStatus.startsWith("Select") && (
                <input
                  ref={emailText}
                  aria-label="Email address to copy"
                  readOnly
                  value={profile.email}
                />
              )}
            </div>
            <div className={styles.socialLinks}>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <Arrow />
              </a>
              <a href={profile.behance} target="_blank" rel="noreferrer">
                Behance <Arrow />
              </a>
            </div>
            <p className={styles.location}>
              {profile.location}
              <br />
              GMT+7 (Bogor, ID)
            </p>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <form className={styles.form} onSubmit={submit} noValidate>
              <h3>Send a Project Brief</h3>
              <p className={styles.formIntro}>
                Fill out the required parameters. Submitting automatically
                serializes and launches your formatted WhatsApp inquiry.
              </p>
              {Object.values(errors).some(Boolean) && (
                <div
                  className={styles.errorSummary}
                  tabIndex={-1}
                  ref={summary}
                  role="alert"
                >
                  <p>Please check the following fields:</p>
                  <ul>
                    {Object.entries(errors)
                      .filter(([, message]) => message)
                      .map(([key, message]) => (
                        <li key={key}>
                          <a
                            href={`#${key}`}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById(key)?.focus();
                            }}
                          >
                            {message}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              )}
              <div className={styles.field}>
                <label htmlFor="name">
                  Your Name / Company <span>*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  required
                  placeholder="Your name or company"
                  {...errorProps("name")}
                />
                {error("name")}
              </div>
              <div className={styles.field}>
                <label htmlFor="email">
                  Your Email Address <span>*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  placeholder="you@company.com"
                  {...errorProps("email")}
                />
                {error("email")}
              </div>
              <div className={styles.field}>
                <label htmlFor="service">
                  Project Scope / Service Required <span>*</span>
                </label>
                <select
                  id="service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  required
                  {...errorProps("service")}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {contactOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                {error("service")}
              </div>
              <div className={styles.field}>
                <label htmlFor="budget">
                  Estimated Budget Range <span>*</span>
                </label>
                <select
                  id="budget"
                  name="budget"
                  defaultValue=""
                  required
                  {...errorProps("budget")}
                >
                  <option value="" disabled>
                    Select a budget range
                  </option>
                  {budgetOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                {error("budget")}
              </div>
              <div className={styles.field}>
                <label htmlFor="brief">
                  Project Brief &amp; Goals <span>*</span>
                </label>
                <textarea
                  id="brief"
                  name="brief"
                  rows={5}
                  maxLength={4000}
                  required
                  placeholder="What are you looking to build?"
                  {...errorProps("brief")}
                />
                {error("brief")}
              </div>
              <SmartBtn type="submit" size="lg" className={styles.submit}>
                Submit Inquiry &amp; Launch WhatsApp Chat
              </SmartBtn>
              {submission && (
                <p role="status" className={styles.sent}>
                  Your brief is ready. Review it in WhatsApp before sending.{" "}
                  <a href={submission} target="_blank" rel="noreferrer">
                    Open WhatsApp
                  </a>
                </p>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
