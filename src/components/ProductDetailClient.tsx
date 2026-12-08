"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  RefreshCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import { formatPrice } from "@/lib/siteConfig";
import { useCart } from "@/context/CartContext";

const BUNDLE_TIERS = [
  { qty: 1, label: "Buy 1 Device", discountPct: 0, tag: "Standard" },
  { qty: 2, label: "Buy 2 — Pair Relief", discountPct: 10, tag: "Save 10%" },
  { qty: 3, label: "Buy 3 — Family Pack", discountPct: 15, tag: "Best Value" },
];

export default function ProductDetailClient({
  product,
}: {
  product: ProductItem;
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedTier, setSelectedTier] = useState(BUNDLE_TIERS[0]);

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

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Left: Gallery */}
      <div className="lg:col-span-6">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-brand-50/70 shadow-sm">
          <img
            src={selectedImage}
            alt={product.name}
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        {product.gallery.length > 1 && (
          <div className="mt-4 flex gap-3">
            {product.gallery.map((img, i) => (
              <button
                key={`${img}-${i}`}
                onClick={() => setSelectedImage(img)}
                className={`overflow-hidden rounded-xl border-2 transition ${
                  selectedImage === img
                    ? "border-brand-700"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i + 1}`}
                  className="h-16 w-20 object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Clinical Highlights */}
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-800">
            Clinical Highlights
          </h3>
          <ul className="mt-4 space-y-2.5">
            {product.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right: Buy Box */}
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-900">
            {product.category}
          </span>
          {product.badge && (
            <span className="rounded-full bg-brand-900 px-3 py-1 text-xs font-bold text-white">
              {product.badge}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)} ({product.reviewCount} verified reviews)
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {product.name}
        </h1>
        <p className="mt-1.5 text-sm font-medium text-brand-700">
          {product.subtitle}
        </p>

        {/* Pricing */}
        <div className="mt-5 flex flex-wrap items-baseline gap-3">
          <span className="text-3xl font-extrabold text-brand-950">
            {formatPrice(unitPrice)}
          </span>
          {product.compareAtPrice > unitPrice && (
            <span className="text-lg text-slate-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
          {savingsPct > 0 && (
            <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-700">
              SAVE {savingsPct}%
            </span>
          )}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>

        {/* Bundle & Save Selector */}
        <div className="mt-6">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Select Bundle & Save More
          </p>
          <div className="mt-2.5 space-y-2.5">
            {BUNDLE_TIERS.map((tier) => {
              const tierUnit = Math.round(
                product.price * (1 - tier.discountPct / 100)
              );
              const active = selectedTier.qty === tier.qty;
              return (
                <button
                  key={tier.qty}
                  type="button"
                  onClick={() => setSelectedTier(tier)}
                  className={`flex w-full items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left transition ${
                    active
                      ? "border-brand-700 bg-brand-50/70"
                      : "border-slate-200 bg-white hover:border-brand-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        active ? "border-brand-700" : "border-slate-300"
                      }`}
                    >
                      {active && (
                        <span className="h-2.5 w-2.5 rounded-full bg-brand-700" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {tier.label}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatPrice(tierUnit)} per unit
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      {tier.tag}
                    </span>
                    <p className="mt-1 text-sm font-extrabold text-brand-950">
                      {formatPrice(tierUnit * tier.qty)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            onClick={() => handleAddToCart(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-900 px-6 py-4 text-sm font-extrabold text-white shadow-md transition hover:bg-brand-800"
          >
            <Zap className="h-4 w-4 text-emerald-300" />
            Order Now (COD) • {formatPrice(totalPrice)}
          </button>
          <button
            onClick={() => handleAddToCart(false)}
            className="flex items-center justify-center gap-2 rounded-xl border-2 border-brand-900 bg-white px-6 py-4 text-sm font-extrabold text-brand-900 transition hover:bg-brand-50"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Cart
          </button>
        </div>

        {/* Trust Mini-Grid */}
        <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-center">
          <div>
            <Truck className="mx-auto h-5 w-5 text-brand-700" />
            <p className="mt-1 text-xs font-bold text-slate-800">Free COD</p>
            <p className="text-[11px] text-slate-500">2–3 Day Delivery</p>
          </div>
          <div>
            <RefreshCcw className="mx-auto h-5 w-5 text-brand-700" />
            <p className="mt-1 text-xs font-bold text-slate-800">
              30-Day Trial
            </p>
            <p className="text-[11px] text-slate-500">Easy Returns</p>
          </div>
          <div>
            <ShieldCheck className="mx-auto h-5 w-5 text-brand-700" />
            <p className="mt-1 text-xs font-bold text-slate-800">
              1-Yr Warranty
            </p>
            <p className="text-[11px] text-slate-500">Full Replacement</p>
          </div>
        </div>

        {/* How It Works & Tech Specs */}
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-800">
              How It Works in 3 Simple Steps
            </h3>
            <ol className="mt-4 space-y-3">
              {product.howItWorks.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-900 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-800">
              Technical Specifications
            </h3>
            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex justify-between gap-4 py-2.5"
                >
                  <dt className="font-medium text-slate-500">{spec.label}</dt>
                  <dd className="text-right font-semibold text-slate-900">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
