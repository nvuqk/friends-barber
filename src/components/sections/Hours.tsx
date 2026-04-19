"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/constants";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";
import { ClockIcon, NavigationIcon } from "@/components/icons";

function getIsOpen(): boolean {
  const now = new Date();
  const jsDay = now.getDay(); // 0=dimanche
  const dayIndex = jsDay === 0 ? 6 : jsDay - 1; // 0=lundi...6=dimanche
  const time = now.getHours() * 100 + now.getMinutes();
  const today = BUSINESS.hours[dayIndex];
  return time >= today.openTime && time <= today.closeTime;
}

export default function Hours() {
  const isOpen = getIsOpen();

  return (
    <section id="hours" className="section-brique py-24 md:py-32 relative overflow-hidden">
      {/* Large decorative clock */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-creme-100/5 hidden lg:block" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-creme-100/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-creme-100/5" />
      </div>

      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <ScrollReveal>
          <div className="flex items-center gap-4">
            <span className="font-label text-sm tracking-[0.4em] text-laiton-300 uppercase">
              Horaires &amp; acces
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-laiton-300/30 to-transparent" />
            <span
              className={`px-4 py-1.5 text-xs font-label tracking-[0.2em] uppercase ${
                isOpen
                  ? "bg-green-600/90 text-white"
                  : "bg-red-800/90 text-white"
              }`}
            >
              {isOpen ? "Ouvert maintenant" : "Ferme"}
            </span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold mt-4 leading-[0.9]">
            7 jours
            <br />
            <span className="text-laiton-300">sur 7.</span>
          </h2>
        </ScrollReveal>

        <motion.div
          className="mt-16 grid md:grid-cols-2 gap-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Hours table */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-8">
              <ClockIcon size={18} className="text-laiton-300" />
              <h3 className="font-label text-base tracking-[0.25em] uppercase text-laiton-300">
                Horaires
              </h3>
            </div>

            <div className="space-y-0">
              {BUSINESS.hours.map((h, i) => {
                const jsDay = new Date().getDay();
                const todayIndex = jsDay === 0 ? 6 : jsDay - 1;
                const isToday = todayIndex === i;

                return (
                  <div
                    key={h.day}
                    className={`flex items-center justify-between py-3 border-b border-creme-100/10 transition-colors ${
                      isToday ? "bg-creme-100/5 px-3 -mx-3" : ""
                    }`}
                  >
                    <span className={`text-sm ${isToday ? "text-laiton-300 font-medium" : "text-creme-100/80"}`}>
                      {h.day}
                      {isToday && (
                        <span className="ml-2 text-[10px] font-label tracking-widest text-laiton-500 uppercase">
                          Aujourd&apos;hui
                        </span>
                      )}
                    </span>
                    <span className={`text-sm tabular-nums ${isToday ? "text-laiton-300 font-medium" : "text-creme-100/80"}`}>
                      {h.open} – {h.close}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Map + address */}
          <motion.div variants={fadeUp}>
            <div className="flex items-center gap-3 mb-8">
              <NavigationIcon size={18} className="text-laiton-300" />
              <h3 className="font-label text-base tracking-[0.25em] uppercase text-laiton-300">
                Nous trouver
              </h3>
            </div>

            <div className="aspect-[4/3] bg-charbon-900 overflow-hidden mb-6 relative group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2628.5!2d2.5075!3d48.8178!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDQ5JzA0LjEiTiAywrAzMCcyNy4wIkU!5e0!3m2!1sfr!2sfr!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Friends Barber sur Google Maps"
              />
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-laiton-500/50 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-laiton-500/50 pointer-events-none" />
            </div>

            <p className="text-creme-100/80 text-sm mb-5">
              {BUSINESS.address.full}
            </p>

            <Button
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="sm"
            >
              Itineraire
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
