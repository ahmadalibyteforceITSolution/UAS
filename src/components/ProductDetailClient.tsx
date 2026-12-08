"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BatteryCharging,
  Flame,
  Hand,
  ShoppingCart,
  Star,
  Waves,
  Zap,
} from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import { formatPrice } from "@/lib/siteConfig";
import { useCart } from "@/context/CartContext";

const BUNDLE_TIERS = [
  { qty: 1, label: "1 Piece", discountPct: 0, badge: "", badgeColor: "" },
  {
    qty: 2,
    label: "2 Pieces",
    discountPct: 10,
    badge: "POPULAR",
    badgeColor: "bg-[#1053A8] text-white",
  },
  {
    qty: 3,
    label: "3 Pieces",
    discountPct: 20,
    badge: "BEST VALUE",
    badgeColor: "bg-[#1E8E3E] text-white",
  },
];

const WHY_MYOMED_PILLARS = [
  {
    icon: Flame,
    text: "Soothing heat with three temperature levels.",
  },
  {
    icon: Waves,
    text: "Three massage intensity levels.",
  },
  {
    icon: BatteryCharging,
    text: "Cordless, rechargeable design.",
  },
  {
    icon: Hand,
    text: "Easy-to-use control panel.",
  },
];

const FALLBACK_REVIEWS = [
  {
    id: "r1",
    author: "Priya Sharma",
    comment: "Excellent product! Very comfortable and effective.",
    rating: 5,
  },
  {
    id: "r2",
    author: "Rahul Mehta",
    comment: "Love the heat and vibration feature. Highly recommended!",
    rating: 5,
  },
  {
    id: "r3",
    author: "Neha Verma",
    comment: "A must-have for anyone with daily soreness and fatigue.",
    rating: 5,
  },
];

