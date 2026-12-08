"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Star } from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import { formatPrice } from "@/lib/siteConfig";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: ProductItem }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const isOnSale = product.compareAtPrice > product.price;

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <div className="group flex flex-col bg-transparent">
      {/* Sharp 1:1 Square Product Image Card matching Dawn on myomedhealth.in */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-[#F2F2F2]"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        {isOnSale && (
          <span className="absolute bottom-3 left-3 rounded-[40px] bg-[#F0F0F0] px-3.5 py-1 text-[11.5px] font-medium tracking-[0.04em] text-[#101010] shadow-sm">
            Sale
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col pt-4">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-2 text-[14.5px] font-medium leading-[1.45] text-[#101010] decoration-[#101010] underline-offset-4 transition group-hover:underline"
        >
          {product.name}
        </Link>

        {/* Vendor Label */}
        <p className="mt-1 text-[11px] font-normal uppercase tracking-[0.1em] text-[#101010]/60">
          MYOMED
        </p>

        {/* Judge.me 5-Star Rating + Review Count */}
        <div className="mt-1.5 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 text-[#108474]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <span className="text-[12px] text-[#101010]/65">
            ({product.reviewCount})
          </span>
        </div>

        {/* Compare-at Price + Sale Price */}
        <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
          {isOnSale && (
            <span className="text-[13px] font-normal text-[#101010]/55 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
          <span className="text-[15.5px] font-semibold text-[#101010]">
            {formatPrice(product.price)}
          </span>
        </div>

        {/* Full-Width 16px-radius Outlined 'Add to cart' Button */}
        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-myomed-secondary flex h-[50px] w-full items-center justify-center gap-2 text-[14px] font-normal tracking-[0.04em]"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added to cart
              </>
            ) : (
              "Add to cart"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
