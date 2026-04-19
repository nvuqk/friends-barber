"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { StarIcon } from "@/components/icons";
import { BUSINESS } from "@/lib/constants";
import { staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-light clip-diagonal-top py-24 md:py-32 relative">
      {/* Background accent — large faded "94" */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[20rem] md:text-[30rem] font-bold text-charbon-900/[0.03] leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        94
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <ScrollReveal>
          <span className="font-label text-sm tracking-[0.4em] text-brique-700 uppercase">
            Le salon
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold mt-2 text-charbon-900 leading-[0.9]">
            Friends
            <br />
            <span className="text-brique-700">Barber.</span>
          </h2>
          <div className="hr-laiton w-24 mt-6" style={{ background: "linear-gradient(90deg, var(--color-brique-700), transparent)" }} />
        </ScrollReveal>

        <motion.div
          className="mt-16 grid md:grid-cols-12 gap-8 md:gap-12 items-start"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Photo */}
          <motion.div className="md:col-span-5 relative" variants={slideInLeft}>
            <div className="aspect-[3/4] relative overflow-hidden">
              <Image
                src="/images/salon.jpg"
                alt="Interieur Friends Barber"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-laiton-500/30 -z-10" />
            </div>
            {/* Rating badge */}
            <div className="absolute -bottom-6 -right-2 md:right-8 bg-charbon-900 px-5 py-4 flex flex-col items-center">
              <div className="flex gap-0.5 text-laiton-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} size={14} />
                ))}
              </div>
              <span className="font-display text-2xl font-bold text-laiton-500 mt-1">
                {BUSINESS.googleRating}
              </span>
              <span className="text-[10px] tracking-widest text-creme-500 font-label uppercase">
                Google &middot; {BUSINESS.googleReviewCount} avis
              </span>
            </div>
          </motion.div>

          {/* Info side */}
          <motion.div className="md:col-span-7 md:pl-8 md:pt-12" variants={slideInRight}>
            <p className="text-xl md:text-2xl leading-relaxed text-charbon-700">
              Barbershop a Champigny-sur-Marne.
              <br />
              Ouvert 7 jours sur 7.
            </p>

            {/* Key info */}
            <div className="mt-10 space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="font-label text-xs tracking-[0.2em] text-charbon-500 uppercase w-20 shrink-0">Adresse</span>
                <span className="text-charbon-900">{BUSINESS.address.street}</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="font-label text-xs tracking-[0.2em] text-charbon-500 uppercase w-20 shrink-0">Ville</span>
                <span className="text-charbon-900">{BUSINESS.address.zip} {BUSINESS.address.city}</span>
              </div>
              <div className="flex items-baseline gap-4">
                <span className="font-label text-xs tracking-[0.2em] text-charbon-500 uppercase w-20 shrink-0">Horaires</span>
                <span className="text-charbon-900">Lun-Sam 9h30–20h30 &middot; Dim 10h–20h30</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-12 flex gap-8 md:gap-12">
              <div>
                <span className="font-display text-3xl font-bold text-brique-700">7/7</span>
                <span className="block text-xs text-charbon-500 mt-1 tracking-wider uppercase font-label">Ouvert</span>
              </div>
              <div>
                <span className="font-display text-3xl font-bold text-brique-700">12&euro;</span>
                <span className="block text-xs text-charbon-500 mt-1 tracking-wider uppercase font-label">La coupe</span>
              </div>
              <div>
                <span className="font-display text-3xl font-bold text-brique-700">{BUSINESS.googleRating}</span>
                <span className="block text-xs text-charbon-500 mt-1 tracking-wider uppercase font-label">Google</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
