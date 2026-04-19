"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { ChevronDownIcon } from "@/components/icons";
import { heroStagger, fadeUp } from "@/lib/animations";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden section-dark"
    >
      {/* Layered background */}
      {/* Layer 1: Brick pattern */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `
            repeating-linear-gradient(90deg, transparent, transparent 58px, rgba(139,37,0,0.4) 58px, rgba(139,37,0,0.4) 60px),
            repeating-linear-gradient(0deg, transparent, transparent 26px, rgba(139,37,0,0.25) 26px, rgba(139,37,0,0.25) 28px)
          `,
        }}
        aria-hidden="true"
      />
      {/* Layer 2: Radial gradient spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% 45%, rgba(196,162,78,0.06) 0%, transparent 70%),
            radial-gradient(ellipse at center, transparent 20%, rgba(20,18,17,0.85) 100%)
          `,
        }}
        aria-hidden="true"
      />
      {/* Layer 3: Top/bottom gradient bars */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-charbon-900 to-transparent" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-charbon-900 to-transparent" aria-hidden="true" />

      {/* Decorative side lines */}
      <div className="absolute left-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-laiton-500/20 to-transparent hidden lg:block" aria-hidden="true" />
      <div className="absolute right-8 top-1/4 bottom-1/4 w-px bg-gradient-to-b from-transparent via-laiton-500/20 to-transparent hidden lg:block" aria-hidden="true" />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6"
        variants={heroStagger}
        initial="hidden"
        animate="visible"
      >
        {/* Top label */}
        <motion.div variants={fadeUp} className="flex items-center gap-4">
          <span className="h-px w-8 bg-laiton-500/50" />
          <span className="font-label text-xs tracking-[0.5em] text-laiton-500/80 uppercase">
            Barbershop &middot; Champigny &middot; 94
          </span>
          <span className="h-px w-8 bg-laiton-500/50" />
        </motion.div>

        {/* Main title — massive */}
        <motion.div variants={fadeUp} className="mt-10 md:mt-14">
          <h1 className="font-display font-bold leading-[0.85] tracking-tight">
            <span className="block text-[clamp(4rem,15vw,12rem)] text-creme-100">
              FRIENDS
            </span>
            <span className="block text-[clamp(2rem,7vw,5.5rem)] tracking-[0.3em] text-laiton-500 -mt-2 md:-mt-4">
              BARBER
            </span>
          </h1>
        </motion.div>

        {/* Divider with diamond */}
        <motion.div variants={fadeUp} className="mt-8 flex items-center gap-4">
          <motion.span
            className="h-px w-16 md:w-24 bg-laiton-500 origin-right"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
          <span className="w-2 h-2 bg-laiton-500 rotate-45" />
          <motion.span
            className="h-px w-16 md:w-24 bg-laiton-500 origin-left"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={fadeUp}
          className="mt-6 text-lg md:text-xl text-creme-300/90 max-w-sm tracking-wide"
        >
          Barbershop &middot; Champigny-sur-Marne
        </motion.p>

        {/* Price badge */}
        <motion.div
          variants={fadeUp}
          className="mt-5 border border-laiton-500/30 px-6 py-2"
        >
          <span className="font-label text-sm tracking-[0.3em] text-laiton-300">
            Coupes a partir de 12&euro;
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="mt-12 flex gap-4 flex-wrap justify-center">
          <Button href="#services">Nos services</Button>
          <Button href="#contact" variant="outline">
            Nous trouver
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-creme-500/40 hover:text-laiton-500 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 2.5, duration: 0.6 },
          y: { delay: 2.5, duration: 2, repeat: Infinity },
        }}
        aria-label="Defiler vers le bas"
      >
        <ChevronDownIcon size={24} />
      </motion.a>
    </section>
  );
}
