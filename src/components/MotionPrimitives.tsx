"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EditorialReveal({
  children,
  delay = 0,
  className = "",
  y = 18,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HairlineRule({
  className = "",
  dark = false,
  delay = 0,
}: {
  className?: string;
  dark?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left" }}
      className={`h-px w-full ${dark ? "bg-ivory/15" : "bg-ink/15"} ${className}`}
    />
  );
}

export function ReadingProgress({ color = "gold" }: { color?: "gold" | "terracotta" | "olive" }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const bgClass =
    color === "terracotta"
      ? "bg-terracotta"
      : color === "olive"
        ? "bg-olive"
        : "bg-gold";

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left" }}
      className={`fixed left-0 right-0 top-0 z-50 h-[2px] ${bgClass}`}
    />
  );
}
