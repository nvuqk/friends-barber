import { BUSINESS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="section-dark border-t border-charbon-500/30 py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Big wordmark */}
        <div className="text-center">
          <span className="font-display text-5xl md:text-7xl font-bold tracking-tight text-charbon-500/30">
            FRIENDS BARBER
          </span>
        </div>

        <div className="hr-laiton mt-10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-creme-500/40">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS.name}. Tous droits reserves.
          </p>
          <p className="font-label tracking-[0.2em] uppercase">
            {BUSINESS.address.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
