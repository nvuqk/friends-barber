"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { BUSINESS } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";
import { PhoneIcon, InstagramIcon, MapPinIcon } from "@/components/icons";

const contactCards = [
  {
    icon: PhoneIcon,
    title: "Telephone",
    value: BUSINESS.phone || "Bientot disponible",
    href: BUSINESS.phone ? `tel:${BUSINESS.phone}` : undefined,
  },
  {
    icon: InstagramIcon,
    title: "Instagram",
    value: `@${BUSINESS.instagram}`,
    href: BUSINESS.instagramUrl,
  },
  {
    icon: MapPinIcon,
    title: "Adresse",
    value: BUSINESS.address.full,
    href: BUSINESS.googleMapsUrl,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-dark py-24 md:py-32 relative overflow-hidden">
      {/* Decorative vertical text */}
      <div
        className="absolute right-6 top-1/2 -translate-y-1/2 font-display text-8xl md:text-9xl font-bold text-creme-100/[0.015] leading-none select-none pointer-events-none hidden lg:block"
        style={{ writingMode: "vertical-lr" }}
        aria-hidden="true"
      >
        CONTACT
      </div>

      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <ScrollReveal>
          <span className="font-label text-sm tracking-[0.4em] text-laiton-500 uppercase">
            Contact
          </span>
          <h2 className="font-display text-5xl md:text-7xl font-bold mt-2 leading-[0.9]">
            Nous
            <br />
            <span className="text-laiton-500">trouver.</span>
          </h2>
          <div className="hr-laiton w-24 mt-6" />
        </ScrollReveal>

        <motion.div
          className="mt-16 grid md:grid-cols-3 gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {contactCards.map((card) => {
            const Icon = card.icon;
            const Wrapper = card.href ? "a" : "div";
            const wrapperProps = card.href
              ? {
                  href: card.href,
                  target: "_blank" as const,
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <motion.div key={card.title} variants={fadeUp}>
                <Wrapper
                  {...wrapperProps}
                  className="group relative block bg-charbon-700/50 p-8 md:p-10 hover:bg-charbon-700 transition-all duration-300 overflow-hidden"
                >
                  {/* Top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-laiton-500/0 via-laiton-500/50 to-laiton-500/0 group-hover:via-laiton-500 transition-all duration-500" />

                  <Icon
                    size={24}
                    className="text-laiton-500 group-hover:text-laiton-300 transition-colors"
                  />
                  <h3 className="font-label text-xs tracking-[0.3em] text-creme-500/60 mt-5 uppercase">
                    {card.title}
                  </h3>
                  <p className="text-creme-100 mt-2 text-sm group-hover:text-laiton-300 transition-colors">
                    {card.value}
                  </p>

                  {/* Corner accent */}
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-laiton-500/0 group-hover:border-laiton-500/40 transition-colors duration-300" />
                </Wrapper>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
