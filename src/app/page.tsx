import Link from "next/link";
import {
  ArrowRight,
  Headset,
  Heart,
  HeartPulse,
  Megaphone,
  PackageCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { listProducts, listSlides } from "@/lib/dataStore";
import HeroSlideshow from "@/components/HeroSlideshow";
import ProductCard from "@/components/ProductCard";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import TrustBadgesBanner from "@/components/TrustBadgesBanner";
import VideoShowcase from "@/components/VideoShowcase";
import FaqAccordion from "@/components/FaqAccordion";
import ScrollReveal from "@/components/ScrollReveal";

export const dynamic = "force-dynamic";

const HERO_TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Trusted Quality",
    description: "Innovation You Can Trust",
  },
  {
    icon: HeartPulse,
    title: "Better Wellness",
    description: "A Healthier You",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    description: "Always Here to Help",
  },
  {
    icon: Truck,
    title: "Fast & Reliable Shipping",
    description: "Across India",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Heart,
    title: "Everyday Comfort",
    description: "Thoughtfully selected essentials.",
  },
  {
    icon: PackageCheck,
    title: "Careful Packaging",
    description: "Products prepared with care.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description: "Help when you need it.",
  },
  {
    icon: ShieldCheck,
    title: "Shop with Confidence",
    description: "90-day money-back guarantee.",
  },
];

export default async function HomePage() {
  const [{ products }, { slides }] = await Promise.all([
    listProducts(),
    listSlides(true),
  ]);
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="overflow-x-hidden bg-white">
      {/* 1. HERO SLIDESHOW */}
      <HeroSlideshow initialSlides={slides} />

      {/* 1B. HERO BOTTOM 4-COLUMN TRUST STRIP */}
      <section
        aria-label="MyoMed key highlights"
        className="relative z-20 bg-[#FBFBFB] px-4 pb-2 pt-5 sm:px-8 sm:pt-7"
      >
        <div className="mx-auto max-w-[1100px]">
          <div className="rounded-2xl border border-[#103B68]/10 bg-white px-4 py-4 shadow-[0_10px_30px_rgba(16,59,104,0.08)] sm:px-6 sm:py-5">
            <div className="grid grid-cols-2 gap-y-4 sm:gap-y-5 lg:grid-cols-4 lg:divide-x lg:divide-[#103B68]/15">
              {HERO_TRUST_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 px-2 sm:gap-3.5 sm:px-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FB] text-[#103B68] sm:h-11 sm:w-11">
                    <item.icon className="h-5 w-5 stroke-[1.8] sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[13px] font-bold leading-snug text-[#103B68] sm:text-[14.5px]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-[#101010]/65 sm:text-[12.5px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTION (color-scheme-2 #FBFBFB) */}
      <section className="bg-[#FBFBFB] py-12 sm:py-16">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-[28px] font-bold uppercase leading-[1.2] tracking-[0.02em] text-[#101010] sm:text-[38px]">
                  YOUR COMFORT. YOUR WELLNESS.
                </h2>
                <p className="mt-2.5 text-[13px] font-normal uppercase tracking-[0.08em] text-[#101010]/70 sm:text-[14.5px]">
                  EXPLORE SMARTER WAYS TO RELAX, RECHARGE AND FEEL YOUR BEST
                  EVERY DAY.
                </p>
              </div>
              <Link
                href="/shop"
                className="underline-link inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-medium text-[#103B68]"
              >
                View all products
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          {/* 3-Column Sharp Square Product Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {featuredProducts.map((product, idx) => (
              <ScrollReveal key={product._id} delay={idx * 100}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE MYOMED™? HORIZONTAL BANNER STRIP */}
      <section id="why-myomed" className="bg-[#FBFBFB] pb-14 pt-2 sm:pb-20">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-8">
          <ScrollReveal>
            <div className="rounded-2xl border border-[#103B68]/10 bg-[#EEF6FB] px-5 py-7 sm:px-8 sm:py-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-0">
                {/* Left Heading Column */}
                <div className="lg:w-[270px] lg:shrink-0 lg:border-r lg:border-[#103B68]/15 lg:pr-6">
                  <h2 className="text-[22px] font-bold leading-snug tracking-[0.01em] text-[#103B68] sm:text-[24px]">
                    Why Choose MyoMed™?
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#103B68]/75 sm:text-[13.5px]">
                    Your Everyday Wellness, Made Easier.
                  </p>
                </div>

                {/* Right 4 Divided Columns */}
                <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-6 sm:gap-y-6 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-[#103B68]/15">
                  {WHY_CHOOSE_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      className="flex flex-col items-center px-2 text-center sm:px-4"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#103B68] shadow-sm">
                        <item.icon className="h-5 w-5 stroke-[1.9]" />
                      </div>
                      <h3 className="mt-3 text-[13.5px] font-bold leading-snug text-[#103B68] sm:text-[14.5px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-[1.45] text-[#101010]/70 sm:text-[12.5px]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. CUSTOMER REVIEWS CAROUSEL (Judge.me style) */}
      <ReviewsCarousel />

      {/* 5. TRUST BADGES BANNER (Deep Navy #13263E / #103B68 + Mint Circular Badges) */}
      <TrustBadgesBanner />

      {/* 6. VIDEO SHOWCASE (color-scheme-1 #FFFFFF, #103B68 heading) */}
      <VideoShowcase />

      {/* 7. BREAKING NEWS / WELLNESS UPDATE BAR (Positioned at Bottom) */}
      <section
        aria-label="Wellness news update"
        className="border-t border-[#103B68]/10 bg-[#EEF6FB] py-4"
      >
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-8">
          <div className="flex flex-col items-center gap-2.5 text-center sm:flex-row sm:text-left">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#103B68] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-white">
              <Megaphone className="h-3.5 w-3.5" />
              Breaking News
            </span>
            <p className="text-[13px] font-medium leading-snug text-[#103B68] sm:text-[13.5px]">
              Are Knee Pain &amp; Stiffness Making Everyday Activities
              Difficult? Discover the comfort of MyoMed Knee Massager!
            </p>
          </div>
          <Link
            href="/product/nmes-knee-massager-myomed"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#103B68] px-4 py-2 text-[12px] font-semibold text-white transition hover:bg-[#16A6A5]"
          >
            Learn More
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 8. FAQ SECTION (Clean Minimalist Accordion) */}
      <section
        id="faq"
        className="border-t border-[#101010]/10 bg-[#FBFBFB] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[820px] px-5 sm:px-8">
          <ScrollReveal>
            <div className="mb-10 text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#16A6A5]">
                Support & Care
              </p>
              <h2 className="mt-2 text-[26px] font-bold tracking-[0.02em] text-[#103B68] sm:text-[34px]">
                Frequently Asked Questions
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <FaqAccordion />
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
