"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Lock,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/siteConfig";

export default function CartDrawer() {
  const router = useRouter();
  const {
    items,
    isOpen,
    subtotal,
    shippingFee,
    total,
    capturedPhone,
    setCapturedLead,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  const [phoneInput, setPhoneInput] = useState(capturedPhone);
  const [savingPhone, setSavingPhone] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const lastAutoSavedRef = useRef("");

  const activePhone = phoneInput || capturedPhone;

  // Auto-save phone number to database as soon as 10+ digits are entered
  useEffect(() => {
    if (!isOpen || items.length === 0) return;
    const cleaned = activePhone.trim();
    const digits = cleaned.replace(/\D/g, "");
    if (digits.length < 10 || digits === lastAutoSavedRef.current) return;

    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: cleaned,
            items: items.map((i) => ({
              productId: i.productId,
              slug: i.slug,
              name: i.name,
              image: i.image,
              price: i.price,
              quantity: i.quantity,
            })),
            subtotal,
            source: "Cart Drawer Auto-Capture",
          }),
        });
        if (res.ok) {
          const data = await res.json();
          lastAutoSavedRef.current = digits;
          setCapturedLead(cleaned, data.lead?._id ?? null);
        }
      } catch {
        // Silent background capture
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [activePhone, isOpen, items, subtotal, setCapturedLead]);

  if (!isOpen) return null;

  const handlePhoneNext = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError("");
    const cleaned = activePhone.trim();
    if (cleaned.replace(/\D/g, "").length < 8) {
      setPhoneError("Please enter a valid mobile number (at least 8 digits).");
      return;
    }

    setSavingPhone(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: cleaned,
          items: items.map((i) => ({
            productId: i.productId,
            slug: i.slug,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
          subtotal,
          source: "Add to Cart Express Checkout",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setPhoneError(data.error || "Could not continue. Please try again.");
        return;
      }

      setCapturedLead(cleaned, data.lead?._id ?? null);
      closeCart();
      router.push("/checkout");
    } catch {
      setPhoneError("Network error. Please try again.");
    } finally {
      setSavingPhone(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px] transition-opacity animate-fade-in"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#101010]/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#103B68]" />
            <h2 className="text-[16px] font-semibold text-[#103B68]">
              Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-full p-1.5 text-[#101010]/60 transition hover:bg-[#F2F2F2] hover:text-[#101010]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Banner */}
        <div className="border-b border-[#16A6A5]/20 bg-[#eef9f9] px-6 py-2.5">
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#103B68]">
            <Truck className="h-4 w-4 text-[#16A6A5]" />
            <span>FREE Shipping all over India unlocked!</span>
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F2F2F2] text-[#103B68]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <p className="text-base font-semibold text-[#101010]">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#101010]/60">
                Explore thoughtfully chosen essentials for everyday comfort,
                care and recovery.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-5 inline-flex items-center gap-2 rounded-[16px] bg-[#101010] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#103B68]"
              >
                Browse Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#101010]/10">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 border border-[#101010]/10 bg-[#F2F2F2] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="line-clamp-2 text-[13.5px] font-medium text-[#101010] hover:text-[#103B68]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label="Remove item"
                          className="text-[#101010]/40 transition hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-[14px] font-semibold text-[#101010]">
                          {formatPrice(item.price)}
                        </span>
                        {item.compareAtPrice > item.price && (
                          <span className="text-[12px] text-[#101010]/50 line-through">
                            {formatPrice(item.compareAtPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 inline-flex w-fit items-center border border-[#101010]/20">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="px-2.5 py-1 text-[#101010] hover:bg-[#F2F2F2]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-xs font-semibold text-[#101010]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="px-2.5 py-1 text-[#101010] hover:bg-[#F2F2F2]"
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

        {/* Step 1: Phone Number First Express Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#101010]/10 bg-[#FBFBFB] px-6 py-5">
            <div className="mb-4 space-y-1.5 text-[13.5px]">
              <div className="flex justify-between text-[#101010]/70">
                <span>Subtotal</span>
                <span className="font-medium text-[#101010]">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#101010]/70">
                <span>Shipping</span>
                <span className="font-semibold text-[#108474]">
                  {shippingFee === 0 ? "FREE" : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#101010]/10 pt-2 text-[15px] font-bold text-[#103B68]">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <form onSubmit={handlePhoneNext} className="space-y-3">
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#103B68]">
                    Step 1: Enter Mobile Number *
                  </label>
                  <span className="text-[11px] text-[#16A6A5] font-medium">
                    Next → Shipping
                  </span>
                </div>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#103B68]/60" />
                  <input
                    type="tel"
                    required
                    value={activePhone}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="Enter 10-digit mobile / WhatsApp number"
                    className="h-[46px] w-full rounded-[12px] border border-[#103B68]/25 bg-white pl-10 pr-4 text-[14px] text-[#101010] outline-none transition focus:border-[#103B68] focus:ring-2 focus:ring-[#16A6A5]/20"
                  />
                </div>
                {phoneError && (
                  <p className="mt-1.5 text-xs font-medium text-rose-600">
                    {phoneError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={savingPhone}
                className="flex h-[50px] w-full items-center justify-center gap-2 rounded-[16px] bg-[#101010] px-5 text-[14.5px] font-medium text-white shadow-md transition hover:bg-[#103B68] disabled:opacity-60"
              >
                <Lock className="h-4 w-4 text-[#8AD6BD]" />
                {savingPhone ? "Continuing..." : "Next: Enter Shipping Details"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11.5px] text-[#101010]/60">
              <ShieldCheck className="h-4 w-4 text-[#16A6A5]" />
              90 Days Money-Back Guarantee • Cash on Delivery Available
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
