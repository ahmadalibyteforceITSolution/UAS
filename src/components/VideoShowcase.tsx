"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Flame, HeartPulse, Play, Waves, X } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export default function VideoShowcase() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <ScrollReveal>
          <h2 className="text-[28px] font-bold tracking-[0.02em] text-[#103B68] sm:text-[38px]">
            Discover Your MYOMED Solution
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="relative mt-8 overflow-hidden bg-[#101010] shadow-[0_14px_40px_rgba(16,59,104,0.12)]">
            {!playing ? (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label="Play MyoMed product showcase"
                className="group relative block aspect-[16/9] w-full overflow-hidden text-left"
              >
                <img
                  src="/images/video-poster.jpg"
                  alt="Discover Your MyoMed Wellness Solution"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#103B68]/20 transition group-hover:bg-[#103B68]/30" />

                {/* Centered Pulsing White Circular Play Button */}
                <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-white/60" />
                  <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#103B68] shadow-xl transition duration-300 group-hover:scale-110">
                    <Play className="ml-1 h-7 w-7 fill-current" />
                  </span>
                </span>
              </button>
            ) : (
              /* Interactive Clinical Showcase Experience (no external broken video links) */
              <div className="animate-fade-in relative flex min-h-[420px] flex-col justify-between bg-gradient-to-br from-[#0e2138] via-[#103B68] to-[#0f4a5c] p-7 text-white sm:p-12">
                <button
                  type="button"
                  onClick={() => setPlaying(false)}
                  aria-label="Close showcase"
                  className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25"
                >
                  <X className="h-5 w-5" />
                </button>

                <div>
                  <span className="inline-block rounded-full bg-[#16A6A5]/25 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#8AD6BD]">
                    Triple-Modality Recovery
                  </span>
                  <h3 className="mt-4 max-w-2xl text-2xl font-bold sm:text-3xl">
                    Everyday Relief Engineered for Home Use
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/80">
                    Every MyoMed™ device pairs gentle graphene heat, rhythmic air
                    compression, and cordless USB-C convenience so you can relax
                    in just 15 minutes a day.
                  </p>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      icon: Flame,
                      title: "Rapid Infrared Heat",
                      desc: "3 soothing temperature levels warm up in 10 seconds.",
                    },
                    {
                      icon: Waves,
                      title: "Rhythmic Compression",
                      desc: "360° dynamic kneading eases daily stiffness & tension.",
                    },
                    {
                      icon: HeartPulse,
                      title: "Smart 15-Min Timer",
                      desc: "Cordless battery with automatic safety shut-off.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
                    >
                      <item.icon className="h-6 w-6 text-[#8AD6BD]" />
                      <h4 className="mt-3 text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                  <div className="flex items-center gap-2 text-xs text-[#8AD6BD]">
                    <CheckCircle2 className="h-4 w-4" />
                    90-Day Money-Back Guarantee • Free Nationwide Shipping
                  </div>
                  <Link
                    href="/shop"
                    className="btn-myomed-hero inline-flex h-[44px] items-center gap-2 px-6 text-sm font-medium"
                  >
                    Explore All Devices
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
