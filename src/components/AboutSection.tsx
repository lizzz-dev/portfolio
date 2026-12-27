"use client";

import { motion } from "framer-motion";
import { SITE_META } from "@/data/portfolio";

export function AboutSection() {
  const highlights = [
    { figure: "3.43", unit: "/ 4.00", label: "Current CGPA" },
    { figure: "2027", unit: "", label: "Expected Graduation" },
  ];

  const metaRows = [
    { label: "Program", value: SITE_META.education.degree },
    { label: "University", value: SITE_META.education.institution },
    { label: "Location", value: SITE_META.location },
    {
      label: "Seeking",
      value: "Full-Stack AI or Software Engineering Internship",
    },
  ];

  return (
    <section
      id="about"
      className="w-full border-t border-espresso/15 bg-linen/70 py-24 sm:py-32 lg:py-40"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Left Monumental Editorial Statement + Numerals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <h2
                id="about-heading"
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-coffee"
              >
                About
              </h2>
              <p className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.12] tracking-[-0.025em] text-espresso">
                Solo end-to-end builder across UI, backend APIs, databases, and
                applied AI.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-espresso/20 pt-8 lg:mt-20">
              {highlights.map((item) => (
                <div key={item.label}>
                  <p className="font-display text-[clamp(2.4rem,4.2vw,3.5rem)] font-light leading-none tracking-[-0.03em] text-espresso tabular">
                    {item.figure}
                    {item.unit && (
                      <span className="ml-1 text-[1.15rem] text-coffee">
                        {item.unit}
                      </span>
                    )}
                  </p>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-coffee">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Bio + Crisp Structured Fact Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 lg:pl-6"
          >
            <div className="space-y-6 text-[17px] leading-[1.78] text-espresso/90 sm:text-[18.5px]">
              {SITE_META.bio.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={idx === 0 ? "text-espresso" : "text-coffee"}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-14 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-espresso/20 pt-8 sm:grid-cols-2">
              {metaRows.map((row) => (
                <div key={row.label} className="border-b border-rule pb-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-coffee">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-medium leading-[1.5] text-espresso">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
