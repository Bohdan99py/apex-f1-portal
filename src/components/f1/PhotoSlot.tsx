"use client";

import Image from "next/image";
import { useLabMedia } from "@/lib/lab/client";
import { cn } from "@/lib/utils";

type Props = {
  imageKey: string;
  src: string | null;
  alt: string;
  sizes: string;
  color: string;
  badge: string;
  className?: string;
};

export function PhotoSlot({
  imageKey,
  src,
  alt,
  sizes,
  color,
  badge,
  className,
}: Props) {
  const media = useLabMedia();
  const resolved = media.imageUrl(imageKey, src);

  if (!resolved) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={cn(
          "flex h-full w-full items-center justify-center overflow-hidden",
          className,
        )}
        style={{
          background: `linear-gradient(140deg, ${color}2e 0%, var(--f1-ink) 55%, var(--f1-carbon) 100%)`,
        }}
      >
        <span
          className="select-none font-mono text-2xl font-black uppercase tracking-[0.18em] opacity-70"
          style={{ color }}
        >
          {badge}
        </span>
      </span>
    );
  }

  return (
    <Image
      src={resolved}
      alt={alt}
      fill
      unoptimized={resolved.startsWith("http")}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
