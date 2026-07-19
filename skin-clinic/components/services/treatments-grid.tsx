"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TreatmentVisual } from "@/components/ui/treatment-visual";
import { TREATMENTS, TREATMENT_CATEGORIES } from "@/data/treatments";
import { cn } from "@/lib/utils";

export function TreatmentsGrid() {
  const [active, setActive] = useState<string>("All");
  const categories = ["All", ...TREATMENT_CATEGORIES];
  const filtered = active === "All" ? TREATMENTS : TREATMENTS.filter((t) => t.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5 justify-center mb-14">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
              active === cat ? "bg-gradient-clinic text-white shadow-[var(--shadow-card)]" : "bg-[var(--color-bg-light)] text-[var(--color-ink)] hover:bg-slate-100"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((treatment, i) => (
          <motion.div
            key={treatment.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
          >
            <Link
              href={`/treatments/${treatment.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-100 hover:shadow-[var(--shadow-lifted)] hover:-translate-y-1 transition-all duration-300 h-full"
            >
              <TreatmentVisual icon={treatment.icon} category={treatment.category} className="h-40" />
              <div className="flex flex-1 flex-col p-6">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">{treatment.category}</span>
                <h3 className="mt-2 font-display font-semibold text-lg text-[var(--color-ink)] leading-snug">{treatment.shortName}</h3>
                <p className="mt-2 text-sm text-[var(--color-muted)] line-clamp-2 flex-1">{treatment.tagline}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-secondary)] group-hover:gap-2 transition-all">
                  View Details <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
