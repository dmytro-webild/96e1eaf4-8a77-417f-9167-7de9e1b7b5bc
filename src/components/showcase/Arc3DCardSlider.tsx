"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";

export type ArcCardItem = {
  image: string;
  title: string;
  subtitle?: string;
  href?: string;
};

interface Arc3DCardSliderProps {
  items: ArcCardItem[];
  defaultActiveIndex?: number;
  className?: string;
}

export default function Arc3DCardSlider({
  items,
  defaultActiveIndex = 3,
  className = "",
}: Arc3DCardSliderProps) {
  const [active, setActive] = useState(defaultActiveIndex);
  const count = items.length;

  const prev = () => {
    setActive((curr) => (curr === 0 ? count - 1 : curr - 1));
  };

  const next = () => {
    setActive((curr) => (curr === count - 1 ? 0 : curr + 1));
  };

  return (
    <div
      className={`relative my-8 w-full overflow-hidden rounded-[var(--radius-card)] border border-border/60 bg-[color-mix(in_srgb,var(--card)_90%,transparent)] p-6 md:p-10 shadow-2xl backdrop-blur-md ${className}`}
    >
      {/* Radial backlight */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--accent)_20%,transparent),transparent_70%)]" />

      {/* Title / Subtitle of active card */}
      <div className="relative z-10 mb-4 md:mb-6 min-h-[2.25rem] text-center font-mono text-sm sm:text-base md:text-xl font-medium tracking-wide text-deep-foreground/90">
        {items[active]?.subtitle || items[active]?.title}
      </div>

      {/* 3D Arc Card Stage */}
      <div className="relative z-10 flex h-[14rem] sm:h-[17rem] md:h-[22rem] w-full items-center justify-center [perspective:1000px] select-none touch-pan-y">
        {items.map((item, i) => {
          let diff = i - active;
          if (count > 2) {
            if (diff > count / 2) diff -= count;
            if (diff < -count / 2) diff += count;
          }

          const angleDeg = diff * 24;
          const rad = (angleDeg * Math.PI) / 180;
          const radius = 480;
          const x = Math.sin(rad) * radius;
          const z = (Math.cos(rad) - 1) * radius;
          const rotateY = -angleDeg;
          const opacity = Math.max(0.2, 1 - Math.abs(diff) * 0.28);
          const scale = Math.max(0.7, 1 - Math.abs(diff) * 0.1);
          const zIndex = 30 - Math.abs(diff) * 5;

          return (
            <motion.div
              key={i}
              onClick={() => setActive(i)}
              initial={false}
              animate={{
                x,
                z,
                rotateY,
                opacity,
                scale,
              }}
              transition={{
                duration: 0.5,
                ease: [0.25, 0.1, 0, 1],
              }}
              style={{ zIndex }}
              className="absolute w-[11rem] sm:w-[15rem] md:w-[19rem] aspect-[4/3] rounded-[var(--radius-image)] overflow-hidden border border-border/80 bg-card shadow-2xl cursor-pointer hover:border-accent/60 transition-colors"
            >
              <Media
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover pointer-events-none"
              />
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Controls */}
      <div className="relative z-10 mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border transition-colors shadow-lg cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="font-mono text-base md:text-lg font-bold tracking-widest text-deep-foreground min-w-[4rem] text-center">
          {String(active + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground border border-accent/40 transition-colors shadow-lg cursor-pointer"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
