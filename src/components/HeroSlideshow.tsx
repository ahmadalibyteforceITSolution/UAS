"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { DEFAULT_SLIDES, type SlideRecord } from "@/lib/defaultSlides";

interface HeroSlideshowProps {
  initialSlides?: SlideRecord[];
}

export default function HeroSlideshow({ initialSlides }: HeroSlideshowProps) {
  const slides =
    initialSlides && initialSlides.length > 0 ? initialSlides : DEFAULT_SLIDES;
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const safeIdx = activeIdx % slides.length;

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Auto-rotate every 4.5 seconds
  useEffect(() => {
    if (!isPlaying || slides.length <= 1) return;
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, goNext, slides.length]);

  return (
    <section
      aria-label="Featured wellness banners"
      className="relative w-full bg-[#101010]"
    >
      {/* Clean Full-Bleed Image Banner: Tall Mobile Image on phone, Horizontal Desktop Image on laptop */}
      <div className="relative h-[480px] w-full overflow-hidden sm:h-[540px] lg:h-[580px]">
        {slides.map((slide, idx) => {
          const isActive = idx === safeIdx;
          const mobileSrc = slide.mobileImage || slide.image;
          const desktopSrc = slide.image;
          const href = slide.ctaHref || "/shop";

          return (
            <Link
              key={slide._id}
              href={href}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={`absolute inset-0 block transition-opacity duration-700 ease-out ${
                isActive ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
              }`}
            >
              {/* Mobile Vertical Banner Image */}
              <img
                src={mobileSrc}
                alt={slide.alt || slide.heading || "Featured banner"}
                className="block h-full w-full object-cover object-center sm:hidden"
              />
              {/* Desktop / Laptop Horizontal Banner Image */}
              <img
                src={desktopSrc}
                alt={slide.alt || slide.heading || "Featured banner"}
                className="hidden h-full w-full object-cover object-center sm:block"
              />
            </Link>
          );
        })}
      </div>

      {/* Centered Bottom Control Bar — only shown when 2+ slides exist */}
      {slides.length > 1 && (
        <div className="border-b border-[#101010]/10 bg-white">
          <div className="mx-auto flex h-[42px] max-w-[1200px] items-center justify-center gap-3 text-[12.5px] text-[#103B68]">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#103B68]/5"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <span className="min-w-[34px] text-center font-medium tracking-widest text-[#103B68]/80">
              {safeIdx + 1}/{slides.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#103B68]/5"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <span className="mx-1 h-4 w-[1px] bg-[#103B68]/20" />

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#103B68]/5"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
