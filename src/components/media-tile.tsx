"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Media } from "@/data/works";

type Props = {
  media: Media;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

export default function MediaTile({
  media,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
}: Props) {
  if (media.kind === "image") {
    return (
      <Image
        src={media.src}
        alt={media.alt ?? ""}
        fill
        sizes={sizes}
        priority={priority}
        quality={80}
        className={`object-cover ${className}`}
      />
    );
  }
  return <LazyVideo media={media} sizes={sizes} priority={priority} className={className} />;
}

function LazyVideo({
  media,
  sizes,
  priority,
  className,
}: {
  media: Extract<Media, { kind: "video" }>;
  sizes: string;
  priority: boolean;
  className: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [armed, setArmed] = useState(priority);

  // Arm the video (promote preload + allow src) when near the viewport.
  useEffect(() => {
    if (armed) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setArmed(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [armed]);

  // Play / pause based on real visibility.
  useEffect(() => {
    if (!armed) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [armed]);

  return (
    <>
      {media.poster && (
        <Image
          src={media.poster}
          alt={media.alt ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          quality={70}
          className={`object-cover transition-opacity duration-500 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
        />
      )}
      <video
        ref={ref}
        src={armed ? media.src : undefined}
        poster={media.poster}
        muted
        loop
        playsInline
        preload={armed ? "auto" : "none"}
        onCanPlay={() => setReady(true)}
        aria-label={media.alt}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        } ${className}`}
      />
    </>
  );
}
