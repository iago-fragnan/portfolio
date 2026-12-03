"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { format } from "../lib/i18n";

export default function ProjectCarousel({ images, name, labels }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;
  const hasMultiple = total > 1;

  const scrollToSlide = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = (index + total) % total;
    track.scrollTo({ left: nextIndex * track.clientWidth, behavior: "smooth" });
    setActiveIndex(nextIndex);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIndex !== activeIndex) setActiveIndex(nextIndex);
  };

  return (
    <section aria-roledescription="carousel" aria-label={format(labels.label, { name })}>
      <ul
        ref={trackRef}
        onScroll={hasMultiple ? handleScroll : undefined}
        className="flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-lg border border-border bg-surface [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, index) => (
          <li
            key={image}
            aria-roledescription="slide"
            aria-label={format(labels.slide, { current: index + 1, total })}
            className="relative aspect-[16/10] w-full shrink-0 snap-center bg-surface"
          >
            <Image
              src={image}
              alt={format(labels.imageAlt, { current: index + 1, name })}
              fill
              priority={index === 0}
              unoptimized={image.endsWith(".gif")}
              sizes="(min-width: 1152px) 1024px, 92vw"
              className="object-contain"
            />
          </li>
        ))}
      </ul>

      {hasMultiple && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tabular-nums text-subtle">
              {String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-1.5">
              {images.map((image, index) => {
                const active = index === activeIndex;
                return (
                  <button
                    key={image}
                    type="button"
                    onClick={() => scrollToSlide(index)}
                    aria-label={format(labels.slide, { current: index + 1, total })}
                    aria-current={active ? "true" : undefined}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      active ? "w-6 bg-foreground" : "w-1.5 bg-border-strong hover:bg-muted"
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label={labels.previous}
              className={controlClasses}
            >
              &larr;
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label={labels.next}
              className={controlClasses}
            >
              &rarr;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

const controlClasses =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-sm text-foreground transition-colors hover:border-border-strong hover:bg-surface-subtle";
