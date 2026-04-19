"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { SERVICES } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";

export default function Services() {
  return (
    <section id="services" className="section-dark py-24 md:py-32 relative overflow-hidden">
      {/* Background decorative scissors watermark */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[8rem] md:text-[14rem] font-bold text-creme-100/[0.02] leading-none select-none pointer-events-none rotate-[-8deg]"
        aria-hidden="true"
      >
        FRIENDS
      </div>

      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <ScrollReveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="font-label text-sm tracking-[0.4em] text-laiton-500 uppercase">
                Services
              </span>
              <h2 className="font-display text-5xl md:text-7xl font-bold mt-2 leading-[0.9]">
                Nos
                <br />
                <span className="text-laiton-500">prestations.</span>
              </h2>
            </div>
            <div className="hr-laiton w-32 md:w-48 mb-2 hidden md:block" />
          </div>
        </ScrollReveal>

        <motion.div
          className="mt-16 space-y-0"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {SERVICES.map((category) => (
            <motion.div key={category.category} variants={fadeUp} className="mb-12">
              <h3 className="font-label text-base tracking-[0.3em] text-laiton-500/60 uppercase mb-8">
                {category.category}
              </h3>
              <div className="space-y-0">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="group flex items-center justify-between py-5 border-b border-charbon-500/50 hover:border-laiton-500/40 transition-all duration-300 hover:pl-3"
                  >
                    <span className="text-xl md:text-2xl text-creme-100 group-hover:text-laiton-300 transition-colors font-light">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="hidden md:block h-px w-24 bg-gradient-to-r from-transparent to-charbon-500 group-hover:to-laiton-700 transition-colors" />
                      <span className="font-display text-2xl md:text-3xl font-bold text-laiton-500">
                        {item.price}&euro;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <ScrollReveal className="mt-12 text-center">
          <p className="text-creme-500/40 text-xs font-label tracking-[0.2em] uppercase">
            Autres prestations sur demande
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
