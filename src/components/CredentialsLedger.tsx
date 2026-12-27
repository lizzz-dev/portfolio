"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CREDENTIALS } from "@/data/portfolio";

export function CredentialsLedger() {
  const featured = CREDENTIALS.find((c) => c.featured);
  const rest = CREDENTIALS.filter((c) => !c.featured);

  return (
    <section
      id="credentials"
      className="w-full border-t border-espresso/15 bg-paper py-24 sm:py-32 lg:py-40"
      aria-labelledby="credentials-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-coffee">
              Recognition
            </p>
            <h2
              id="credentials-heading"
              className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-light leading-[1.02] tracking-[-0.03em] text-espresso"
            >
              Credentials & Hackathons
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.68] text-coffee">
            Verified fellowships, coursework completions, and live competition
            presentations.
          </p>
        </div>

        {/* Featured Fellowship Spread */}
        {featured && (
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 border border-espresso bg-linen p-7 sm:p-11 lg:grid-cols-12 lg:items-end"
          >
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-coffee tabular">
                <span className="text-accent">{featured.period}</span>
                {featured.credentialId && (
                  <>
                    <span className="text-rule">/</span>
                    <span className="text-espresso">
                      Credential ID: {featured.credentialId}
                    </span>
                  </>
                )}
              </div>
              <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-light leading-[1.08] tracking-[-0.025em] text-espresso">
                {featured.title}
              </h3>
              <p className="mt-2 text-[14px] font-medium text-accent">
                {featured.organization}
              </p>
              <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.7] text-coffee">
                {featured.detail}
              </p>
            </div>

            <div className="flex lg:col-span-4 lg:justify-end">
              {featured.verifyUrl && (
                <a
                  href={featured.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-espresso bg-espresso px-6 py-3.5 text-[12.5px] font-medium tracking-[0.02em] text-paper transition-colors hover:border-accent hover:bg-accent"
                >
                  <span>{featured.verifyLabel ?? "Verify Certificate"}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </motion.article>
        )}

        {/* 3-Column Editorial Folio Row */}
        <div className="mt-0 grid grid-cols-1 border-x border-b border-espresso/20 md:grid-cols-3 md:divide-x md:divide-espresso/20">
          {rest.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between border-t border-espresso/20 p-7 sm:p-9 md:border-t-0"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-coffee tabular">
                  {item.period}
                </p>
                <h3 className="mt-4 font-display text-[1.55rem] font-light leading-[1.18] tracking-[-0.02em] text-espresso">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] font-medium text-accent">
                  {item.organization}
                </p>
              </div>
              <p className="mt-6 text-[14.5px] leading-[1.68] text-coffee">
                {item.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
