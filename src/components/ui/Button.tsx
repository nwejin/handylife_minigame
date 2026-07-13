"use client";

import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "gold";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-sage text-[#06120d] hover:bg-sage-soft active:scale-[0.98] shadow-lg shadow-sage/20",
  gold: "bg-gold text-[#1a1400] hover:brightness-105 active:scale-[0.98] shadow-lg shadow-gold/20",
  ghost:
    "bg-transparent text-foreground border border-border hover:bg-surface-2 active:scale-[0.98]",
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
