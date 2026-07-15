"use client";

import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "gold";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-sage text-[#06120d] hover:bg-sage-soft active:scale-[0.98] shadow-[0_6px_24px_rgba(59,166,118,0.4)] hover:shadow-[0_8px_32px_rgba(79,192,141,0.55)]",
  gold: "bg-gold text-[#1a1400] hover:brightness-105 active:scale-[0.98] shadow-[0_6px_24px_rgba(245,179,1,0.4)]",
  ghost:
    "bg-white/5 text-foreground border border-white/15 backdrop-blur-sm hover:bg-white/10 active:scale-[0.98]",
};

export default function Button({
  variant = "primary",
  className = "",
  ...props
}: Props) {
  return (
    <button
      className={`w-full rounded-2xl px-5 py-4 text-base font-bold tracking-tight transition disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  );
}
