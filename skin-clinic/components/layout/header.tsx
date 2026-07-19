"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, CalendarCheck, Menu, ChevronDown } from "lucide-react";
import { NAV_LINKS } from "@/data/faqs";
import { SITE_CONFIG } from "@/data/site-config";
import { useScrolled } from "@/hooks/use-scroll-position";
import { cn } from "@/lib/utils";
import { MobileNav } from "./mobile-nav";
import Image from "next/image";

export function Header() {
  const scrolled = useScrolled(40);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          transparent ? "bg-transparent py-5" : "bg-white/90 backdrop-blur-lg shadow-[0_1px_0_rgba(15,23,42,0.06)] py-3"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div
  className={cn(
    "relative h-12 w-12 overflow-hidden rounded-xl transition-all",
    transparent
      ? "bg-white/10 backdrop-blur-sm p-1"
      : "bg-white shadow-sm p-1"
  )}
>
  <Image
    src="/images/logo.png"
    alt="Dr. Anand Patil Skin Clinic Logo"
    fill
    className="object-contain"
    priority
  />
</div>
            <div className="leading-tight">
              <p className={cn("font-display font-semibold text-[15px] tracking-tight", transparent ? "text-white" : "text-[var(--color-ink)]")}>
                Dr. Anand Patil
              </p>
              <p className={cn("text-[11px] uppercase tracking-wider font-medium", transparent ? "text-white/70" : "text-[var(--color-muted)]")}>
                Skin &amp; Cosmetic Laser Clinic
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setOpenDropdown(link.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium transition-colors",
                    transparent ? "text-white/90 hover:text-white hover:bg-white/10" : "text-[var(--color-ink)] hover:text-[var(--color-secondary)] hover:bg-[var(--color-bg-light)]"
                  )}
                >
                  {link.label}
                  {link.children && <ChevronDown className="h-3.5 w-3.5" />}
                </Link>

                <AnimatePresence>
                  {link.children && openDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full pt-3 w-72"
                    >
                      <div className="rounded-2xl bg-white shadow-[var(--shadow-lifted)] border border-slate-100 p-2 grid gap-0.5">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="flex flex-col rounded-xl px-4 py-2.5 hover:bg-[var(--color-bg-light)] transition-colors"
                          >
                            <span className="text-sm font-medium text-[var(--color-ink)]">{child.label}</span>
                            {child.description && <span className="text-xs text-[var(--color-muted)]">{child.description}</span>}
                          </Link>
                        ))}
                        {link.label === "Treatments" && (
                          <Link href="/treatments" className="mt-1 rounded-xl px-4 py-2.5 text-sm font-semibold text-[var(--color-secondary)] hover:bg-[var(--color-bg-light)]">
                            View all treatments →
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.contact.phonePrimaryRaw}`}
              className={cn(
                "flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                transparent ? "text-white border border-white/30 hover:bg-white/10" : "text-[var(--color-ink)] border border-slate-200 hover:border-[var(--color-primary)]"
              )}
            >
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.contact.phonePrimary}
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-full bg-gradient-clinic px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lifted)] hover:-translate-y-0.5 transition-all"
            >
              <CalendarCheck className="h-4 w-4" />
              Book Appointment
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={cn(
              "lg:hidden flex h-11 w-11 items-center justify-center rounded-full transition-colors",
              transparent ? "text-white bg-white/10" : "text-[var(--color-ink)] bg-[var(--color-bg-light)]"
            )}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
