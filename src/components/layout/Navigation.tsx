"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useActiveSection } from "@/hooks/useActiveSection";
import { NAV_LINKS } from "@/lib/constants";
import Logo from "@/components/ui/Logo";
import { MenuIcon, XIcon } from "@/components/icons";

const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollDirection, scrollY } = useScrollDirection();
  const activeSection = useActiveSection(sectionIds);

  const hidden = scrollDirection === "down" && scrollY > 100;

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-colors duration-300"
        style={{
          backgroundColor: scrollY > 50 ? "rgba(20, 18, 17, 0.95)" : "transparent",
          backdropFilter: scrollY > 50 ? "blur(12px)" : "none",
        }}
        initial={{ y: 0 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="#hero" className="text-creme-100 hover:text-laiton-500 transition-colors">
            <Logo variant="wordmark" className="text-sm" />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-label text-sm tracking-[0.2em] uppercase transition-colors duration-200 ${
                  activeSection === link.href.replace("#", "")
                    ? "text-laiton-500"
                    : "text-creme-300 hover:text-laiton-500"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden text-creme-100 hover:text-laiton-500 transition-colors"
            aria-label="Ouvrir le menu"
          >
            <MenuIcon size={28} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-charbon-900/98"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 right-6 text-creme-100 hover:text-laiton-500 transition-colors"
              aria-label="Fermer le menu"
            >
              <XIcon size={32} />
            </button>

            <nav className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-label text-2xl tracking-[0.3em] uppercase text-creme-100 hover:text-laiton-500 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