export default function ProductDetailClient({
  product,
}: {
  product: ProductItem;
}) {
  const router = useRouter();
  const { addItem } = useCart();

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];
  const [selectedImage, setSelectedImage] = useState(gallery[0]);
  const [selectedTier, setSelectedTier] = useState(BUNDLE_TIERS[1]);

  // Live countdown timer (starts at 06h 09m 17s)
  const [secondsLeft, setSecondsLeft] = useState(6 * 3600 + 9 * 60 + 17);
  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(
    2,
    "0"
  );
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const unitPrice = Math.round(
    product.price * (1 - selectedTier.discountPct / 100)
  );
  const totalPrice = unitPrice * selectedTier.qty;
  const savingsPct =
    product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100
        )
      : 0;

  const handleAddToCart = (goToCheckout: boolean) => {
    addItem(
      {
        productId: product._id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        price: unitPrice,
        compareAtPrice: product.compareAtPrice,
      },
      selectedTier.qty
    );
    if (goToCheckout) {
      router.push("/checkout");
    }
  };

  const displayReviews =
    product.reviews && product.reviews.length >= 3
      ? product.reviews.slice(0, 3)
      : [
          ...product.reviews,
          ...FALLBACK_REVIEWS.slice(product.reviews.length),
        ].slice(0, 3);

  return (
    <div className="space-y-12">
      {/* TOP BUY SECTION */}
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Vertical Thumbnail Strip + Large Main Image */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row lg:col-span-6">
          {gallery.length > 1 && (
            <div className="flex gap-2.5 sm:flex-col">
              {gallery.slice(0, 4).map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#F8FBFD] p-1 transition sm:h-20 sm:w-20 ${
                    selectedImage === img
                      ? "border-[#1053A8]"
                      : "border-[#103B68]/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-1 items-center justify-center overflow-hidden rounded-3xl border border-[#103B68]/10 bg-[#F8FBFD] p-6 shadow-sm sm:min-h-[440px]">
            <img
              src={selectedImage}
              alt={product.name}
              className="max-h-[400px] w-full object-contain"
            />
          </div>
        </div>

        {/* Right: Buy Box matching Product Detail Design */}
        <div className="lg:col-span-6">
          <h1 className="text-[26px] font-extrabold tracking-tight text-[#103B68] sm:text-[32px]">
            {product.name}
          </h1>

          {savingsPct > 0 && (
            <div className="mt-2">
              <span className="inline-block rounded-full bg-[#1E8E3E] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                {savingsPct}% OFF
              </span>
            </div>
          )}

          {/* Sale Countdown Card */}
          <div className="mt-4 rounded-2xl border border-[#1053A8]/15 bg-[#EEF6FB] px-5 py-3.5 text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#103B68]">
              SALE ENDS IN
            </p>
            <div className="mt-1.5 flex items-center justify-center gap-4 text-[#103B68]">
              <div>
                <p className="text-[24px] font-extrabold leading-none">
                  {hours}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-[#103B68]/70">
                  Hours
                </p>
              </div>
              <span className="text-xl font-bold">:</span>
              <div>
                <p className="text-[24px] font-extrabold leading-none">
                  {minutes}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-[#103B68]/70">
                  Minutes
                </p>
              </div>
              <span className="text-xl font-bold">:</span>
              <div>
                <p className="text-[24px] font-extrabold leading-none">
                  {seconds}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-[#103B68]/70">
                  Seconds
                </p>
              </div>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {product.compareAtPrice > product.price && (
              <span className="text-[15px] text-[#101010]/45 line-through">
                Rs. {product.compareAtPrice.toLocaleString("en-IN")}.00
              </span>
            )}
            <span className="text-[24px] font-extrabold text-[#103B68]">
              Rs. {product.price.toLocaleString("en-IN")}.00
            </span>
            <span className="rounded-full bg-[#E11D48] px-2.5 py-0.5 text-[11px] font-bold text-white">
              Sale
            </span>
          </div>

          <p className="mt-1 text-[12px] text-[#101010]/60">
            Taxes included. Shipping calculated at checkout.
          </p>

          {/* Rating */}
          <div className="mt-2.5 flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <span className="text-[13px] font-bold text-[#101010]">
              {product.rating.toFixed(1)}{" "}
              <span className="font-normal text-[#101010]/65">
                ({product.reviewCount.toLocaleString("en-IN")} reviews)
              </span>
            </span>
          </div>

          <p className="mt-3 text-[13.5px] leading-relaxed text-[#101010]/75">
            {product.shortDescription}
          </p>

          {/* Choose Your Package (3-Card Bundle Selector) */}
          <div className="mt-5 rounded-2xl border border-[#103B68]/10 bg-[#F8FBFD] p-4">
            <p className="text-[13px] font-bold text-[#103B68]">
              Choose Your Package
            </p>
            <div className="mt-3.5 grid grid-cols-3 gap-2.5">
              {BUNDLE_TIERS.map((tier) => {
                const tierUnit = Math.round(
                  product.price * (1 - tier.discountPct / 100)
                );
                const tierTotal = tierUnit * tier.qty;
                const tierCompare = product.compareAtPrice * tier.qty;
                const active = selectedTier.qty === tier.qty;
                return (
                  <button
                    key={tier.qty}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={`relative rounded-xl border-2 bg-white px-2.5 pb-3 pt-4 text-left transition sm:px-3 ${
                      active
                        ? "border-[#1053A8] bg-[#EEF6FB]/50 shadow-sm"
                        : "border-[#103B68]/15 hover:border-[#1053A8]/50"
                    }`}
                  >
                    {tier.badge && (
                      <span
                        className={`absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider ${tier.badgeColor}`}
                      >
                        {tier.badge}
                      </span>
                    )}
                    <div className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                          active ? "border-[#1053A8]" : "border-[#103B68]/30"
                        }`}
                      >
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[#1053A8]" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold text-[#103B68] sm:text-[13px]">
                          {tier.label}
                        </p>
                        <p className="mt-0.5 text-[14px] font-extrabold text-[#103B68] sm:text-[15px]">
                          {formatPrice(tierTotal)}
                        </p>
                        {tierCompare > tierTotal && (
                          <p className="text-[11px] text-[#101010]/45 line-through">
                            {formatPrice(tierCompare)}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Package Summary */}
          <div className="mt-4 flex items-center justify-between text-sm">
            <p className="text-[#101010]/75">
              Selected:{" "}
              <strong className="text-[#103B68]">{selectedTier.label}</strong>
            </p>
            <p className="text-[22px] font-extrabold text-[#103B68]">
              {formatPrice(totalPrice)}
            </p>
          </div>

          {/* Full-Width Stacked Buttons */}
          <div className="mt-3 space-y-2.5">
            <button
              type="button"
              onClick={() => handleAddToCart(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1053A8] px-6 py-3.5 text-[14.5px] font-bold text-white shadow-sm transition hover:bg-[#0B3C7D]"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => handleAddToCart(true)}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#1053A8] bg-white px-6 py-3.5 text-[14.5px] font-bold text-[#1053A8] transition hover:bg-[#EEF6FB]"
            >
              <Zap className="h-4 w-4 fill-current" />
              Buy it now
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 2: MYOMED™ HEALTH + WHY CHOOSE MYOMED? */}
      <section className="rounded-3xl border border-[#103B68]/10 bg-[#EEF6FB] p-6 sm:p-9">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 lg:border-r lg:border-[#103B68]/15 lg:pr-8">
            <p className="text-[22px] font-extrabold tracking-[0.02em] text-[#103B68] sm:text-[26px]">
              MYOMED™ HEALTH
            </p>
            <h2 className="mt-1.5 text-[15px] font-bold text-[#103B68]">
              Introducing everyday comfort with the {product.name}.
            </h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-[#101010]/75">
              {product.description}
            </p>
            <p className="mt-3 text-[13px] font-bold text-[#103B68]">
              Give yourself a little time to unwind every day.
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="text-center text-[18px] font-bold text-[#103B68] lg:text-left">
              Why choose Myomed?
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#103B68]/15">
              {WHY_MYOMED_PILLARS.map((item) => (
                <div
                  key={item.text}
                  className="flex flex-col items-center px-3 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1053A8] text-white shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <p className="mt-3 text-[12px] font-medium leading-snug text-[#103B68]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WELLNESS MEETS EVERYDAY COMFORT (01 / 02 / 03) */}
      <section className="py-2">
        <div className="text-center">
          <h2 className="text-[22px] font-extrabold text-[#103B68] sm:text-[26px]">
            Wellness Meets Everyday Comfort
          </h2>
          <p className="mt-1 text-[13px] font-medium text-[#103B68]/75">
            The Role of Heat, Massage &amp; Ergonomic Design in Daily Relaxation
          </p>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-3 md:divide-x md:divide-[#103B68]/15">
          <div className="flex items-center gap-4 px-2 md:px-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-orange-300 bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-sm">
              <Flame className="h-7 w-7" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1053A8]">
                01 / HEAT
              </p>
              <h3 className="text-[14px] font-bold text-[#103B68]">
                The Comfort of Warmth
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[#101010]/70">
                Soothing warmth helps ease everyday stiffness with adjustable
                temperature levels tailored to your comfort.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-2 md:px-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-sky-300 bg-gradient-to-br from-sky-100 to-blue-200 text-[#1053A8] shadow-sm">
              <Waves className="h-7 w-7" />
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1053A8]">
                02 / VIBRATION
              </p>
              <h3 className="text-[14px] font-bold text-[#103B68]">
                A Gentle Massage-Like Sensation
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[#101010]/70">
                Rhythmic massage modes provide relaxing daily relief with
                multiple selectable intensity levels.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 px-2 md:px-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#1053A8]/30 bg-[#F8FBFD] p-2 shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1053A8]">
                03 / DESIGN
              </p>
              <h3 className="text-[14px] font-bold text-[#103B68]">
                Two Features, One Device
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-[#101010]/70">
                Cordless, lightweight, and rechargeable so you can enjoy
                soothing comfort anywhere at home or on the go.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT OUR CUSTOMERS SAY */}
      <section className="rounded-3xl border border-[#103B68]/10 bg-[#F8FBFD] p-6 sm:p-8">
        <h2 className="text-center text-[20px] font-extrabold text-[#103B68] sm:text-[24px]">
          What our customers say
        </h2>
        <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-center">
          {/* Rating Summary */}
          <div className="flex flex-col items-center justify-center border-b border-[#103B68]/10 pb-5 text-center lg:col-span-3 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-5">
            <div className="flex items-center gap-3">
              <span className="text-[36px] font-extrabold leading-none text-[#103B68]">
                {product.rating.toFixed(1)}
              </span>
              <div className="text-left">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="mt-0.5 text-[11.5px] font-medium text-[#101010]/65">
                  {product.reviewCount.toLocaleString("en-IN")} reviews
                </p>
              </div>
            </div>
          </div>

          {/* 3 Review Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-9">
            {displayReviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-[#103B68]/10 bg-white p-4 shadow-sm"
              >
                <p className="text-[12.5px] italic leading-relaxed text-[#101010]/80">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <div className="mt-3 flex items-center gap-2.5 border-t border-[#103B68]/10 pt-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF6FB] text-xs font-bold text-[#103B68]">
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[12px] font-bold text-[#103B68]">
                      {rev.author}
                    </p>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
