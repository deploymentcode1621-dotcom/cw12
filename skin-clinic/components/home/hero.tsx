"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Phone, CalendarCheck, ShieldCheck, Award, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/data/site-config";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-[var(--color-ink)] pt-[var(--header-height)]">
      {/* Background image with clinic photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/gallery/laser-room.jpg"
          alt="Inside Dr. Anand Patil Skin & Cosmetic Laser Clinic, Latur"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-ink)] via-[var(--color-ink)]/85 to-[var(--color-secondary)]/40" />
        <div className="absolute inset-0 bg-clarity-grid opacity-10" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(92vh-var(--header-height))] max-w-7xl flex-col justify-center px-6 py-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
            >
              <Star className="h-3.5 w-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
              4.3/5 Rated &middot; 24+ Years in Latur
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-white"
            >
              Healthy Skin,
              <br />
              <span className="text-gradient-clinic">Confident You</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-xl text-lg text-white/75 leading-relaxed"
            >
              Latur&rsquo;s trusted dermatology &amp; cosmetic laser clinic — led by{" "}
              <span className="text-white font-medium">Dr. Anand Patil, MD (Dermatology)</span>. From acne and
              pigmentation to hair transplant and laser care, every plan starts with an accurate diagnosis.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-col sm:flex-row gap-4"
            >
              <Button href="/contact" size="lg" icon={CalendarCheck}>
                Book Appointment
              </Button>
              <Button
                href={`tel:${SITE_CONFIG.contact.phonePrimaryRaw}`}
                variant="outline"
                size="lg"
                icon={Phone}
                iconPosition="left"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white"
              >
                Call Now
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-white/70 text-sm"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
                MD Dermatology, Venereology &amp; Leprosy
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[var(--color-accent)]" />
                50,000+ Patients Treated
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-[2rem] glass-panel p-3 shadow-[var(--shadow-lifted)]">
              <div className="relative overflow-hidden rounded-[1.5rem]">
                <Image
                  src="/images/gallery/reception-lounge.jpg"
                  alt="Dr. Anand Patil Skin Clinic patient lounge, Latur"
                  width={560}
                  height={700}
                  className="h-[560px] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-8 rounded-2xl bg-white p-5 shadow-[var(--shadow-lifted)] w-56">
                <p className="text-3xl font-display font-bold text-[var(--color-ink)]">24+</p>
                <p className="text-xs text-[var(--color-muted)] mt-1">Years treating skin, hair &amp; laser cases in Latur</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
