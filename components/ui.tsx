"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ReactNode } from "react";
import clsx from "clsx";

export function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.28em] text-caramel">{eyebrow}</p>
      <h2 className="font-heading text-4xl leading-tight text-espresso sm:text-5xl">{title}</h2>
      {text ? <p className="max-w-2xl text-sm text-espresso/80 sm:text-base">{text}</p> : null}
    </div>
  );
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  ariaLabel
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
}) {
  const reduce = useReducedMotion();

  const common = clsx(
    "focus-ring inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition",
    className
  );

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
        whileTap={reduce ? undefined : { scale: 0.98 }}
        className={common}
      >
        {children}
        <ArrowUpRight className="h-4 w-4" />
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      className={common}
    >
      {children}
      <ArrowUpRight className="h-4 w-4" />
    </motion.button>
  );
}
