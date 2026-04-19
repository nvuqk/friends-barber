interface LogoProps {
  variant?: "full" | "emblem" | "wordmark";
  className?: string;
}

export default function Logo({ variant = "full", className = "" }: LogoProps) {
  if (variant === "emblem") {
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Friends Barber"
      >
        {/* Hexagon container */}
        <path
          d="M40 4L72 22V58L40 76L8 58V22L40 4Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        {/* Inner hexagon */}
        <path
          d="M40 12L64 26V54L40 68L16 54V26L40 12Z"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          opacity="0.3"
        />
        {/* Scissors icon — two blades */}
        <g transform="translate(40, 40)" stroke="currentColor" strokeWidth="1.5" fill="none">
          {/* Left blade */}
          <ellipse cx="-8" cy="6" rx="5" ry="8" transform="rotate(-15)" />
          {/* Right blade */}
          <ellipse cx="8" cy="6" rx="5" ry="8" transform="rotate(15)" />
          {/* Handles */}
          <line x1="-3" y1="-2" x2="-8" y2="-14" strokeLinecap="round" />
          <line x1="3" y1="-2" x2="8" y2="-14" strokeLinecap="round" />
          {/* Pivot */}
          <circle cx="0" cy="0" r="2" fill="currentColor" />
        </g>
      </svg>
    );
  }

  if (variant === "wordmark") {
    return (
      <div className={`flex flex-col items-center ${className}`}>
        <span className="font-display text-3xl font-bold tracking-[0.2em] leading-none">
          FRIENDS
        </span>
        <span className="font-display text-lg font-semibold tracking-[0.4em] leading-none mt-1">
          BARBER
        </span>
      </div>
    );
  }

  // Full logo
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-20 h-20"
        aria-hidden="true"
      >
        <path
          d="M40 4L72 22V58L40 76L8 58V22L40 4Z"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M40 12L64 26V54L40 68L16 54V26L40 12Z"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          opacity="0.3"
        />
        <g transform="translate(40, 40)" stroke="currentColor" strokeWidth="1.5" fill="none">
          <ellipse cx="-8" cy="6" rx="5" ry="8" transform="rotate(-15)" />
          <ellipse cx="8" cy="6" rx="5" ry="8" transform="rotate(15)" />
          <line x1="-3" y1="-2" x2="-8" y2="-14" strokeLinecap="round" />
          <line x1="3" y1="-2" x2="8" y2="-14" strokeLinecap="round" />
          <circle cx="0" cy="0" r="2" fill="currentColor" />
        </g>
      </svg>
      <span className="font-display text-4xl font-bold tracking-[0.15em] leading-none mt-4">
        FRIENDS
      </span>
      <span className="font-display text-xl font-semibold tracking-[0.35em] leading-none mt-1.5">
        BARBER
      </span>
      <span className="font-label text-xs tracking-[0.5em] text-laiton-500 mt-3">
        CHAMPIGNY &middot; 94
      </span>
    </div>
  );
}
