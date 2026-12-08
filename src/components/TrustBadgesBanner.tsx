"use client";

import { useEffect, useRef, useState } from "react";
import { Award, RotateCcw, ShieldCheck, Truck, Users } from "lucide-react";

const TRUST_PILLARS = [
  {
    icon: Users,
    line1: "25,000+",
    line2: "SATISFIED CUSTOMERS",
  },
  {
    icon: Truck,
    line1: "FREE SHIPPING",
    line2: "ALL OVER NATIONWIDE",
  },
  {
    icon: RotateCcw,
    line1: "90 DAYS",
    line2: "MONEY-BACK",
  },
  {
    icon: Award,
    line1: "GUARANTEED",
    line2: "HIGH QUALITY",
  },
];

export default function TrustBadgesBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  // Smooth animated counter for 25,000+ when banner scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let frame = 0;
    const totalFrames = 42;
    const target = 25000;
    const id = setInterval(() => {
      frame += 1;
      const progress = 1 - Math.pow(1 - frame / totalFrames, 3);
      setCount(Math.round(target * progress));
      if (frame >= totalFrames) {
        setCount(target);
        clearInterval(id);
      }
    }, 24);
    return () => clearInterval(id);
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#0F223A] via-[#13263E] to-[#103B68] py-16 text-white sm:py-24"
    >
      {/* Subtle clinical radial glow */}
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#16A6A5]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#8AD6BD]/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        {/* Centered Headline matching cerificate_desktop.png */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#8AD6BD]/30 bg-[#16A6A5]/15 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8AD6BD]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Certified Wellness Promise
          </div>
          <h2 className="mt-4 text-[26px] font-bold uppercase tracking-[0.06em] text-white sm:text-[36px]">
            OVER {count > 0 ? count.toLocaleString() : "25,000"} SATISFIED
            CUSTOMERS
          </h2>
        </div>

        {/* 4 Columns with Mint-Teal Circular Badges & Teal Vertical Dividers */}
        <div className="mt-12 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:divide-x md:divide-[#16A6A5]/35">
          {TRUST_PILLARS.map((item, idx) => (
            <div
              key={item.line2}
              style={{ transitionDelay: `${idx * 90}ms` }}
              className="group flex flex-col items-center px-4 text-center"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#8AD6BD]/70 bg-[#16A6A5]/15 text-[#8AD6BD] shadow-[0_0_28px_rgba(22,166,165,0.25)] transition duration-300 group-hover:scale-105 group-hover:bg-[#16A6A5] group-hover:text-white">
                <item.icon className="h-9 w-9 stroke-[1.6]" />
              </div>
              <p className="mt-5 text-[14px] font-bold uppercase tracking-[0.08em] text-[#8AD6BD]">
                {item.line1}
              </p>
              <p className="mt-1 text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/90">
                {item.line2}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
