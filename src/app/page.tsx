import Link from "next/link";
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Flame,
  HeartPulse,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Waves,
  X,
} from "lucide-react";
import { listProducts } from "@/lib/dataStore";
import ProductCard from "@/components/ProductCard";
import FaqAccordion from "@/components/FaqAccordion";
import { formatPrice } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  {
    name: "Knee & Joint",
    tagline: "Arthritis, stiffness & post-walk relief",
    image: "/images/knee-massager.svg",
  },
  {
    name: "Eye & Head",
    tagline: "Screen strain, migraine & deep sleep",
    image: "/images/eye-massager.svg",
  },
  {
    name: "Foot & Ankle",
    tagline: "Plantar fasciitis & swelling care",
    image: "/images/ankle-massager.svg",
  },
  {
    name: "Back & Posture",
    tagline: "Lumbar decompression & desk posture",
    image: "/images/lumbar-belt.svg",
  },
];

const REVIEWS = [
  {
    name: "Tariq Mahmood",
    city: "Lahore",
    product: "ThermaKnee Pro",
    quote:
      "Bought this for my mother's knee stiffness. Within 10 days of using it twice daily, she can climb stairs with much less discomfort. Fast COD delivery too.",
  },
  {
    name: "Dr. Ayesha Farooq",
    city: "Rawalpindi",
    product: "AnkleRelief Pro",
    quote:
      "After 12-hour hospital shifts my ankles swell badly. The 360° air compression paired with steady warmth feels genuinely therapeutic.",
  },
  {
    name: "Hamza Siddiqui",
    city: "Karachi",
    product: "OculaZen Eye Massager",
    quote:
      "I stare at monitors for 10+ hours daily. 15 minutes with the 42°C warm compress and temple compression before bed completely clears my eye tension.",
  },
];

