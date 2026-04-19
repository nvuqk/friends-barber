import type { ComponentPropsWithoutRef } from "react";

interface ButtonProps extends ComponentPropsWithoutRef<"a"> {
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-label tracking-[0.15em] uppercase transition-all duration-300 ease-out";

  const variants = {
    primary:
      "bg-laiton-500 text-charbon-900 hover:bg-laiton-300 active:bg-laiton-700",
    outline:
      "border-2 border-laiton-500 text-laiton-500 hover:bg-laiton-500 hover:text-charbon-900",
  };

  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg",
  };

  return (
    <a
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
