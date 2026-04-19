"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { staggerContainer, scaleIn } from "@/lib/animations";
import { motion } from "framer-motion";
import { ScissorsIcon } from "@/components/icons";
import { GALLERY_ITEMS } from "@/lib/constants";
import Image from "next/image";

export default function Gallery() {
  return (
    <section id="gallery" className="section-light clip-diagonal-both py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal>
          <div className="text-center">
            <span className="font-label text-sm tracking-[0.4em] text-brique-700 uppercase">
              Galerie
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-bold mt-2 text-charbon-900 leading-[0.9]">
              Notre <span className="text-brique-700">univers.</span>
            </h2>
          </div>
        </ScrollReveal>

        <motion.div
          className="mt-16 grid grid-cols-3 auto-rows-[180px] md:auto-rows-[220px] gap-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {GALLERY_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              variants={scaleIn}
              className={`group relative overflow-hidden bg-charbon-700 cursor-pointer ${item.span}`}
            >
              {item.hasImage && item.src ? (
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 66vw, 45vw"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-charbon-900/90">
                  <ScissorsIcon size={28} className="text-charbon-500/50" />
                  <span className="font-label text-xs tracking-[0.3em] text-charbon-500/50 mt-3 uppercase">
                    {item.label}
                  </span>
                </div>
              )}
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-laiton-500/0 group-hover:bg-laiton-500/15 transition-colors duration-500" />
              {/* Corner accents on hover */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-laiton-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-laiton-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