export default async function HomePage() {
  const { products } = await listProducts();
  const bestSellers = products.slice(0, 6);
  const heroProduct = products[0];

  return (
    <div className="overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="clinical-grid relative border-b border-brand-100 bg-gradient-to-br from-brand-50/90 via-white to-emerald-50/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-xs font-bold text-brand-800 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              Physiotherapist-Approved At-Home Recovery
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-brand-950 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Clinical Pain Relief,{" "}
              <span className="text-brand-600">Right at Home.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Say goodbye to aching knees, lower-back tension, and tired eyes.
              Engineered with 660nm infrared heat, rhythmic air compression, and
              cordless convenience—delivered nationwide with{" "}
              <strong className="text-slate-900">Cash on Delivery</strong>.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-800"
              >
                Shop Relief Devices
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/product/${heroProduct?.slug ?? ""}`}
                className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3.5 text-sm font-bold text-brand-900 transition hover:border-brand-400 hover:bg-brand-50"
              >
                Explore ThermaKnee Pro
              </Link>
            </div>

            {/* Social Proof Stats */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-brand-100 pt-6">
              <div>
                <p className="text-xl font-extrabold text-brand-950">50,000+</p>
                <p className="text-xs text-slate-500">Happy Customers</p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-xl font-extrabold text-brand-950">
                  4.9
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                </p>
                <p className="text-xs text-slate-500">Verified Reviews</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-brand-950">15 Min</p>
                <p className="text-xs text-slate-500">Daily Relief</p>
              </div>
            </div>
          </div>

          {/* Right Product Showcase Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border border-brand-100 bg-white p-5 shadow-xl sm:p-7">
              <div className="absolute -right-3 -top-3 rounded-full bg-rose-600 px-4 py-1.5 text-xs font-extrabold text-white shadow-md">
                UP TO 40% OFF
              </div>
              <div className="overflow-hidden rounded-2xl bg-brand-50">
                <img
                  src={heroProduct?.image ?? "/images/knee-massager.svg"}
                  alt={heroProduct?.name ?? "ThermaKnee Pro"}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {heroProduct && (
                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                      #1 Best Seller
                    </span>
                    <h2 className="text-lg font-bold text-slate-900">
                      {heroProduct.name}
                    </h2>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-brand-900">
                        {formatPrice(heroProduct.price)}
                      </span>
                      <span className="text-sm text-slate-400 line-through">
                        {formatPrice(heroProduct.compareAtPrice)}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/product/${heroProduct.slug}`}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-brand-800"
                  >
                    Order COD
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST GUARANTEE BAR */}
      <section className="border-b border-slate-200/70 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Truck,
              title: "Cash on Delivery",
              desc: "Free express delivery over Rs. 5,000",
            },
            {
              icon: RefreshCcw,
              title: "30-Day Relief Trial",
              desc: "Risk-free home trial & easy returns",
            },
            {
              icon: ShieldCheck,
              title: "1-Year Warranty",
              desc: "Full replacement protection included",
            },
            {
              icon: Award,
              title: "Clinical Grade",
              desc: "Designed with physiotherapists",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">{item.title}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHOP BY RELIEF AREA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Targeted Therapy
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Shop by Relief Area
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900"
          >
            View All Devices
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-brand-50">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-brand-800">
                {cat.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{cat.tagline}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* BEST SELLING DEVICES */}
      <section className="border-y border-slate-200/70 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Most Trusted Solutions
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Best-Selling Wellness Devices
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-500">
              Every VeloMed device ships pre-inspected with USB-C fast charging,
              1-year warranty, and Cash on Delivery.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {bestSellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* TRIPLE-THERAPY SCIENCE + COMPARISON */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Why VeloMed Works
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
              3 Clinical Modalities in One Cordless Device
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Ordinary vibrating pads only mask surface discomfort. VeloMed
              devices layer deep infrared heat, rhythmic compression, and
              precision percussion to address stiffness at the source.
            </p>

            <div className="mt-7 space-y-4">
              {[
                {
                  icon: Flame,
                  title: "Graphene Far-Infrared Heat (42°C–55°C)",
                  desc: "Warms up in 10 seconds to relax tight muscle fibers and promote blood flow.",
                },
                {
                  icon: Waves,
                  title: "Rhythmic Air Compression & Vibration",
                  desc: "Gently flushes swelling and eases joint pressure without bruising.",
                },
                {
                  icon: HeartPulse,
                  title: "660nm Red-Light Recovery",
                  desc: "Penetrates deep into synovial tissue for long-lasting daily mobility.",
                },
              ].map((feat) => (
                <div
                  key={feat.title}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-emerald-300">
                    <feat.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {feat.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-brand-200 bg-white shadow-md">
              <div className="bg-brand-900 px-6 py-4 text-white">
                <h3 className="text-base font-bold">
                  VeloMed vs. Ordinary Massagers
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                <div className="grid grid-cols-12 bg-slate-50 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <div className="col-span-6">Clinical Feature</div>
                  <div className="col-span-3 text-center text-brand-800">
                    VeloMed
                  </div>
                  <div className="col-span-3 text-center">Others</div>
                </div>
                {[
                  "660nm Red Light + Graphene Heat",
                  "100% Cordless USB-C Battery",
                  "15-Min Smart Auto Shut-Off",
                  "1-Year Replacement Warranty",
                  "30-Day Home Relief Guarantee",
                  "Free Cash on Delivery",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="grid grid-cols-12 items-center px-6 py-4 text-sm"
                  >
                    <div className="col-span-6 font-medium text-slate-800">
                      {feature}
                    </div>
                    <div className="col-span-3 flex justify-center">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="col-span-3 flex justify-center">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <X className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BUNDLE PROMO BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-950 via-brand-900 to-brand-800 p-8 text-white shadow-xl sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-block rounded-full bg-emerald-400/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                Family Recovery Offer • Save Rs. 6,000
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">
                Complete At-Home Relief Bundle
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-brand-100/90 sm:text-base">
                Get our ThermaKnee Pro, SpineDecomp Lumbar Belt, and MyoPulse
                Percussion Massager together with priority express COD shipping
                and an extended 18-month warranty.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/product/complete-home-recovery-bundle"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-7 py-3.5 text-sm font-extrabold text-brand-950 shadow-md transition hover:bg-emerald-300"
              >
                Claim Bundle Offer
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="border-y border-slate-200/70 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
              Verified Stories
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Trusted by 50,000+ Households
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((rev) => (
              <div
                key={rev.name}
                className="flex flex-col rounded-2xl border border-slate-200/80 bg-[#f9fcfb] p-6"
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {rev.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {rev.city} • {rev.product}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">
            Got Questions?
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion />
      </section>
    </div>
  );
}
