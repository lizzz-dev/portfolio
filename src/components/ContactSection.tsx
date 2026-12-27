"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Editorial espresso back-cover contact spread creating decisive final contrast
 * against the warm paper body of the publication.
 */
export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement("input");
      input.value = SITE_META.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 12) {
      next.message =
        "Please include a short message (at least 12 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  const mailtoDraftHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
    `Portfolio inquiry from ${name.trim() || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`
  )}`;

  return (
    <section
      id="contact"
      className="w-full bg-espresso pt-24 text-paper sm:pt-32 lg:pt-36"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Monumental CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-rule">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4rem)] font-light leading-[1.06] tracking-[-0.03em] text-paper"
              >
                Have an internship or project in mind? Let&apos;s talk.
              </h2>
              <p className="mt-6 max-w-[48ch] text-[15.5px] leading-[1.72] text-linen/75">
                Seeking a Full-Stack AI or Software Engineering internship.
                Always glad to talk through ambitious builds and thoughtful
                engineering teams.
              </p>
            </div>

            <div className="mt-12 border-t border-paper/15 pt-7">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-rule">
                Direct Email
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="editorial-link font-display text-[clamp(1.35rem,2.6vw,2rem)] font-light tracking-[-0.015em] text-paper transition-opacity hover:opacity-80"
                >
                  {SITE_META.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border border-paper/25 px-3.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper transition-colors hover:border-paper hover:bg-paper hover:text-espresso"
                  aria-live="polite"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Form on Espresso Surface */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-6"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-paper/15 bg-paper/[0.03] p-6 sm:p-10"
              aria-label="Send a message"
            >
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-rule"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    className="mt-2.5 w-full border-b border-paper/25 bg-transparent pb-3 text-[15px] text-paper placeholder:text-linen/40 focus:border-paper focus:outline-none"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-2 font-mono text-[11px] text-[#e6b3a1]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-rule"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    className="mt-2.5 w-full border-b border-paper/25 bg-transparent pb-3 text-[15px] text-paper placeholder:text-linen/40 focus:border-paper focus:outline-none"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-2 font-mono text-[11px] text-[#e6b3a1]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-rule"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Share context about the role, team, or project."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className="mt-2.5 w-full resize-y border-b border-paper/25 bg-transparent pb-3 text-[15px] leading-[1.65] text-paper placeholder:text-linen/40 focus:border-paper focus:outline-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-2 font-mono text-[11px] text-[#e6b3a1]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 border border-paper bg-paper px-6 py-3.5 text-[13px] font-medium tracking-[0.02em] text-espresso transition-colors hover:border-accent hover:bg-accent hover:text-paper"
                >
                  <span>Prepare Message</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-rule">
                  Opens email draft
                </span>
              </div>

              {submitted && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-8 border border-paper/25 bg-paper/[0.06] p-5"
                >
                  <p className="font-display text-[1.25rem] font-light text-paper">
                    Your note is ready to send.
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-linen/80">
                    Open your email draft below or copy{" "}
                    <span className="text-paper">{SITE_META.email}</span> to
                    send it directly.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <a
                      href={mailtoDraftHref}
                      className="inline-flex items-center gap-2 border border-paper bg-paper px-4 py-2.5 text-[12px] font-medium text-espresso transition-colors hover:bg-linen"
                    >
                      <span>Open Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setName("");
                        setEmail("");
                        setMessage("");
                        setSubmitted(false);
                      }}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-rule underline-offset-4 hover:text-paper hover:underline"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
