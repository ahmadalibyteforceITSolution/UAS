"use client";

import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import { formatPrice } from "@/lib/siteConfig";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const discountPct =
    product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) *
            100
        )
      : 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg">
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-brand-50/70"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-brand-900 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
              -{discountPct}%
            </span>
          )}
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-brand-700">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-slate-400">
              ({product.reviewCount})
            </span>
          </span>
        </div>

        <Link
          href={`/product/${product.slug}`}
          className="mt-2 line-clamp-2 text-base font-bold leading-snug text-slate-900 transition group-hover:text-brand-800"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {product.shortDescription}
        </p>

        {/* Price + Action */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-brand-950">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice > product.price && (
              <span className="text-xs font-medium text-slate-400 line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            onClick={() =>
              addItem({
                productId: product._id,
                slug: product.slug,
                name: product.name,
                image: product.image,
                price: product.price,
                compareAtPrice: product.compareAtPrice,
              })
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
