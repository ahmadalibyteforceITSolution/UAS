"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Star,
  Truck,
} from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import { useCart } from "@/context/CartContext";

const CATEGORIES = [
  "All",
  "Knee & Joint",
  "Eye & Head",
  "Foot & Ankle",
  "Back & Posture",
  "Deep Tissue",
];

function formatRupees(amount: number) {
  return `Rs. ${amount.toLocaleString("en-IN")}.00`;
}

function ShopProductShowcaseRow({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];
  const [activeImg, setActiveImg] = useState(gallery[0]);
  const [qty, setQty] = useState(1);

  const savings = Math.max(0, product.compareAtPrice - product.price);
  const savingsPct =
    product.compareAtPrice > product.price
      ? Math.round((savings / product.compareAtPrice) * 100)
      : 0;

  const handleAdd = () => {
    addItem(
      {
        productId: product._id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
      },
      qty
    );
  };

  return (
    <article className="rounded-3xl border border-[#103B68]/10 bg-white p-5 shadow-[0_8px_28px_rgba(16,59,104,0.06)] transition hover:shadow-[0_12px_36px_rgba(16,59,104,0.1)] sm:p-7">
      {/* Breadcrumb */}
      <div className="mb-4 flex items-center gap-1.5 text-[12px] text-[#103B68]/65">
        <Link href="/" className="hover:text-[#103B68]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span>Shop All</span>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/product/${product.slug}`}
          className="font-medium text-[#103B68] hover:underline"
        >
          {product.name}
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Vertical Thumbnails + Main Image */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row lg:col-span-6">
          {gallery.length > 1 && (
            <div className="flex gap-2.5 sm:flex-col">
              {gallery.slice(0, 4).map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(img)}
                  className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-[#F8FBFD] p-1 transition ${
                    activeImg === img
                      ? "border-[#1053A8]"
                      : "border-[#103B68]/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}

          <Link
            href={`/product/${product.slug}`}
            className="group relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl border border-[#103B68]/10 bg-[#F8FBFD] p-6 sm:min-h-[340px]"
          >
            <img
              src={activeImg}
              alt={product.name}
              className="max-h-[300px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        </div>

        {/* Right: Product Info, Price, Bullets, Qty + Add to Cart, Mini Trust Bar */}
        <div className="lg:col-span-6">
          <Link
            href={`/product/${product.slug}`}
            className="inline-block text-[22px] font-bold leading-snug text-[#103B68] transition hover:text-[#16A6A5] sm:text-[26px]"
          >
            {product.name}
          </Link>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400" />
              ))}
            </div>
            <span className="text-[12.5px] font-medium text-[#103B68]/75">
              ({product.reviewCount.toLocaleString("en-IN")} reviews)
            </span>
          </div>

          {/* Pricing + You Save Pill */}
          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            {product.compareAtPrice > product.price && (
              <span className="text-[15px] text-[#101010]/45 line-through">
                {formatRupees(product.compareAtPrice)}
              </span>
            )}
            <span className="text-[24px] font-extrabold text-[#103B68]">
              {formatRupees(product.price)}
            </span>
          </div>

          {savings > 0 && (
            <div className="mt-2">
              <span className="inline-block rounded-lg bg-[#EEF6FB] px-3 py-1 text-[12px] font-bold text-[#1053A8]">
                You Save {formatRupees(savings)} ({savingsPct}%)
              </span>
            </div>
          )}

          {/* Checkmark Highlights */}
          <ul className="mt-4 space-y-2">
            {product.highlights.slice(0, 5).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13px] leading-snug text-[#101010]/80"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1053A8]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Quantity Selector + Add to Cart + View Details */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-[46px] items-center rounded-xl border border-[#103B68]/20 bg-white">
              <button
                type="button"
                onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-10 items-center justify-center text-[#103B68] transition hover:bg-[#EEF6FB]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-bold text-[#103B68]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((prev) => prev + 1)}
                aria-label="Increase quantity"
                className="flex h-full w-10 items-center justify-center text-[#103B68] transition hover:bg-[#EEF6FB]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#1053A8] px-6 text-[13.5px] font-bold text-white shadow-sm transition hover:bg-[#0B3C7D] sm:flex-none sm:min-w-[190px]"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to cart
            </button>

            <Link
              href={`/product/${product.slug}`}
              className="inline-flex h-[46px] items-center gap-1 rounded-xl border border-[#103B68]/20 px-4 text-[13px] font-semibold text-[#103B68] transition hover:bg-[#EEF6FB]"
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 3 Mini Trust Badges */}
          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#103B68]/10 pt-4">
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 shrink-0 text-[#103B68]" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-[#103B68]">90 Days</p>
                <p className="text-[10px] text-[#101010]/60">
                  Money-Back Guarantee
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#103B68]" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-[#103B68]">
                  Free Shipping
                </p>
                <p className="text-[10px] text-[#101010]/60">All over India</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#103B68]" />
              <div className="leading-tight">
                <p className="text-[11px] font-bold text-[#103B68]">
                  Secure Checkout
                </p>
                <p className="text-[10px] text-[#101010]/60">
                  100% Safe &amp; Secure
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ShopCatalogClient({
  initialProducts,
  initialCategory = "All",
}: {
  initialProducts: ProductItem[];
  initialCategory?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (selectedCategory !== "All") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      );
    }

    if (sortBy === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [initialProducts, selectedCategory, search, sortBy]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#103B68]/10 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                selectedCategory === cat
                  ? "bg-[#103B68] text-white shadow-sm"
                  : "bg-[#EEF6FB] text-[#103B68] hover:bg-[#103B68]/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#103B68]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search devices..."
              className="w-full rounded-xl border border-[#103B68]/15 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#103B68] sm:w-56"
            />
          </div>
          <div className="relative flex items-center">
            <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-[#103B68]/45" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-[#103B68]/15 bg-white py-2 pl-9 pr-4 text-sm font-medium text-[#103B68] outline-none focus:border-[#103B68]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs font-medium text-[#103B68]/70">
        Showing {filtered.length} MyoMed™ wellness device
        {filtered.length === 1 ? "" : "s"}
      </p>

      {/* Product Showcase Rows matching All Products Design */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-[#103B68]/25 bg-white p-12 text-center">
          <p className="text-base font-bold text-[#103B68]">
            No matching devices found
          </p>
          <p className="mt-1 text-sm text-[#101010]/60">
            Try clearing your search or selecting another relief category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearch("");
            }}
            className="mt-4 rounded-full bg-[#103B68] px-5 py-2 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {filtered.map((product) => (
            <ShopProductShowcaseRow key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
