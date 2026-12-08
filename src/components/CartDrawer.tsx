"use client";

import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, siteConfig } from "@/lib/siteConfig";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    subtotal,
    shippingFee,
    total,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    siteConfig.freeShippingThreshold - subtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / siteConfig.freeShippingThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-700" />
            <h2 className="text-base font-bold text-slate-900">
              Your Relief Cart ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="border-b border-brand-100 bg-brand-50/70 px-6 py-3">
          <div className="mb-1.5 flex items-center gap-2 text-xs font-medium text-brand-900">
            <Truck className="h-4 w-4 text-brand-700" />
            {remainingForFreeShipping === 0 ? (
              <span>You unlocked FREE Express Nationwide Delivery!</span>
            ) : (
              <span>
                Add <strong>{formatPrice(remainingForFreeShipping)}</strong> more
                for FREE delivery
              </span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-brand-200/70">
            <div
              className="h-full rounded-full bg-brand-700 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="text-base font-semibold text-slate-900">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Explore our physiotherapist-approved massagers and recovery
                wraps.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
              >
                Shop Best Sellers
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-24 shrink-0 rounded-xl border border-slate-100 bg-brand-50 object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-brand-700"
                        >
                          {item.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.productId)}
                          aria-label="Remove item"
                          className="text-slate-400 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-sm font-bold text-brand-900">
                          {formatPrice(item.price)}
                        </span>
                        {item.compareAtPrice > item.price && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatPrice(item.compareAtPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 inline-flex w-fit items-center rounded-lg border border-slate-200">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="px-2.5 py-1 text-slate-600 hover:bg-slate-50"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-xs font-bold text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="px-2.5 py-1 text-slate-600 hover:bg-slate-50"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/80 px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-medium text-slate-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-semibold text-emerald-700">
                  {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">
                <span>Total (COD)</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-900 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800"
            >
              Proceed to COD Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Pay Cash on Delivery • 30-Day Money-Back Guarantee
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
