"use client";

import type { ReactNode } from "react";
import { m, type HTMLMotionProps } from "framer-motion";

export interface FadeInViewProps extends Omit<
  HTMLMotionProps<"div">,
  "initial" | "whileInView" | "viewport"
> {
  children?: ReactNode;
  delay?: number;
  className?: string;
  initial?: HTMLMotionProps<"div">["initial"];
  whileInView?: HTMLMotionProps<"div">["whileInView"];
  viewport?: HTMLMotionProps<"div">["viewport"];
}

export function FadeInView({
  children,
  delay = 0,
  className,
  initial = { opacity: 0, y: 16 },
  whileInView = { opacity: 1, y: 0 },
  viewport = { once: true, amount: 0.15 },
  transition,
  ...rest
}: FadeInViewProps) {
  return (
    <m.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={{
        duration: 0.5,
        ease: "easeOut",
        delay,
        ...transition,
      }}
      className={className}
      {...rest}
    >
      {children}
    </m.div>
  );
}

export default FadeInView;
