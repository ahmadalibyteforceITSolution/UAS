import Link from "next/link";
import { ArrowRight, Headset, HeartHandshake, PackageCheck } from "lucide-react";
import { listProducts, listSlides } from "@/lib/dataStore";
import HeroSlideshow from "@/components/HeroSlideshow";
import ProductCard from "@/components/ProductCard";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import TrustBadgesBanner from "@/components/TrustBadgesBanner";
import VideoShowcase from "@/components/VideoShowcase";
import FaqAccordion from "@/components/FaqAccordion";
import ScrollReveal from "@/components/ScrollReveal";

export const dynamic = "force-dynamic";

const WHY_CHOOSE_ITEMS = [
  {
    icon: HeartHandshake,
    title: "Everyday Comfort",
    description: "Thoughtfully selected wellness essentials.",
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
];

export default async function HomePage() {
  const [{ products }, { slides }] = await Promise.all([
    listProducts(),
    listSlides(true),
  ]);
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="overflow-x-hidden bg-white">
      {/* 1. HERO SLIDESHOW (color-scheme-3 dark surface + bottom control bar) */}
      <HeroSlideshow initialSlides={slides} />

      {/* 2. FEATURED COLLECTION (color-scheme-2 #FBFBFB) */}
      <section className="bg-[#FBFBFB] py-14 sm:py-20">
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

      {/* 3. MULTICOLUMN TRUST SECTION: Why Choose MyoMed™? (color-scheme-2 #FBFBFB) */}
      <section id="why-myomed" className="bg-[#FBFBFB] pb-16 pt-6 sm:pb-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <ScrollReveal>
            <h2 className="text-[26px] font-normal tracking-[0.02em] text-[#101010] sm:text-[34px]">
              Why Choose MyoMed™?
            </h2>
          </ScrollReveal>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 110}>
                <div className="group flex h-full min-h-[250px] flex-col justify-between bg-[#F2F2F2] p-8 transition duration-300 hover:-translate-y-1 hover:bg-[#ECECEC]">
                  <div className="text-[#101010] transition-transform duration-300 group-hover:scale-105">
                    <item.icon className="h-14 w-14 stroke-[1.35]" />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-[18px] font-medium tracking-[0.02em] text-[#101010]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-[1.7] text-[#101010]/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CUSTOMER REVIEWS CAROUSEL (Judge.me style) */}
      <ReviewsCarousel />

      {/* 5. TRUST BADGES BANNER (Deep Navy #13263E / #103B68 + Mint Circular Badges) */}
      <TrustBadgesBanner />

      {/* 6. VIDEO SHOWCASE (color-scheme-1 #FFFFFF, #103B68 heading) */}
      <VideoShowcase />

      {/* 7. FAQ SECTION (Clean Minimalist Accordion) */}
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
