"use client";

import { motion } from "framer-motion";

export function EditorialBand() {
  const facts = [
    { number: "05", label: "Verified Case Studies" },
    { number: "03", label: "Live Deployments" },
    { number: "11", label: "Pak Angels Cohort — Top Performer" },
  ];

  return (
    <section
      className="w-full border-t border-espresso/15 bg-linen/60 py-20 sm:py-28 lg:py-32"
      aria-label="Practice overview"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[26ch] font-display text-[clamp(1.85rem,3.6vw,3.15rem)] font-light leading-[1.15] tracking-[-0.025em] text-espresso lg:col-span-7"
          >
            Engineering interfaces, APIs, and grounded AI systems built for real
            compliance, auditing, and field decisions.
          </motion.p>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-3 gap-6 border-t border-espresso/20 pt-6 lg:col-span-5"
          >
            {facts.map((fact) => (
              <div key={fact.label}>
                <dd className="font-display text-[clamp(2rem,3.4vw,3rem)] font-light leading-none tracking-[-0.03em] text-espresso tabular">
                  {fact.number}
                </dd>
                <dt className="mt-2 font-mono text-[9.5px] uppercase leading-[1.45] tracking-[0.14em] text-coffee sm:text-[10px]">
                  {fact.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
