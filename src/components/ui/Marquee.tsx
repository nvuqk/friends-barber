"use client";

interface MarqueeProps {
  items: string[];
  separator?: string;
  className?: string;
}

export default function Marquee({
  items,
  separator = "✦",
  className = "",
}: MarqueeProps) {
  const content = items.join(` ${separator} `) + ` ${separator} `;
  // Duplicate for seamless loop
  const doubled = content + content;

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="animate-marquee inline-block">
        <span className="font-label text-sm md:text-base tracking-[0.4em] uppercase">
          {doubled}
        </span>
      </div>
    </div>
  );
}
