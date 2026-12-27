"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { STACK_CATEGORIES } from "@/data/portfolio";

export function StackLedger() {
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  return (
    <section
      id="stack"
      className="w-full border-t border-espresso/15 bg-paper py-24 sm:py-32 lg:py-40"
      aria-labelledby="stack-heading"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 pb-14 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-coffee">
              Capabilities
            </p>
            <h2
              id="stack-heading"
              className="mt-3 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-light leading-[1.02] tracking-[-0.03em] text-espresso"
            >
              Technical Stack
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.68] text-coffee">
            Core tools used end to end across coursework, national hackathons,
            and shipped prototypes.
          </p>
        </div>

        {/* Editorial 2-up / 3-up crisp architectural matrix (zero bars, zero pill soup) */}
        <div className="grid grid-cols-1 border-l border-t border-espresso/20 md:grid-cols-2 lg:grid-cols-3">
          {STACK_CATEGORIES.map((category, idx) => {
            const isSelected = activeGroup === category.title;
            const spanClass =
              idx === 0
                ? "lg:col-span-1"
                : idx === 4
                  ? "md:col-span-2 lg:col-span-2"
                  : "";

            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveGroup(category.title)}
                onMouseLeave={() => setActiveGroup(null)}
                className={`flex flex-col justify-between border-b border-r border-espresso/20 p-7 transition-colors duration-300 sm:p-9 ${
                  isSelected ? "bg-linen" : "bg-paper"
                } ${spanClass}`}
              >
                <div>
                  <h3 className="font-display text-[1.75rem] font-light leading-[1.1] tracking-[-0.02em] text-espresso sm:text-[2rem]">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() =>
                        setActiveGroup((prev) =>
                          prev === category.title ? null : category.title
                        )
                      }
                      className={`text-left transition-colors ${
                        isSelected ? "text-accent" : "text-espresso"
                      }`}
                    >
                      {category.title}
                    </button>
                  </h3>
                  <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-coffee">
                    {category.note}
                  </p>
                </div>

                <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-rule pt-5 text-[15px] leading-[1.55] text-espresso">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`transition-colors duration-200 ${
                        isSelected
                          ? "underline decoration-accent/55 decoration-[1px] underline-offset-[4px]"
                          : "hover:text-accent"
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
