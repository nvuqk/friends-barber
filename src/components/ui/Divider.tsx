"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface DividerProps {
  className?: string;
  color?: string;
}

export default function Divider({
  className = "",
  color = "bg-laiton-500",
}: DividerProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className={`flex items-center justify-center gap-3 ${className}`}>
      <motion.div
        className={`h-px w-16 ${color} origin-right`}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
      <svg
        width="8"
        height="8"
        viewBox="0 0 8 8"
        className="text-laiton-500"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="0"
          width="5.66"
          height="5.66"
          transform="rotate(45 4 0)"
          fill="currentColor"
        />
      </svg>
      <motion.div
        className={`h-px w-16 ${color} origin-left`}
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}
