"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Sparkles, Tag, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DCEFED] bg-white shadow-[0_-3px_15px_rgba(16,59,104,0.10)] md:hidden"
    >
      <div className="grid grid-cols-4 py-2">
        <Link
          href="/"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-medium transition ${
            pathname === "/" ? "text-[#16A6A5]" : "text-[#263746]"
          }`}
        >
          <Home className="h-5 w-5 stroke-[1.7]" />
          <span>Home</span>
        </Link>

        <Link
          href="/shop"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-medium transition ${
            pathname === "/shop" ? "text-[#16A6A5]" : "text-[#263746]"
          }`}
        >
          <Sparkles className="h-5 w-5 stroke-[1.7]" />
          <span>Shop All</span>
        </Link>

        <Link
          href="/track-order"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-medium transition ${
            pathname === "/track-order" ? "text-[#16A6A5]" : "text-[#263746]"
          }`}
        >
          <Truck className="h-5 w-5 stroke-[1.7]" />
          <span>Track</span>
        </Link>

        <button
          type="button"
          onClick={openCart}
          className="relative flex flex-col items-center gap-0.5 text-[11px] font-medium text-[#263746] transition active:text-[#16A6A5]"
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5 stroke-[1.7]" />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#16A6A5] px-1 text-[9px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </button>
      </div>
    </nav>
  );
}
