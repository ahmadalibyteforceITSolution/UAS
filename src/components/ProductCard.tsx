"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, ShoppingBag, Star, Zap } from "lucide-react";
import type { ProductItem } from "@/lib/seedData";
import { formatPrice } from "@/lib/siteConfig";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: ProductItem }) {
  const router = useRouter();
  const { addItem, closeCart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const isOnSale = product.compareAtPrice > product.price;

  const cartPayload = {
    productId: product._id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    price: product.price,
    compareAtPrice: product.compareAtPrice,
  };

  const handleAddToCart = () => {
    addItem(cartPayload);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleBuyNow = () => {
    addItem(cartPayload);
    closeCart();
    router.push("/checkout");
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-[#101010]/10 bg-white transition hover:shadow-md">
      {/* Compact Square Product Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-[#F2F2F2]"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {isOnSale && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#103B68] shadow-sm">
            Sale
          </span>
        )}
      </Link>

      {/* Compact, Minimal Card Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <Link
          href={`/product/${product.slug}`}
          className="line-clamp-1 text-[13.5px] font-semibold leading-snug text-[#101010] decoration-[#101010] underline-offset-2 transition group-hover:underline sm:text-[14px]"
        >
          {product.name}
        </Link>

        {/* Rating + Price on compact rows */}
        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5 text-[#108474]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-current" />
              ))}
            </div>
            <span className="text-[11px] text-[#101010]/60">
              ({product.reviewCount})
            </span>
          </div>
          <span className="text-[10px] font-medium uppercase tracking-wider text-[#101010]/45">
            MYOMED
          </span>
        </div>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[15px] font-bold text-[#103B68]">
            {formatPrice(product.price)}
          </span>
          {isOnSale && (
            <span className="text-[12px] font-normal text-[#101010]/45 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Compact Side-by-Side 'Add to Cart' + Direct 'Buy Now' */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-2.5">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex h-9 items-center justify-center gap-1 rounded-lg border border-[#101010]/25 bg-white px-2 text-[12px] font-medium text-[#101010] transition hover:border-[#103B68] hover:text-[#103B68]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#108474]" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                Add to Cart
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBuyNow}
            className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#103B68] px-2 text-[12px] font-semibold text-white transition hover:bg-[#0b2a4b]"
          >
            <Zap className="h-3.5 w-3.5" />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
