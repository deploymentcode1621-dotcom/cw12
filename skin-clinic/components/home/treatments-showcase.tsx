"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { TreatmentVisual } from "@/components/ui/treatment-visual";
import { Button } from "@/components/ui/button";
import { TREATMENTS } from "@/data/treatments";

export function TreatmentsShowcase() {
  const featured = TREATMENTS.filter((t) => t.featured).concat(TREATMENTS.filter((t) => !t.featured)).slice(0, 8);

  return (
    <section className="py-24 sm:py-28 bg-[var(--color-bg-light)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader
            eyebrow="Our Treatments"
            title="Comprehensive skin, hair & laser care"
            align="left"
            description="20+ medical, cosmetic and surgical dermatology treatments, each with a plan tailored to your skin."
            className="mx-0"
          />
          <Button href="/treatments" variant="outline" icon={ArrowUpRight} className="shrink-0">
            View All Treatments
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((treatment, i) => (
            <motion.div
              key={treatment.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
            >
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-100 hover:shadow-[var(--shadow-lifted)] hover:-translate-y-1 transition-all duration-300 h-full"
              >
                <TreatmentVisual icon={treatment.icon} category={treatment.category} className="h-36" />
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">{treatment.category}</span>
                  <h3 className="mt-2 font-display font-semibold text-[var(--color-ink)] leading-snug">{treatment.shortName}</h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)] line-clamp-2 flex-1">{treatment.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-secondary)] group-hover:gap-2 transition-all">
                    Learn more <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
