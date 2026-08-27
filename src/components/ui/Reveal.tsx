"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "rise" | "left";
  as?: "div" | "li" | "section" | "article";
};

export function Reveal({
  children,
  delay = 0,
  className,
  variant = "rise",
  as = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      style={visible ? { animationDelay: `${delay}ms` } : undefined}
      className={cn(
        visible
          ? variant === "left"
            ? "animate-slide-in-left"
            : "animate-rise-in"
          : "opacity-0",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
