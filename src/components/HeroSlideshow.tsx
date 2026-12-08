"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

interface HeroSlide {
  id: number;
  image: string;
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref: string;
  alt: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/hero-slide-1.jpg",
    heading: "Make wellness part of your everyday.",
    subheading:
      "Thoughtfully chosen essentials for everyday comfort, care and recovery.",
    ctaLabel: "Browse Collection",
    ctaHref: "/shop",
    alt: "Clinical knee joint wellness X-ray visual",
  },
  {
    id: 2,
    image: "/images/hero-slide-2.jpg",
    heading: "Your comfort deserves attention.",
    subheading:
      "Discover convenient wellness essentials designed to make your everyday self-care routine a little easier.",
    ctaLabel: "Shop Now",
    ctaHref: "/shop?category=Foot+%26+Ankle",
    alt: "Anatomical ankle joint comfort highlight",
  },
  {
    id: 3,
    image: "/images/hero-slide-3.jpg",
    heading: "Small steps towards everyday wellness.",
    subheading:
      "Explore practical products designed to complement your personal comfort and relaxation routine.",
    ctaLabel: "Discover More",
    ctaHref: "/shop",
    alt: "Cervical spine and neck relaxation visual",
  },
];

export default function HeroSlideshow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  // Auto-rotate every 4.5 seconds (smooth pace matching Dawn slideshow)
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(goNext, 4500);
    return () => clearInterval(timer);
  }, [isPlaying, goNext]);

  const current = SLIDES[activeIdx];

  return (
    <section
      aria-label="Featured wellness highlights"
      className="relative w-full bg-[#101010]"
    >
      {/* Main 560px Hero Banner */}
      <div className="relative h-[480px] w-full overflow-hidden sm:h-[540px] lg:h-[580px]">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
              }`}
            >
              {/* Background Image with subtle Ken Burns zoom on active slide */}
              <img
                src={slide.image}
                alt={slide.alt}
                className={`h-full w-full object-cover object-center ${
                  isActive ? "animate-hero-zoom" : "scale-105"
                }`}
              />
              {/* Dark Scrim Overlay matching myomedhealth.in (opacity ~0.68 left gradient) */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/85 via-[#101010]/60 to-[#101010]/35" />
            </div>
          );
        })}

        {/* Left-Aligned Animated Copy & White Pill CTA */}
        <div className="relative z-20 mx-auto flex h-full max-w-[1100px] items-center px-5 sm:px-8">
          <div key={current.id} className="max-w-[600px] text-white">
            <h1 className="animate-fade-up text-[34px] font-normal leading-[1.18] tracking-[0.02em] text-white sm:text-[46px] lg:text-[52px]">
              {current.heading}
            </h1>
            <p
              className="animate-fade-up mt-4 max-w-[520px] text-[14.5px] font-normal leading-[1.7] text-white/85 sm:text-[16px]"
              style={{ animationDelay: "110ms", opacity: 0 }}
            >
              {current.subheading}
            </p>
            <div
              className="animate-fade-up mt-8"
              style={{ animationDelay: "210ms", opacity: 0 }}
            >
              <Link
                href={current.ctaHref}
                className="btn-myomed-hero inline-flex h-[48px] min-w-[205px] items-center justify-center px-7 text-[14.5px] font-medium tracking-[0.04em]"
              >
                {current.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Bottom Control Bar (< 1/3 > | ❚❚) matching Dawn */}
      <div className="border-b border-[#101010]/10 bg-white">
        <div className="mx-auto flex h-[46px] max-w-[1200px] items-center justify-center gap-3 text-[12.5px] text-[#103B68]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-[#103B68]/5"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <span className="min-w-[34px] text-center font-medium tracking-widest text-[#103B68]/80">
            {activeIdx + 1}/{SLIDES.length}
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
    </section>
  );
}
