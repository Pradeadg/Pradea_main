"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/data/profile";
import {
  budgetOptions,
  contactOptions,
  createWhatsAppUrl,
  isFreelanceContactOption,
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

export default function Contact({ recruiter = false }: { recruiter?: boolean }) {
  const [service, setService] = useState(""),
    [budget, setBudget] = useState(""),
    [errors, setErrors] = useState<Partial<Fields>>({}),
    [copyStatus, setCopyStatus] = useState(""),
    [submission, setSubmission] = useState("");
  const summary = useRef<HTMLDivElement>(null),
    emailText = useRef<HTMLInputElement>(null),
    copyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const showBudget = isFreelanceContactOption(service);

  useEffect(() => {
    const select = (event: Event) => {
      const value = (event as CustomEvent<string>).detail;
      if (contactOptions.includes(value)) {
        setService(value);
        if (!isFreelanceContactOption(value)) setBudget("");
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
    const selectedService = String(data.get("service") || "").trim();
    const isFreelance = isFreelanceContactOption(selectedService);
    const selectedBudget = isFreelance
      ? String(data.get("budget") || "").trim()
      : "";

    const values: Fields = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      service: selectedService,
      budget: selectedBudget,
      brief: String(data.get("brief") || "").trim(),
    };

    const next: Partial<Fields> = {};
    if (!values.name) next.name = "Enter your name or company.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = "Enter a valid email address.";
    if (!contactOptions.includes(values.service))
      next.service = "Choose what you are reaching out about.";
    if (
      values.budget &&
      !budgetOptions.includes(values.budget)
    ) {
      next.budget = "Choose a valid budget option.";
    }
    if (!values.brief) next.brief = "Tell me about the role or project.";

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
    <section id={recruiter ? "contact" : undefined} className="section" aria-labelledby="contact-heading">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <div className={styles.grid}>
          <ScrollReveal>
            <h2 id="contact-heading">
              Open to remote <span>Product &amp; UI/UX</span> roles.
            </h2>
            <p className={styles.intro}>
              Also available for select freelance projects. Tell me about the
              role or product and I’ll reply by WhatsApp or email.
            </p>
            <div className={styles.contactList}>
              {!recruiter && (
                <a
                  href={`https://wa.me/${profile.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <small>WhatsApp</small>
                    <strong>{profile.whatsappLabel}</strong>
                  </span>
                  <Arrow />
                </a>
              )}
              <div className={styles.emailRow}>
                <a href={`mailto:${profile.email}`}>
                  <small>Email</small>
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
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <Arrow />
              </a>
              {!recruiter && (
                <a
                  href={profile.behance}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Behance <Arrow />
                </a>
              )}
            </div>
            <p className={styles.location}>
              {profile.location} · {profile.timezone}
            </p>
          </ScrollReveal>
          {!recruiter && (
            <ScrollReveal delay={1}>
              <form id="contact" className={styles.form} aria-labelledby="contact-form-heading" onSubmit={submit} noValidate>
                <h3 id="contact-form-heading">Send a message</h3>
                <p className={styles.formIntro}>
                  Share a few details below to start a conversation on WhatsApp.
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
                    Name / Company <span>*</span>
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
                    Email <span>*</span>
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
                    I’m reaching out about <span>*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={service}
                    onChange={(e) => {
                      const val = e.target.value;
                      setService(val);
                      if (!isFreelanceContactOption(val)) setBudget("");
                      setErrors((current) => ({ ...current, service: undefined }));
                    }}
                    required
                    {...errorProps("service")}
                  >
                    <option value="" disabled>
                      Choose an option
                    </option>
                    {contactOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {error("service")}
                </div>
                {showBudget && (
                  <div className={styles.field}>
                    <label htmlFor="budget">Budget (optional)</label>
                    <select
                      id="budget"
                      name="budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      {...errorProps("budget")}
                    >
                      <option value="">Select a budget (optional)</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {error("budget")}
                  </div>
                )}
                <div className={styles.field}>
                  <label htmlFor="brief">
                    Message <span>*</span>
                  </label>
                  <textarea
                    id="brief"
                    name="brief"
                    rows={5}
                    maxLength={4000}
                    required
                    placeholder="Tell me about the role or project"
                    {...errorProps("brief")}
                  />
                  {error("brief")}
                </div>
                <SmartBtn type="submit" size="lg" className={styles.submit}>
                  Send via WhatsApp
                </SmartBtn>
                <p className={styles.formHelper}>
                  This opens WhatsApp with your message prefilled.
                </p>
                {submission && (
                  <p role="status" className={styles.sent}>
                    Your message is ready. Review it in WhatsApp before sending.{" "}
                    <a
                      href={submission}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open WhatsApp
                    </a>
                  </p>
                )}
              </form>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
