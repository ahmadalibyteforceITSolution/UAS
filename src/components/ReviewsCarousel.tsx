"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

interface ReviewSlide {
  quote: string;
  author: string;
  productName: string;
  productSlug: string;
}

const CUSTOMER_REVIEWS: ReviewSlide[] = [
  {
    quote:
      "Bought the NMES Knee Massager for my mother's daily stiffness. The rapid warmth and gentle vibration make her evenings so much more comfortable.",
    author: "Ananya Iyer",
    productName: "NMES KNEE MASSAGER – MYOMED™",
    productSlug: "nmes-knee-massager-myomed",
  },
  {
    quote:
      "After long work shifts my ankles feel heavy and tired. Ankle Relief Pro wraps smoothly and delivers steady soothing warmth every single evening.",
    author: "Priya Sharma",
    productName: "Ankle Relief Pro",
    productSlug: "ankle-relief-pro",
  },
  {
    quote:
      "I stare at monitors for 10+ hours daily. 15 minutes with the warm compress and gentle air pressure before bed completely melts away my eye strain.",
    author: "Rohan Verma",
    productName: "Eye Massager",
    productSlug: "eye-massager",
  },
  {
    quote:
      "Packaging was super careful, delivery was free and quick, and the build quality feels genuinely premium. Already ordered a second one for my dad.",
    author: "Siddharth Mehta",
    productName: "NMES KNEE MASSAGER – MYOMED™",
    productSlug: "nmes-knee-massager-myomed",
  },
];

export default function ReviewsCarousel() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);
  }, []);

  const prev = useCallback(() => {
    setIndex(
      (prev) => (prev - 1 + CUSTOMER_REVIEWS.length) % CUSTOMER_REVIEWS.length
    );
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  const current = CUSTOMER_REVIEWS[index];

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-[26px] font-semibold tracking-[0.02em] text-[#101010] sm:text-[32px]">
              Customers are saying
            </h2>
            <div className="mt-2.5 flex items-center justify-center gap-2 text-[14px] text-[#101010]/80">
              <div className="flex items-center gap-0.5 text-[#108474]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-[#101010]">4.80 ★</span>
              <span className="text-[#101010]/60">(9,821)</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Judge.me-style Centered Testimonial Card (#F9F9F9, 8px radius) */}
        <ScrollReveal delay={100}>
          <div className="mt-9 rounded-[8px] border border-[#101010]/5 bg-[#F9F9F9] px-6 py-12 text-center shadow-[0_8px_30px_rgba(16,59,104,0.04)] sm:px-14 sm:py-16">
            <div key={index} className="animate-fade-in mx-auto max-w-[760px]">
              <svg
                width="38"
                height="28"
                viewBox="0 0 38 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mx-auto text-[#103B68]/20"
              >
                <path
                  d="M15.6 0L11.2 12.8H16.4V28H0V14.4L6.8 0H15.6ZM36.8 0L32.4 12.8H37.6V28H21.2V14.4L28 0H36.8Z"
                  fill="currentColor"
                />
              </svg>

              <p className="mt-6 text-[18px] font-normal leading-[1.65] text-[#101010] sm:text-[22px]">
                {current.quote}
              </p>

              <div className="mt-6 flex items-center justify-center gap-1 text-[#101010]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>

              <p className="mt-3 text-[14.5px] font-semibold text-[#101010]">
                {current.author}
              </p>

              <Link
                href={`/product/${current.productSlug}`}
                className="mt-1 inline-block text-[13px] text-[#101010]/70 underline decoration-[#101010]/40 underline-offset-4 transition hover:text-[#103B68]"
              >
                {current.productName}
              </Link>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous customer review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#101010]/15 text-[#101010] transition hover:border-[#101010] hover:bg-[#101010] hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {CUSTOMER_REVIEWS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to review ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-6 bg-[#103B68]"
                      : "w-2 bg-[#101010]/20 hover:bg-[#101010]/40"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next customer review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#101010]/15 text-[#101010] transition hover:border-[#101010] hover:bg-[#101010] hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
